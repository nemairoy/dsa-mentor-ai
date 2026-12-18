export type Layout = "row" | "bars" | "chain" | "tree" | "graph" | "stack" | "grid";
export type Block = { label: string; state: "focus" | "done" | "muted" | "idle" };
export type Frame = { nodes: Block[]; edges: [number, number, number?][]; explanation: string };
export type Trace = { layout: Layout; directed: boolean; indexBase: number; frames: Frame[] };
export function parseTrace(markdown: string): Trace | null;
export function lessonText(markdown: string): string;
