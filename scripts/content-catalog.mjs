import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { parseTrace, lessonText } from "../apps/web/src/core/visualization/trace.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentRoot = path.join(root, "content");

export async function buildCatalog() {
  const briefs = JSON.parse(await readFile(path.join(contentRoot, "lesson-briefs.json"), "utf8"));
  const active = new Set();
  const redirects = JSON.parse(await readFile(path.join(contentRoot, "lesson-redirects.json"), "utf8"));
  const animations = {};
  const ai = {};
  const ids = new Set();
  let steps = 0;
  const roadmap = JSON.parse(await readFile(path.join(contentRoot, "roadmap.json"), "utf8"));
  const lessons = [];
  const tags = new Map();
  const topics = new Map();
  const difficulties = new Map();

  const parts = roadmap.parts.map((part) => part.slug);
  assert.equal(new Set(parts).size, parts.length);
  assert.deepEqual([...new Set(roadmap.chapters.map((ch) => ch.part))], parts);
  let previousPart = 0;
  for (const [chapterIndex, chapterRef] of roadmap.chapters.entries()) {
    const partIndex = parts.indexOf(chapterRef.part);
    assert.ok(partIndex >= previousPart, "Parts must be consecutive");
    previousPart = partIndex;
    assert.equal(chapterRef.order, chapterIndex + 1);
    assert.ok(!active.has(chapterRef.slug));
    active.add(chapterRef.slug);
    const metadata = JSON.parse(await readFile(path.join(contentRoot, chapterRef.slug, "metadata.json"), "utf8"));

    assert.deepEqual(Object.keys(metadata.lessons), chapterRef.lessons.map((l) => l.slug));
    for (const [lessonIndex, lessonRef] of chapterRef.lessons.entries()) {
      assert.equal(lessonRef.order, lessonIndex + 1);
      active.add(chapterRef.slug + "/" + lessonRef.slug);
      const lesson = metadata.lessons[lessonRef.slug];
      const markdown = await readFile(path.join(contentRoot, chapterRef.slug, `${lessonRef.slug}.md`), "utf8");
      const expected = chapterRef.slug + "." + lessonRef.slug;
      const mapping = metadata.animationMappings[lessonRef.slug];
      assert.equal(lesson.lessonId, expected);
      assert.ok(lesson.animationId && !ids.has(lesson.animationId), "Missing or duplicate ID for " + expected);
      ids.add(lesson.animationId);
      assert.deepEqual(mapping, { animationId: lesson.animationId, component: "AnimationPlayer", status: "implemented" }, expected);
      const [first, second] = markdown.split(/^## Worked example\s*$/m)[1]?.split(/^## /m) ?? [];
      assert.ok(first && /^Second example\r?\n/.test(second), expected);
      assert.equal(markdown.split(/^## Reasoning\s*$/m)[1]?.split(/^## /m)[0].trim(), lesson.aiSummary, expected);
      assert.ok(lesson.practiceProblems.every((task) => markdown.split("## Practice")[1].includes(task)), expected);
      const trace = parseTrace(markdown);
      assert.ok(trace, "Missing walkthrough for " + expected);
      const brief = briefs.topics[expected];
      assert.ok(brief && lesson.summary.trim(), "Missing description for " + expected);
      const { start, title } = brief.variation;
      assert.ok(title.trim() && second.includes("### " + title), expected);
      assert.equal(parseTrace(first)?.frames.length, start, expected);
      assert.equal(start + second.split(/\r?\n/).filter((line) => line.includes("<!--3d")).length, trace.frames.length, expected);
      assert.ok(start >= 3 && trace.frames.length - start >= 3, expected);
      assert.equal(trace.frames.length, markdown.match(/<!--3d/g)?.length, expected);
      assert.match(brief.bn, /[\u0980-\u09ff]/u, expected);
      assert.match(brief.hi, /[\u0900-\u097f]/u, expected);
      assert.ok(brief.titles.every((title) => title.trim()), expected);
      assert.equal(brief.titles.length, trace.frames.length, "Slide count for " + expected);
      assert.equal(brief.readouts?.length, trace.frames.length, "Readout count for " + expected);
      assert.ok(brief.readouts.every((value) => value.trim()), expected);

      steps += trace.frames.length;
      const snippets = [...markdown.matchAll(/```python\r?\n([\s\S]+?)\r?\n```/g)];
      assert.deepEqual(snippets.map((m) => m[1].replaceAll("\r", "")), lesson.codeExamples.map((s) => s.code), expected);
      animations[expected] = mapping;
      const { aiContext, aiSummary, aiPromptContext, ragMetadata, embeddingMetadata } = lesson;
      ai[expected] = { aiContext, aiSummary, aiPromptContext, ragMetadata, embeddingMetadata };
      const entry = {
        id: lesson.lessonId,
        chapterSlug: chapterRef.slug,
        chapterTitle: metadata.title,
        lessonSlug: lessonRef.slug,
        lessonTitle: lesson.title,
        difficulty: lesson.difficulty,
        tags: lesson.tags,
        summary: lesson.summary,
        href: `/learn/${chapterRef.slug}/${lessonRef.slug}`,
        animationId: lesson.animationId,
        futureQuizId: lesson.futureQuizId,
        searchableText: [metadata.title, lesson.title, lesson.summary, lesson.tags.join(" "), lessonText(markdown).replace(/[#>*`\-[\]]/g, " ")]
          .join(" ")
          .replace(/\s+/g, " ")
          .trim(),
      };

      lessons.push(entry);
      topics.set(metadata.title, [...(topics.get(metadata.title) ?? []), entry.id]);
      difficulties.set(lesson.difficulty, [...(difficulties.get(lesson.difficulty) ?? []), entry.id]);

      for (const tag of lesson.tags) {
        tags.set(tag, [...(tags.get(tag) ?? []), entry.id]);
      }
    }
  }

  assert.deepEqual(Object.keys(briefs.topics).sort(), lessons.map((l) => l.id).sort());
  for (const [from, to] of Object.entries(redirects)) {
    assert.ok(!active.has(from) && active.has(to), "Invalid retired path " + from);
  }
  const index = {
    totalChapters: roadmap.chapters.length,
    totalLessons: lessons.length,
    lessons,
    facets: {
      topics: Object.fromEntries(topics),
      tags: Object.fromEntries(tags),
      difficulties: Object.fromEntries(difficulties),
    },
  };
  return { index, ai, animations, steps };
}

export async function readDerived(name) {
  const data = JSON.parse(await readFile(path.join(contentRoot, name + ".json"), "utf8"));
  if (name === "search-index") delete data.generatedAt;
  return data;
}

export async function writeDerived(name, data) {
  const current = await readDerived(name).catch((error) => {
    if (error.code !== "ENOENT" && !(error instanceof SyntaxError)) throw error;
  });
  if (JSON.stringify(current) === JSON.stringify(data)) return;
  const value = name === "search-index" ? { generatedAt: new Date().toISOString(), ...data } : data;
  await writeFile(path.join(contentRoot, name + ".json"), JSON.stringify(value, null, 2) + "\n");
}
