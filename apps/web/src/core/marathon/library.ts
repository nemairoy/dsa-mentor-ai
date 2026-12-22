import type { MarathonLanguage, MarathonProblem } from "./marathon";
import { tasks } from "../practice/catalog";
import { template } from "../practice/templates";
import { references } from "./references";

export function libraryRound(
  request: string,
  difficulty: string,
  language: MarathonLanguage,
  previous?: string,
): MarathonProblem {
  const tokens = request
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2 && !["the", "and", "for", "with", "from", "give", "problem"].includes(w));
  const options = tasks.filter(
    (p) => p.difficulty.toLowerCase() === difficulty && references[p.signature.name],
  );
  const pool = options.length > 1 ? options.filter((p) => p.signature.name !== previous) : options;
  const ranked = pool
    .map((task) => {
      const subject = [task.title, task.topic, task.subtopic].join(" ").toLowerCase();
      return { task, score: tokens.reduce((n, w) => n + Number(subject.includes(w)), 0) };
    })
    .sort((a, b) => b.score - a.score);
  const matches = ranked.filter((item) => item.score === ranked[0].score);
  const { task } = matches[Math.floor(Math.random() * matches.length)];
  const ref = references[task.signature.name];
  const params = Object.entries(task.signature.args)
    .map(([name, type]) => name + " (" + type + ")")
    .join(", ");
  return {
    title: task.title,
    topic: task.topic,
    difficulty: task.difficulty,
    functionName: task.signature.name,
    statement: task.statement,
    inputFormat: "Parameters in order · " + params,
    outputFormat: "Return " + task.signature.result + " from the function.",
    constraints: ["Use the parameter order shown above. The driver calls your function for each test."],
    testCases: task.tests.map((t) => ({ ...t, explanation: "" })),
    hints: [task.hint],
    approach: task.editorial,
    complexity: { time: ref.time, space: ref.space },
    starterCode: template(task.signature, language),
    solutionCode: language === "python" ? task.python : template(task.signature, language, ref[language]),
  };
}
