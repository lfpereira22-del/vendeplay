import type { PhotoStyle, ProductArt as ProductArtKind } from "@/lib/content/types";

/** Ilustrações vetoriais de produto (viewBox 100x100). */
export function ProductSvg({ kind }: { kind: ProductArtKind }) {
  switch (kind) {
    case "headphone":
      return (
        <g>
          <path d="M22 60V48a28 28 0 0 1 56 0v12" fill="none" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <path d="M26 46a24 24 0 0 1 48 0" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" opacity=".6" />
          <rect x="11" y="52" width="22" height="32" rx="10" fill="#1E293B" />
          <rect x="67" y="52" width="22" height="32" rx="10" fill="#1E293B" />
          <rect x="16" y="57" width="12" height="22" rx="6" fill="#6366F1" />
          <rect x="72" y="57" width="12" height="22" rx="6" fill="#6366F1" />
          <rect x="18" y="59" width="3" height="10" rx="1.5" fill="#fff" opacity=".45" />
          <rect x="74" y="59" width="3" height="10" rx="1.5" fill="#fff" opacity=".45" />
        </g>
      );
    case "bottle":
      return (
        <g>
          <rect x="40" y="8" width="20" height="12" rx="4" fill="#1E293B" />
          <rect x="37" y="18" width="26" height="8" rx="3" fill="#334155" />
          <rect x="33" y="24" width="34" height="68" rx="14" fill="#14B8A6" />
          <rect x="33" y="48" width="34" height="10" fill="#0F766E" />
          <rect x="38" y="30" width="5" height="54" rx="2.5" fill="#fff" opacity=".35" />
        </g>
      );
    case "watch":
      return (
        <g>
          <rect x="38" y="6" width="24" height="26" rx="6" fill="#334155" />
          <rect x="38" y="68" width="24" height="26" rx="6" fill="#334155" />
          <rect x="28" y="24" width="44" height="52" rx="14" fill="#0F172A" />
          <rect x="33" y="29" width="34" height="42" rx="10" fill="#4F46E5" />
          <text x="50" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="system-ui">
            10:09
          </text>
          <rect x="40" y="57" width="20" height="3" rx="1.5" fill="#F97316" />
          <rect x="72" y="42" width="4" height="10" rx="2" fill="#475569" />
        </g>
      );
    case "sneaker":
      return (
        <g>
          <path d="M10 66c0-8 4-20 10-22 6 6 14 8 22 4l10 6c10 6 24 8 36 10 4 1 4 10 0 12H14c-3 0-4-4-4-10z" fill="#F97316" />
          <path d="M10 74h80v8c0 2-2 4-4 4H14c-2 0-4-2-4-4z" fill="#fff" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M40 52l6 6M46 50l6 6M52 52l6 6" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "mug":
      return (
        <g>
          <path d="M70 40h6a12 12 0 0 1 0 24h-6" fill="none" stroke="#4F46E5" strokeWidth="7" />
          <rect x="22" y="28" width="50" height="58" rx="10" fill="#4F46E5" />
          <rect x="28" y="34" width="6" height="44" rx="3" fill="#fff" opacity=".3" />
        </g>
      );
    case "organizer":
      return (
        <g>
          <rect x="12" y="34" width="76" height="50" rx="8" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="3" />
          <rect x="12" y="26" width="76" height="12" rx="5" fill="#38BDF8" />
          <path d="M37 40v42M63 40v42" stroke="#0EA5E9" strokeWidth="3" />
          <rect x="18" y="44" width="4" height="32" rx="2" fill="#fff" opacity=".6" />
        </g>
      );
    case "backpack":
      return (
        <g>
          <path d="M38 20a12 12 0 0 1 24 0" fill="none" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <rect x="22" y="20" width="56" height="70" rx="18" fill="#F97316" />
          <rect x="30" y="56" width="40" height="26" rx="8" fill="#EA580C" />
          <rect x="36" y="62" width="28" height="4" rx="2" fill="#FED7AA" />
          <rect x="28" y="28" width="5" height="40" rx="2.5" fill="#fff" opacity=".3" />
        </g>
      );
    case "grinder":
      return (
        <g>
          <path d="M50 18h22" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <circle cx="74" cy="18" r="6" fill="#92400E" />
          <rect x="47" y="16" width="6" height="16" rx="3" fill="#334155" />
          <path d="M30 34h40l-4 52H34z" fill="#B45309" />
          <rect x="28" y="30" width="44" height="8" rx="3" fill="#78350F" />
          <rect x="36" y="44" width="5" height="34" rx="2.5" fill="#fff" opacity=".3" />
        </g>
      );
    case "jar":
      return (
        <g>
          <rect x="28" y="20" width="44" height="12" rx="4" fill="#16A34A" />
          <rect x="24" y="30" width="52" height="58" rx="10" fill="#DCFCE7" stroke="#22C55E" strokeWidth="3" />
          <rect x="30" y="56" width="40" height="26" rx="5" fill="#FDE68A" />
          <rect x="31" y="38" width="5" height="40" rx="2.5" fill="#fff" opacity=".7" />
        </g>
      );
    case "lamp":
      return (
        <g>
          <path d="M30 20h40l10 30H20z" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3" strokeLinejoin="round" />
          <rect x="46" y="50" width="8" height="28" rx="3" fill="#64748B" />
          <rect x="28" y="78" width="44" height="10" rx="5" fill="#334155" />
          <ellipse cx="50" cy="52" rx="14" ry="3" fill="#FEF3C7" opacity=".9" />
          <rect x="34" y="26" width="5" height="18" rx="2.5" fill="#fff" opacity=".6" />
        </g>
      );
    case "rug":
      return (
        <g>
          <rect x="14" y="28" width="72" height="48" rx="8" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
          <rect x="24" y="37" width="52" height="30" rx="5" fill="none" stroke="#FFEDD5" strokeWidth="3" strokeDasharray="6 4" />
          <path d="M14 36h-6M14 46h-6M14 58h-6M14 68h-6M86 36h6M86 46h6M86 58h6M86 68h6" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="50" cy="52" r="6" fill="#FFEDD5" />
        </g>
      );
  }
}

/** "Foto" do produto em 3 estilos: estúdio limpo, caseira poluída ou produto miúdo. */
export function ProductPhoto({ kind, photo, quantity = 1 }: { kind: ProductArtKind; photo: PhotoStyle; quantity?: number }) {
  if (photo === "cluttered") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#C9A77C" />
            <stop offset="1" stopColor="#9C7A52" />
          </linearGradient>
          <linearGradient id="table" x1="0" x2="1">
            <stop offset="0" stopColor="#7C4A23" />
            <stop offset="1" stopColor="#5B3418" />
          </linearGradient>
        </defs>
        <rect width="100" height="62" fill="url(#wall)" />
        <path d="M0 18h100M0 38h100" stroke="#B38D61" strokeWidth="1.5" />
        <rect x="64" y="6" width="26" height="20" rx="2" fill="#E2E8F0" opacity=".7" />
        <rect y="58" width="100" height="42" fill="url(#table)" />
        <path d="M0 70h100M0 84h100" stroke="#4A2A12" strokeWidth=".8" opacity=".6" />
        {/* bagunça */}
        <rect x="4" y="62" width="26" height="18" rx="2" fill="#F1F5F9" transform="rotate(-12 17 71)" />
        <circle cx="86" cy="70" r="9" fill="#DC2626" />
        <ellipse cx="86" cy="63" rx="9" ry="3" fill="#991B1B" />
        <path d="M60 88c6-8 14 4 22-4s10 6 18 0" fill="none" stroke="#111827" strokeWidth="2" />
        <path d="M8 46c4-10 10-12 10-22M14 44c2-8 8-10 6-18" stroke="#166534" strokeWidth="3" fill="none" />
        <rect x="6" y="44" width="14" height="14" rx="2" fill="#92400E" />
        <g transform="translate(34 40) rotate(-14) scale(.42)">
          <ellipse cx="50" cy="92" rx="38" ry="6" fill="#000" opacity=".35" />
          <ProductSvg kind={kind} />
        </g>
        <rect width="100" height="100" fill="#FDE68A" opacity=".18" />
      </svg>
    );
  }

  const tiny = photo === "tiny";
  const qty = Math.max(1, Math.min(3, quantity));
  if (qty > 1 && !tiny) {
    const scale = qty === 2 ? 0.62 : 0.46;
    const w = 100 * scale;
    const step = qty === 2 ? 30 : 26;
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <rect width="100" height="100" fill="#fff" />
        {Array.from({ length: qty }).map((_, i) => (
          <g key={i} transform={`translate(${50 - w / 2 + (i - (qty - 1) / 2) * step} ${(100 - w) / 2 + 4}) scale(${scale})`}>
            <ellipse cx="50" cy="96" rx="34" ry="4" fill="#0F172A" opacity=".08" />
            <ProductSvg kind={kind} />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <rect width="100" height="100" fill="#fff" />
      <g transform={tiny ? "translate(58 56) scale(.26)" : "translate(9 7) scale(.82)"}>
        <ellipse cx="50" cy="96" rx="34" ry="4" fill="#0F172A" opacity=".08" />
        <ProductSvg kind={kind} />
      </g>
    </svg>
  );
}
