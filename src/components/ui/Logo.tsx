import { appConfig } from "@/config/app.config";
import { cn } from "@/lib/tones";

/** Ícone da marca em 3D (sacola com play). Arquivo pequeno até 48px, maior acima disso. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={size <= 40 ? "/images/logo-3d-96.webp" : "/images/logo-3d-256.webp"}
      alt=""
      aria-hidden
      width={size}
      height={size}
      draggable={false}
      className={cn("shrink-0 select-none", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function Logo({ className, size = 32, textClassName }: { className?: string; size?: number; textClassName?: string }) {
  const name = appConfig.name;
  const split = name.length > 5 ? name.length - 4 : name.length;
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark size={size} />
      <span className={cn("text-xl font-black tracking-tight text-ink", textClassName)}>
        {name.slice(0, split)}
        <span className="text-primary">{name.slice(split)}</span>
      </span>
    </span>
  );
}
