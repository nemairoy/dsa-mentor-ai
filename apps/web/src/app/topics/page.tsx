import { LearningLibrary } from "@/components/learn/learning-library";

export const metadata = {
  title: "Learn DSA",
  description: "Browse interactive data structure and algorithm lessons by chapter.",
  alternates: { canonical: "/topics" },
};

export default function TopicsPage() {
  return (
    <main className="mx-auto w-full max-w-[1240px] px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <LearningLibrary />
    </main>
  );
}
