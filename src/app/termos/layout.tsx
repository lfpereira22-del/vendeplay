import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de uso · VendePlay",
  description: "Direitos autorais, o que é permitido e como o VendePlay usa os seus dados.",
  alternates: { canonical: "/termos" },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
