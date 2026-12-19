import { contentService } from "@/core/content/content-container";
import { TopicRoadmap } from "./topic-roadmap";

export async function LearningLibrary({ member = false }: { member?: boolean }) {
  const roadmap = await contentService.getRoadmap();
  const chapters = roadmap.map(({ slug, title, lessons }) => ({
    slug, title,
    lessons: lessons.map((lesson, index) => ({
      number: index + 1,
      title: lesson.title,
      href: member ? lesson.href : "/topics/" + slug + "/" + lesson.slug,
    })),
  }));
  return <TopicRoadmap chapters={chapters} />;
}
