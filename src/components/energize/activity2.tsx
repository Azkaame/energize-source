import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  GripVertical,
  Lightbulb,
  PartyPopper,
  Play,
  RefreshCcw,
  Save,
  Send,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  A2_ANIMATIONS,
  A2_ARTICLE,
  A2_BADGE,
  A2_CHALLENGE_QUESTIONS,
  A2_CHALLENGE_STORY,
  A2_CHALLENGE_TITLE,
  A2_CLARIFICATION,
  A2_CLARIFICATION_CHAIN,
  A2_CLARIFICATION_EXTRA,
  A2_CONCEPT_QUESTIONS,
  A2_DID_YOU_KNOW,
  A2_DRAG_CHANGES,
  A2_DRAG_FEEDBACK,
  A2_DRAG_ITEMS,
  A2_DRAG_SOURCES,
  A2_EVAL_INTRO,
  A2_INTRO,
  A2_LIKERT_SCALE,
  A2_LIKERT_STATEMENTS,
  A2_OBSERVE_HINTS,
  A2_OBSERVE_QUESTIONS,
  A2_OPEN_REFLECTION,
  A2_PEER_ANSWERS,
  A2_PREDICTION_FEEDBACK,
  A2_PREDICTION_OPTIONS,
  A2_PREDICTION_QUESTION,
  A2_QUIZ,
  A2_RUBRIC,
  A2_RUBRIC_NOTE,
  A2_SOURCE_OPTIONS,
  A2_STEPS,
} from "@/data/activity2";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

/* ------------------------------ penyimpanan ------------------------------ */

type A2State = {
  started: boolean;
  prediction: string;
  predictionSaved: boolean;
  animationsSeen: string[];
  observe: Record<string, string>;
  observeSent: boolean;
  placedSource: Record<string, string>;
  placedChange: Record<string, string>;
  dragChecked: boolean;
  articleAnswers: Record<string, string>;
  articleSent: boolean;
  concept: Record<string, string>;
  conceptSaved: boolean;
  reviseChoice: "" | "ya" | "tidak";
  quiz: Record<string, number>;
  quizSubmitted: boolean;
  quizScore: number;
  challenge: Record<string, string>;
  challengeSent: boolean;
  likert: Record<string, number>;
  reflectionNote: string;
  reflectionSent: boolean;
};

const EMPTY: A2State = {
  started: false,
  prediction: "",
  predictionSaved: false,
  animationsSeen: [],
  observe: {},
  observeSent: false,
  placedSource: {},
  placedChange: {},
  dragChecked: false,
  articleAnswers: {},
  articleSent: false,
  concept: {},
  conceptSaved: false,
  reviseChoice: "",
  quiz: {},
  quizSubmitted: false,
  quizScore: 0,
  challenge: {},
  challengeSent: false,
  likert: {},
  reflectionNote: "",
  reflectionSent: false,
};

function useActivity2() {
  const progress = useProgress();
  const state = { ...EMPTY, ...(progress.state.activityStates["activity2"] as Partial<A2State> | undefined) };
  const patch = (next: Partial<A2State>) =>
    progress.setActivityState<A2State>("activity2", (previous) => ({ ...EMPTY, ...previous, ...next }));
  return { state, patch };
}

/* -------------------------------- potongan ------------------------------- */

