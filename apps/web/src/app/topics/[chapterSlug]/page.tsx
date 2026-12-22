import type { Metadata } from "next";
import { ChapterOverview } from "@/components/learn/chapter-overview";
import { notFound } from "next/navigation";

import { contentService } from "@/core/content/content-container";

type ChapterPageProps = { params: Promise<{ chapterSlug: string }> };

export async function generateStaticParams() {
  const roadmap = await contentService.getRoadmap();
  return roadmap.map((chapter) => ({ chapterSlug: chapter.slug }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapterSlug } = await params;
  const roadmap = await contentService.getRoadmap();
  const chapter = roadmap.find((item) => item.slug === chapterSlug);
  if (!chapter) return { title: "Topic not found", robots: { index: false } };
  const url = `/topics/${chapter.slug}`;
  return {
    title: `${chapter.title} Lessons`,
    description: chapter.description,
    keywords: [...chapter.tags, `${chapter.title} DSA`, `${chapter.title} tutorial`],
    alternates: { canonical: url },
    openGraph: { title: `${chapter.title} Lessons`, description: chapter.description, url, type: "website" },
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { chapterSlug } = await params;
  const roadmap = await contentService.getRoadmap();
  const chapter = roadmap.find((item) => item.slug === chapterSlug);
  if (!chapter) notFound();

  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${chapter.title} lessons`,
    description: chapter.description,
    itemListElement: chapter.lessons.map((lesson, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: lesson.title,
      url: `${baseUrl}/topics/${chapter.slug}/${lesson.slug}`,
    })),
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <ChapterOverview chapter={chapter} />
    </main>
  );
}
