import data from "../../../../../content/practice.json";
import type { PracticeProblem } from "@/core/intelligence/domain/intelligence";
import type { Signature } from "./templates";

export const levels = ["Easy", "Medium", "Hard", "Professional"] as const;
type Task = Omit<(typeof data)[number], "signature" | "difficulty"> & {
  signature: Signature;
  difficulty: (typeof levels)[number];
};

export const tasks: Task[] = data.map((task) => {
  const difficulty = levels.find((level) => level === task.difficulty);
  if (!difficulty) throw new Error("Invalid difficulty for " + task.title);
  const args: Record<string, string> = {};
  for (const [name, type] of Object.entries(task.signature.args)) {
    if (typeof type === "string") args[name] = type;
  }
  return { ...task, difficulty, signature: { ...task.signature, args } };
});
export const catalog: PracticeProblem[] = tasks
  .map((task) => ({
    id: task.id,
    title: task.title,
    chapterSlug: task.chapterSlug,
    lessonSlug: task.lessonSlug,
    lessonId: task.chapterSlug + "." + task.lessonSlug,
    topic: task.topic,
    subtopic: task.subtopic,
    difficulty: task.difficulty,
    explanation: task.statement,
    tags: [task.topic, task.subtopic],
    companyTags: [],
    hints: [task.hint],
    editorial: task.editorial,
    solution: task.python,
    judgeMetadata: { functionName: task.signature.name, signature: task.signature },
    testCases: task.tests.map((test) => ({ ...test, explanation: "" })),
  }))
  .sort((a, b) => levels.indexOf(a.difficulty) - levels.indexOf(b.difficulty));

export const byId = new Map(catalog.map((task) => [task.id, task]));
