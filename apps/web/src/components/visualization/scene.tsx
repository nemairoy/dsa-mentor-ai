"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { Block, Trace } from "@/core/visualization/trace.mjs";

type Point = [number, number, number];
type Solid = Block & { position: Point; height: number; index: number; previousState?: Block["state"]; progress?: number };
type Camera = { yaw: number; pitch: number; zoom: number };

export const defaultCamera: Camera = { yaw: -0.245, pitch: 0.39, zoom: 1 };
const palette = {
  idle: ["#9fbbff", "#537adc", "#243f89", "#dbeafe"],
  focus: ["#fff0ab", "#ffbd58", "#f58d2b", "#ffe3a5"],
  done: ["#93ffdf", "#48e0bd", "#12a78d", "#8fffe2"],
  muted: ["#415476", "#273a57", "#1a2a42", "#91a7c6"],
};

// Coordinates are in world space. A common scale across frames keeps stationary
// elements still when an item is inserted, removed, or lifted.
function positions(trace: Trace, step: number, max: number, peak: number): Solid[] {
  const { layout } = trace;
  const frame = trace.frames[step];
  return frame.nodes.map((node, i) => {
    let x = (i - (max - 1) / 2) * (layout === "chain" ? 1.62 : 1.24);
    let y = 0;
    let z = 0;
    let height = 0.85;
    if (layout === "bars") height = 0.48 + Math.max(0, Number(node.label) || 0) * 2.45 / peak;
    if (layout === "stack") {
      x = 0;
      y = i * 1.03;
    }
    if (layout === "grid") {
      const side = Math.ceil(Math.sqrt(max));
      x = (i % side - (side - 1) / 2) * 1.37;
      z = (Math.floor(i / side) - (side - 1) / 2) * 1.65;
      height = 0.32;
    }
    if (layout === "tree") {
      const depth = Math.floor(Math.log2(i + 1));
      x = ((i + 1) / (2 ** depth) - 1) * 6 - 3 + 3 / (2 ** depth);
      y = (Math.floor(Math.log2(max)) - depth) * 1.55;
      z = depth * 0.48;
      height = 0.74;
    }
    if (layout === "graph") {
      const angle = (i / frame.nodes.length) * 2 * Math.PI;
      x = -Math.cos(angle) * 3.25;
      y = (1 + Math.sin(angle)) * 1.25;
      z = -Math.sin(angle) * 1.1;
    }
    if (node.state === "focus" && !["stack", "tree", "grid", "graph"].includes(layout)) y += 0.23;
    return { ...node, position: [x, y, z], height, index: i };
  });
}

function interpolate(from: Solid[], to: Solid[], t: number) {
  const used = new Set<number>();
  return to.map((block, i) => {
    if (t === 1) return block;
    const oldIndex = from[i]?.label === block.label && !used.has(i)
      ? i : from.findIndex((b, j) => !used.has(j) && b.label === block.label);
    const prior = from[oldIndex] ?? (to.length === from.length ? from[i] : undefined);
    if (!prior) {
      const [x, y, z] = block.position;
      return { ...block, position: [x, y + (1 - t) * 0.65, z] as Point };
    }
    if (oldIndex >= 0) used.add(oldIndex);
    const position = block.position.map((v, k) => prior.position[k] + (v - prior.position[k]) * t) as Point;
    if (oldIndex >= 0 && i !== oldIndex) {
      position[1] += Math.sin(Math.PI * t) * (i > oldIndex ? 0.7 : 0.14);
      position[2] += Math.sin(Math.PI * t) * (i > oldIndex ? -0.6 : 0.6);
    }
    if (block.state === "focus" || block.state === "done") {
      position[1] += Math.sin(t * Math.PI) * 0.12;
    }
    return { ...block, position, previousState: prior.state, progress: t, height: prior.height + (block.height - prior.height) * t };
  });
}

function vertices({ position: [x, y, z], height }: Solid): Point[] {
  return [0, height].flatMap((h) =>
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]): Point => [x + a * 0.5, y + h, z + b * 0.5]),
  );
}

