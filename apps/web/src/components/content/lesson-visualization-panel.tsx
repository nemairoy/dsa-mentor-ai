import { AnimationPlayer } from "@/components/visualization/player/animation-player";
import type { Lesson } from "@/core/content/domain/content";

export function LessonVisualizationPanel({ lesson, track = false }: { lesson: Lesson; track?: boolean }) {
  const { trace, lesson: part } = lesson;
  if (!trace) return null;
  return (
    <AnimationPlayer
      key={part.lessonId}
      trace={trace}
      title={part.title}
      animationId={track ? part.animationId : undefined}
      lessonId={track ? part.lessonId : undefined}
    />
  );
}
