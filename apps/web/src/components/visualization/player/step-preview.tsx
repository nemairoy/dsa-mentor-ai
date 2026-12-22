import type { Frame, Layout } from "@/core/visualization/trace.mjs";

const colors = { focus: "#ffbf62", done: "#58e3bd", idle: "#769bff", muted: "#465674" };

// Small SVG thumbnails share the same frame data without opening extra WebGL contexts.
export function StepPreview({ layout, frame }: { layout: Layout; frame: Frame }) {
  const { nodes, edges } = frame;
  const n = nodes.length;
  const side = Math.ceil(Math.sqrt(n));
  const levels = Math.floor(Math.log2(n)) + 1;
  const peak = Math.max(...nodes.map((node) => Number(node.label) || 0), 1);
  const points = nodes.map((node, i) => {
    let x = ((i + 0.5) / n) * 122 + 4;
    let y = 32;
    let width = Math.min(22, 99 / n);
    let height = width;
    if (layout === "tree") {
      const depth = Math.floor(Math.log2(i + 1));
      x = 130 * ((i + 1.5) / 2 ** depth - 1);
      y = (depth + 0.5) * 64 / levels;
    } else if (layout === "graph") {
      x = 65 - 45 * Math.cos(2 * Math.PI * i / n);
      y = 32 - 21 * Math.sin(2 * Math.PI * i / n);
    } else if (layout === "grid") {
      width = height = 48 / side;
      x = 65 + (i % side - (side - 1) / 2) * (width + 2);
      y = 32 + (Math.floor(i / side) - (side - 1) / 2) * (height + 2);
    } else if (layout === "bars") {
      height = 8 + 42 * (Number(node.label) || 0) / peak;
      y = 56 - height / 2;
    } else if (layout === "stack") {
      x = 65;
      width = 34;
      height = 48 / n;
      y = 60 - (i + 0.5) * 56 / n;
    }
    return { x, y, width, height };
  });
  return (
    <svg viewBox="0 0 130 64" aria-hidden="true">
      {edges.map(([a, b]) => (
        <line key={a + "-" + b} x1={points[a].x} y1={points[a].y} x2={points[b].x} y2={points[b].y}
          stroke="#7994bc" strokeWidth="1.8" />
      ))}
      {points.map(({ x, y, width, height }, i) => {
        const { label, state } = nodes[i];
        const fill = colors[state];
        return layout === "tree" || layout === "graph"
          ? label !== "·" && <circle key={i} cx={x} cy={y} r={6.5} fill={fill} />
          : <rect key={i} x={x - width / 2} y={y - height / 2} width={width} height={height}
              rx={2.5} fill={fill} opacity={label === "·" ? 0.22 : 1} />;
      })}
    </svg>
  );
}
