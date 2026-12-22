import { redirect } from "next/navigation";
import { PracticeProblemList } from "@/components/practice/practice-problem-list";
import { intelligenceService } from "@/core/intelligence/intelligence-container";
import { profileService } from "@/core/profile/profile-container";
import { requireSession } from "@/lib/session";

type PracticePageProps = {
  searchParams: Promise<{
    chapterSlug?: string;
    lessonSlug?: string;
    difficulty?: string;
    status?: string;
    archive?: string;
    q?: string;
    sort?: string;
    page?: string;
  }>;
};

export default async function PracticePage({ searchParams }: PracticePageProps) {
  const session = await requireSession();
  const profile = await profileService.getByUserId(session.user.id);

  if (!profile) {
    redirect("/profile-setup");
  }

  const params = await searchParams;
  const archive = params.archive === "1";
  const problems = await intelligenceService.listPracticeProblems(session.user.id, { archive });
  const items = problems.map(
    ({ id, chapterSlug, lessonSlug, topic, subtopic, difficulty, title, solved }) => ({
      id,
      chapterSlug,
      lessonSlug,
      topic,
      subtopic,
      difficulty,
      title,
      solved,
    }),
  );
  return (
    <PracticeProblemList key={JSON.stringify(params)} items={items} initial={params} archive={archive} />
  );
}
