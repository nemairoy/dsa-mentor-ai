import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { buildSource, grade } from "../apps/web/src/core/practice/source.ts";
import { CompilerUnavailable, runRemote } from "../apps/web/src/core/practice/providers.ts";
import { template } from "../apps/web/src/core/practice/templates.ts";
import { references } from "../apps/web/src/core/marathon/references.ts";
import { postJson } from "../apps/web/src/core/practice/client.ts";

const tasks = JSON.parse(readFileSync("content/practice.json", "utf8"));
const { chapters } = JSON.parse(readFileSync("content/roadmap.json", "utf8"));
const bank = tasks.filter((p) => references[p.signature.name]);

test("every current lesson has a distinct problem and all four levels have library rounds", () => {
  assert.equal(tasks.length, 180);
  for (const key of ["id", "title", "statement"])
    assert.equal(new Set(tasks.map((p) => p[key])).size, tasks.length);
  const ids = new Set(chapters.flatMap((c) => c.lessons.map((l) => c.slug + "." + l.slug)));
  assert.deepEqual(new Set(tasks.map((p) => p.chapterSlug + "." + p.lessonSlug)), ids);
  assert.equal(bank.length, Object.keys(references).length);
  for (const level of ["Easy", "Medium", "Hard", "Professional"])
    assert.ok(bank.filter((t) => t.difficulty === level).length >= 3);
  for (const p of tasks) {
    assert.equal(new Set(p.tests.map((t) => t.input)).size, 3);
    assert.ok(p.hint.length && p.editorial.length);
    for (const language of ["python", "java", "cpp"]) {
      const starter = template(p.signature, language);
      assert.ok(starter.includes(p.signature.name + "("));
      assert.ok(buildSource(language, starter, p.signature.name, p.tests).includes("__RESULT__"));
    }
  }
});

test("HTML, errors and invalid status payloads never masquerade as compiler output", async (t) => {
  process.env.JUDGE0_BASE_URL = "https://private.invalid";
  const mock = t.mock.method(globalThis, "fetch", async () => new Response("<!DOCTYPE html>"));
  await assert.rejects(runRemote("example", "python", Date.now() + 2000), CompilerUnavailable);
  assert.equal(mock.mock.callCount(), 1);
  await assert.rejects(postJson("/api", {}, 1000), /temporarily unavailable/);
  for (const response of [
    new Response("<!DOCTYPE html>", { status: 502 }),
    Response.json({}),
    Response.json({ status: { id: 13 } }),
  ]) {
    mock.mock.mockImplementationOnce(async () => Response.json({ token: "token" }));
    mock.mock.mockImplementationOnce(async () => response);
    await assert.rejects(runRemote("example", "python", Date.now() + 2000), CompilerUnavailable);
  }
});

test("public outage uses the backup once and requests no permalink", async (t) => {
  process.env.JUDGE0_BASE_URL = "https://ce.judge0.com/";
  delete process.env.JUDGE0_API_KEY;
  delete process.env.JUDGE0_RAPIDAPI_HOST;
  delete process.env.COMPILER_FALLBACK;
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    requests.push(url);
    if (url.includes("judge0")) return new Response("<!DOCTYPE html>", { status: 502 });
    if (url.endsWith("list.json")) return Response.json([{ name: "cpython-3.12.9" }]);
    assert.equal(JSON.parse(options.body).save, false);
    assert.ok(!options.headers["X-RapidAPI-Key"]);
    return Response.json({ status: "0", program_output: "__RESULT__0:4\n" });
  });
  assert.equal(await runRemote("test", "python", Date.now() + 2000), "__RESULT__0:4\n");
  assert.equal(requests.length, 3);
  process.env.COMPILER_FALLBACK = "off";
  await assert.rejects(runRemote("test", "python", Date.now() + 2000), CompilerUnavailable);
  assert.equal(requests.length, 4);
});

