import { animationRegistry } from "@/core/visualization/registry/animation-registry";

export const animationIntentResolver = {
  async resolve(query: string) {
    const normalized = query.toLowerCase().replaceAll("-", " ");
    const entries = await animationRegistry.list();
    const direct = await animationRegistry.get(query.trim());
    if (direct) return direct;
    const match = (name: string) => normalized.includes(name.toLowerCase().replaceAll("-", " "));
    return entries.filter((entry) => match(entry.title) || match(entry.category) || match(entry.lessonSlug))
      .sort((a, b) => score(b) - score(a))[0] ?? null;

    function score(item: (typeof entries)[number]) {
      return (match(item.category) ? item.category.length : 0)
        + (match(item.title) || match(item.lessonSlug) ? item.title.length + 10 : 0);
    }
  },
};
