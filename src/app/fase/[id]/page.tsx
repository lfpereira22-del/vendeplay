import { phases } from "@/lib/content/track";
import { ChapterScreen } from "./ChapterScreen";

export function generateStaticParams() {
  return phases.map((p) => ({ id: p.id }));
}

export default async function PhasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ChapterScreen id={id} />;
}