const motionQuery = "(prefers-reduced-motion: reduce)";
function watchMotionPreference(update: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

export type SceneModel = {
  blocks: Solid[];
  pitch: number;
  yaw: number;
  scale: number;
  centerX: number;
  centerY: number;
  viewWidth: number;
  round: boolean;
};

type Renderer = ReturnType<typeof import("./solid-renderer").createRenderer>;

function SolidLayer({ model }: { model: SceneModel }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<Renderer | null>(null);
  const latest = useRef(model);
  useLayoutEffect(() => {
    latest.current = model;
    renderer.current?.draw(model);
  }, [model]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const surface = element.parentElement!;
    let disposed = false;
    const fallback = () => { delete surface.dataset.webgl; };
    function paint() {
      if (!renderer.current || disposed) return;
      renderer.current.draw(latest.current);
      surface.dataset.webgl = "true";
    }
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(paint);
    const context = element.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) return;
    function lost(event: Event) {
      event.preventDefault();
      fallback();
    }
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", paint);
    void import("./solid-renderer").then(({ createRenderer }) => {
      if (disposed) return;
      renderer.current = createRenderer(element, context);
      observer.observe(element);
      paint();
    }).catch(fallback);
    return () => {
      disposed = true;
      observer.disconnect();
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", paint);
      renderer.current?.dispose();
      renderer.current = null;
      fallback();
    };
  }, []);
  return <canvas aria-hidden="true" ref={canvas} />;
}

