import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MissionScreen } from "@/components/missions/MissionScreen";
import { getMission, missions } from "@/lib/content/missions";

export function generateStaticParams() {
  return missions.map((m) => ({ id: m.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const m = getMission((await params).id);
  return m ? { title: `${m.title} · Missão prática · VendePlay`, description: m.goal, robots: { index: false } } : {};
}

export default async function MissionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!getMission(id)) notFound();
  return <MissionScreen id={id} />;
}
