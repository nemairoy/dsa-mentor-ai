import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { LessonVisualizationPanel } from "@/components/content/lesson-visualization-panel";
import { animationLoader } from "@/core/visualization/loader/animation-loader";
import { profileService } from "@/core/profile/profile-container";
import { requireSession } from "@/lib/session";

type AnimationPageProps = {
  params: Promise<{
    animationId: string;
  }>;
};

export default async function AnimationPage({ params }: AnimationPageProps) {
  const session = await requireSession();
  const profile = await profileService.getByUserId(session.user.id);

  if (!profile) {
    redirect("/profile-setup");
  }

  const { animationId } = await params;
  const lesson = await animationLoader.load(animationId);

  if (!lesson?.trace) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-5">
      <Link className="text-sm font-semibold text-primary" href="/visualizations">← All walkthroughs</Link>
      <h1 className="text-2xl font-bold">{lesson.chapter.title} · {lesson.lesson.title}</h1>
      <p className="text-sm leading-6 text-muted-foreground">{lesson.lesson.aiSummary}</p>
      <LessonVisualizationPanel lesson={lesson} track />
      <Link href={lesson.lesson.href} className="inline-block rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">Open full lesson</Link>
    </main>
  );
}

