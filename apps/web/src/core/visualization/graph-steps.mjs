export function graphSteps(id, pairs, start, record) {
  const vertices = [...new Set(pairs.join(""))].sort();
  const edges = pairs.map((pair) => [...pair].map((ch) => vertices.indexOf(ch)));
  const neighbors = (v) => vertices.filter((w) => w !== v && pairs.some((p) => p.includes(v) && p.includes(w)));
  const order = [];
  const seen = new Set([start]);
  const emit = (active, title, explanation, state) =>
    record(vertices, (i) => active.includes(vertices[i]) ? "focus" : order.includes(vertices[i]) ? "done" : "idle",
      title, explanation, state, edges);
  if (id === "graph.bfs") {
    const queue = [start];
    const status = () => "queue [" + queue.join(", ") + "]";
    emit(queue, "Seed the queue", `Mark ${start} as seen when it joins the queue. Each vertex may enter only once.`, status());
    while (queue.length) {
      const v = queue.shift();
      order.push(v);
      const next = neighbors(v).filter((w) => !seen.has(w));
      for (const w of next) { seen.add(w); queue.push(w); }
      emit(queue, "Process " + v, next.length
        ? `Remove ${v} from the front. Append ${next.join(", ")} behind all waiting vertices.`
        : `Remove ${v}. All neighbors are already marked, so enqueue nothing.`, status());
    }
  } else {
    const stack = [];
    function visit(v) {
      seen.add(v);
      order.push(v);
      stack.push(v);
      emit(stack, "Visit " + v, stack.length === 1 ? `Mark ${v} and explore the first unvisited neighbor in alphabetical order.`
        : `Pause ${stack.at(-2)} and mark ${v}. Explore this branch before returning to the caller.`,
        "stack [" + stack.join(", ") + "]");
      for (const w of neighbors(v)) if (!seen.has(w)) visit(w);
      stack.pop();
      emit(stack, "Return from " + v, `Every neighbor of ${v} has been visited. ${stack.length ? "Resume " + stack.at(-1) + "." : "The call stack is empty."}`,
        "stack [" + stack.join(", ") + "]");
    }
    visit(start);
  }
  record(vertices, (i) => seen.has(vertices[i]) ? "done" : "muted", "Visit order",
    order.length === vertices.length ? `Every vertex is reachable from ${start}. Each appears once in the discovery order.`
      : `The excluded vertices have no path from ${start}. Start a new traversal to visit another component.`,
    order.join(" → "), edges);
}