test("polling handles a queue, success and real compilation failures without resubmitting", async (t) => {
  delete process.env.COMPILER_FALLBACK;
  const responses = [
    { token: "abc" },
    { status: { id: 2 } },
    { status: { id: 3 }, stdout: Buffer.from("done").toString("base64") },
    { token: "def" },
    { status: { id: 6 }, compile_output: Buffer.from("bad syntax").toString("base64") },
  ];
  const requests = t.mock.method(globalThis, "fetch", async () => Response.json(responses.shift()));
  assert.equal(await runRemote("code", "java", Date.now() + 3000), "done");
  await assert.rejects(runRemote("code", "java", Date.now() + 3000), /bad syntax/);
  assert.equal(requests.mock.callCount(), 5);
});

test("missing, wrong and exception results cannot pass an empty expected value", () => {
  const samples = [
    { input: "x=0", output: "" },
    { input: "x=1", output: "1" },
    { input: "x=2", output: "2" },
  ];
  assert.deepEqual(
    grade(samples, "__ERROR__0:bad value\n__RESULT__1:1\n__RESULT__2:7").results.map((r) => r.passed),
    [false, true, false],
  );
  assert.equal(grade(samples, "").ok, false);
  assert.equal(grade([{ input: "x=0", output: "'a b'" }], "__RESULT__0:'ab'").ok, false);
});

// Only checked-in reference code is run here. Build all cases into a single
// translation unit per language to avoid repeated compiler startup in CI.
for (const language of ["python", "java", "cpp"]) {
  const command = { python: "python", java: "javac", cpp: "g++" }[language];
  let available = true;
  try {
    execFileSync(command, ["--version"], { stdio: "ignore" });
  } catch {
    available = false;
  }
  test(
    language + " reference programs pass their real sample drivers",
    { skip: !available && !process.env.CI },
    () => {
      const dir = mkdtempSync(join(tmpdir(), "dsa-reference-"));
      try {
        const items = language === "python" ? tasks : bank;
        // The remaining Java and C++ starters compile too, but have no answer to run.
        const fixtures =
          language === "python" ? items : items.concat(tasks.filter((p) => !references[p.signature.name]));
        const programs = fixtures.map(({ python, signature, tests }, i) => {
          const code =
            language === "python"
              ? python
              : template(signature, language, references[signature.name]?.[language]);
          const src = buildSource(language, code, signature.name, tests);
          if (language === "python") return src;
          if (language === "java")
            return src
              .replaceAll("class Main ", `class Runner${i} `)
              .replace(/\bSolution\b/g, "Solution" + i)
              .replaceAll("import java.util.*;", "");
          return `namespace ref${i} {\n${src.replaceAll("#include <bits/stdc++.h>", "").replace("int main()", "int run()")}\n}`;
        });
        const run = (bin, args) => execFileSync(bin, args, { cwd: dir, encoding: "utf8", timeout: 90000 });
        let out;
        if (language === "python") {
          writeFileSync(join(dir, "cases.py"), programs.join("\n\n"));
          out = run("python", ["-X", "utf8", "cases.py"]);
        } else if (language === "java") {
          const main = items.map((_, i) => `Runner${i}.main(args);`).join("\n");
          writeFileSync(
            join(dir, "Check.java"),
            `import java.util.*;\n${programs.join("\n")}\nclass Check {public static void main(String[] args) throws Exception {${main}}}`,
          );
          run("javac", ["-encoding", "UTF-8", "Check.java"]);
          out = run("java", ["-cp", dir, "Check"]);
        } else {
          const main = items.map((_, i) => `ref${i}::run();`).join("\n");
          writeFileSync(
            join(dir, "check.cpp"),
            `#include <bits/stdc++.h>\n${programs.join("\n")}\nint main(){${main}}`,
          );
          run("g++", ["-std=c++17", "check.cpp", "-o", "check"]);
          out = run(join(dir, process.platform === "win32" ? "check.exe" : "check"), []);
        }
        const lines = out.trimEnd().split(/\r?\n/);
        for (const task of items) {
          const result = grade(task.tests, lines.splice(0, task.tests.length).join("\n"));
          assert.ok(result.ok, task.title + " " + JSON.stringify(result.results.filter((r) => !r.passed)));
        }
        assert.equal(lines.length, 0);
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    },
  );
}
