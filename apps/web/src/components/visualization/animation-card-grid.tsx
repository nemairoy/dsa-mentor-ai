"use client";

import Link from "next/link";
import { Box, ArrowUpRight, Search } from "lucide-react";
import { useState } from "react";
import type { AnimationRegistryEntry } from "@/core/visualization/registry/animation-registry";

export function AnimationCardGrid({ animations }: { animations: AnimationRegistryEntry[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const topics = [...new Set(animations.map((entry) => entry.category))];
  const matches = animations.filter((entry) => (!category || entry.category === category)
    && query.trim().toLowerCase().split(/\s+/).every((term) => [entry.title, entry.category, entry.id].join(" ").toLowerCase().includes(term)));
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm">
          <Search size={17} className="shrink-0 text-muted-foreground" />
          <input className="w-full min-w-0" value={query} onChange={(e) => setQuery(e.target.value)}
            aria-label="Search walkthroughs" placeholder="Try binary search or BFS" />
        </label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="max-w-full rounded-xl border border-border bg-card px-3 py-3 text-sm" aria-label="Filter by topic">
          <option value="">All topics</option>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </div>
      <p role="status" className="text-sm text-muted-foreground">{matches.length} walkthroughs</p>
      {!matches.length && <button className="text-sm font-semibold text-primary" onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</button>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {matches.map((item) => (
          <Link key={item.id} href={`/visualizations/${item.id}`} prefetch={false}
            className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-primary">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary"><Box size={17} />{item.category}
              <ArrowUpRight size={16} className="ml-auto" />
            </div>
            <h2 className="mt-4 font-bold">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
