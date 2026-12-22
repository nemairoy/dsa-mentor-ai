"use client";

import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, ChevronRight, CirclePlay, Clock3,
  Layers3, ListTree, Network, Pause, Play, Search, Shapes, Split, Workflow } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CoursePart } from "@/core/content/domain/content";
import type { Trace } from "@/core/visualization/trace.mjs";
import { Scene, defaultCamera } from "@/components/visualization/scene";
import player from "@/components/visualization/player/player.module.css";
import styles from "./course.module.css";
import "@fontsource-variable/manrope";

type Chapter = {
  part: CoursePart;
  order: number;
  slug: string;
  title: string;
  description: string;
  lessons: { title: string; href: string; number: number; minutes: number }[];
};
type Preview = { trace: Trace; readouts: string[] };
type Props = { chapters: Chapter[]; home: string; preview: Preview | null };
const icons = [Shapes, Layers3, Workflow, Split, ListTree, Network];
const num = (number: number) => String(number).padStart(2, "0");

function TreePreview({ preview, home }: { preview: Preview; home: string }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const length = preview.trace.frames.length;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!reduced.matches);
    const id = requestAnimationFrame(update);
    reduced.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(id);
      reduced.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!playing || !inView) return;
    const timer = setInterval(() => setStep((n) => (n + 1) % length), 3200);
    return () => clearInterval(timer);
  }, [playing, length, inView]);

  return (
    <div ref={ref} className={styles.preview} aria-label="Level order preview" role="group">
      <div className={player.viewport + " " + styles.tree} role="img" aria-label={preview.trace.frames[step].explanation}>
        <Scene trace={preview.trace} step={step} camera={defaultCamera} />
      </div>
      <div className={styles.previewControls}>
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause preview" : "Play preview"}>
          {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
        <Link href={home + "/binary-tree/level-order"}>Level order <ArrowUpRight size={14} /></Link>
        <span>{preview.readouts[step]}</span>
        <button type="button" aria-label="Next preview step" onClick={() => {
          setPlaying(false);
          setStep((step + 1) % length);
        }}><ChevronRight size={17} /></button>
      </div>
    </div>
  );
}

export function TopicRoadmap({ chapters, home, preview }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const parts = [...new Map(chapters.map(({ part }) => [part.slug, part])).values()];
  const count = chapters.reduce((n, chapter) => n + chapter.lessons.length, 0);
  const terms = query.trim().toLowerCase().split(/[\s-]+/).filter(Boolean);
  const searching = terms.length > 0;
  const matches = chapters.filter(({ part }) => !filter || part.slug === filter).map((chapter) => ({
    ...chapter,
    lessons: chapter.lessons.filter((lesson) => {
      const label = [chapter.part.title, chapter.title, lesson.title, lesson.href.replaceAll("-", " ")].join(" ").toLowerCase();
      return terms.every((term) => label.includes(term));
    }),
  })).filter(({ lessons }) => lessons.length);
  const found = matches.reduce((n, ch) => n + ch.lessons.length, 0);
  return (
    <div className={styles.course}>
      <header className={styles.cover}>
        <div className={styles.intro}>
          <small><BookOpen size={15} />{parts.length} parts · {chapters.length} chapters · {count} lessons</small>
          <h1>Data structures<br /><em>&amp; algorithms</em></h1>
          <p>Follow each decision in 3D. Compare two worked examples, then test your understanding.</p>
          <Link className={styles.start} href={chapters[0].lessons[0].href}>Start the first lesson<ArrowRight size={17} /></Link>
        </div>
        {preview && <TreePreview preview={preview} home={home} />}
      </header>
      <div className={styles.bar}>
        <h2>Course outline</h2>
        <label className={styles.search}>
          <Search size={18} />
          <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setFilter(""); }}
            placeholder="Find a chapter or lesson" aria-label="Find a chapter or lesson" />
        </label>
      </div>
      <div className={styles.body}>
        <nav className={styles.parts} aria-label="Course parts">
          <button type="button" aria-pressed={!filter} onClick={() => setFilter("")}><BookOpen size={18} />All parts</button>
          {parts.map((part) => {
            const Icon = icons[part.number - 1] ?? BookOpen;
            return <button type="button" key={part.slug} aria-pressed={filter === part.slug} onClick={() => setFilter(part.slug)}>
              <Icon size={18} />{part.title}
            </button>;
          })}
        </nav>
        <div className={styles.outline}>
          {searching && <p className={styles.status} role="status">{found} {found === 1 ? "lesson" : "lessons"} found
            <button type="button" onClick={() => { setQuery(""); setFilter(""); }}>Clear search</button></p>}
          {!found && <p>Try a different topic or choose another part.</p>}
          {parts.map((part) => {
            const chaptersHere = matches.filter((ch) => ch.part.slug === part.slug);
            if (!chaptersHere.length) return null;
            return (
              <section key={part.slug} id={part.slug} className={styles.section}>
                <small>Part {num(part.number)}</small>
                <h3>{part.title}</h3>
                <p>{part.summary}</p>
                {chaptersHere.map((ch) => (
                  <details className={styles.chapter} key={ch.slug + searching + filter} open={searching || matches[0] === ch}>
                    <summary>
                      <b>{num(ch.order)}</b>
                      <span>{ch.title}</span>
                      <small>{ch.lessons.length} {ch.lessons.length === 1 ? "lesson" : "lessons"}</small>
                      <ChevronDown size={17} />
                    </summary>
                    <p>{ch.description}</p>
                    <ol>
                      {ch.lessons.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} prefetch={false}>
                            <CirclePlay size={18} /><span>{item.title}</span>
                            <small><Clock3 size={13} />{item.minutes} min</small>
                            <ChevronRight size={16} />
                          </Link>
                        </li>
                      ))}
                    </ol>
                    <Link href={home + "/" + ch.slug} className={styles.review} prefetch={false}>
                      Chapter overview &amp; quiz<ArrowRight size={15} />
                    </Link>
                  </details>
                ))}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
