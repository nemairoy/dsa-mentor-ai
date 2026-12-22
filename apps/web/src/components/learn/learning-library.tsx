import { contentService } from "@/core/content/content-container";
import { TopicRoadmap } from "./topic-roadmap";

export async function LearningLibrary({ member = false }: { member?: boolean }) {
  const [roadmap, preview] = await Promise.all([
    contentService.getRoadmap(),
    contentService.getLesson("binary-tree", "level-order"),
  ]);
  const home = member ? "/learn" : "/topics";
  const chapters = roadmap.map(({ part, order, slug, title, description, lessons }) => ({
    part, order, slug, title, description,
    lessons: lessons.map((lesson) => ({
      number: lesson.order, title: lesson.title, minutes: lesson.durationMinutes,
      href: home + "/" + slug + "/" + lesson.slug,
    })),
  }));

  return <TopicRoadmap chapters={chapters} home={home}
    preview={preview?.trace ? {
      trace: { ...preview.trace, frames: preview.trace.frames.slice(0, preview.presentation.variation.start) },
      readouts: preview.presentation.readouts.slice(0, preview.presentation.variation.start),
    } : null} />;
}
