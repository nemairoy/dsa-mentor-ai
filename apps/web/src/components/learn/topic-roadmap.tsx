"use client";

import { ArrowRight, ChevronDown, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styles from "./learn.module.css";
import "@fontsource-variable/manrope";

type Chapter = {
  slug: string;
  title: string;
  lessons: { title: string; href: string; number: number }[];
};

export function TopicRoadmap({ chapters }: { chapters: Chapter[] }) {
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/[\s-]+/);
  const searching = Boolean(query.trim());
  const matches = chapters.map(({ title, lessons, slug }, index) => ({
    title, slug, index, lessons: lessons.filter((lesson) => {
      const label = (title + " " + lesson.title + " " + lesson.href.replaceAll("-", " ")).toLowerCase();
      return terms.every((term) => label.includes(term));
    }),
  })).filter(({ lessons }) => lessons.length);
  const count = chapters.reduce((total, chapter) => total + chapter.lessons.length, 0);
  return (
    <div className={styles.catalog}>
      <header className={styles.feature}>
        <div>
          <small>{chapters.length} chapters · {count} lessons</small>
          <h1>Learn algorithms<br />one move at a time.</h1>
          <p>Watch the data change, pause at a decision and check your reasoning.</p>
          <Link href={chapters[0].lessons[0].href}>Start the first lesson<ArrowRight size={17} /></Link>
        </div>
        <div className={styles.art} aria-hidden="true">
          {[65, 102, 167, 120, 85].map((height) => <i key={height} style={{ height }} />)}
        </div>
      </header>
      <div className={styles.filters}>
        <h2>Course outline</h2>
        <label className={styles.search}>
          <Search size={18} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a chapter or lesson" aria-label="Find a chapter or lesson" />
        </label>
      </div>
      {!matches.length && <p role="status">No lessons match this search. Try a shorter term.</p>}
      {matches.map(({ title, slug, index, lessons }) => (
        <details key={slug + searching} className={styles.chapter} open={searching || index === 0}>
          <summary>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{title}</strong>
            <small>{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}</small>
            <ChevronDown size={18} />
          </summary>
          {lessons.map((item) => (
            <Link key={item.href} href={item.href} prefetch={false}>
              <span>{String(item.number).padStart(2, "0")}</span>{item.title}<ArrowRight size={16} />
            </Link>
          ))}
        </details>
      ))}
    </div>
  );
}
