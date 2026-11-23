import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, ClipboardCheck, Lock, Trophy, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { LEARNING_UNITS } from "@/data/energize";
import {
  ATTITUDE_SCALE,
  POSTTEST_ATTITUDE,
  POSTTEST_EMPTY,
  POSTTEST_ESSAYS,
  POSTTEST_ITEMS,
  POSTTEST_STIMULI,
  type PosttestState,
} from "@/data/posttest";
import { LikertScale } from "@/components/energize/likert-scale";
import { useProgress } from "@/hooks/use-progress";
import { UNLOCK_ALL } from "@/lib/access";
import { cn } from "@/lib/utils";

const title = "Posttest — ENERGIZE E-Modul IPA";
const description =
  "Posttest ENERGIZE: soal literasi energi tentang bus listrik, hilirisasi nikel, dan transisi energi Indonesia beserta skala sikap energi.";

export const Route = createFileRoute("/assessment/posttest")({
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
  component: PosttestPage,
});

function PosttestPage() {
  const progress = useProgress();
  const s: PosttestState = {
    ...POSTTEST_EMPTY,
    ...(progress.state.activityStates["posttest"] as Partial<PosttestState> | undefined),
  };
  const patch = (next: Partial<PosttestState>) =>
    progress.setActivityState<PosttestState>("posttest", (previous) => ({
      ...POSTTEST_EMPTY,
      ...previous,
      ...next,
    }));

  const allUnitsDone = progress.completedUnits === LEARNING_UNITS.length;

  const answered = POSTTEST_ITEMS.filter((i) => s.answers[i.id] !== undefined).length;
  const essayDone = POSTTEST_ESSAYS.every((e) => (s.essays[e.id] ?? "").trim().length >= 20);
  const attitudeDone = POSTTEST_ATTITUDE.every((a) => s.attitude[a.id] !== undefined);
  const ready = answered === POSTTEST_ITEMS.length && essayDone && attitudeDone;

  const attitudeScore = POSTTEST_ATTITUDE.reduce((acc, a) => acc + (s.attitude[a.id] ?? 0), 0);
  const attitudeMax = POSTTEST_ATTITUDE.length * 5;

  if (!allUnitsDone && !s.submitted && !UNLOCK_ALL) {
    return (
      <div className="mx-auto max-w-3xl">
        <section className="surface-card p-6 text-center sm:p-10">
          <span className="mx-auto grid size-12 place-items-center rounded-xl bg-muted">
            <Lock className="size-5 text-muted-foreground" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold tracking-tight sm:text-2xl">
            Posttest masih terkunci
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Selesaikan Kegiatan Pembelajaran 1 sampai 5 terlebih dahulu untuk membuka posttest.
          </p>
          <Button asChild className="mt-6 w-full gap-2 sm:w-auto">
            <Link to="/learning">
              <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke Learning
            </Link>
          </Button>
        </section>
      </div>
    );
  }

  const handleSubmit = () => {
    const correct = POSTTEST_ITEMS.filter((i) => s.answers[i.id] === i.correct).length;
    const score = Math.round((correct / POSTTEST_ITEMS.length) * 100);
    patch({ submitted: true, score });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="surface-card rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary sm:size-14">
            <ClipboardCheck className="size-6 sm:size-7" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">Posttest Energi</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Ukur pemahaman akhirmu tentang energi, kendaraan listrik, hilirisasi nikel, dan
              transisi energi Indonesia.
            </p>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-muted-foreground">
              {answered} dari {POSTTEST_ITEMS.length} soal pilihan ganda terjawab
            </span>
            <span className="font-semibold text-primary">
              {ready ? "Siap dikumpulkan" : "Lengkapi semua bagian"}
            </span>
          </div>
          <Progress value={(answered / POSTTEST_ITEMS.length) * 100} className="mt-2 h-2" />
        </div>
      </div>

      {s.submitted ? <ResultsCard score={s.score} attitude={attitudeScore} max={attitudeMax} /> : null}

      <div className="space-y-4">
        {POSTTEST_ITEMS.map((item, index) => {
          const stimulus = item.stimulus
            ? POSTTEST_STIMULI.find((st) => st.id === item.stimulus)
            : undefined;
          const selected = s.answers[item.id];
          const isCorrect = s.submitted && selected === item.correct;
          const isWrong = s.submitted && selected !== undefined && selected !== item.correct;

          return (
            <div key={item.id} className="space-y-3">
              {stimulus ? (
                <div className="surface-card rounded-2xl border border-primary/30 bg-primary-soft/40 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-primary">
                    Bacalah informasi berikut!
                  </p>
                  <p className="mt-2 text-sm leading-relaxed">{stimulus.text}</p>
                  <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                    {stimulus.sources.map((src) => (
                      <li key={src.url}>
                        {src.label} —{" "}
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary underline underline-offset-2"
                        >
                          {src.url}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div
                className={cn(
                  "surface-card rounded-2xl border border-border bg-card p-5 sm:p-6",
                  isCorrect && "border-success/50 bg-success/5",
                  isWrong && "border-destructive/50 bg-destructive/5",
                )}
              >
                <p className="mb-3 flex items-start gap-2 text-sm font-semibold">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{item.question}</span>
                </p>

                <RadioGroup
                  value={selected !== undefined ? String(selected) : ""}
                  onValueChange={(v) => !s.submitted && patch({ answers: { ...s.answers, [item.id]: Number(v) } })}
                  disabled={s.submitted}
                  className="gap-2.5"
                >
                  {item.options.map((option, optIndex) => {
                    const showCorrect = s.submitted && optIndex === item.correct;
                    const showSelectedWrong =
                      s.submitted && selected === optIndex && optIndex !== item.correct;
                    return (
                      <div
                        key={optIndex}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border p-3 transition-colors",
                          showCorrect
                            ? "border-success/40 bg-success/10"
                            : showSelectedWrong
                              ? "border-destructive/40 bg-destructive/10"
                              : "border-border bg-muted/30 hover:bg-muted/60",
                        )}
                      >
                        <RadioGroupItem value={String(optIndex)} id={`${item.id}-${optIndex}`} />
                        <Label
                          htmlFor={`${item.id}-${optIndex}`}
                          className={cn(
                            "flex-1 cursor-pointer text-sm",
                            showCorrect && "font-semibold text-success",
                            showSelectedWrong && "text-destructive",
                          )}
                        >
                          {String.fromCharCode(65 + optIndex)}. {option}
                        </Label>
                        {showCorrect ? (
                          <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                        ) : showSelectedWrong ? (
                          <XCircle className="size-4 text-destructive" aria-hidden="true" />
                        ) : null}
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>
            </div>
          );
        })}

        {POSTTEST_ESSAYS.map((essay, index) => (
          <section key={essay.id} className="surface-card rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 className="flex items-start gap-2 text-sm font-semibold">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                {POSTTEST_ITEMS.length + index + 1}
              </span>
              <span className="pt-0.5">{essay.question}</span>
            </h2>
            <p className="mt-2 text-xs text-muted-foreground">{essay.hint}</p>
            <Textarea
              value={s.essays[essay.id] ?? ""}
              onChange={(e) => patch({ essays: { ...s.essays, [essay.id]: e.target.value } })}
              disabled={s.submitted}
              rows={5}
              placeholder="Tulis jawabanmu di sini (minimal 20 karakter)…"
              className="mt-3"
            />
          </section>
        ))}

        <section className="surface-card rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-sm font-bold">Skala Sikap Energi</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Pilih satu jawaban yang paling sesuai dengan pendapatmu.
          </p>
          <ul className="mt-4 space-y-3">
            {POSTTEST_ATTITUDE.map((item, index) => (
              <li key={item.id} className="rounded-xl border border-border bg-muted/30 p-3 sm:p-4">
                <p className="text-sm">
                  <span className="font-semibold">{index + 1}. </span>
                  {item.text}
                </p>
                <div className="mt-3">
                  <LikertScale
                    name={item.text}
                    value={s.attitude[item.id]}
                    disabled={s.submitted}
                    options={ATTITUDE_SCALE}
                    onChange={(value) =>
                      patch({ attitude: { ...s.attitude, [item.id]: value } })
                    }
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

      </div>

      {!s.submitted ? (
        <div className="surface-card sticky bottom-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:static sm:shadow-none">
          <Button onClick={handleSubmit} disabled={!ready} className="w-full gap-2 sm:w-auto" size="lg">
            <ClipboardCheck className="size-4" aria-hidden="true" /> Kumpulkan Posttest
          </Button>
          {!ready ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Lengkapi seluruh pilihan ganda, dua soal uraian, dan skala sikap sebelum
              mengumpulkan.
            </p>
          ) : null}
        </div>
      ) : (
        <Button asChild variant="outline" className="w-full gap-2 sm:w-auto">
          <Link to="/assessment">
            <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke Assessment
          </Link>
        </Button>
      )}
    </div>
  );
}

function ResultsCard({ score, attitude, max }: { score: number; attitude: number; max: number }) {
  const passed = score >= 80;
  return (
    <div
      className={cn(
        "surface-card rounded-2xl border border-border bg-card p-6 text-center sm:p-8",
        passed ? "border-success/40 bg-success/5" : "border-primary/40 bg-primary/5",
      )}
    >
      <span
        className={cn(
          "mx-auto grid size-16 place-items-center rounded-full",
          passed ? "bg-success/10 text-success" : "bg-primary/10 text-primary",
        )}
      >
        <Trophy className="size-8" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-2xl font-extrabold tracking-tight">Hasil Posttest</h2>
      <div className="mt-4 flex items-center justify-center gap-3">
        <span className={cn("text-4xl font-extrabold", passed ? "text-success" : "text-primary")}>
          {score}
        </span>
        <span className="text-lg text-muted-foreground">/ 100</span>
      </div>
      <Progress value={score} className="mt-4 h-3" />
      <p className="mt-4 text-sm text-muted-foreground">
        Skor skala sikap energi: <span className="font-semibold text-foreground">{attitude}</span> dari {max}
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        Jawaban sudah dikunci dan tidak dapat diulang.
      </p>
    </div>
  );
}
