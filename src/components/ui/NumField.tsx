"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/tones";
import { numToField, parseNum } from "@/lib/tools/pricing-channels";

/** Campo numérico em formato brasileiro (vírgula decimal), com prefixo/sufixo. */
export function NumField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  big,
  compact,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  big?: boolean;
  compact?: boolean;
}) {
  const [text, setText] = useState(value ? numToField(value) : "");
  useEffect(() => {
    if (parseNum(text) !== value) setText(value ? numToField(value) : "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <label
      className={cn(
        "flex flex-col justify-between rounded-2xl border-2 border-line bg-white focus-within:border-primary",
        compact ? "rounded-xl px-2 py-1.5" : "px-3 py-2",
      )}
    >
      {!compact && <span className="block text-[11px] font-extrabold uppercase tracking-wide text-muted">{label}</span>}
      <span className="flex items-baseline gap-1">
        {prefix && <span className={cn("whitespace-nowrap font-bold text-slate-400", compact ? "text-xs" : "text-sm")}>{prefix}</span>}
        <input
          inputMode="decimal"
          aria-label={label}
          value={text}
          placeholder="0"
          onChange={(e) => {
            const t = e.target.value.replace(/[^\d.,]/g, "").slice(0, 10);
            setText(t);
            onChange(parseNum(t));
          }}
          className={cn(
            "w-full min-w-0 bg-transparent font-black text-ink outline-none placeholder:text-slate-300",
            big ? "text-2xl" : compact ? "text-sm" : "text-lg",
          )}
        />
        {suffix && <span className={cn("font-bold text-slate-400", compact ? "text-xs" : "text-sm")}>{suffix}</span>}
      </span>
    </label>
  );
}
