import { notFound, redirect } from "next/navigation";


import { AiAssistantLazyPanel } from "@/components/content/ai-assistant-lazy-panel";
import { LessonActions } from "@/components/content/lesson-actions";
import { LessonProgressControls } from "@/components/content/lesson-progress-controls";
import { NotesPanel } from "@/components/content/notes-panel";
import { LessonStudySections } from "@/components/content/lesson-study-sections";
import { contentService } from "@/core/content/content-container";
import { learningService } from "@/core/learning/learning-container";
import { profileService } from "@/core/profile/profile-container";
import { requireSession } from "@/lib/session";

type LessonPageProps = {
  params: Promise<{
    chapterSlug: string;
    lessonSlug: string;
  }>;
};

export async function generateStaticParams() {
  const roadmap = await contentService.getRoadmap();

  return roadmap.flatMap((chapter) =>
    chapter.lessons.map((lesson) => ({
      chapterSlug: chapter.slug,
      lessonSlug: lesson.slug,
    })),
  );
}

export default async function LessonPage({ params }: LessonPageProps) {
  const session = await requireSession();
  const profile = await profileService.getByUserId(session.user.id);

  if (!profile) {
    redirect("/profile-setup");
  }

  const { chapterSlug, lessonSlug } = await params;
  const lesson = await contentService.getLesson(chapterSlug, lessonSlug);

  if (!lesson) {
    notFound();
  }

  const lessonIdentity = { chapterSlug, lessonSlug };
  const [bookmarked, progress, note] = await Promise.all([
    learningService.isBookmarked(session.user.id, lessonIdentity),
    learningService.getProgress(session.user.id, lessonIdentity),
    learningService.getNote(session.user.id, lessonIdentity),
  ]);

  return (
    <div className="lesson-print">
      <LessonStudySections lesson={lesson} workspace={{
        actions: <LessonActions {...lessonIdentity} initialBookmarked={bookmarked} />,
        progress: <LessonProgressControls {...lessonIdentity}
          initialProgress={progress?.progressPercent ?? 0}
          initialStatus={progress?.status ?? "not_started"}
          nextLesson={null} />,
        tutor: <AiAssistantLazyPanel {...lessonIdentity} lessonTitle={lesson.lesson.title} lessonMarkdown={lesson.markdown} />,
        notes: <NotesPanel {...lessonIdentity} initialNote={note?.body ?? ""} />,
      }} />
    </div>
  );
}
