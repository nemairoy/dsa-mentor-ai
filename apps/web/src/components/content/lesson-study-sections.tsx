import Link from "next/link";
import { ArrowUpRight, ChevronDown, ChevronRight, Clock3, Layers3, ListTree } from "lucide-react";
import type { ReactNode } from "react";
import type { Lesson } from "@/core/content/domain/content";
import { AnimationPlayer } from "@/components/visualization/player/animation-player";
import checks from "../../../../../content/lesson-checks.json";
import { KnowledgeCheck } from "@/components/learn/knowledge-check";
import { StudyTabs } from "@/components/learn/study-tabs";
import { MarkdownContent } from "./markdown-content";
import { LessonNavigation } from "./lesson-navigation";
import styles from "@/components/learn/learn.module.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-bengali";
import "@fontsource-variable/noto-sans-devanagari";

type Props = {
  lesson: Lesson;
  workspace?: { tutor: ReactNode; notes: ReactNode; actions: ReactNode; progress: ReactNode };
};

export function LessonStudySections({ lesson, workspace }: Props) {
  const { markdown, trace, presentation, lesson: part, chapter } = lesson;
  const body = markdown.replace(/^# [^\n]+\n+/, "");
  if (!trace) return <MarkdownContent markdown={body} />;

  const sections = body.split(/^## /m).filter(Boolean).map((block) => {
    const [heading, ...lines] = block.trim().split("\n");
    return { heading: heading.trim(), text: lines.join("\n").trim() };
  });
  const text = (heading: string) => sections.find((s) => s.heading === heading)?.text;
  const idea = text("Key idea") ?? part.summary;
  const cost = text("Cost") ?? text("Complexity");
  const code = text("Python example");
  const extra = sections.filter(({ heading }) =>
    !["Key idea", "Cost", "Complexity", "Python example", "Worked example", "Practice"].includes(heading));
  const review = part.slug === "practice" || part.slug === "revision-summary";
  const questions = review
    ? chapter.lessons.filter((item) => Object.hasOwn(checks, item.lessonId))
        .map((item) => checks[item.lessonId as keyof typeof checks])
    : [checks[presentation.sourceId as keyof typeof checks]];
  const home = workspace ? "/learn" : "/topics";
  const position = chapter.lessons.findIndex((item) => item.slug === part.slug) + 1;
  const final = trace.frames.at(-1)!;
  const before = trace.frames.at(-2)!;
  const lessonLink = (href: string) => workspace ? href : href.replace(/^\/learn\//, "/topics/");
  const neighbor = (item: Lesson["previousLesson"]) => item && { ...item, href: lessonLink(item.href) };

  return (
    <article key={part.lessonId} className={styles.lesson}>
      <div className={styles.toolbar}>
        <nav aria-label="Breadcrumb" className={styles.crumb}>
          <Link href={home}>Learn</Link><ChevronRight size={14} />
          <Link href={home + "/" + chapter.slug}>{chapter.title}</Link>
          <ChevronRight size={14} /><span>Lesson {position} of {chapter.lessons.length}</span>
        </nav>
        <details className={styles.outline}>
          <summary><ListTree size={17} />Chapter lessons<ChevronDown size={15} /></summary>
          <div>
            {chapter.lessons.map((item, index) => (
              <Link key={item.slug} href={lessonLink(item.href)} prefetch={false}
                aria-current={item.slug === part.slug ? "page" : undefined}>
                <span>{String(index + 1).padStart(2, "0")}</span>{item.title}
              </Link>
            ))}
          </div>
        </details>
      </div>

      <AnimationPlayer key={part.lessonId} trace={trace} presentation={presentation}
        title={part.slug === "introduction" ? (chapter.slug === "introduction" ? "Introduction to DSA" : chapter.title) : part.title}
        animationId={workspace ? part.animationId : undefined} lessonId={workspace ? part.lessonId : undefined} />

      <div className={styles.meta}>
        <div><Layers3 size={16} />{part.difficulty}<Clock3 size={16} />{part.durationMinutes} min</div>
        {workspace?.actions}
      </div>

      <KnowledgeCheck key={part.lessonId} questions={questions} />
      <StudyTabs panels={{
        overview: (
          <>
            <div className={styles.guide}>
              <section>
                <h2>{idea === presentation.en ? "Key decision" : "How it works"}</h2>
                {idea === presentation.en ? (
                  <p className={styles.prompt}>{before.explanation} {final.explanation}</p>
                ) : <MarkdownContent markdown={idea} />}
              </section>
              {cost && <section><h2>Time &amp; space</h2><MarkdownContent markdown={cost} /></section>}
            </div>
            {extra.map(({ heading, text }) => (
              <section className={styles.extra} key={heading}>
                <h2>{heading}</h2><MarkdownContent markdown={text} />
              </section>
            ))}
          </>
        ),
        code: code && <><h2>Lesson example in Python</h2><MarkdownContent markdown={code} /></>,
        practice: (
          <>
            <h2>Predict the last step of the lesson example</h2>
            <p className={styles.prompt}>{before.explanation} What happens next?</p>
            <details className={styles.answer}>
              <summary>Check your reasoning</summary>
              <p>{final.explanation}</p>
            </details>
            <MarkdownContent markdown={text("Practice") ?? ""} />
            <Link className={styles.cta} href={workspace
              ? "/practice?chapterSlug=" + chapter.slug + "&lessonSlug=" + part.slug : "/sign-in"}>
              {workspace ? "Open practice" : "Sign in to practice"}<ArrowUpRight size={16} />
            </Link>
          </>
        ),
        tutor: workspace?.tutor,
        notes: workspace?.notes,
      }} />

      {workspace && <div className={styles.progress}>{workspace.progress}</div>}
      <LessonNavigation previousLesson={neighbor(lesson.previousLesson)} nextLesson={neighbor(lesson.nextLesson)} />
    </article>
  );
}
