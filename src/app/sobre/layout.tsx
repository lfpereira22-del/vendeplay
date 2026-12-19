import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { appConfig } from "@/config/app.config";

// Com o criador oculto (appConfig.creator.visible = false), a página não existe.
export const metadata: Metadata = appConfig.creator.visible
  ? { title: `Sobre o criador · ${appConfig.name}`, description: `${appConfig.creator.name}: ${appConfig.creator.headline}` }
  : { robots: { index: false, follow: false } };

export default function SobreLayout({ children }: { children: React.ReactNode }) {
  if (!appConfig.creator.visible) notFound();
  return children;
}
