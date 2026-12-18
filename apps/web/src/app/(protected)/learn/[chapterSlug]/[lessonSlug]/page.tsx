import { notFound, redirect } from "next/navigation";

import Link from "next/link";

import { AiAssistantLazyPanel } from "@/components/content/ai-assistant-lazy-panel";
import { LessonActions } from "@/components/content/lesson-actions";
import { LessonPartBar } from "@/components/content/lesson-part-bar";
import { LessonProgressControls } from "@/components/content/lesson-progress-controls";
import { LessonSectionNav } from "@/components/content/lesson-section-nav";
import { LessonNavigation } from "@/components/content/lesson-navigation";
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
    <div className="lesson-print space-y-4">
      <section id="theory" className="scroll-mt-24 rounded-xl border border-border bg-card p-3 shadow-sm">
        <nav className="mb-3 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/dashboard" className="hover:text-foreground">
            Dashboard
          </Link>
          <span className="px-2">/</span>
          <Link href="/learn" className="hover:text-foreground">
            Learn
          </Link>
          <span className="px-2">/</span>
          <Link href={`/learn/${chapterSlug}`} className="hover:text-foreground">
            {lesson.chapter.title}
          </Link>
        </nav>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">{lesson.chapter.title}</p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight md:text-3xl">{lesson.lesson.title}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{lesson.lesson.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
              <span>{lesson.lesson.durationMinutes} min</span>
              {lesson.trace && <span>{lesson.trace.frames.length} interactive steps</span>}
              <span>{lesson.chapter.difficulty}</span>
              <span>Last read: {progress?.lastReadAt ? new Date(progress.lastReadAt).toLocaleString() : "Not started"}</span>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-3 lg:w-auto lg:items-end">
            <LessonActions chapterSlug={chapterSlug} lessonSlug={lessonSlug} initialBookmarked={bookmarked} />
            <LessonProgressControls
              chapterSlug={chapterSlug}
              lessonSlug={lessonSlug}
              initialProgress={progress?.progressPercent ?? 0}
              initialStatus={progress?.status ?? "not_started"}
              nextLesson={lesson.nextLesson ? { href: lesson.nextLesson.href, title: lesson.nextLesson.title } : null}
            />
          </div>
        </div>
      </section>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0 space-y-4">
          <LessonPartBar
            lessons={lesson.chapter.lessons}
            currentLessonSlug={lessonSlug}
          />
          <LessonSectionNav hasCode={lesson.lesson.codeExamples.length > 0} />
          <LessonStudySections lesson={lesson} member />
          <LessonNavigation previousLesson={lesson.previousLesson} nextLesson={lesson.nextLesson} />
        </div>
        <aside className="space-y-3 xl:sticky xl:top-20 xl:self-start">
          <AiAssistantLazyPanel
            chapterSlug={chapterSlug}
            lessonSlug={lessonSlug}
            lessonTitle={lesson.lesson.title}
            lessonMarkdown={lesson.markdown}
          />
          <NotesPanel chapterSlug={chapterSlug} lessonSlug={lessonSlug} initialNote={note?.body ?? ""} />
          <section id="theory" className="scroll-mt-24 rounded-xl border border-border bg-card p-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Learning objectives</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-5 text-muted-foreground">
              {lesson.lesson.learningObjectives.map((objective) => <li key={objective}>{objective}</li>)}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
