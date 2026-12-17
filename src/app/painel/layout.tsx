import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Painel do beta",
  robots: { index: false, follow: false },
};

export default function PainelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
