import { animationRegistry } from "@/core/visualization/registry/animation-registry";
import { contentService } from "@/core/content/content-container";

export const animationLoader = {
  async load(id: string) {
    const entry = await animationRegistry.get(id);
    return entry ? contentService.getLesson(entry.chapterSlug, entry.lessonSlug) : null;
  },
};
