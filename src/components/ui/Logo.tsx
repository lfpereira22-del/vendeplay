import { appConfig } from "@/config/app.config";
import { cn } from "@/lib/tones";

export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      <rect x="2" y="6" width="60" height="56" rx="18" fill="var(--vp-primary-dark)" />
      <rect x="2" y="2" width="60" height="56" rx="18" fill="var(--vp-primary)" />
      <path d="M25 22v-2.5a7 7 0 0 1 14 0V22" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M16.5 22h31l-2.6 23.5a4 4 0 0 1-4 3.5H23.1a4 4 0 0 1-4-3.5z" fill="#fff" />
      <path d="M28.5 29.6v11.8c0 1.2 1.3 1.9 2.3 1.3l9.6-5.9c1-.6 1-2 0-2.6l-9.6-5.9c-1-.6-2.3.1-2.3 1.3z" fill="var(--vp-accent)" />
    </svg>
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
