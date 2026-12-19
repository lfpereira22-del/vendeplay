"use client";

import type { Card } from "@/lib/content/types";
import { BossChat } from "./BossChat";
import { ChatPill } from "./ChatPill";
import { MarginChallenge } from "./MarginChallenge";
import { MultipleChoice } from "./MultipleChoice";
import { OrderSteps } from "./OrderSteps";
import type { ActivityProps } from "./shared";
import { VisualBattle } from "./VisualBattle";
import { XRay } from "./XRay";

export type { ActivityResult } from "./shared";

/**
 * Registro de atividades: o player não sabe nada de cada tipo,
 * só delega pra cá. Novo tipo = novo componente + 1 linha aqui.
 */
export function ActivityRenderer(props: Omit<ActivityProps<Card>, "card"> & { card: Card }) {
  const { card, ...rest } = props;
  switch (card.type) {
    case "chat_pill":
      return <ChatPill card={card} {...rest} />;
    case "multiple_choice":
      return <MultipleChoice card={card} {...rest} />;
    case "visual_battle":
      return <VisualBattle card={card} {...rest} />;
    case "order_steps":
      return <OrderSteps card={card} {...rest} />;
    case "margin_challenge":
      return <MarginChallenge card={card} {...rest} />;
    case "boss_chat":
      return <BossChat card={card} {...rest} />;
    case "xray":
      return <XRay card={card} {...rest} />;
  }
}
