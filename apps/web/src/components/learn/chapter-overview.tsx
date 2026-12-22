import Link from "next/link";
import { ArrowLeft, ArrowRight, CirclePlay } from "lucide-react";
import checks from "../../../../../content/lesson-checks.json";
import type { ChapterSummary } from "@/core/content/domain/content";
import { KnowledgeCheck } from "./knowledge-check";
import styles from "./course.module.css";
import "@fontsource-variable/manrope";

export function ChapterOverview({ chapter, member = false }: { chapter: ChapterSummary; member?: boolean }) {
  const home = member ? "/learn" : "/topics";
  const { title, slug, part, description, lessons } = chapter;
  const minutes = lessons.reduce((n, lesson) => n + lesson.durationMinutes, 0);
  return (
    <article className={styles.course}>
      <Link className={styles.back} href={home + "#" + part.slug}><ArrowLeft size={16} />Part {part.number} · {part.title}</Link>
      <header className={styles.chapterHeader}>
        <small>Chapter {chapter.order} · {lessons.length} lessons · {minutes} min</small>
        <h1>{title}</h1>
        <p>{description}</p>
        <a href="#review">Take the chapter quiz<ArrowRight size={16} /></a>
      </header>
      <ol className={styles.sequence} aria-label="Chapter lessons">
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link href={home + "/" + slug + "/" + lesson.slug} prefetch={false}>
              <b>{String(lesson.order).padStart(2, "0")}</b>
              <div>
                <h2>{lesson.title}</h2>
                <p>{lesson.summary}</p>
                <small><CirclePlay size={15} />2 examples · {lesson.durationMinutes} min</small>
              </div>
              <ArrowRight size={17} />
            </Link>
          </li>
        ))}
      </ol>
      <div id="review" className={styles.quiz}>
        <KnowledgeCheck questions={lessons.map(({ lessonId }) => checks[lessonId as keyof typeof checks])} />
      </div>
    </article>
  );
}
