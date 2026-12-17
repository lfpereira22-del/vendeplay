import { allLessons } from "@/lib/content/track";
import { LessonScreen } from "./LessonScreen";

export function generateStaticParams() {
  return allLessons.map((r) => ({ id: r.lesson.id }));
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <LessonScreen id={id} />;
}
