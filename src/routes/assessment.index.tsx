import { UNLOCK_ALL } from "@/lib/access";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ClipboardCheck, FlaskConical, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LEARNING_UNITS, QUIZ } from "@/data/energize";
import { POSTTEST_EMPTY, POSTTEST_ITEMS, type PosttestState } from "@/data/posttest";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

const title = "Assessment — Pretest, Evaluasi, Posttest | ENERGIZE";
const description =
  "Pusat asesmen ENERGIZE: kerjakan pretest sebelum Kegiatan 1, periksa evaluasi formatif setiap kegiatan, dan selesaikan posttest setelah Kegiatan 5.";

export const Route = createFileRoute("/assessment/")({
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
  component: AssessmentHub,
});

function AssessmentHub() {
  const progress = useProgress();
  const pretest = progress.state.quiz;
  const posttest = {
    ...POSTTEST_EMPTY,
    ...(progress.state.activityStates["posttest"] as Partial<PosttestState> | undefined),
  };
  const allUnitsDone = UNLOCK_ALL || progress.completedUnits === LEARNING_UNITS.length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Assessment</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Semua asesmen tersedia di sini: pretest sebelum Kegiatan 1, evaluasi formatif tiap
          kegiatan, dan posttest setelah Kegiatan 5.
        </p>
      </header>

      <section
        className={cn(
          "surface-card grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6",
          pretest.submitted && "border-success/40 bg-success/5",
        )}
      >
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
            <ClipboardCheck className="size-3.5" aria-hidden="true" /> PRETEST
          </span>
          <h2 className="mt-3 text-base font-extrabold tracking-tight sm:text-lg">
            Pretest Energi&nbsp;
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {pretest.submitted
              ? `Sudah dikerjakan. Nilai kamu ${pretest.score}/100.`
              : "Wajib dikerjakan sebelum membuka Kegiatan Pembelajaran 1."}
          </p>
        </div>
        <Button asChild className="gap-2 sm:justify-self-end">
          <Link to="/assessment/pretest">
            {pretest.submitted ? "Lihat Hasil" : "Kerjakan Pretest"}{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </section>

      <section className="surface-card p-5 sm:p-6">
        <h2 className="text-base font-extrabold tracking-tight sm:text-lg">
          Evaluasi Formatif Kegiatan 1–5
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Hasil evaluasi di akhir setiap kegiatan pembelajaran.
        </p>
        <ul className="mt-4 space-y-3">
          {progress.units.map(({ unit, completed, percent }, index) => {
            const state = progress.state.activityStates[`activity${unit.number}`] as
              | { quizSubmitted?: boolean; quizScore?: number }
              | undefined;
            const locked =
              !UNLOCK_ALL &&
              (!pretest.submitted || (index > 0 && !progress.units[index - 1].completed));
            return (
              <li
                key={unit.id}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-muted/30 p-3"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                  <FlaskConical className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">
                    Kegiatan {unit.number}: {unit.title}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {locked
                      ? "Terkunci"
                      : state?.quizSubmitted
                        ? `Evaluasi selesai — skor ${state.quizScore ?? 0}/100`
                        : completed
                          ? "Kegiatan selesai"
                          : `Progres ${percent}%`}
                  </span>
                </span>
                {locked ? (
                  <Button disabled size="sm" variant="outline" className="gap-1.5">
                    <Lock className="size-3.5" aria-hidden="true" /> Terkunci
                  </Button>
                ) : (
                  <Button asChild size="sm" variant="outline" className="gap-1.5">
                    <Link to="/learning/$unit" params={{ unit: unit.slug }}>
                      {completed ? "Tinjau" : "Buka"}{" "}
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
        <Progress
          value={(progress.completedUnits / LEARNING_UNITS.length) * 100}
          className="mt-4 h-2"
        />
      </section>

      <section
        className={cn(
          "surface-card grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6",
          posttest.submitted && "border-success/40 bg-success/5",
        )}
      >
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
            <CheckCircle2 className="size-3.5" aria-hidden="true" /> POSTTEST
          </span>
          <h2 className="mt-3 text-base font-extrabold tracking-tight sm:text-lg">
            Posttest Energi&nbsp;
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {posttest.submitted
              ? `Sudah dikerjakan. Nilai kamu ${posttest.score}/100.`
              : allUnitsDone
                ? "Kegiatan 1–5 sudah selesai. Posttest siap dikerjakan."
                : "Terbuka setelah Kegiatan Pembelajaran 5 selesai."}
          </p>
        </div>
        {allUnitsDone || posttest.submitted ? (
          <Button asChild className="gap-2 sm:justify-self-end">
            <Link to="/assessment/posttest">
              {posttest.submitted ? "Lihat Hasil" : "Kerjakan Posttest"}{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : (
          <Button disabled className="gap-2 sm:justify-self-end">
            <Lock className="size-4" aria-hidden="true" /> Terkunci
          </Button>
        )}
      </section>
    </div>
  );
}
