"use client";

import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { appConfig } from "@/config/app.config";
import { AppFooter, COPYRIGHT_YEARS } from "@/components/layout/AppFooter";

/**
 * Termos de uso (versão beta). Texto simples, para revisar com um advogado antes do lançamento do Pro.
 */
const SECTIONS: { title: string; text: string[] }[] = [
  {
    title: "Direitos autorais",
    text: [
      `Todo o conteúdo do ${appConfig.name} é protegido pela Lei de Direitos Autorais (Lei 9.610/1998) e pela Lei do Software (Lei 9.609/1998): aulas, textos, perguntas, personagens, ilustrações, marca, ferramentas, prompts e o código do app.`,
      `© ${COPYRIGHT_YEARS} ${appConfig.name}. Feito por ${appConfig.release.author}. Todos os direitos reservados.`,
    ],
  },
  {
    title: "O que não é permitido",
    text: [
      "Copiar, reproduzir, vender, redistribuir ou publicar o conteúdo, no todo ou em parte, sem autorização por escrito.",
      "Usar robôs, raspadores (scrapers), programas de cópia de site ou ferramentas de inteligência artificial para coletar o conteúdo, inclusive para treinar modelos de IA.",
      "Criar aplicativos, cursos ou materiais derivados a partir do conteúdo do VendePlay.",
      "Tentar acessar áreas restritas, sobrecarregar o serviço ou burlar as proteções do app.",
    ],
  },
  {
    title: "O que você pode fazer",
    text: [
      "Usar o app para aprender e para o seu próprio negócio.",
      "Usar à vontade os textos que você criar com as ferramentas (Gerador de Anúncio, Comandos de IA, Calculadora) nos seus anúncios e no seu atendimento.",
      "Compartilhar o link do app e dos artigos das Novidades.",
    ],
  },
  {
    title: "Conteúdo educativo",
    text: [
      "Taxas, regras e limites dos marketplaces mudam com frequência. Os números do app são exemplos didáticos e aproximações: confira sempre nas regras oficiais de cada canal antes de decidir.",
      "Os textos gerados com inteligência artificial podem ter erros. Revise tudo antes de publicar: o anúncio e o atendimento são responsabilidade de quem vende.",
      "O app não promete resultado de vendas nem de renda.",
    ],
  },
  {
    title: "Seus dados",
    text: [
      "Você usa o app sem cadastro com nome ou senha. O progresso fica salvo no aparelho e numa cópia na nuvem, ligada a um acesso anônimo.",
      "O app registra o uso (aulas feitas, telas abertas) sem dados pessoais, para melhorar o conteúdo. Os produtos do Gerador de Anúncio e os campos dos Comandos de IA ficam só no seu aparelho.",
      "Se você mandar um feedback ou entrar na lista do Pro com um contato, ele é usado só para falar com você sobre o app.",
    ],
  },
  {
    title: "Versão beta",
    text: [
      "O app está em teste: telas, conteúdo e regras podem mudar. Estes termos também podem ser atualizados, e a versão mais nova fica sempre nesta página.",
    ],
  },
];

export default function TermsPage() {
  const router = useRouter();
  return (
    <div className="min-h-dvh pb-10">
      <header className="flex items-center gap-2 px-3 pb-1 pt-[max(env(safe-area-inset-top),12px)]">
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? router.back() : router.push("/"))}
          aria-label="Voltar"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
        >
          <ArrowLeft size={24} strokeWidth={3} />
        </button>
        <h1 className="text-lg font-black text-ink">Termos de uso</h1>
      </header>

      <main className="space-y-4 px-4 pt-2">
        <div className="flex items-center gap-3 rounded-3xl border-2 border-primary/20 bg-primary-soft p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
            <ShieldCheck size={24} strokeWidth={2.4} />
          </span>
          <p className="text-sm font-bold leading-snug text-ink">
            Resumo: use à vontade para aprender e vender. Só não copie o conteúdo nem use robôs para coletá-lo.
          </p>
        </div>

        {SECTIONS.map((s) => (
          <section key={s.title} className="rounded-3xl border-2 border-line bg-white p-4">
            <h2 className="mb-2 font-black text-ink">{s.title}</h2>
            <ul className="space-y-2">
              {s.text.map((t) => (
                <li key={t} className="flex gap-2 text-sm font-semibold leading-relaxed text-slate-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="px-2 text-center text-xs font-semibold text-muted">Atualizado em dezembro de 2026.</p>
      </main>
      <AppFooter className="mt-8" feedback={false} />
    </div>
  );
}
