import { appConfig } from "@/config/app.config";
import { cn } from "@/lib/tones";

/** Rodapé discreto no fim das telas: fase do app + assinatura. */
export function AppFooter({ className }: { className?: string }) {
  const { stage, author } = appConfig.release;
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 px-4 text-center text-xs font-bold text-slate-500", className)}>
      <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-accent-dark">Beta</span>
      <span>
        {appConfig.name} · {stage} · por {author}
      </span>
    </div>
  );
}
