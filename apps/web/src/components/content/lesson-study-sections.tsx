import Link from "next/link";
import { ArrowUpRight, Lightbulb } from "lucide-react";
import type { Lesson } from "@/core/content/domain/content";
import { LessonVisualizationPanel } from "./lesson-visualization-panel";
import { MarkdownContent } from "./markdown-content";
import { LessonExampleCard } from "./lesson-example-card";

export function LessonStudySections({ lesson, member = false }: { lesson: Lesson; member?: boolean }) {
  const { markdown, trace, lesson: part, chapter } = lesson;
  const body = markdown.replace(/^# [^\n]+\n+/, "");
  if (!trace) return <MarkdownContent markdown={body} />;

  // The player renders the worked example, including a complete text transcript.
  const sections = body.split(/^## /m).filter(Boolean).map((block) => {
    const [heading, ...lines] = block.trim().split("\n");
    return { heading: heading.trim(), text: lines.join("\n").trim() };
  });
  const idea = sections.find((s) => s.heading === "Key idea");
  const details = sections.filter((s) => !["Key idea", "Worked example"].includes(s.heading));
  const state = trace.frames.at(-1)!;
  return (
    <div className="min-w-0 space-y-5">
      <LessonVisualizationPanel lesson={lesson} track={member} />
      {idea && idea.text !== part.summary && <section className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold"><Lightbulb size={18} className="text-primary" />Key idea</h2>
        <MarkdownContent markdown={idea.text} />
      </section>}
      {details.map(({ heading, text }) => (
        <section id={heading === "Python example" ? "code" : heading === "Complexity" ? "cost" : heading.toLowerCase().replaceAll(" ", "-")}
          key={heading} className="min-w-0 scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-lg font-bold">{heading}</h2>
          <MarkdownContent markdown={text} />
          {member && heading === "Practice" && (
            <Link href={`/practice?chapterSlug=${chapter.slug}&lessonSlug=${part.slug}`} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">
              Open related practice <ArrowUpRight size={16} />
            </Link>
          )}
        </section>
      ))}
      <LessonExampleCard key={part.lessonId} title={part.title} idea={part.aiSummary} before={trace.frames.at(-2)!.explanation} answer={state.explanation} />
    </div>
  );
}
