import { track } from "@/lib/content/track";
import type { ToolId } from "@/lib/content/types";
import type { IconKey } from "@/lib/icons";

/** Ferramentas desbloqueáveis: nome, rota e ícone (o conteúdo fica em track.tools). */
export const TOOLS: Record<ToolId, { name: string; subtitle: string; href: string; icon: IconKey }> = {
  "checklist-expedicao": {
    name: track.tools?.checklist?.title ?? "Checklist Anti-Erro",
    subtitle: track.tools?.checklist?.subtitle ?? "",
    href: "/calculadora/checklist",
    icon: "clipboardCheck",
  },
  "dre-simulator": {
    name: track.tools?.dre?.title ?? "Simulador de DRE",
    subtitle: track.tools?.dre?.subtitle ?? "",
    href: "/calculadora/dre",
    icon: "chart",
  },
};

export const TOOL_IDS = Object.keys(TOOLS) as ToolId[];
