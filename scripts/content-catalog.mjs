import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { parseTrace, lessonText } from "../apps/web/src/core/visualization/trace.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentRoot = path.join(root, "content");

export async function buildCatalog() {
  const briefs = JSON.parse(await readFile(path.join(contentRoot, "lesson-briefs.json"), "utf8"));
  const traces = new Map();
  const animations = {};
  const ai = {};
  const ids = new Set();
  let steps = 0;
  const roadmap = JSON.parse(await readFile(path.join(contentRoot, "roadmap.json"), "utf8"));
  const lessons = [];
  const tags = new Map();
  const topics = new Map();
  const difficulties = new Map();

  for (const chapterRef of roadmap.chapters) {
    const metadata = JSON.parse(await readFile(path.join(contentRoot, chapterRef.slug, "metadata.json"), "utf8"));

    for (const lessonRef of chapterRef.lessons) {
      const lesson = metadata.lessons[lessonRef.slug];
      const markdown = await readFile(path.join(contentRoot, chapterRef.slug, `${lessonRef.slug}.md`), "utf8");
      const expected = chapterRef.slug + "." + lessonRef.slug;
      const mapping = metadata.animationMappings[lessonRef.slug];
      assert.equal(lesson.lessonId, expected);
      assert.ok(lesson.animationId && !ids.has(lesson.animationId), "Missing or duplicate ID for " + expected);
      ids.add(lesson.animationId);
      assert.deepEqual(mapping, { animationId: lesson.animationId, component: "AnimationPlayer", status: "implemented" }, expected);
      const example = markdown.split(/^## Worked example\s*$/m)[1]?.split(/^## /m)[0];
      const trace = parseTrace(example ?? "");
      assert.ok(trace, "Missing walkthrough for " + expected);
      assert.equal(trace.frames.length, markdown.match(/<!--3d/g)?.length, expected);
      assert.equal(trace.frames.length, example.trim().split(/\r?\n/).filter(Boolean).length, expected);
      const source = briefs.reuse[expected] ?? expected;
      const brief = briefs.topics[source];
      assert.ok(brief && lesson.summary.trim(), "Missing description for " + expected);
      assert.match(brief.bn, /[\u0980-\u09ff]/u, expected);
      assert.match(brief.hi, /[\u0900-\u097f]/u, expected);
      assert.ok(brief.titles.every((title) => title.trim()), expected);
      assert.equal(brief.titles.length, trace.frames.length, "Slide count for " + expected);
      if (brief.readouts) {
        assert.equal(brief.readouts.length, trace.frames.length, "Readout count for " + expected);
        assert.ok(brief.readouts.every((value) => value.trim()), expected);
      }
      traces.set(expected, trace);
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

  for (const [id, source] of Object.entries(briefs.reuse)) {
    assert.ok(source.split(".")[0] === id.split(".")[0] && traces.has(source), id);
    assert.deepEqual(traces.get(id), traces.get(source), "Slide content differs for " + id);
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
