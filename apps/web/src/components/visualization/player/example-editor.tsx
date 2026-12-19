"use client";

import { useRef, useState } from "react";
import { ArrowRight, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { simulate, type Experiment, type ExampleForm } from "@/core/visualization/experiments.mjs";
import styles from "./player.module.css";

type Props = {
  sourceId: string;
  topic: string;
  form: ExampleForm;
  custom: boolean;
  pause: () => void;
  apply: (run: Experiment | null) => void;
};

export function ExampleEditor({ sourceId, topic, form, custom, pause, apply }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [last, setLast] = useState(form.values);
  const [draft, setDraft] = useState(form.values);
  const [error, setError] = useState("");

  function edit() {
    pause();
    setError("");
    setDraft(last);
    dialog.current?.showModal();
    dialog.current?.querySelector("input")?.select();
  }

  return (
    <div className={styles.experiment}>
      <button type="button" onClick={edit} aria-haspopup="dialog">
        <SlidersHorizontal size={15} />{custom ? "Edit input" : "Try your input"}
      </button>
      {custom && <button type="button" onClick={() => apply(null)}><RotateCcw size={14} />Lesson example</button>}
      <dialog ref={dialog} className={styles.editor} aria-labelledby="example-title"
        onKeyDown={(e) => e.stopPropagation()}>
        <form onSubmit={(event) => {
          event.preventDefault();
          const result = simulate(sourceId, draft);
          if ("error" in result) return setError(result.error);
          setLast(draft);
          dialog.current?.close();
          apply(result);
        }}>
          <div className={styles.dialogTitle}>
            <h2 id="example-title">Try {topic}</h2>
            <button type="button" aria-label="Close editor" onClick={() => dialog.current?.close()}><X size={19} /></button>
          </div>
          <p id="input-help">{form.hint}</p>
          <div className={styles.fields}>
            {form.labels.map((label, i) => (
              <label key={label}>{label}
                <input type="text" value={draft[i]} maxLength={60} autoComplete="off" spellCheck={false}
                  aria-describedby="input-help input-error" onChange={(event) => {
                    setDraft(draft.map((v, j) => i === j ? event.target.value : v));
                    setError("");
                  }} />
              </label>
            ))}
          </div>
          <p id="input-error" role="alert">{error}</p>
          <div className={styles.submit}>
            <button type="button" onClick={() => { setDraft(form.values); setError(""); }}>Use sample</button>
            <button type="submit">Build walkthrough <ArrowRight size={16} /></button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