function Block({
  part,
  title,
  subtitle,
  children,
}: {
  part?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="surface-card p-5 sm:p-6">
      {part ? (
        <span className="inline-flex rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold tracking-wide text-primary uppercase">
          {part}
        </span>
      ) : null}
      <h2 className={cn("text-lg font-extrabold tracking-tight sm:text-xl", part && "mt-3")}>
        {title}
      </h2>
      {subtitle ? <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p> : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function QuestionBox({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <p className="text-sm font-semibold">{label}</p>
      <Textarea
        className="mt-2 resize-y"
        rows={rows}
        value={value}
        placeholder="Tuliskan jawabanmu di sini ..."
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

/* ------------------------------ animasi rantai ---------------------------- */

function EnergyAnimation({
  data,
  seen,
  onSeen,
}: {
  data: (typeof A2_ANIMATIONS)[number];
  seen: boolean;
  onSeen: () => void;
}) {
  const [step, setStep] = useState(seen ? data.chain.length : 0);

  useEffect(() => {
    if (step === 0 || step >= data.chain.length) return;
    const t = window.setTimeout(() => setStep((v) => v + 1), 700);
    return () => window.clearTimeout(t);
  }, [step, data.chain.length]);

  useEffect(() => {
    if (step >= data.chain.length) onSeen();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const done = step >= data.chain.length;

  return (
    <div className="rounded-xl border border-border bg-muted/40 p-4">
      <p className="text-sm font-bold">{data.title}</p>
      <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2">
        {data.chain.map((c, i) => (
          <li key={c} className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-300",
                i < step
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground opacity-60",
              )}
            >
              {c}
            </span>
            {i < data.chain.length - 1 ? (
              <span aria-hidden="true" className="text-primary">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          size="sm"
          variant={done ? "outline" : "default"}
          className="w-full gap-2 sm:w-auto"
          onClick={() => setStep(1)}
        >
          {done ? (
            <>
              <RefreshCcw className="size-3.5" aria-hidden="true" /> Putar ulang
            </>
          ) : (
            <>
              <Play className="size-3.5" aria-hidden="true" /> Jalankan Animasi
            </>
          )}
        </Button>
        {done ? <p className="text-xs text-muted-foreground">{data.note}</p> : null}
      </div>
    </div>
  );
}

/* ------------------------------- komponen -------------------------------- */

export function Activity2() {
  const { state: s, patch } = useActivity2();
  const progress = useProgress();

  const allAnimationsSeen = A2_ANIMATIONS.every((a) => s.animationsSeen.includes(a.id));
  const dragComplete = A2_DRAG_ITEMS.every((d) => s.placedSource[d.id] && s.placedChange[d.id]);
  const dragCorrect = A2_DRAG_ITEMS.every(
    (d) => s.placedSource[d.id] === d.source && s.placedChange[d.id] === d.change,
  );
  const finished = s.quizSubmitted && s.challengeSent && s.reflectionSent;

  // Tandai kegiatan 2 selesai (juga untuk siswa yang sudah menyelesaikan sebelum perbaikan ini).
  useEffect(() => {
    if (finished && !progress.isTaskDone("kp-2", "match")) {
      progress.setTask("kp-2", "match", true);
    }
  }, [finished, progress]);
  const stepDone = [
    allAnimationsSeen,
    s.observeSent && s.dragChecked,
    s.articleSent,
    s.conceptSaved,
    finished,
  ];

  return (
    <div className="space-y-6">
      <section className="surface-card overflow-hidden">
        <div className="bg-primary p-6 text-primary-foreground sm:p-8">
          <p className="text-xs font-semibold tracking-wide uppercase opacity-90">Activity 2</p>
          <h1 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
            Dari mana energi yang kita gunakan berasal?
          </h1>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-muted-foreground">{A2_INTRO}</p>
          {!s.started ? (
            <Button
              size="lg"
              className="mt-6 w-full gap-2 sm:w-auto"
              onClick={() => patch({ started: true })}
            >
              <Play className="size-4" aria-hidden="true" /> Mulai Menyelidiki
            </Button>
          ) : null}
        </div>
      </section>

      {!s.started ? null : (
        <>
          {/* progress langkah */}
          <nav aria-label="Alur kegiatan" className="surface-card p-4">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-xs font-semibold">
              {A2_STEPS.map((label, i) => (
                <li key={label} className="flex items-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1.5",
                      stepDone[i]
                        ? "bg-success/10 text-success"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {label} {stepDone[i] ? "✓" : ""}
                  </span>
                  {i < A2_STEPS.length - 1 ? (
                    <span aria-hidden="true" className="text-muted-foreground">
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>

          {/* BAGIAN 1 */}
          <Block
            part="Bagian 1 • Menyelidiki Sumber Energi"
            title={A2_PREDICTION_QUESTION}
            subtitle="Amati sumber energi berikut, lalu simpan prediksimu. Belum ada jawaban benar atau salah."
          >
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {A2_SOURCE_OPTIONS.map((o) => (
                <li
                  key={o.id}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-muted/40 p-4 text-center"
                >
                  <span aria-hidden="true" className="text-2xl">
                    {o.emoji}
                  </span>
                  <span className="text-sm font-semibold">{o.label}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm font-bold">Prediksi</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {A2_PREDICTION_OPTIONS.map((opt) => (
                <label
                  key={opt}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
                    s.prediction === opt
                      ? "border-primary bg-primary-soft"
                      : "border-border bg-card hover:bg-muted",
                  )}
                >
                  <input
                    type="radio"
                    name="a2-prediksi"
                    className="size-4 accent-[var(--color-primary)]"
                    checked={s.prediction === opt}
                    onChange={() => patch({ prediction: opt, predictionSaved: false })}
                  />
                  {opt}
                </label>
              ))}
            </div>
            <Button
              className="mt-4 w-full gap-2 sm:w-auto"
              disabled={!s.prediction}
              onClick={() => {
                patch({ predictionSaved: true });
                toast.success("Prediksimu tersimpan");
              }}
            >
              <Save className="size-4" aria-hidden="true" /> Simpan
            </Button>
            {s.predictionSaved ? (
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-primary-soft p-4 text-sm font-medium text-primary">
                <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {A2_PREDICTION_FEEDBACK}
              </p>
            ) : null}
          </Block>

          {/* BAGIAN 2 */}
          {s.predictionSaved ? (
            <Block
              part="Bagian 2 • Mengamati"
              title="Animasi Interaktif Perubahan Energi"
              subtitle="Jalankan ketiga animasi berikut. Animasi dapat diputar ulang."
            >
              <div className="rounded-xl border border-primary/30 bg-primary-soft p-4">
                <p className="text-sm font-bold text-primary">Sebelum melanjutkan, perhatikan:</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {A2_OBSERVE_HINTS.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span aria-hidden="true">✅</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 space-y-3">
                {A2_ANIMATIONS.map((a) => (
                  <EnergyAnimation
                    key={a.id}
                    data={a}
                    seen={s.animationsSeen.includes(a.id)}
                    onSeen={() =>
                      s.animationsSeen.includes(a.id)
                        ? undefined
                        : patch({ animationsSeen: [...s.animationsSeen, a.id] })
                    }
                  />
                ))}
              </div>

              {allAnimationsSeen ? (
                <div className="mt-6 space-y-4 border-t border-border pt-5">
                  <p className="text-sm font-bold">Setelah Mengamati</p>
                  {A2_OBSERVE_QUESTIONS.map((q, i) => (
                    <QuestionBox
                      key={q.id}
                      label={`${i + 1}. ${q.text}`}
                      value={s.observe[q.id] ?? ""}
                      onChange={(v) => patch({ observe: { ...s.observe, [q.id]: v } })}
                    />
                  ))}
                  <Button
                    className="w-full gap-2 sm:w-auto"
                    disabled={A2_OBSERVE_QUESTIONS.some((q) => !(s.observe[q.id] ?? "").trim())}
                    onClick={() => {
                      patch({ observeSent: true });
                      toast.success("Jawaban pengamatanmu terkirim");
                    }}
                  >
                    <Send className="size-4" aria-hidden="true" /> Kirim
                  </Button>
                </div>
              ) : null}
            </Block>
          ) : null}

          {/* BAGIAN 3 */}
          {s.observeSent ? (
            <Block
              part="Bagian 3 • Menyelidiki"
              title="Pasangkan Alat, Sumber Energi, dan Perubahan Energi"
              subtitle="Ketuk kartu sumber energi atau perubahan energi, lalu ketuk kotak yang sesuai. Bisa juga diseret."
            >
              <DragMatch
                placedSource={s.placedSource}
                placedChange={s.placedChange}
                checked={s.dragChecked}
                onPlaceSource={(id, v) => {
                  if (s.dragChecked) return;
                  patch({ placedSource: { ...s.placedSource, [id]: v }, dragChecked: false });
                }}
                onPlaceChange={(id, v) => {
                  if (s.dragChecked) return;
                  patch({ placedChange: { ...s.placedChange, [id]: v }, dragChecked: false });
                }}
              />
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button
                  className="w-full sm:w-auto"
                  disabled={!dragComplete || s.dragChecked}
                  onClick={() => {
                    patch({ dragChecked: true });
                    toast[dragCorrect ? "success" : "error"](
                      dragCorrect
                        ? "Semua pasangan tepat!"
                        : "Masih ada pasangan yang perlu diperbaiki.",
                    );
                  }}
                >
                  {s.dragChecked ? "Jawaban terkunci" : "Periksa Jawaban"}
                </Button>
              </div>
              {s.dragChecked && dragCorrect ? (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-success/10 p-4 text-sm font-medium text-success">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {A2_DRAG_FEEDBACK}
                </p>
              ) : null}
            </Block>
          ) : null}

          {/* BAGIAN 4 */}
          {s.dragChecked ? (
            <Block
              part="Bagian 4 • Menghubungkan Informasi"
              title={A2_ARTICLE.title}
              subtitle="Bacalah artikel berikut, lalu jawab pertanyaannya."
            >
              <div className="space-y-3">
                {A2_ARTICLE.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="text-sm leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {A2_ARTICLE.links.map((link) => (
                  <li key={link.title}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-full flex-col gap-1 rounded-xl border border-border bg-muted/40 p-4 transition-colors hover:bg-muted"
                    >
                      <span className="text-sm font-semibold">{link.title}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                        {link.source} <ExternalLink className="size-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-4 border-t border-border pt-5">
                <p className="text-sm font-bold">Aktivitas — Analisis Informasi</p>
                {A2_ARTICLE.questions.map((q, i) => (
                  <QuestionBox
                    key={q.id}
                    label={`Pertanyaan ${i + 1}. ${q.text}`}
                    value={s.articleAnswers[q.id] ?? ""}
                    onChange={(v) => patch({ articleAnswers: { ...s.articleAnswers, [q.id]: v } })}
                    rows={4}
                  />
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A2_ARTICLE.questions.some((q) => !(s.articleAnswers[q.id] ?? "").trim())}
                onClick={() => {
                  patch({ articleSent: true });
                  toast.success("Jawabanmu terkirim");
                }}
              >
                <Send className="size-4" aria-hidden="true" /> Kirim Jawaban
              </Button>
            </Block>
          ) : null}

          {/* BAGIAN 5 */}
          {s.articleSent ? (
            <Block
              part="Bagian 5 • Menemukan Konsep"
              title="Membangun Kesimpulan"
              subtitle="Berikut ringkasan hasil investigasimu. Jawablah pertanyaan penuntun berikut."
            >
              <div className="rounded-xl border border-border bg-muted/40 p-4 text-sm">
                <p className="font-semibold">Hasil investigasimu</p>
                <ul className="mt-2 space-y-1 text-muted-foreground">
                  <li>• Prediksi awal: {s.prediction}</li>
                  <li>• Animasi diamati: {s.animationsSeen.length}/3</li>
                  <li>• Pasangan alat–sumber–perubahan energi: benar semua</li>
                  <li>• Analisis artikel kendaraan listrik: terkirim</li>
                </ul>
              </div>

              <div className="mt-5 space-y-4">
                {A2_CONCEPT_QUESTIONS.map((q, i) => (
                  <QuestionBox
                    key={q.id}
                    label={`${i + 1}. ${q.text}`}
                    value={s.concept[q.id] ?? ""}
                    onChange={(v) => patch({ concept: { ...s.concept, [q.id]: v } })}
                    rows={4}
                  />
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A2_CONCEPT_QUESTIONS.some((q) => !(s.concept[q.id] ?? "").trim())}
                onClick={() => {
                  patch({ conceptSaved: true });
                  toast.success("Jawabanmu tersimpan");
                }}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan
              </Button>

              {s.conceptSaved ? (
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-bold">Membandingkan Jawaban</p>
                  <div className="mt-3 rounded-xl border border-primary/30 bg-primary-soft p-4">
                    <p className="text-xs font-semibold text-primary uppercase">Jawabanmu</p>
                    <ul className="mt-2 space-y-2 text-sm">
                      {A2_CONCEPT_QUESTIONS.map((q, i) => (
                        <li key={q.id}>
                          <span className="font-semibold">{i + 1}.</span> {s.concept[q.id]}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-muted-foreground uppercase">
                    Jawaban teman
                  </p>
                  <ul className="mt-2 space-y-3">
                    {A2_PEER_ANSWERS.map((p) => (
                      <li key={p.name} className="rounded-xl border border-border bg-muted/40 p-4">
                        <p className="text-xs font-semibold text-muted-foreground">{p.name}</p>
                        <p className="mt-1.5 text-sm">“{p.text}”</p>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-sm font-semibold">
                    Apakah kamu ingin memperbaiki jawabanmu?
                  </p>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    {(["ya", "tidak"] as const).map((opt) => (
                      <label
                        key={opt}
                        className={cn(
                          "flex flex-1 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium capitalize transition-colors",
                          s.reviseChoice === opt
                            ? "border-primary bg-primary-soft"
                            : "border-border bg-card hover:bg-muted",
                        )}
                      >
                        <input
                          type="radio"
                          name="a2-revisi"
                          className="size-4 accent-[var(--color-primary)]"
                          checked={s.reviseChoice === opt}
                          onChange={() => patch({ reviseChoice: opt })}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>

                  {s.reviseChoice === "ya" ? (
                    <div className="mt-4 space-y-4 rounded-xl border border-border p-4">
                      <p className="text-sm font-bold">Revisi jawabanmu</p>
                      {A2_CONCEPT_QUESTIONS.map((q, i) => (
                        <QuestionBox
                          key={q.id}
                          label={`${i + 1}. ${q.text}`}
                          value={s.concept[q.id] ?? ""}
                          onChange={(v) => patch({ concept: { ...s.concept, [q.id]: v } })}
                          rows={4}
                        />
                      ))}
                      <Button
                        className="w-full gap-2 sm:w-auto"
                        onClick={() => toast.success("Revisi tersimpan")}
                      >
                        <Save className="size-4" aria-hidden="true" /> Simpan Revisi
                      </Button>
                    </div>
                  ) : null}

                  {s.reviseChoice ? (
                    <>
                      <div className="mt-5 rounded-xl border border-primary/30 bg-primary-soft p-4">
                        <p className="flex items-center gap-2 text-sm font-bold text-primary">
                          <Lightbulb className="size-4" aria-hidden="true" /> Klarifikasi Konsep
                        </p>
                        <p className="mt-2 text-sm leading-relaxed">{A2_CLARIFICATION}</p>
                        <ol className="mt-4 flex flex-wrap items-center gap-2">
                          {A2_CLARIFICATION_CHAIN.map((c, i) => (
                            <li key={c} className="flex items-center gap-2">
                              <span className="rounded-lg bg-card px-3 py-1.5 text-xs font-semibold">
                                {c}
                              </span>
                              {i < A2_CLARIFICATION_CHAIN.length - 1 ? (
                                <span aria-hidden="true" className="text-primary">
                                  →
                                </span>
                              ) : null}
                            </li>
                          ))}
                        </ol>
                        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
                          <span className="text-muted-foreground">disertai</span>
                          {A2_CLARIFICATION_EXTRA.map((e) => (
                            <span key={e} className="rounded-lg bg-card px-3 py-1.5">
                              + {e}
                            </span>
                          ))}
                        </p>
                      </div>
                      <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4">
                        <p className="text-sm font-bold">Tahukah Kamu?</p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {A2_DID_YOU_KNOW}
                        </p>
                      </div>
                    </>
                  ) : null}
                </div>
              ) : null}
            </Block>
          ) : null}

          {/* BAGIAN 6 */}
          {s.conceptSaved && s.reviseChoice ? (
            <>
              <Block part="Bagian 6 • Evaluasi Formatif" title="Uji Pemahamanmu">
                <p className="text-sm leading-relaxed text-muted-foreground">{A2_EVAL_INTRO}</p>
              </Block>

              <Block
                title="A. Concept Check (40%)"
                subtitle="Pilihlah jawaban yang paling tepat berdasarkan hasil investigasi, animasi, dan artikel yang telah kamu pelajari."
              >
                <ol className="space-y-5">
                  {A2_QUIZ.map((q, qi) => (
                    <li key={q.id} className="rounded-xl border border-border p-4">
                      <p className="text-sm font-semibold">
                        {qi + 1}. {q.question}
                      </p>
                      <div className="mt-3 space-y-2">
                        {q.options.map((option, oi) => {
                          const selected = s.quiz[q.id] === oi;
                          const correct = s.quizSubmitted && oi === q.correct;
                          const wrong = s.quizSubmitted && selected && oi !== q.correct;
                          return (
                            <button
                              key={option}
                              type="button"
                              disabled={s.quizSubmitted}
                              onClick={() => patch({ quiz: { ...s.quiz, [q.id]: oi } })}
                              className={cn(
                                "flex w-full items-start gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors",
                                selected && !s.quizSubmitted
                                  ? "border-primary bg-primary-soft"
                                  : "border-border bg-card hover:bg-muted",
                                correct && "border-success bg-success/10 text-success",
                                wrong && "border-destructive bg-destructive/5 text-destructive",
                              )}
                            >
                              <span className="font-bold">{"ABCD"[oi]}.</span>
                              <span>{option}</span>
                            </button>
                          );
                        })}
                      </div>
                    </li>
                  ))}
                </ol>
                {s.quizSubmitted ? (
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-bold">
                      Skor Concept Check: <span className="text-primary">{s.quizScore}/100</span>
                    </p>
                  </div>
                ) : (
                  <Button
                    className="mt-5 w-full gap-2 sm:w-auto"
                    disabled={A2_QUIZ.some((q) => s.quiz[q.id] === undefined)}
                    onClick={() => {
                      const correct = A2_QUIZ.filter((q) => s.quiz[q.id] === q.correct).length;
                      const score = Math.round((correct / A2_QUIZ.length) * 100);
                      patch({ quizSubmitted: true, quizScore: score });
                      toast.success(`Concept Check selesai — skor ${score}`);
                    }}
                  >
                    <Send className="size-4" aria-hidden="true" /> Kirim Jawaban
                  </Button>
                )}
              </Block>

              <Block title="B. Energy Challenge (40%)" subtitle={A2_CHALLENGE_TITLE}>
                <p className="rounded-xl border border-border bg-muted/40 p-4 text-sm leading-relaxed">
                  {A2_CHALLENGE_STORY}
                </p>
                <div className="mt-5 space-y-4">
                  {A2_CHALLENGE_QUESTIONS.map((q, i) => (
                    <QuestionBox
                      key={q.id}
                      label={`Pertanyaan ${i + 1}. ${q.text}`}
                      value={s.challenge[q.id] ?? ""}
                      onChange={(v) => patch({ challenge: { ...s.challenge, [q.id]: v } })}
                      rows={4}
                    />
                  ))}
                </div>

                <div className="mt-5 overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <caption className="px-4 pt-3 text-left text-xs font-bold text-muted-foreground uppercase">
                      Rubrik Penilaian
                    </caption>
                    <thead className="bg-muted text-xs font-semibold">
                      <tr>
                        <th className="px-4 py-3">Aspek</th>
                        {[1, 2, 3, 4].map((n) => (
                          <th key={n} className="px-3 py-3">
                            Skor {n}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {A2_RUBRIC.map((r) => (
                        <tr key={r.aspect} className="border-t border-border align-top">
                          <td className="px-4 py-3 font-semibold">{r.aspect}</td>
                          {r.levels.map((l) => (
                            <td key={l} className="px-3 py-3 text-muted-foreground">
                              {l}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 rounded-xl bg-muted/60 p-4 text-xs text-muted-foreground">
                  {A2_RUBRIC_NOTE}
                </p>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={A2_CHALLENGE_QUESTIONS.some((q) => !(s.challenge[q.id] ?? "").trim())}
                  onClick={() => {
                    patch({ challengeSent: true });
                    toast.success("Jawaban terkirim ke guru");
                  }}
                >
                  <Send className="size-4" aria-hidden="true" /> Kirim
                </Button>
              </Block>

              <Block
                title="C. Energy Reflection (20%)"
                subtitle="Setelah menyelesaikan Activity 2, pilihlah jawaban yang paling sesuai dengan dirimu."
              >
                <p className="mb-3 text-xs text-muted-foreground">
                  Keterangan: <strong>STS</strong> = Sangat Tidak Setuju, <strong>TS</strong> = Tidak Setuju, <strong>S</strong> = Setuju, <strong>SS</strong> = Sangat Setuju.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead className="bg-muted text-xs font-semibold">
                      <tr>
                        <th className="px-4 py-3">Pernyataan</th>
                        {A2_LIKERT_SCALE.map((sc) => (
                          <th key={sc} className="px-3 py-3 text-center">
                            {sc}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {A2_LIKERT_STATEMENTS.map((st) => (
                        <tr key={st.id} className="border-t border-border align-middle">
                          <td className="px-4 py-3">{st.text}</td>
                          {A2_LIKERT_SCALE.map((sc, i) => (
                            <td key={sc} className="px-3 py-3 text-center">
                              <input
                                type="radio"
                                name={`a2-${st.id}`}
                                aria-label={`${st.text} — ${sc}`}
                                checked={s.likert[st.id] === i + 1}
                                onChange={() => patch({ likert: { ...s.likert, [st.id]: i + 1 } })}
                                className="size-4 accent-[var(--color-primary)]"
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-5">
                  <QuestionBox
                    label={A2_OPEN_REFLECTION}
                    value={s.reflectionNote}
                    onChange={(v) => patch({ reflectionNote: v })}
                    rows={4}
                  />
                </div>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={
                    !s.reflectionNote.trim() || A2_LIKERT_STATEMENTS.some((st) => !s.likert[st.id])
                  }
                  onClick={() => {
                    const levels = A2_LIKERT_STATEMENTS.map((st) => s.likert[st.id] ?? 0);
                    const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
                    patch({ reflectionSent: true });
                    progress.setTask("kp-2", "match", true, "Menyelesaikan Kegiatan Pembelajaran 2");
                    progress.setReflection("kp-2", {
                      level: Math.round(avg * 1.25),
                      note: s.reflectionNote,
                    });
                    toast.success("Refleksi tersimpan");
                  }}
                >
                  <Save className="size-4" aria-hidden="true" /> Simpan Refleksi
                </Button>
              </Block>
            </>
          ) : null}

          {finished ? (
            <section className="surface-card p-6 text-center sm:p-8">
              <PartyPopper className="mx-auto size-10 text-primary" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-extrabold tracking-tight sm:text-2xl">Selamat!</h2>
              <p className="mt-1 text-sm text-muted-foreground">Activity 2 berhasil diselesaikan.</p>
              <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm">
                <li className="flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3">
                  <span>Concept Check</span>
                  <span className="font-bold text-primary">{s.quizScore}/100</span>
                </li>
                <li className="flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3">
                  <span>Energy Challenge</span>
                  <span className="font-semibold text-muted-foreground">
                    Menunggu penilaian guru
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3">
                  <span>Refleksi</span>
                  <span className="font-semibold text-success">Tersimpan</span>
                </li>
              </ul>
              <div className="mx-auto mt-6 max-w-md text-left">
                <p className="text-xs font-semibold text-muted-foreground">Progress Pembelajaran</p>
                <Progress value={progress.percent} className="mt-2 h-2.5" />
                <p className="mt-1.5 text-xs font-bold text-primary">{progress.percent}%</p>
              </div>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-sm font-bold text-primary">
                <BadgeCheck className="size-4" aria-hidden="true" /> Badge Baru: {A2_BADGE}
              </p>
              <div className="mt-6">
                <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
                  <Link to="/learning/$unit" params={{ unit: "3" }}>
                    Lanjut ke Activity 3 <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}

/* ------------------------- pasangan alat & energi ------------------------- */

function Chip({
  label,
  picked,
  onPick,
}: {
  label: string;
  picked: boolean;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/plain", label)}
      onClick={onPick}
      aria-pressed={picked}
      className={cn(
        "flex cursor-grab items-center gap-2 rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors sm:text-sm",
        picked
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card hover:bg-muted",
      )}
    >
      <GripVertical className="size-3.5 shrink-0 opacity-60" aria-hidden="true" />
      {label}
    </button>
  );
}

function DropZone({
  label,
  value,
  state,
  onDrop,
  onTap,
}: {
  label: string;
  value?: string;
  state: "idle" | "correct" | "wrong";
  onDrop: (v: string) => void;
  onTap: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onDrop(e.dataTransfer.getData("text/plain"));
      }}
      onClick={onTap}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onTap();
        }
      }}
      className={cn(
        "min-h-11 rounded-xl border border-dashed px-3 py-2.5 text-xs font-medium transition-colors sm:text-sm",
        state === "correct" && "border-success bg-success/10 text-success",
        state === "wrong" && "border-destructive bg-destructive/5 text-destructive",
        state === "idle" && "border-border bg-card",
        !value && "text-muted-foreground",
      )}
    >
      {value ?? label}
    </div>
  );
}

function DragMatch({
  placedSource,
  placedChange,
  checked,
  onPlaceSource,
  onPlaceChange,
}: {
  placedSource: Record<string, string>;
  placedChange: Record<string, string>;
  checked: boolean;
  onPlaceSource: (id: string, v: string) => void;
  onPlaceChange: (id: string, v: string) => void;
}) {
  const [picked, setPicked] = useState<{ kind: "source" | "change"; value: string } | null>(null);

  const zoneState = (value: string | undefined, answer: string): "idle" | "correct" | "wrong" => {
    if (!checked || !value) return "idle";
    return value === answer ? "correct" : "wrong";
  };

  return (
    <div>
      <p className="text-xs font-bold text-muted-foreground uppercase">Sumber energi</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {A2_DRAG_SOURCES.map((src) => (
          <Chip
            key={src}
            label={src}
            picked={picked?.kind === "source" && picked.value === src}
            onPick={() =>
              setPicked(
                picked?.kind === "source" && picked.value === src
                  ? null
                  : { kind: "source", value: src },
              )
            }
          />
        ))}
      </div>

      <p className="mt-4 text-xs font-bold text-muted-foreground uppercase">Perubahan energi</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {A2_DRAG_CHANGES.map((ch) => (
          <Chip
            key={ch}
            label={ch}
            picked={picked?.kind === "change" && picked.value === ch}
            onPick={() =>
              setPicked(
                picked?.kind === "change" && picked.value === ch
                  ? null
                  : { kind: "change", value: ch },
              )
            }
          />
        ))}
      </div>

      <ul className="mt-5 space-y-3">
        {A2_DRAG_ITEMS.map((item) => (
          <li
            key={item.id}
            className="grid gap-2 rounded-xl border border-border bg-muted/40 p-4 sm:grid-cols-3 sm:items-center"
          >
            <p className="flex items-center gap-2 text-sm font-medium">
              <span aria-hidden="true" className="text-lg">
                {item.emoji}
              </span>
              {item.label}
            </p>
            <DropZone
              label="Sumber energi"
              value={placedSource[item.id]}
              state={zoneState(placedSource[item.id], item.source)}
              onDrop={(v) => onPlaceSource(item.id, v)}
              onTap={() => picked?.kind === "source" && onPlaceSource(item.id, picked.value)}
            />
            <DropZone
              label="Perubahan energi"
              value={placedChange[item.id]}
              state={zoneState(placedChange[item.id], item.change)}
              onDrop={(v) => onPlaceChange(item.id, v)}
              onTap={() => picked?.kind === "change" && onPlaceChange(item.id, picked.value)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
