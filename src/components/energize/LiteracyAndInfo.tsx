import { Link } from "@tanstack/react-router";
import { BrainCircuit, CheckCircle2, Circle, Heart, Wrench } from "lucide-react";
import { Suspense, lazy } from "react";

const LiteracyBarChart = lazy(() =>
  import("@/components/energize/charts").then((m) => ({ default: m.LiteracyBarChart })),
);
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/hooks/use-progress";
import { SectionHeading } from "./sections";
import { cn } from "@/lib/utils";

export function LiteracySection() {
  const progress = useProgress();
  const items = [
    {
      key: "Pengetahuan",
      value: progress.literacy.pengetahuan,
      icon: BrainCircuit,
      desc: "Pemahaman konsep energi dan informasi ilmiah.",
    },
    {
      key: "Sikap",
      value: progress.literacy.sikap,
      icon: Heart,
      desc: "Kepedulian dan pertimbangan terhadap isu energi.",
    },
    {
      key: "Keterampilan",
      value: progress.literacy.keterampilan,
      icon: Wrench,
      desc: "Kemampuan menganalisis bukti dan membuat keputusan.",
    },
  ];

  const chartData = items.map((i) => ({ name: i.key, nilai: i.value }));
  const colors = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-4)"];

  return (
    <section>
      <SectionHeading
        title="Profil Literasi Energi"
        subtitle="Perkembangan profil diperbarui berdasarkan aktivitas dan hasil pembelajaran."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.key} className="surface-card p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <item.icon className="size-4.5" aria-hidden="true" />
              </span>
              <h3 className="min-w-0 truncate text-sm font-bold">{item.key}</h3>
              <span className="ml-auto text-lg font-extrabold text-primary">{item.value}%</span>
            </div>
            <Progress value={item.value} className="mt-4 h-2" />
            <p className="mt-3 text-xs font-semibold text-success">
              {item.value >= 80 ? "Berkembang sangat baik" : "Sedang berkembang"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="surface-card mt-4 p-5">
        <h3 className="text-sm font-bold">Visualisasi Profil Literasi</h3>
        <div className="mt-4 h-56 w-full">
          <Suspense fallback={<div className="h-full w-full animate-pulse rounded-xl bg-muted" />}>
            <LiteracyBarChart data={chartData} colors={colors} />
          </Suspense>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Skor akan diperbarui secara otomatis setelah kamu menyelesaikan kegiatan pembelajaran dan
          evaluasi.
        </p>
      </div>
    </section>
  );
}

export function UnitFlow() {
  const progress = useProgress();
  return (
    <section>
      <SectionHeading
        title="Alur Pembelajaran"
        subtitle="Lima kegiatan pembelajaran dengan model Problem Based Learning."
      />
      <ol className="surface-card space-y-1 p-6">
        {progress.units.map(({ unit, completed, percent }, index) => {
          const current = !completed && progress.currentUnit.id === unit.id;
          return (
            <li key={unit.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full border",
                    completed
                      ? "border-success bg-success text-success-foreground"
                      : current
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-muted text-muted-foreground",
                  )}
                >
                  {completed ? (
                    <CheckCircle2 className="size-4.5" aria-hidden="true" />
                  ) : (
                    <Circle className="size-4" aria-hidden="true" />
                  )}
                </span>
                {index < progress.units.length - 1 ? (
                  <span className="my-1 w-px flex-1 bg-border" aria-hidden="true" />
                ) : null}
              </div>
              <div className="min-w-0 pb-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold">
                    Kegiatan {unit.number}: {unit.title}
                  </h3>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                      completed
                        ? "bg-success/10 text-success"
                        : current
                          ? "bg-primary-soft text-primary"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {completed ? "Selesai" : current ? "Sedang dipelajari" : `${percent}%`}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{unit.summary}</p>
                <Button asChild variant="outline" size="sm" className="mt-3">
                  <Link to="/learning/$unit" params={{ unit: unit.slug }}>
                    Buka Kegiatan
                  </Link>
                </Button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
