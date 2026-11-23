import { UNLOCK_ALL } from "@/lib/access";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SectionHeading } from "@/components/energize/sections";
import { useProgress } from "@/hooks/use-progress";

const title = "Learning — Kegiatan Pembelajaran 1–5 | ENERGIZE";
const description =
  "Lima kegiatan pembelajaran ENERGIZE: orientasi masalah, perubahan energi, kendaraan listrik, hilirisasi nikel, dan keputusan berbasis bukti.";

export const Route = createFileRoute("/learning/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningIndex,
});

function LearningIndex() {
  const progress = useProgress();
  const pretestDone = progress.state.quiz.submitted;

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Kegiatan Pembelajaran Energi</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Pelajari konsep energi dan analisis isu transisi energi Indonesia melalui lima kegiatan pembelajaran interaktif.
        </p>
      </div>
      <SectionHeading
        title="Daftar Kegiatan"
        subtitle="Setiap kegiatan berisi materi, isu berupa artikel atau video, aktivitas interaktif, dan refleksi singkat."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {progress.units.map(({ unit, completed, percent }, index) => {
          const locked =
            !UNLOCK_ALL && (!pretestDone || (index > 0 && !progress.units[index - 1].completed));
          return (
          <article key={unit.id} className="surface-card flex flex-col p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <unit.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-muted-foreground">
                  Kegiatan Pembelajaran {unit.number}
                </p>
                <p className="truncate text-xs text-muted-foreground">{unit.stage}</p>
              </div>
              <span
                className={
                  completed
                    ? "ml-auto shrink-0 rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-semibold text-success"
                    : "ml-auto shrink-0 rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"
                }
              >
                {completed ? "Selesai" : locked ? "Terkunci" : `${percent}%`}
              </span>
            </div>
            <h2 className="mt-4 text-sm font-bold">{unit.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{unit.summary}</p>
            <Progress value={locked ? 0 : percent} className="mt-4 h-2" />
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="size-3.5" aria-hidden="true" /> {unit.duration}
            </p>
            {locked ? (
              !pretestDone ? (
                <Button asChild variant="outline" className="mt-4 w-full gap-2">
                  <Link to="/assessment/pretest">
                    <Lock className="size-4" aria-hidden="true" /> Kerjakan pretest dulu
                  </Link>
                </Button>
              ) : (
                <Button disabled className="mt-4 w-full gap-2">
                  <Lock className="size-4" aria-hidden="true" /> Selesaikan Kegiatan{" "}
                  {unit.number - 1} dulu
                </Button>
              )
            ) : (
              <Button asChild className="mt-4 w-full gap-2">
                <Link to="/learning/$unit" params={{ unit: unit.slug }}>
                  {completed ? "Tinjau Kegiatan" : "Buka Kegiatan"}{" "}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            )}
          </article>
          );
        })}
      </div>

    </div>
  );
}
