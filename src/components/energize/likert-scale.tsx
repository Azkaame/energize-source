import { cn } from "@/lib/utils";

export type LikertOption = { value: number; short: string; label: string };

export const DEFAULT_LIKERT_OPTIONS: LikertOption[] = [
  { value: 1, short: "STS", label: "Sangat Tidak Setuju" },
  { value: 2, short: "TS", label: "Tidak Setuju" },
  { value: 3, short: "S", label: "Setuju" },
  { value: 4, short: "SS", label: "Sangat Setuju" },
];

type Props = {
  name: string;
  value?: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  options?: LikertOption[];
};

/** Segmented Likert control: short code + full label, highlights the selected step. */
export function LikertScale({
  name,
  value,
  onChange,
  disabled,
  options = DEFAULT_LIKERT_OPTIONS,
}: Props) {
  return (
    <div
      role="radiogroup"
      aria-label={name}
      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.short}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            onClick={() => onChange(opt.value)}
            className={cn(
              "group flex flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 text-center transition-all disabled:cursor-not-allowed disabled:opacity-70",
              active
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "border-border bg-card hover:border-primary/40 hover:bg-primary/5",
            )}
          >
            <span className="text-sm font-bold tracking-wide">{opt.short}</span>
            <span
              className={cn(
                "text-[10px] leading-tight",
                active ? "text-primary-foreground/85" : "text-muted-foreground",
              )}
            >
              {opt.label}
            </span>
            <span
              className={cn(
                "mt-1 h-1 w-8 rounded-full transition-colors",
                active ? "bg-primary-foreground/70" : "bg-border group-hover:bg-primary/30",
              )}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}
