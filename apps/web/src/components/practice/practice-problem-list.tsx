"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Circle, Search, Shuffle, Trophy } from "lucide-react";
import type { PracticeProblem } from "@/core/intelligence/domain/intelligence";

type Item = Pick<
  PracticeProblem,
  "id" | "title" | "chapterSlug" | "lessonSlug" | "topic" | "subtopic" | "difficulty" | "solved"
>;
type Query = Partial<
  Record<"chapterSlug" | "lessonSlug" | "difficulty" | "status" | "q" | "sort" | "page", string>
>;
const colors = {
  Easy: "text-emerald-700 bg-emerald-500/10 dark:text-emerald-300",
  Medium: "text-amber-800 bg-amber-500/10 dark:text-amber-300",
  Hard: "text-rose-700 bg-rose-500/10 dark:text-rose-300",
  Professional: "text-violet-700 bg-violet-500/10 dark:text-violet-300",
};
const levels = Object.keys(colors) as Item["difficulty"][];
const control = "min-h-10 min-w-0 rounded-lg border border-border bg-background px-3 text-sm";
const pageSize = 15;

export function PracticeProblemList({
  items,
  initial,
  archive,
}: {
  items: Item[];
  initial: Query;
  archive: boolean;
}) {
  const router = useRouter();
  const [filters, setFilters] = useState<Query>(initial);
  const { chapterSlug, lessonSlug, difficulty, status, sort, q } = filters;
  const chapters = new Map(items.map((item) => [item.chapterSlug, item.topic]));
  const topics = items.filter((p) => !chapterSlug || p.chapterSlug === chapterSlug);
  const lessons = new Map(topics.map((item) => [item.lessonSlug, item.subtopic]));
  const term = String(q ?? "")
    .toLowerCase()
    .trim();
  const matches = topics.filter(
    (p) =>
      (!lessonSlug || p.lessonSlug === lessonSlug) &&
      (!status || (status === "solved" ? p.solved : !p.solved)) &&
      (p.title + " " + p.topic + " " + p.subtopic).toLowerCase().includes(term),
  );
  const visible = matches.filter((p) => !difficulty || p.difficulty === difficulty);
  if (sort === "alpha") visible.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "topic") visible.sort((a, b) => a.topic.localeCompare(b.topic));
  if (sort === "desc") visible.sort((a, b) => levels.indexOf(b.difficulty) - levels.indexOf(a.difficulty));
  const pages = Math.max(1, Math.ceil(visible.length / pageSize));
  const page = Math.max(1, Math.min(pages, Math.floor(Number(filters.page)) || 1));
  const solved = items.filter((p) => p.solved).length;
  const offset = (page - 1) * pageSize;

  function set(patch: Query, reset = false) {
    const next = { ...(reset ? {} : filters), page: undefined, ...patch };
    const params = new URLSearchParams();
    if (archive) params.set("archive", "1");
    for (const [key, value] of Object.entries(next))
      if (value && typeof value === "string") params.set(key, value);
    window.history.replaceState(null, "", "/practice" + (params.size ? "?" + params : ""));
    setFilters(next);
    if (patch.page) document.getElementById("problems")?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="min-w-0 space-y-4">
      <header className="relative flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top_right,#16596a,#12284a_48%,#091529)] p-5 text-white sm:p-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-200">
            {chapters.size} chapters · {items.length} problems
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            {archive ? "Practice archive" : "Coding practice"}
          </h1>
          <p className="mt-2 text-sm text-slate-200">
            {archive
              ? "Revisit previous problems and saved attempts."
              : "Build fluency from basic loops to graph algorithms and dynamic programming."}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link
              className="inline-flex items-center gap-2 rounded-lg bg-teal-300 px-4 py-2 text-slate-950 hover:bg-teal-200"
              href="/marathon"
            >
              Coding Marathon <ArrowRight size={16} />
            </Link>
            <Link
              className="text-teal-100 underline-offset-4 hover:underline"
              href={archive ? "/practice" : "/practice?archive=1"}
            >
              {archive ? "Current collection" : "Previous problems"}
            </Link>
          </div>
        </div>
        <div className="w-full rounded-xl border border-white/15 bg-white/5 p-4 sm:w-52">
          <div className="flex items-center gap-2 text-xs text-teal-200">
            <Trophy size={16} /> Problems solved
          </div>
          <p className="my-2 font-mono text-2xl font-semibold">
            {solved} <span className="text-sm text-slate-300">/ {items.length}</span>
          </p>
          <progress
            className="block h-2 w-full overflow-hidden rounded-full accent-teal-400"
            aria-label="Solved"
            value={solved}
            max={items.length || 1}
          />
        </div>
      </header>
      <section
        id="problems"
        className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
      >
        <div className="space-y-3 border-b border-border p-3 sm:p-4">
          <div className="flex flex-wrap items-center gap-2">
            {["", ...levels]
              .filter((level) => !(archive && level === "Professional"))
              .map((level) => (
                <button
                  type="button"
                  key={level}
                  aria-pressed={(difficulty || "") === level}
                  onClick={() => set({ difficulty: level })}
                  className="rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted aria-pressed:border-emerald-600 aria-pressed:bg-emerald-500/10 aria-pressed:text-emerald-800 dark:aria-pressed:text-emerald-200"
                >
                  {level || "All levels"}{" "}
                  <span className="ml-1 tabular-nums opacity-70">
                    {level ? matches.filter((p) => p.difficulty === level).length : matches.length}
                  </span>
                </button>
              ))}
          </div>
          <div className="grid min-w-0 gap-2 sm:grid-cols-2 xl:grid-cols-[2fr_1.3fr_1.3fr_1fr_1.1fr]">
            <label className="relative">
              <Search size={16} className="absolute top-3 left-3 text-muted-foreground" />
              <input
                type="search"
                placeholder="Find a problem or topic"
                aria-label="Find a problem or topic"
                className={control + " w-full pl-9"}
                value={q ?? ""}
                onChange={(e) => set({ q: e.target.value })}
              />
            </label>
            <select
              aria-label="Chapter"
              className={control}
              value={chapterSlug ?? ""}
              onChange={(e) => set({ chapterSlug: e.target.value, lessonSlug: "" })}
            >
              <option value="">All chapters</option>
              {[...chapters]
                .sort((a, b) => a[1].localeCompare(b[1]))
                .map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
            </select>
            <select
              aria-label="Lesson"
              className={control}
              disabled={!chapterSlug}
              value={lessonSlug ?? ""}
              onChange={(e) => set({ lessonSlug: e.target.value })}
            >
              <option value="">All lessons</option>
              {chapterSlug &&
                [...lessons].map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
            </select>
            <select
              aria-label="Status"
              className={control}
              value={status ?? ""}
              onChange={(e) => set({ status: e.target.value })}
            >
              <option value="">All statuses</option>
              <option value="unsolved">Unsolved</option>
              <option value="solved">Solved</option>
            </select>
            <select
              aria-label="Sort"
              className={control}
              value={sort ?? ""}
              onChange={(e) => set({ sort: e.target.value })}
            >
              <option value="">Easiest first</option>
              <option value="desc">Hardest first</option>
              <option value="topic">By chapter</option>
              <option value="alpha">Title A–Z</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted-foreground">
            <span role="status">{visible.length} problems</span>
            <button type="button" className="underline underline-offset-2" onClick={() => set({}, true)}>
              Clear filters
            </button>
            <button
              type="button"
              disabled={!visible.length}
              className="ml-auto inline-flex items-center gap-2 rounded-md p-1 text-foreground hover:bg-muted disabled:opacity-50"
              onClick={() =>
                router.push("/practice/" + visible[Math.floor(Math.random() * visible.length)].id)
              }
            >
              <Shuffle size={14} /> Pick for me
            </button>
          </div>
        </div>
        {!visible.length && (
          <p className="p-8 text-center text-sm text-muted-foreground">
            No matching problems. Clear the filters or choose another topic.
          </p>
        )}
        {visible.slice(offset, offset + pageSize).map((p) => (
          <Link
            key={p.id}
            prefetch={false}
            className="flex items-center gap-2 border-b border-border px-3 py-3 transition-colors hover:bg-muted/60 sm:gap-4 sm:px-5"
            href={"/practice/" + p.id}
          >
            {p.solved ? (
              <CheckCircle2 aria-label="Solved" size={18} className="shrink-0 text-emerald-500" />
            ) : (
              <Circle aria-label="Unsolved" size={17} className="shrink-0 text-muted-foreground/50" />
            )}
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold">{p.title}</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {p.topic} · {p.subtopic}
              </p>
            </div>
            <span className={"rounded-md px-2 py-1 text-[11px] font-semibold " + colors[p.difficulty]}>
              {p.difficulty}
            </span>
            <ChevronRight className="hidden text-muted-foreground sm:inline" size={16} />
          </Link>
        ))}
        {pages > 1 && (
          <nav
            aria-label="Problem pages"
            className="flex items-center justify-center gap-4 p-3 text-xs font-semibold"
          >
            <button
              type="button"
              disabled={page === 1}
              className="rounded-lg border border-border p-2 disabled:opacity-40"
              onClick={() => set({ page: String(page - 1) })}
            >
              Previous
            </button>
            {page} / {pages}
            <button
              type="button"
              disabled={page === pages}
              className="rounded-lg border border-border p-2 disabled:opacity-40"
              onClick={() => set({ page: String(page + 1) })}
            >
              Next
            </button>
          </nav>
        )}
      </section>
    </div>
  );
}
