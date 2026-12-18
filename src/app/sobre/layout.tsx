import type { Metadata } from "next";
import { appConfig } from "@/config/app.config";

export const metadata: Metadata = {
  title: `Sobre o criador · ${appConfig.name}`,
  description: `${appConfig.creator.name}: ${appConfig.creator.headline}`,
};

export default function SobreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