export function Scene({ trace, step, camera }: { trace: Trace; step: number; camera: Camera }) {
  const id = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const [viewWidth, setViewWidth] = useState(840);
  useEffect(() => {
    const element = svg.current;
    if (!element || !window.ResizeObserver) return;
    // Fit a taller viewing area on phones, including the expanded portrait view.
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (height) setViewWidth(Math.min(840, Math.max(320, Math.round(350 * width / height))));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const reduced = useSyncExternalStore(watchMotionPreference, () => window.matchMedia(motionQuery).matches, () => false);
  const previous = useRef({ trace, step });
  const [motion, setMotion] = useState({ trace, from: step, to: step, t: 1 });
  useEffect(() => {
    // Reuse the WebGL context on edits, but never interpolate across two different inputs.
    const { trace: prior, step: from } = previous.current;
    previous.current = { trace, step };
    if (prior === trace && from === step && !reduced) return;
    if (prior !== trace || reduced) {
      const settle = requestAnimationFrame(() => setMotion({ trace, from: step, to: step, t: 1 }));
      return () => cancelAnimationFrame(settle);
    }
    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - start) / 720));
      setMotion({ trace, from, to: step, t: t * t * (3 - 2 * t) });
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [step, reduced, trace]);
  const { layout } = trace;
  const grid = layout === "grid";
  const round = layout === "graph" || layout === "tree";
  const pitch = (grid ? 0.96 : camera.pitch) + (grid ? (camera.pitch - defaultCamera.pitch) * 0.55 : 0);
  const sin = Math.sin(camera.yaw), cos = Math.cos(camera.yaw);
  const sp = Math.sin(pitch), cp = Math.cos(pitch);
  const depth = ([x, y, z]: Point) => (z * cos - x * sin) * cp + y * sp;
  const project = useCallback(([x, y, z]: Point) =>
    [x * cos + z * sin, (z * cos - x * sin) * sp - y * cp], [cos, sin, sp, cp]);
  // Scene geometry stays fixed while the camera moves or a swap animates.
  const { scenes, corners } = useMemo(() => {
    const max = Math.max(...trace.frames.map((f) => f.nodes.length));
    const peak = trace.layout === "bars" ? Math.max(1, ...trace.frames.flatMap((f) => f.nodes.map((n) => Number(n.label) || 0))) : 1;
    const scenes = trace.frames.map((_, i) => positions(trace, i, max, peak));
    return { scenes, corners: scenes.flat().flatMap(vertices) };
  }, [trace]);
  const { left, top, w, h } = useMemo(() => {
    const bounds = corners.map(project);
    const xs = bounds.map((p) => p[0]), ys = bounds.map((p) => p[1]);
    const left = Math.min(...xs), top = Math.min(...ys);
    return { left, top, w: Math.max(...xs) - left, h: Math.max(...ys) - top };
  }, [corners, project]);
  const scale = Math.min(125, viewWidth * 0.88 / w, (round ? 272 : 240) / h) * camera.zoom;
  function screen(point: Point) {
    const [x, y] = project(point);
    return [420 + (x - left - w / 2) * scale, 163 + (y - top - h / 2) * scale];
  }
  const blocks = reduced || motion.trace !== trace ? scenes[step] : motion.to !== step
    ? interpolate(scenes[motion.to], scenes[step], 0)
    : interpolate(scenes[motion.from], scenes[step], motion.t);
  const viewBox = [420 - viewWidth / 2, 0, viewWidth, 350].join(" ");
  const model = { blocks, pitch, yaw: camera.yaw, scale, centerX: left + w / 2, centerY: top + h / 2, viewWidth, round };
  const faces = [[4, 5, 6, 7], [3, 2, 6, 7], sin <= 0 ? [1, 2, 6, 5] : [0, 3, 7, 4]];
  const center = (b: Solid): Point => [b.position[0], b.position[1] + b.height / 2, b.position[2]];
  const indexed = ["row", "bars"].includes(layout);
  return (
    <>
    <svg ref={svg} aria-hidden="true" viewBox={viewBox} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id={id + "shadow"}><stop stopColor="#020713" stopOpacity=".9" /><stop offset="1" stopColor="#020713" stopOpacity="0" /></radialGradient>
        <radialGradient id={id + "fade"}><stop stopColor="white" /><stop offset="1" stopColor="white" stopOpacity="0" /></radialGradient>
        <mask id={id + "mask"}><rect width="840" height="350" fill={`url(#${id}fade)`} /></mask>
        {Object.entries(palette).map(([key, colors]) => (
          <linearGradient key={key} id={id + key} x1="0" y1="0" x2=".2" y2="1">
            <stop stopColor={colors[1]} /><stop offset="1" stopColor={colors[2]} />
          </linearGradient>
        ))}
        <marker id={id + "arrow"} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10Z" fill="#92b8de" />
        </marker>
      </defs>
      <g mask={`url(#${id}mask)`} stroke="#739ed4" strokeOpacity=".21" strokeWidth="1">
        {Array.from({ length: 41 }, (_, i) => (i - 20) * 0.66).map((k) => (
          <path key={k} d={`M${screen([k,0,-16])} L${screen([k,0,16])} M${screen([-16,0,k])} L${screen([16,0,k])}`} />
        ))}
      </g>
      {blocks.map((b) => {
        const [x, y] = screen([b.position[0], 0, b.position[2]]);
        return <ellipse key={b.index} cx={x} cy={y} rx={scale * 0.95} ry={scale * 0.73 * sp} fill={`url(#${id}shadow)`} />;
      })}
      {blocks.map((b) => {
        if (b.state !== "focus" && b.state !== "done") return null;
        return (
          <radialGradient key={b.index} id={id + "light" + b.index}>
            <stop stopColor={palette[b.state][1]} stopOpacity=".54" />
            <stop offset="1" stopColor={palette[b.state][1]} stopOpacity="0" />
          </radialGradient>
        );
      })}
      {blocks.filter((b) => b.state === "focus" || b.state === "done").map((b) => {
        const [x, y] = screen(center(b));
        return <circle key={b.index} cx={x} cy={y} r={scale * 1.16} fill={"url(#" + id + "light" + b.index + ")"} />;
      })}
      {trace.frames[step].edges.map(([a,b,weight]) => {
        const [x,y] = screen(center(blocks[a]));
        const [u,v] = screen(center(blocks[b]));
        const length = Math.max(1, Math.hypot(x-u, y-v));
        const inset = Math.min(0.48, scale * 0.605 / length);
        const reverse = trace.directed && trace.frames[step].edges.find(([i,j]) => i === b && j === a);
        // Opposite arcs with different costs need two distinct arrowheads and labels.
        const offset = reverse && reverse[2] !== weight ? Math.min(22, scale * 0.26) : 0;
        const bothWays = reverse && !offset;
        if (bothWays && a > b) return null;
        const start = bothWays ? [x+(u-x)*inset, y+(v-y)*inset] : [x,y];
        const curve = layout === "chain" && Math.abs(a-b) > 1;
        const path = curve ? `M${x} ${y} Q${(x+u)/2} ${Math.min(y,v)-130} ${u} ${v-scale*0.65}`
          : `M${start} L${u+(x-u)*inset} ${v+(y-v)*inset}`;
        const arrow = "url(#" + id + "arrow)";
        const fraction = Math.abs(a-b) === 2 ? 0.36 : 0.5;
        return (
          <g key={a + "-" + b} transform={"translate(" + ((y-v)*offset/length) + " " + ((u-x)*offset/length) + ")"}>
            <path d={path} fill="none" stroke={blocks[b].state === "done" ? "#56e4c1" : "#92b8de"}
              strokeWidth={Math.max(3, scale * 0.052)} strokeLinecap="round"
              markerStart={bothWays ? arrow : undefined} markerEnd={trace.directed ? arrow : undefined} />
            {(blocks[b].state === "focus" || blocks[b].state === "done") && (
              <path key={step} data-travel="" d={path} fill="none" pathLength={1} strokeWidth={Math.max(3, scale * 0.055)}
                stroke={blocks[b].state === "focus" ? "#ffca7e" : "#6bffe3"} strokeLinecap="round" />
            )}
            {weight !== undefined && (
              <g transform={"translate(" + (x+(u-x)*fraction) + " " + (y+(v-y)*fraction) + ")"}>
                <rect x="-17" y="-14" width="34" height="28" rx="9" fill="#09172c" stroke="#8aabcc" />
                <text fill="white" textAnchor="middle" dominantBaseline="central" fontSize="20" fontWeight="600">{weight}</text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
    <SolidLayer model={model} />
    <svg aria-hidden="true" viewBox={viewBox} width="100%" height="100%">
      <defs>
        {Object.entries(palette).map(([key, colors]) => (
          <radialGradient key={key} id={id + key + "orb"} cx="30%" cy="18%" r="83%">
            <stop stopColor={colors[0]} /><stop offset=".46" stopColor={colors[1]} /><stop offset="1" stopColor={colors[2]} />
          </radialGradient>
        ))}
      </defs>
      {[...blocks].sort((a,b) => depth(center(a))-depth(center(b))).map((b) => {
        const color = palette[b.state];
        const pts = vertices(b).map(screen);
        const [x,y,z] = b.position;
        const [tx, ty] = screen(round ? center(b) : grid ? [x, y+b.height, z] : [x, y+b.height * 0.5, z+0.5]);
        const [ix, iy] = screen([x, 0, z+0.7]);
        const font = Math.min(37, Math.max(14, scale * Math.min(grid ? 0.66 : 0.44, 1.33 / b.label.length)));
        const accent = b.state === "focus" || b.state === "done";
        const edgeY = Math.min(...pts.map((point) => point[1]));
        const showPointer = b.state === "focus" && indexed && blocks.filter((item) => item.state === "focus").length <= 2;
        return (
          <g key={b.index} opacity={b.label === "·" ? 0.32 : 1}>
            <g data-fallback="">
              {round ? <circle cx={tx} cy={ty} r={scale * 0.54} fill={"url(#" + id + b.state + "orb)"} stroke={color[3]} /> : faces.map((face, j) => (
              <polygon key={j} points={face.map((v)=>pts[v].join(",")).join(" ")}
                fill={j===1 ? `url(#${id}${b.state})` : color[j===0?0:2]}
                stroke={color[3]} strokeWidth={b.state === "focus" ? 2.3 : 1.25} strokeLinejoin="round" strokeOpacity={j===0 ? 1 : 0.75} />
              ))}
            </g>
            {showPointer && (
              <path data-pointer="" d={"M" + (tx-8) + " " + (edgeY-17) + "h16l-8 10Z"} fill="#ffd591" />
            )}
            <text x={tx} y={ty} textAnchor="middle" dominantBaseline="central" fontSize={font} fontWeight="800" fill={accent ? "#081831" : "#f2f6ff"}>{b.label}</text>
            {indexed && <text x={ix} y={iy+22} textAnchor="middle" fontFamily="monospace" fontSize="20" fill={b.state === "idle" ? "#a9bdd8" : color[3]}>{b.index + trace.indexBase}</text>}
          </g>
        );
      })}
    </svg>
    </>
  );
}
