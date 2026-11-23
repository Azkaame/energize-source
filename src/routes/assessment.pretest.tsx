import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck, CheckCircle2, XCircle, Trophy, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { QUIZ } from "@/data/energize";
import {
  PRETEST_ATTITUDE,
  PRETEST_ESSAYS,
  PRETEST_EXTRA_EMPTY,
  PRETEST_STIMULI,
  type PretestExtraState,
} from "@/data/pretest";
import { ATTITUDE_SCALE } from "@/data/posttest";
import { LikertScale } from "@/components/energize/likert-scale";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/assessment/pretest")({
  head: () => ({
    meta: [
      { title: "Pretest — ENERGIZE E-Modul IPA" },
      {
        name: "description",
        content: "Evaluasi pemahaman awal siswa tentang energi, kendaraan listrik, hilirisasi nikel, dan transisi energi Indonesia.",
      },
      { property: "og:title", content: "Pretest — ENERGIZE E-Modul IPA" },
      {
        property: "og:description",
        content: "Evaluasi pemahaman awal siswa tentang energi, kendaraan listrik, hilirisasi nikel, dan transisi energi Indonesia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PretestPage,
});

function PretestPage() {
  const progress = useProgress();
  const { state, setQuizAnswer, submitQuiz, setActivityState } = progress;
  const quiz = state.quiz;

  const extra: PretestExtraState = {
    ...PRETEST_EXTRA_EMPTY,
    ...(state.activityStates["pretest"] as Partial<PretestExtraState> | undefined),
  };
  const patchExtra = (next: Partial<PretestExtraState>) =>
    setActivityState<PretestExtraState>("pretest", (previous) => ({
      ...PRETEST_EXTRA_EMPTY,
      ...previous,
      ...next,
    }));

  const answered = QUIZ.filter((q) => quiz.answers[q.id] !== undefined).length;
  const essayDone = PRETEST_ESSAYS.every((e) => (extra.essays[e.id] ?? "").trim().length >= 20);
  const attitudeDone = PRETEST_ATTITUDE.every((a) => extra.attitude[a.id] !== undefined);
  const ready = answered === QUIZ.length && essayDone && attitudeDone;
  const submitted = quiz.submitted;

  const attitudeScore = PRETEST_ATTITUDE.reduce((acc, a) => acc + (extra.attitude[a.id] ?? 0), 0);
  const attitudeMax = PRETEST_ATTITUDE.length * 5;

  const handleSubmit = () => {
    submitQuiz();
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
            <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">Pretest Energi</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Terdiri atas 8 soal pilihan ganda, 2 soal uraian, dan 6 pernyataan skala sikap energi.
            </p>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
            <span className="text-muted-foreground">
              {answered} dari {QUIZ.length} soal pilihan ganda terjawab
            </span>
            <span className="font-semibold text-primary">
              {ready ? "Siap dikumpulkan" : "Lengkapi semua bagian"}
            </span>
          </div>
          <Progress value={(answered / QUIZ.length) * 100} className="mt-2 h-2" />
        </div>
      </div>

      {submitted ? (
        <>
          <ResultsCard score={quiz.score} attitude={attitudeScore} max={attitudeMax} />
          <div className="surface-card grid gap-3 rounded-2xl border border-border bg-card p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <p className="text-sm text-muted-foreground">
              Pretest selesai. Kegiatan Pembelajaran 1 sudah terbuka.
            </p>
            <Button asChild className="gap-2 sm:justify-self-end">
              <Link to="/learning/$unit" params={{ unit: "1" }}>
                Lanjut ke Kegiatan 1 <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </>
      ) : null}

      <div className="space-y-4">
        {QUIZ.map((item, index) => {
          const stimulus = item.stimulus
            ? PRETEST_STIMULI.find((st) => st.id === item.stimulus)
            : undefined;
          const selected = quiz.answers[item.id];
          const isCorrect = submitted && selected === item.correct;
          const isWrong = submitted && selected !== undefined && selected !== item.correct;

          return (
            <div key={item.id} className="space-y-3">
              {stimulus ? (
                <article className="surface-card rounded-2xl border border-primary/30 bg-primary-soft/40 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-primary">
                    Bacalah informasi berikut
                  </p>
                  <h2 className="mt-2 text-base font-bold leading-snug">{stimulus.title}</h2>
                  <div className="mt-2 space-y-2 text-sm leading-relaxed">
                    {stimulus.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                    {stimulus.sources.map((src) => (
                      <li key={src.url} className="break-words">
                        {src.label} —{" "}
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary underline underline-offset-2"
                        >
                          Buka sumber
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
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
                  onValueChange={(v) => !submitted && setQuizAnswer(item.id, Number(v))}
                  disabled={submitted}
                  className="gap-2.5"
                >
                  {item.options.map((option, optIndex) => {
                    const isCorrectOption = optIndex === item.correct;
                    const isSelected = selected === optIndex;
                    const showCorrect = submitted && isCorrectOption;
                    const showSelectedWrong = submitted && isSelected && !isCorrectOption;

                    return (
                      <div
                        key={optIndex}
                        className={cn(
                          "flex items-start gap-3 rounded-xl border p-3 transition-colors",
                          showCorrect
                            ? "border-success/40 bg-success/10"
                            : showSelectedWrong
                              ? "border-destructive/40 bg-destructive/10"
                              : "border-border bg-muted/30 hover:bg-muted/60",
                        )}
                      >
                        <RadioGroupItem
                          value={String(optIndex)}
                          id={`${item.id}-${optIndex}`}
                          className="mt-0.5"
                        />
                        <Label
                          htmlFor={`${item.id}-${optIndex}`}
                          className={cn(
                            "flex-1 cursor-pointer text-sm leading-relaxed",
                            showCorrect && "font-semibold text-success",
                            showSelectedWrong && "text-destructive",
                          )}
                        >
                          {String.fromCharCode(65 + optIndex)}. {option}
                        </Label>
                        {showCorrect ? (
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                        ) : showSelectedWrong ? (
                          <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                        ) : null}
                      </div>
                    );
                  })}
                </RadioGroup>

                {submitted ? (
                  <p className="mt-3 rounded-lg bg-primary-soft/50 p-3 text-sm text-primary">
                    <span className="font-semibold">Pembahasan:</span> {item.explanation}
                  </p>
                ) : null}
              </div>
            </div>
          );
        })}

        {PRETEST_ESSAYS.map((essay, index) => (
          <section
            key={essay.id}
            className="surface-card rounded-2xl border border-border bg-card p-5 sm:p-6"
          >
            {essay.intro ? (
              <p className="mb-3 rounded-xl border border-primary/20 bg-primary-soft/40 p-3 text-sm leading-relaxed">
                {essay.intro}
              </p>
            ) : null}
            <h2 className="flex items-start gap-2 text-sm font-semibold">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                {QUIZ.length + index + 1}
              </span>
              <span className="pt-0.5">{essay.question}</span>
            </h2>
            <p className="mt-2 text-xs text-muted-foreground">{essay.hint}</p>
            <Textarea
              value={extra.essays[essay.id] ?? ""}
              onChange={(e) => patchExtra({ essays: { ...extra.essays, [essay.id]: e.target.value } })}
              disabled={submitted}
              rows={5}
              placeholder="Tulis jawabanmu di sini (minimal 20 karakter)…"
              className="mt-3"
            />
          </section>
        ))}

        <section className="surface-card rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-sm font-bold">Skala Sikap Energi</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Pilih satu jawaban yang paling sesuai dengan pendapatmu. STS = Sangat Tidak Setuju,
            TS = Tidak Setuju, S = Setuju, SS = Sangat Setuju.
          </p>
          <ul className="mt-4 space-y-3">
            {PRETEST_ATTITUDE.map((item, index) => (
              <li key={item.id} className="rounded-xl border border-border bg-muted/30 p-3 sm:p-4">
                <p className="text-sm">
                  <span className="font-semibold">{index + 1}. </span>
                  {item.text}
                </p>
                <div className="mt-3">
                  <LikertScale
                    name={item.text}
                    value={extra.attitude[item.id]}
                    disabled={submitted}
                    options={ATTITUDE_SCALE}
                    onChange={(value) => patchExtra({ attitude: { ...extra.attitude, [item.id]: value } })}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {!submitted ? (
        <div className="surface-card sticky bottom-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:static sm:shadow-none">
          <Button onClick={handleSubmit} disabled={!ready} className="w-full gap-2 sm:w-auto" size="lg">
            <ClipboardCheck className="size-4" aria-hidden="true" /> Kumpulkan Jawaban
          </Button>
          {!ready ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Lengkapi seluruh pilihan ganda, dua soal uraian, dan skala sikap sebelum mengumpulkan.
            </p>
          ) : null}
        </div>
      ) : null}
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
        {passed ? <Trophy className="size-8" aria-hidden="true" /> : <Award className="size-8" aria-hidden="true" />}
      </span>
      <h2 className="mt-4 text-2xl font-extrabold tracking-tight">Hasil Pretest</h2>
      <div className="mt-5 flex items-center justify-center gap-3">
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
        Jawaban sudah dikunci dan tidak dapat diulang. Soal uraian akan dinilai guru.
      </p>
    </div>
  );
}
