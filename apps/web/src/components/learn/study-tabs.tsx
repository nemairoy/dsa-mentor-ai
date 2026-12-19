"use client";

import { useState, type ReactNode } from "react";
import { BookOpen, Bot, Code2, NotebookPen, PencilLine } from "lucide-react";
import styles from "./learn.module.css";

const tools = {
  overview: ["Study guide", BookOpen],
  code: ["Python", Code2],
  practice: ["Practice", PencilLine],
  tutor: ["AI tutor", Bot],
  notes: ["My notes", NotebookPen],
} as const;
type Tool = keyof typeof tools;

export function StudyTabs({ panels }: { panels: Partial<Record<Tool, ReactNode>> }) {
  const [active, setActive] = useState<Tool>("overview");
  const keys = (Object.keys(tools) as Tool[]).filter((key) => panels[key]);
  return (
    <section className={styles.study} aria-label="Lesson resources">
      <div className={styles.tabs} role="group" aria-label="Study tools">
        {keys.map((key) => {
          const [title, Icon] = tools[key];
          return (
            <button key={key} type="button" aria-pressed={active === key}
              aria-controls={"panel-" + key} onClick={() => setActive(key)}>
              <Icon size={17} aria-hidden />{title}
            </button>
          );
        })}
      </div>
      {keys.map((key) => (
        <div key={key} className={styles.panel} id={"panel-" + key} hidden={active !== key}>
          {panels[key]}
        </div>
      ))}
    </section>
  );
}
