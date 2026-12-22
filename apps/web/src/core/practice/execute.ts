import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

import { buildSource, grade, type Sample } from "./source";
import { runRemote, CompilerUnavailable } from "./providers";

const execFileAsync = promisify(execFile);

// Explicit developer-only opt-in, never a fallback for production traffic.
async function runLocal(language: "python" | "java", source: string) {
  const dir = await mkdtemp(path.join(tmpdir(), "dsa-samples-"));
  const file = language === "python" ? "solution.py" : "Main.java";
  const limits = { cwd: dir, timeout: 6000, maxBuffer: 1024 * 1024, windowsHide: true };
  try {
    await writeFile(path.join(dir, file), source, "utf8");
    if (language === "java") await execFileAsync("javac", [file], limits);
    const result =
      language === "java"
        ? await execFileAsync("java", ["-cp", dir, "Main"], limits)
        : await execFileAsync("python", [file], limits);
    return result.stdout;
  } catch (error) {
    throw new Error(
      (error as { stderr?: string }).stderr || "Local execution failed. Check the runtime and time limit.",
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export async function executeCodeSamples(
  language: "python" | "java" | "cpp",
  code: string,
  functionName: string,
  tests: Sample[],
  deadline = Date.now() + 61_000,
) {
  try {
    const source = buildSource(language, code, functionName, tests);
    const local = process.env.NODE_ENV !== "production" && process.env.CODE_EXECUTION_PROVIDER === "local";
    if (local && language === "cpp")
      throw new Error("Local C++ execution is disabled. Configure Judge0 to run C++.");
    const stdout =
      local && language !== "cpp"
        ? await runLocal(language, source)
        : await runRemote(source, language, deadline);
    return grade(tests, stdout);
  } catch (error) {
    if (error instanceof CompilerUnavailable) throw error;
    return grade(tests, "", error instanceof Error ? error.message : "Execution failed.");
  }
}
