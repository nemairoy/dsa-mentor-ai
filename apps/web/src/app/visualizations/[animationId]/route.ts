import { permanentRedirect } from "next/navigation";
import { animationRegistry } from "@/core/visualization/registry/animation-registry";

// Bookmarks from earlier releases now open the matching lesson.
export async function GET(_request: Request, { params }: { params: Promise<{ animationId: string }> }) {
  const { animationId } = await params;
  const lesson = await animationRegistry.get(animationId);
  permanentRedirect(lesson ? `/learn/${lesson.chapterSlug}/${lesson.lessonSlug}#visualization` : "/learn");
}
