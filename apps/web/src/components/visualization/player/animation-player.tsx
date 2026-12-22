"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Box, ListOrdered, ChevronLeft, ChevronRight, Maximize2, Minimize2, Minus, Pause, Play, Plus, RotateCcw, Rotate3D } from "lucide-react";
import type { Presentation } from "@/core/content/domain/content";
import type { Trace } from "@/core/visualization/trace.mjs";
import { exampleForm, type Experiment } from "@/core/visualization/experiments.mjs";
import { ExampleEditor } from "./example-editor";
import { StepPreview } from "./step-preview";
import { Scene, defaultCamera } from "../scene";
import styles from "./player.module.css";

type Props = { trace: Trace; title: string; presentation: Presentation; animationId?: string; lessonId?: string };
const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(n, high));
const speeds = [0.5, 1, 1.5, 2];

const languages = { en: "English", bn: "বাংলা", hi: "हिन्दी" };
type Language = keyof typeof languages;

export function AnimationPlayer({ trace: original, title, presentation, animationId, lessonId }: Props) {
  const [run, setRun] = useState<Experiment | null>(null);
  const [revision, setRevision] = useState(0);
  const form = exampleForm(presentation.sourceId);
  const trace = run?.trace ?? original;
  const { titles, readouts } = run ?? presentation;
  const [language, setLanguage] = useState<Language>("en");
  const [showSteps, setShowSteps] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("dsa-lesson-language");
      if (saved === "bn" || saved === "hi") {
        const frame = requestAnimationFrame(() => setLanguage(saved));
        return () => cancelAnimationFrame(frame);
      }
    } catch { /* Private browsing may disable local storage. */ }
  }, []);
  function selectLanguage(value: Language) {
    setLanguage(value);
    try { localStorage.setItem("dsa-lesson-language", value); } catch { /* Use session state. */ }
  }
  const [step, setStep] = useState(0);
  const { start: split, title: secondTitle } = presentation.variation;
  const second = !run && step >= split;
  // Fit each example to its own bounds and start a fresh scene at the case change.
  const example = useMemo(() => run?.trace ?? {
    ...original,
    frames: second ? original.frames.slice(split) : original.frames.slice(0, split),
  }, [run, original, second, split]);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [camera, setCamera] = useState(defaultCamera);
  const [expanded, setExpanded] = useState(false);
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const panel = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const start = useRef(0);
  const events = useRef(new Set<string>());
  const last = trace.frames.length - 1;
  const current = trace.frames[step];

  useEffect(() => {
    if (!animationId || run) return;
    if (!start.current) start.current = performance.now();
    const event = step === last ? "completed" : playing ? "played" : "opened";
    if (events.current.has(event)) return;
    events.current.add(event);
    void fetch("/api/visualizations/usage", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ animationId, lessonId, event, durationSeconds: Math.round((performance.now() - start.current) / 1000) }),
    }).catch(() => undefined);
  }, [animationId, lessonId, playing, step, last, run]);

  useEffect(() => {
    if (!playing || step === last) return;
    const delay = Math.max(4400, 1300 + current.explanation.split(/\s+/).length * 345) / speed;
    const timer = window.setTimeout(() => {
      if (step + 1 === last) setPlaying(false);
      setStep(step + 1);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [current, last, playing, speed, step]);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
      if (event.key !== "Tab" || !panel.current) return;
      const controls = Array.from(panel.current.querySelectorAll<HTMLElement>("button:enabled, select, input, summary"))
        .filter((control) => control.getClientRects().length);
      if (event.shiftKey && (document.activeElement === controls[0] || document.activeElement === panel.current)) {
        event.preventDefault();
        controls.at(-1)?.focus();
      } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
        event.preventDefault();
        controls[0]?.focus();
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onEscape);
    };
  }, [expanded]);

  useEffect(() => {
    if (!showSteps || !list.current) return;
    const container = list.current;
    const selected = container.querySelector<HTMLElement>('[aria-current="step"]');
    if (selected) container.scrollTop = selected.offsetTop - (container.clientHeight - selected.offsetHeight) / 2;
  }, [showSteps, step]);

  function seek(index: number) {
    setPlaying(false);
    setStep(clamp(index, 0, last));
  }
  function applyExample(next: Experiment | null) {
    setRun(next);
    setRevision((n) => n + 1);
    setCamera(defaultCamera);
    setPlaying(false);
    setShowSteps(false);
    setStep(0);
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollTo(0, 0);
  }
  function toggle() {
    if (step === last) setStep(0);
    setPlaying(!playing);
  }
  function zoom(delta: number) {
    setCamera((prev) => ({ ...prev, zoom: clamp(prev.zoom + delta, 0.7, 1.5) }));
  }
  const links = current.edges.map(([a, b, weight]) =>
    current.nodes[a].label + (trace.directed ? " to " : " and ") + current.nodes[b].label
      + (weight !== undefined ? " weight " + weight : ""),
  );
  const state = current.nodes.map((n,i) => `${i + trace.indexBase}: ${n.label} (${n.state})`).join(", ");
  const marker = (value: number) => String(value).padStart(2, "0");
  const playLabel = playing ? "Pause" : step === last ? "Replay" : "Play";
  return (
    <>
    <div className={styles.overview}>
      <div className={styles.heading}>
        <h1>{title}</h1>
        <div className={styles.languages} role="group" aria-label="Description language">
          {(Object.keys(languages) as Language[]).map((key) => (
            <button type="button" key={key} lang={key} aria-pressed={language === key}
              onClick={() => selectLanguage(key)}>{languages[key]}</button>
          ))}
        </div>
      </div>
      <p key={language} lang={language} aria-live="polite">{presentation[language]}</p>
    </div>
    <section ref={panel} id="visualization" className={styles.player} data-expanded={expanded} role={expanded ? "dialog" : "region"} aria-modal={expanded || undefined}
      aria-label={title + " interactive 3D walkthrough"} tabIndex={0}
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).matches("input, select")) return;
        if (event.key === " " && event.target !== event.currentTarget) return;
        if (event.key === "ArrowLeft") seek(step - 1);
        else if (event.key === "ArrowRight") seek(step + 1);
        else if (event.key === "Home") seek(0);
        else if (event.key === "End") seek(last);
        else if (event.key === " ") toggle();
        else return;
        event.preventDefault();
      }}>
      <div className={styles.stage}>
        <div className={styles.top}>
          {run ? <span className={styles.badge}><Box size={17} />Your input</span> :
            <div role="group" aria-label="Worked examples" className={styles.examples}>
              <button type="button" aria-pressed={!second} onClick={() => seek(0)}>
                <b>1</b>Walkthrough
              </button>
              <button type="button" aria-pressed={second} onClick={() => seek(split)}>
                <b>2</b>{secondTitle}
              </button>
            </div>}
          {form && <ExampleEditor sourceId={presentation.sourceId} topic={presentation.topic}
            form={form} custom={!!run} pause={() => setPlaying(false)} apply={applyExample} />}
          <div className={styles.tools}>
            <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => zoom(-0.1)}><Minus size={16} /></button>
            <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => zoom(0.1)}><Plus size={16} /></button>
            <button type="button" aria-label="Reset view" title="Reset view" onClick={() => setCamera(defaultCamera)}><RotateCcw size={15} /></button>
            <button type="button" aria-label={expanded ? "Exit large view" : "Expand view"} aria-pressed={expanded}
              onClick={() => setExpanded(!expanded)}>{expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}</button>
          </div>
        </div>
        <div className={styles.slide}>
          <div className={styles.caption} role="status" aria-atomic="true">
            <div className={styles.counter}>
              <span>Step {marker(step+1)}</span>
              <span aria-hidden="true" className={styles.segments}>
                {last < 9 ? trace.frames.map((_, i) => <i key={i} data-filled={i <= step} data-boundary={!run && i === split} />) :
                  <b style={{ width: ((step + 1) / (last + 1)) * 100 + "%" }} />}
              </span>
              <span>of {marker(last+1)}</span>
            </div>
            <div className={styles.lines} key={revision}>
              {trace.frames.map((frame, index) => (
                <div key={index} aria-hidden={step !== index} className={styles.reveal}>
                  <h2>{titles[index]}</h2>
                  <p>{frame.explanation}</p>
                  <span className={styles.readout}>{readouts[index]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.viewport} role="img" data-example={run ? "custom" : second ? "second" : "first"} aria-label={links.length ? state + ". Connections " + links.join(", ") : state}
          onPointerDown={(e) => {
            if (!e.isPrimary) return;
            drag.current = { x: e.clientX, y: e.clientY, yaw: camera.yaw, pitch: camera.pitch };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const origin = drag.current;
            if (!origin || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const yaw = clamp(origin.yaw + (e.clientX - origin.x) / 180, -0.72, 0.72);
            const pitch = clamp(origin.pitch + (e.clientY - origin.y) / 220, 0.14, 0.83);
            setCamera((prev) => ({ ...prev, yaw, pitch }));
          }}
          onLostPointerCapture={() => { drag.current = null; }}>
            <Scene trace={example} step={second ? step - split : step} camera={camera} />
          </div>
        </div>
        <div className={styles.legend}>
          <span><i />In focus</span><span><i />Confirmed</span><span><i />Excluded</span>
          <span><Rotate3D size={14} />Drag to rotate</span>
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" disabled={!step} aria-label="Previous step" onClick={() => seek(step - 1)}><ChevronLeft size={20} /></button>
        <button type="button" className={styles.play} onClick={toggle} aria-label={playLabel}>
          {playing ? <Pause size={15} fill="currentColor" /> : step === last ? <RotateCcw size={16} /> : <Play size={15} fill="currentColor" />}
          {playLabel}
        </button>
        <button type="button" disabled={step === last} aria-label="Next step" onClick={() => seek(step + 1)}><ChevronRight size={19} /></button>
        <span className={styles.fraction}>{marker(step + 1)} / {marker(last + 1)}</span>
        <input aria-label="Walkthrough timeline" style={{ "--progress": (step / last) * 100 + "%" } as React.CSSProperties} type="range" min={0} max={last} value={step}
          aria-valuetext={`Step ${step+1} of ${last+1}`} onChange={(e) => seek(Number(e.target.value))} />
        <button type="button" aria-label="Restart walkthrough" title="Restart" onClick={() => seek(0)}><RotateCcw size={16} /></button>
        <select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
          {speeds.map((s) => <option key={s} value={s}>{s}×</option>)}
        </select>
        <button type="button" className={styles.list} aria-expanded={showSteps} aria-controls="slide-list"
          aria-label="All steps" onClick={() => setShowSteps(!showSteps)}><ListOrdered size={18} /><span>All steps</span></button>
      </div>
      <ol ref={list} className={styles.steps} id="slide-list" hidden={!showSteps}>
        {trace.frames.map((frame, i) => (
          <li key={i}>
            {!run && (i === 0 || i === split) &&
              <h3>{i === 0 ? "01 · Walkthrough" : "02 · " + secondTitle}</h3>}
            <button type="button" aria-current={step === i ? "step" : undefined} onClick={() => seek(i)}>
              <b>{marker(i+1)}</b>
              {showSteps && <StepPreview layout={trace.layout} frame={frame} />}
              <span><strong>{titles[i]}</strong>{frame.explanation}
                <code>{readouts[i]}</code></span>
            </button>
          </li>
        ))}
      </ol>
    </section>
    </>
  );
}
