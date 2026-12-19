"use client";

import { ArrowRight, Check, CircleCheck, CircleX, RotateCcw, ScanSearch, X } from "lucide-react";
import { useRef, useState } from "react";
import styles from "./knowledge-check.module.css";

type Question = {
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
};

export function KnowledgeCheck({ questions }: { questions: Question[] }) {
  const [round, setRound] = useState(questions);
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const current = round[index];
  const chosen = answers[index];
  const answered = chosen !== undefined;
  const right = chosen === current.correct;
  const chapter = questions.length > 1;
  const missed = round.filter((q, i) => answers[i] !== undefined && answers[i] !== q.correct);
  const last = index === round.length - 1;

  function advance(next?: Question[]) {
    if (next) {
      setRound(next);
      setAnswers([]);
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <section className={styles.check} aria-label={chapter ? "Chapter check" : "Quick check"}>
      <div className={styles.prompt}>
        <div className={styles.title}>
          <ScanSearch size={17} aria-hidden />{chapter ? "Chapter check" : "Quick check"}
          {chapter && <span>{index + 1} / {round.length}</span>}
        </div>
        <h2 ref={heading} tabIndex={-1} id="check-question">{current.question}</h2>
      </div>
      <div className={styles.choices} role="group" aria-labelledby="check-question">
        {current.choices.map((label, i) => {
          const correct = answered && i === current.correct;
          const wrong = chosen === i && !right;
          return (
            <button key={i} type="button" aria-disabled={answered} aria-pressed={chosen === i}
              data-result={correct ? "correct" : wrong ? "wrong" : undefined}
              onClick={() => { if (!answered) setAnswers([...answers, i]); }}>
              <b>{String.fromCharCode(65 + i)}</b>
              <span>{label}</span>
              {correct ? <Check size={18} aria-label="Correct" /> : wrong && <X size={18} aria-label="Incorrect" />}
            </button>
          );
        })}
      </div>
      <div role="status" aria-atomic="true" className={styles.feedback}>
        {answered && (
          <>
            <h3>{right ? <CircleCheck size={18} /> : <CircleX size={18} />}
              {right ? "Correct" : "The answer is " + String.fromCharCode(65 + current.correct)}
              {chapter && last && <span>Score {round.length - missed.length} / {round.length}</span>}
            </h3>
            <p>{current.explanation}</p>
          </>
        )}
      </div>
      {answered && (
        <div className={styles.actions}>
          {last ? (
            <>
              {chapter && missed.length > 0 && <button type="button" onClick={() => advance(missed)}>
                Retry missed ({missed.length})<ArrowRight size={15} /></button>}
              <button type="button" onClick={() => advance(questions)}>
                <RotateCcw size={15} />{chapter ? "Restart chapter check" : "Try again"}
              </button>
            </>
          ) : <button type="button" onClick={() => advance()}>Next question<ArrowRight size={16} /></button>}
        </div>
      )}
    </section>
  );
}
