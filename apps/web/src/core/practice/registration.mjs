// Preserve the UUID foreign key on practice_attempts without requiring a
// deploy-time database migration. Existing problems and attempts stay intact.
export function registration(task) {
  const {
    id,
    chapterSlug,
    lessonSlug,
    title,
    difficulty,
    topic,
    subtopic,
    statement,
    hint,
    editorial,
    python,
    tests,
    signature,
  } = task;
  return {
    text: `INSERT INTO practice_problems (
      id, problem_key, lesson_id, chapter_slug, lesson_slug, title, difficulty, topic, subtopic,
      explanation, hints, editorial_placeholder, solution_placeholder, future_test_cases, future_judge_metadata
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
    ON CONFLICT (id) DO NOTHING`,
    values: [
      id,
      "catalog." + id,
      chapterSlug + "." + lessonSlug,
      chapterSlug,
      lessonSlug,
      title,
      // The original CHECK accepts three levels. Keep the exact level in metadata.
      difficulty === "Professional" ? "Hard" : difficulty,
      topic,
      subtopic,
      statement,
      [hint],
      editorial,
      python,
      JSON.stringify(tests),
      JSON.stringify({ functionName: signature.name, signature, difficulty }),
    ],
  };
}
