export function LessonSectionNav({ hasCode }: { hasCode: boolean }) {
  const sections = [["visualization", "3D walkthrough"], ["theory", "Key idea"], ...(hasCode ? [["code", "Python example"]] : []), ["cost", "Complexity"], ["practice", "Practice"], ["quiz", "Quick check"]];
  return (
    <nav aria-label="Lesson sections" className="hidden flex-wrap gap-2 xl:flex">
      {sections.map(([id, label]) => <a key={id} className="rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold hover:border-primary hover:text-primary" href={"#" + id}>{label}</a>)}
    </nav>
  );
}
