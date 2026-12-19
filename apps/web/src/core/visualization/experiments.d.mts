import type { Trace } from "./trace.mjs";

export type Experiment = { trace: Trace; titles: string[]; readouts: string[] };
export type ExampleForm = { labels: string[]; values: string[]; hint: string };
export function exampleForm(id: string): ExampleForm | undefined;
export function simulate(id: string, inputs: string[]): Experiment | { error: string };
