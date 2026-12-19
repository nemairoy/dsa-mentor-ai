import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LessonStudySections } from "@/components/content/lesson-study-sections";
import { contentService } from "@/core/content/content-container";

type LessonPageProps = {
  params: Promise<{ chapterSlug: string; lessonSlug: string }>;
};

export async function generateStaticParams() {
  const roadmap = await contentService.getRoadmap();
  return roadmap.flatMap((chapter) =>
    chapter.lessons.map((lesson) => ({ chapterSlug: chapter.slug, lessonSlug: lesson.slug })),
  );
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { chapterSlug, lessonSlug } = await params;
  const lesson = await contentService.getLesson(chapterSlug, lessonSlug);
  if (!lesson) return { title: "Lesson not found", robots: { index: false } };

  const url = `/topics/${chapterSlug}/${lessonSlug}`;
  const title = `${lesson.lesson.title} — ${lesson.chapter.title}`;
  return {
    title,
    description: lesson.lesson.summary,
    keywords: [...lesson.lesson.tags, `${lesson.lesson.title} tutorial`, `${lesson.chapter.title} DSA`],
    alternates: { canonical: url },
    openGraph: { title, description: lesson.lesson.summary, url, type: "article" },
    twitter: { card: "summary", title, description: lesson.lesson.summary },
  };
}

export default async function PublicLessonPage({ params }: LessonPageProps) {
  const { chapterSlug, lessonSlug } = await params;
  const lesson = await contentService.getLesson(chapterSlug, lessonSlug);
  if (!lesson) notFound();

  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const url = `${baseUrl}/topics/${chapterSlug}/${lessonSlug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: lesson.lesson.title,
      description: lesson.lesson.summary,
      url,
      author: { "@type": "Person", name: "Nemai Roy" },
      provider: { "@type": "Organization", name: "DSA Mentor AI", url: baseUrl },
      isPartOf: { "@type": "Course", name: lesson.chapter.title, url: `${baseUrl}/topics/${chapterSlug}` },
      educationalLevel: lesson.lesson.difficulty,
      timeRequired: `PT${lesson.lesson.durationMinutes}M`,
      teaches: lesson.lesson.learningObjectives,
      keywords: lesson.lesson.tags.join(", "),
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Topics", item: `${baseUrl}/topics` },
        { "@type": "ListItem", position: 3, name: lesson.chapter.title, item: `${baseUrl}/topics/${chapterSlug}` },
        { "@type": "ListItem", position: 4, name: lesson.lesson.title, item: url },
      ],
    },
  ];

  return (
    <main className="mx-auto w-full max-w-[1240px] px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <LessonStudySections lesson={lesson} />
    </main>
  );
}
