import type { Tone } from "@/lib/content/types";
import { getIcon, type IconKey } from "@/lib/icons";
import { TONE, cn } from "@/lib/tones";

const SIZE = {
  sm: { box: "h-8 w-8 rounded-xl", icon: 16 },
  md: { box: "h-11 w-11 rounded-2xl", icon: 22 },
  lg: { box: "h-14 w-14 rounded-2xl", icon: 28 },
};

export function IconBadge({
  icon,
  tone = "primary",
  size = "md",
  solid = false,
  className,
}: {
  icon: IconKey;
  tone?: Tone;
  size?: keyof typeof SIZE;
  solid?: boolean;
  className?: string;
}) {
  const Icon = getIcon(icon);
  const t = TONE[tone];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        SIZE[size].box,
        solid ? t.solid : cn(t.soft, t.text),
        className,
      )}
    >
      <Icon size={SIZE[size].icon} strokeWidth={2.4} />
    </span>
  );
}
