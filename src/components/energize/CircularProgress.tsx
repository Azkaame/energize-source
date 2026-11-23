import { cn } from "@/lib/utils";

type Props = {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
  caption?: string;
  className?: string;
};

export function CircularProgress({
  value,
  size = 120,
  stroke = 10,
  color = "var(--color-primary)",
  label,
  caption,
  className,
}: Props) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={`${label ?? "Progres"} ${clamped} persen`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--color-muted)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ transition: "stroke-dashoffset 600ms ease" }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-xl font-extrabold leading-none" style={{ color }}>
              {clamped}%
            </p>
            {caption ? (
              <p className="mt-1 text-[10px] font-medium text-muted-foreground">{caption}</p>
            ) : null}
          </div>
        </div>
      </div>
      {label ? <p className="text-sm font-bold">{label}</p> : null}
    </div>
  );
}
