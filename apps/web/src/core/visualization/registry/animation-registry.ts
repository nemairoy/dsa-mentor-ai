import redirects from "../../../../../../content/lesson-redirects.json";
import { contentService } from "@/core/content/content-container";

export type AnimationRegistryEntry = {
  id: string;
  title: string;
  category: string;
  chapterSlug: string;
  lessonSlug: string;
  lessonId: string;
  summary: string;
  status: "implemented";
};

// Preserve the original gallery URLs while using the lesson ID for new links.
const legacy: Record<string, string> = {
  "array-traversal": "arrays.traversal", "linear-search": "searching.linear-search",
  "binary-search": "searching.binary-search", "bubble-sort": "sorting.bubble-sort",
  "selection-sort": "sorting.selection-sort", "insertion-sort": "sorting.insertion-sort",
  "quick-sort": "sorting.quick-sort", "merge-sort": "sorting.merge-sort",
  "stack-push": "stack.push", "stack-pop": "stack.pop", "queue-enqueue": "queue.enqueue",
  "queue-dequeue": "queue.dequeue", "linked-list-traversal": "linked-list.traversal",
  "tree-traversal": "tree.traversals", dfs: "graph.dfs", bfs: "graph.bfs",
  stack: "stack.lifo-model", queue: "queue.fifo-model", "linked-list": "linked-list.node-structure",
  tree: "tree.terminology", bst: "binary-search-tree.bst-property", heap: "heap.heap-property",
  trie: "trie.node-structure", graph: "graph.representation", dijkstra: "advanced-graph-algorithms.dijkstra",
  "bellman-ford": "advanced-graph-algorithms.bellman-ford", "union-find": "disjoint-set-union.union",
  "segment-tree": "segment-tree.build", "fenwick-tree": "fenwick-tree.binary-indexed-tree-model",
};

export const animationRegistry = {
  async list(): Promise<AnimationRegistryEntry[]> {
    const chapters = await contentService.getRoadmap();
    return chapters.flatMap((chapter) => chapter.lessons.map((part) => ({
      id: part.animationId, lessonId: part.lessonId, title: part.title, category: chapter.title,
      chapterSlug: chapter.slug, lessonSlug: part.slug, summary: part.summary, status: "implemented" as const,
    })));
  },
  async get(id: string) {
    const entries = await this.list();
    const alias = id.replace(/Animation$/, "").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
    const lookup = legacy[alias] ?? id;
    const redirect = Object.entries(redirects).find(([key]) =>
      key.replace("/", ".") === lookup || key.replace("/", "-") === alias);
    const target = redirect?.[1].replace("/", ".") ?? lookup;
    if (redirect && !target.includes(".")) return entries.find((item) => item.chapterSlug === target);
    return entries.find((item) => item.id === id || item.lessonId === id || item.lessonId === target || item.id === alias);
  },
};
