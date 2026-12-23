import type { Metadata } from "next";
import { NewsList } from "@/components/news/NewsList";

export const metadata: Metadata = {
  title: "Novidades · VendePlay",
  alternates: { canonical: "/novidades" },
  description: "Notícias rápidas e dicas para quem vende online: taxas, tendências, datas e impostos, em 2 minutos de leitura.",
};

export default function NewsPage() {
  return <NewsList />;
}
