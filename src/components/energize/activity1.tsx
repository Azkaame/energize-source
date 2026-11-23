import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  GripVertical,
  Info,
  Lightbulb,
  PartyPopper,
  Play,
  Save,
  Send,
  Sparkles,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import {
  A1_ARTICLE,
  A1_CHALLENGE_QUESTIONS,
  A1_CHALLENGE_STORY,
  A1_CLARIFICATION,
  A1_CONCEPT_QUESTIONS,
  A1_DID_YOU_KNOW,
  A1_DRAG_ITEMS,
  A1_ENERGY_CHAIN,
  A1_ENERGY_SOURCES,
  A1_FACTS,
  A1_INVESTIGATION_TABLE,
  A1_ISSUE_OPTIONS,
  A1_LIKERT_SCALE,
  A1_LIKERT_STATEMENTS,
  A1_OBJECTS,
  A1_PEER_ANSWERS,
  A1_PREDICTION_OPTIONS,
  A1_PREDICTION_QUESTION,
  A1_VIDEO_GUIDES,
  A1_QUIZ,
  A1_STEPS,
  A1_VIDEO,
  A1_VIDEO_QUESTIONS,
} from "@/data/activity1";
import { ARTICLES, QUESTIONS } from "@/data/energize";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

/* ------------------------------ penyimpanan ------------------------------ */

type A1State = {
  started: boolean;
  prediction: string[];
  predictionSaved: boolean;
  videoAnswers: Record<string, string>;
  videoSent: boolean;
  placed: Record<string, string>;
  dragChecked: boolean;
  articleAnswer: string;
  articleSent: boolean;
  tableAnswer: string;
  concept: Record<string, string>;
  conceptSaved: boolean;
  wantRevise: "ya" | "tidak" | null;
  finalAnswer: string;
  finalSent: boolean;
  issueStance: string | null;
  issueReason: string;
  issueSent: boolean;
  quiz: Record<string, number>;
  quizSubmitted: boolean;
  quizScore: number;
  challenge: Record<string, string>;
  challengeSent: boolean;
  likert: Record<string, number>;
  reflectionNote: string;
  reflectionSent: boolean;
};

const EMPTY: A1State = {
  started: false,
  prediction: [],
  predictionSaved: false,
  videoAnswers: {},
  videoSent: false,
  placed: {},
  dragChecked: false,
  articleAnswer: "",
  articleSent: false,
  tableAnswer: "",
  concept: {},
  conceptSaved: false,
  wantRevise: null,
  finalAnswer: "",
  finalSent: false,
  issueStance: null,
  issueReason: "",
  issueSent: false,
  quiz: {},
  quizSubmitted: false,
  quizScore: 0,
  challenge: {},
  challengeSent: false,
  likert: {},
  reflectionNote: "",
  reflectionSent: false,
};

function useActivity1() {
  const progress = useProgress();
  const state = { ...EMPTY, ...(progress.state.activityStates["activity1"] as Partial<A1State> | undefined) };
  const patch = (next: Partial<A1State>) =>
    progress.setActivityState<A1State>("activity1", (previous) => ({ ...EMPTY, ...previous, ...next }));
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
  disabled,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <p className="text-sm font-semibold">{label}</p>
      <Textarea
        className="mt-2 resize-y"
        rows={rows}
        value={value}
        disabled={disabled}
        placeholder="Tuliskan jawabanmu di sini ..."
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs">
      {A1_STEPS.map((step, i) => (
        <li key={step} className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold",
              i < current
                ? "bg-success/10 text-success"
                : i === current
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground",
            )}
          >
            {i < current ? <CheckCircle2 className="size-3.5" aria-hidden="true" /> : null}
            {step}
          </span>
          {i < A1_STEPS.length - 1 ? (
            <span aria-hidden="true" className="text-muted-foreground">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------- komponen -------------------------------- */

export function Activity1() {
  const { state, patch } = useActivity1();
  const progress = useProgress();
  const s = state;

  const stepIndex = !s.videoSent ? 0 : !s.finalSent ? 1 : !s.issueSent ? 2 : !s.reflectionSent ? 3 : 4;
  const allDragCorrect = A1_DRAG_ITEMS.every((d) => s.placed[d.id] === d.answer);
  const finished = s.quizSubmitted && s.challengeSent && s.reflectionSent;

  const togglePrediction = (option: string) =>
    patch({
      prediction: s.prediction.includes(option)
        ? s.prediction.filter((o) => o !== option)
        : [...s.prediction, option],
      predictionSaved: false,
    });

  return (
    <div className="space-y-6">
      <section className="surface-card overflow-hidden">
        <div className="bg-primary p-6 text-primary-foreground sm:p-8">
          <p className="text-xs font-semibold tracking-wide uppercase opacity-90">Activity 1</p>
          <h1 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
            Mengapa benda di sekitar kita dapat bekerja dan bergerak?
          </h1>
          <ul className="mt-5 flex flex-wrap gap-2">
            {A1_OBJECTS.map((o) => (
              <li
                key={o.label}
                className="inline-flex items-center gap-2 rounded-xl bg-white/12 px-3 py-2 text-sm font-medium ring-1 ring-white/20"
              >
                <span aria-hidden="true" className="text-lg">
                  {o.emoji}
                </span>
                {o.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Setiap hari kita menggunakan berbagai benda, mulai dari telepon genggam, lampu, kipas
            angin, hingga kendaraan. Semua benda tersebut dapat bekerja karena memerlukan energi.
            Namun, apakah semua benda menggunakan energi yang sama? Bagaimana energi dapat membuat
            suatu benda bekerja atau bergerak? Pada Activity ini kamu akan menyelidiki sendiri
            jawabannya.
          </p>
          <div className="mt-5">
            <Stepper current={stepIndex} />
          </div>
          {!s.started ? (
            <Button size="lg" className="mt-6 w-full gap-2 sm:w-auto" onClick={() => patch({ started: true })}>
              <Play className="size-4" aria-hidden="true" /> Mulai Menyelidiki
            </Button>
          ) : null}
        </div>
      </section>

      {!s.started ? null : (
        <>
          {/* ------------------------------ BAGIAN 1 ------------------------------ */}
          <Block
            part="Bagian 1 • Mengamati"
            title={A1_PREDICTION_QUESTION}
            subtitle="Pilih berdasarkan dugaan awalmu. Belum ada jawaban benar atau salah."
          >
            <div className="grid gap-2 sm:grid-cols-2">
              {A1_PREDICTION_OPTIONS.map((option) => (
                <label
                  key={option}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
                    s.prediction.includes(option)
                      ? "border-primary bg-primary-soft"
                      : "border-border bg-card hover:bg-muted",
                  )}
                >
                  <Checkbox
                    checked={s.prediction.includes(option)}
                    onCheckedChange={() => togglePrediction(option)}
                  />
                  {option}
                </label>
              ))}
            </div>
            <Button
              className="mt-4 w-full gap-2 sm:w-auto"
              disabled={s.prediction.length === 0}
              onClick={() => {
                patch({ predictionSaved: true });
                toast.success("Dugaan awalmu tersimpan");
              }}
            >
              <Save className="size-4" aria-hidden="true" /> Simpan
            </Button>
            {s.predictionSaved ? (
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-primary-soft p-4 text-sm font-medium text-primary">
                <Sparkles className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                Menarik! Sekarang mari kita cari buktinya.
              </p>
            ) : null}
          </Block>

          {s.predictionSaved ? (
            <Block title="Perhatikan Video Berikut" subtitle={A1_VIDEO.title}>
              <ul className="mb-4 space-y-1.5 rounded-xl bg-primary-soft p-4 text-sm text-primary">
                {A1_VIDEO_GUIDES.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span aria-hidden="true">•</span>
                    {g}
                  </li>
                ))}
              </ul>
              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <div className="aspect-video">
                  <iframe
                    className="size-full"
                    src={`https://www.youtube-nocookie.com/embed/${A1_VIDEO.id}`}
                    title={A1_VIDEO.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
              <h3 className="mt-6 text-sm font-extrabold">Apa yang kamu temukan?</h3>
              <div className="mt-3 space-y-4">
                {A1_VIDEO_QUESTIONS.map((q) => (
                  <QuestionBox
                    key={q.id}
                    label={q.text}
                    value={s.videoAnswers[q.id] ?? ""}
                    onChange={(v) => patch({ videoAnswers: { ...s.videoAnswers, [q.id]: v } })}
                  />
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A1_VIDEO_QUESTIONS.some((q) => !(s.videoAnswers[q.id] ?? "").trim())}
                onClick={() => {
                  patch({ videoSent: true });
                  progress.setVideoWatched(true);
                  toast.success("Jawabanmu terkirim");
                }}
              >
                <Send className="size-4" aria-hidden="true" /> Kirim
              </Button>
            </Block>
          ) : null}

          {/* ------------------------------ BAGIAN 2 ------------------------------ */}
          {s.videoSent ? (
            <Block
              part="Bagian 2 • Menyelidiki"
              title="Drag ke Sumber Energi"
              subtitle="Seret kartu sumber energi ke benda yang sesuai, atau ketuk kartu lalu ketuk kotaknya."
            >
              <DragToSource
                placed={s.placed}
                checked={s.dragChecked}
                onPlace={(id, value) => {
                  if (s.dragChecked) return;
                  patch({ placed: { ...s.placed, [id]: value }, dragChecked: false });
                }}
                onCheck={() => {
                  patch({ dragChecked: true });
                  toast[allDragCorrect ? "success" : "error"](
                    allDragCorrect
                      ? "Semua pasangan tepat!"
                      : "Masih ada pasangan yang perlu diperbaiki.",
                  );
                }}
              />
              {s.dragChecked && allDragCorrect ? (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-success/10 p-4 text-sm font-medium text-success">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Bagus! Kamu menemukan bahwa setiap alat membutuhkan energi, tetapi sumber energinya
                  bisa berbeda.
                </p>
              ) : null}
            </Block>
          ) : null}

          {s.dragChecked ? (
            <Block title={A1_ARTICLE.title} subtitle="Bacalah artikel berikut dengan saksama.">
              <div className="space-y-3">
                {A1_ARTICLE.paragraphs.map((text) => (
                  <p key={text.slice(0, 24)} className="text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                ))}
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {A1_ARTICLE.links.map((link) => (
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
              <div className="mt-6 border-t border-border pt-5">
                <p className="text-xs font-semibold text-muted-foreground">Menurutmu ...</p>
                <div className="mt-3">
                  <QuestionBox
                    label={A1_ARTICLE.question}
                    value={s.articleAnswer}
                    onChange={(v) => patch({ articleAnswer: v })}
                    rows={4}
                  />
                </div>

                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={!s.articleAnswer.trim()}
                  onClick={() => {
                    patch({ articleSent: true });
                    ARTICLES.forEach((a) => progress.setArticleRead(a.id, true));
                    toast.success("Jawabanmu terkirim");
                  }}
                >
                  <Send className="size-4" aria-hidden="true" /> Kirim
                </Button>
              </div>
            </Block>
          ) : null}

          {/* ------------------------------ BAGIAN 3 ------------------------------ */}
          {s.articleSent ? (
            <Block
              part="Bagian 3 • Menemukan Konsep"
              title="Hasil Investigasimu"
              subtitle="Perhatikan kembali hasil investigasi yang telah kamu lakukan."
            >
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead className="bg-muted text-xs font-semibold">
                    <tr>
                      <th className="px-4 py-3">Benda</th>
                      <th className="px-4 py-3">Sumber Energi</th>
                      <th className="px-4 py-3">Apa yang Terjadi?</th>
                    </tr>
                  </thead>
                  <tbody>
                    {A1_INVESTIGATION_TABLE.map((row) => (
                      <tr key={row.benda} className="border-t border-border">
                        <td className="px-4 py-3 font-medium">{row.benda}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.sumber}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.hasil}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-5">
                <QuestionBox
                  label="Apa persamaan yang dimiliki semua benda tersebut?"
                  value={s.tableAnswer}
                  onChange={(v) => patch({ tableAnswer: v })}
                />
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <h3 className="text-sm font-extrabold">Konstruksi Konsep</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Jawab pertanyaan penuntun berikut dengan kalimatmu sendiri.
                </p>
                <div className="mt-4 space-y-4">
                  {A1_CONCEPT_QUESTIONS.map((q, i) => (
                    <QuestionBox
                      key={q.id}
                      label={`${i + 1}. ${q.text}`}
                      value={s.concept[q.id] ?? ""}
                      onChange={(v) => patch({ concept: { ...s.concept, [q.id]: v } })}
                    />
                  ))}
                </div>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={
                    !s.tableAnswer.trim() ||
                    A1_CONCEPT_QUESTIONS.some((q) => !(s.concept[q.id] ?? "").trim())
                  }
                  onClick={() => {
                    const text = s.concept.k3 ?? "";
                    patch({ conceptSaved: true, finalAnswer: s.finalAnswer || text });
                    QUESTIONS.forEach((q) =>
                      progress.setAnswer(q.id, { text: text || "Terjawab pada Activity 1", saved: true }),
                    );
                    toast.success("Jawabanmu tersimpan");
                  }}
                >
                  <Save className="size-4" aria-hidden="true" /> Simpan Jawaban
                </Button>
              </div>
            </Block>
          ) : null}

          {s.conceptSaved ? (
            <Block title="Membandingkan Jawaban" subtitle="Bandingkan jawabanmu dengan hasil temanmu.">
              <div className="rounded-xl border border-primary/30 bg-primary-soft p-4">
                <p className="text-xs font-bold text-primary">Jawabanmu</p>
                <p className="mt-1.5 text-sm">“{s.finalAnswer || s.concept.k3}”</p>
              </div>
              <ul className="mt-4 space-y-3">
                {A1_PEER_ANSWERS.map((p) => (
                  <li key={p.name} className="rounded-xl border border-border bg-muted/40 p-4">
                    <p className="text-xs font-semibold text-muted-foreground">{p.name}</p>
                    <p className="mt-1.5 text-sm">“{p.text}”</p>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm font-semibold">
                Setelah membaca beberapa jawaban tersebut, apakah kamu ingin memperbaiki jawabanmu?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(["ya", "tidak"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={s.wantRevise === option}
                    onClick={() => patch({ wantRevise: option })}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-sm font-medium capitalize transition-colors",
                      s.wantRevise === option
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card hover:bg-muted",
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {s.wantRevise === "ya" ? (
                <div className="mt-4">
                  <QuestionBox
                    label="Perbaiki jawabanmu"
                    value={s.finalAnswer}
                    onChange={(v) => patch({ finalAnswer: v })}
                    rows={4}
                  />
                </div>
              ) : null}
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={!s.wantRevise || !s.finalAnswer.trim()}
                onClick={() => {
                  patch({ finalSent: true });
                  toast.success("Jawaban akhirmu terkirim");
                }}
              >
                <Send className="size-4" aria-hidden="true" /> Kirim Jawaban Akhir
              </Button>
            </Block>
          ) : null}

          {s.finalSent ? (
            <Block title="Klarifikasi Konsep" subtitle="Penguatan ilmiah dari hasil penyelidikanmu.">
              <p className="text-sm leading-relaxed text-muted-foreground">{A1_CLARIFICATION}</p>
              <ol className="mt-5 space-y-2">
                {A1_ENERGY_CHAIN.map((step, i) => (
                  <li key={step} className="flex flex-col items-center gap-2">
                    <span className="w-full rounded-xl border border-border bg-muted/50 px-4 py-2.5 text-center text-sm font-semibold sm:w-72">
                      {step}
                    </span>
                    {i < A1_ENERGY_CHAIN.length - 1 ? (
                      <span aria-hidden="true" className="text-primary">
                        ↓
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
              <div className="mt-6 rounded-xl border border-primary/30 bg-primary-soft p-4">
                <p className="flex items-center gap-2 text-sm font-bold text-primary">
                  <Lightbulb className="size-4" aria-hidden="true" /> Tahukah Kamu?
                </p>
                <p className="mt-2 text-sm leading-relaxed">{A1_DID_YOU_KNOW}</p>
              </div>
            </Block>
          ) : null}

          {/* ------------------------------ BAGIAN 4 ------------------------------ */}
          {s.finalSent ? (
            <Block
              part="Bagian 4 • Menghubungkan Isu"
              title="Kendaraan Listrik di Indonesia"
              subtitle="Perhatikan dua fakta berikut sebelum menentukan pendapatmu."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {A1_FACTS.map((f) => (
                  <div key={f.label} className="rounded-xl border border-border bg-muted/40 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
                      <Info className="size-3.5" aria-hidden="true" /> {f.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed">{f.text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm font-semibold">
                Menurutmu, apakah penggunaan kendaraan listrik perlu terus dikembangkan di Indonesia?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {A1_ISSUE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={s.issueStance === option}
                    onClick={() => patch({ issueStance: option })}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                      s.issueStance === option
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card hover:bg-muted",
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <QuestionBox
                  label="Tuliskan alasanmu."
                  value={s.issueReason}
                  onChange={(v) => patch({ issueReason: v })}
                  rows={4}
                />
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={!s.issueStance || !s.issueReason.trim()}
                onClick={() => {
                  patch({ issueSent: true });
                  progress.setDecision({ claim: s.issueStance ?? "", reason: s.issueReason });
                  toast.success("Pendapatmu terkirim");
                }}
              >
                <Send className="size-4" aria-hidden="true" /> Kirim
              </Button>
            </Block>
          ) : null}

          {/* ------------------------------ BAGIAN 5 ------------------------------ */}
          {s.issueSent ? (
            <>
              <Block
                part="Bagian 5 • Evaluasi Formatif"
                title="Tunjukkan Pemahamanmu"
                subtitle="Hebat! Kamu telah menyelesaikan seluruh aktivitas pembelajaran. Tidak perlu khawatir jika ada jawaban yang belum tepat — evaluasi ini membantu kamu mengetahui sejauh mana pemahamanmu tentang energi."
              >
                <Stepper current={4} />
              </Block>

              <Block
                title="A. Concept Check (40%)"
                subtitle="Pilih jawaban yang paling tepat berdasarkan hasil investigasi dan pembelajaran yang telah kamu lakukan."
              >
                <ol className="space-y-5">
                  {A1_QUIZ.map((q, qi) => (
                    <li key={q.id} className="rounded-xl border border-border p-4">
                      <p className="text-sm font-semibold">
                        {qi + 1}. {q.question}
                      </p>
                      {q.intro ? (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                          {q.intro.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      ) : null}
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
                      Skor Concept Check:{" "}
                      <span className="text-primary">{s.quizScore}/100</span>
                    </p>
                  </div>
                ) : (
                  <Button
                    className="mt-5 w-full gap-2 sm:w-auto"
                    disabled={A1_QUIZ.some((q) => s.quiz[q.id] === undefined)}
                    onClick={() => {
                      const correct = A1_QUIZ.filter((q) => s.quiz[q.id] === q.correct).length;
                      const score = Math.round((correct / A1_QUIZ.length) * 100);
                      patch({ quizSubmitted: true, quizScore: score });
                      toast.success(`Concept Check selesai — skor ${score}`);
                    }}
                  >
                    <Send className="size-4" aria-hidden="true" /> Kirim Jawaban
                  </Button>
                )}
              </Block>

              <Block title="B. Energy Challenge (40%)" subtitle={A1_CHALLENGE_STORY}>
                <div className="space-y-4">
                  {A1_CHALLENGE_QUESTIONS.map((q, i) => (
                    <QuestionBox
                      key={q.id}
                      label={`${i + 1}. ${q.text}`}
                      value={s.challenge[q.id] ?? ""}
                      onChange={(v) => patch({ challenge: { ...s.challenge, [q.id]: v } })}
                      rows={4}
                    />
                  ))}
                </div>
                <p className="mt-4 rounded-xl bg-muted/60 p-4 text-xs text-muted-foreground">
                  Jawaban Energy Challenge dinilai guru menggunakan rubrik (ketepatan konsep, alasan
                  ilmiah, dan solusi yang diberikan, skor 1–4). Nilai otomatis tidak ditampilkan
                  karena guru memvalidasi terlebih dahulu.
                </p>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={A1_CHALLENGE_QUESTIONS.some((q) => !(s.challenge[q.id] ?? "").trim())}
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
                subtitle="Setelah menyelesaikan Activity 1, pilih jawaban yang paling sesuai dengan dirimu."
              >
                <p className="mb-3 text-xs text-muted-foreground">
                  Keterangan: <strong>STS</strong> = Sangat Tidak Setuju, <strong>TS</strong> = Tidak Setuju, <strong>S</strong> = Setuju, <strong>SS</strong> = Sangat Setuju.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead className="bg-muted text-xs font-semibold">
                      <tr>
                        <th className="px-4 py-3">Pernyataan</th>
                        {A1_LIKERT_SCALE.map((sc) => (
                          <th key={sc} className="px-3 py-3 text-center">
                            {sc}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {A1_LIKERT_STATEMENTS.map((st) => (
                        <tr key={st.id} className="border-t border-border align-middle">
                          <td className="px-4 py-3">{st.text}</td>
                          {A1_LIKERT_SCALE.map((sc, i) => (
                            <td key={sc} className="px-3 py-3 text-center">
                              <input
                                type="radio"
                                name={st.id}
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
                    label="Tuliskan satu hal baru yang kamu pelajari hari ini dan bagaimana pengetahuan tersebut dapat diterapkan dalam kehidupan sehari-hari."
                    value={s.reflectionNote}
                    onChange={(v) => patch({ reflectionNote: v })}
                    rows={4}
                  />
                </div>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={
                    !s.reflectionNote.trim() ||
                    A1_LIKERT_STATEMENTS.some((st) => !s.likert[st.id])
                  }
                  onClick={() => {
                    const levels = A1_LIKERT_STATEMENTS.map((st) => s.likert[st.id] ?? 0);
                    const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
                    patch({ reflectionSent: true });
                    progress.setReflection("kp-1", {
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
              <p className="mt-1 text-sm text-muted-foreground">
                Activity 1 berhasil diselesaikan.
              </p>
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
                <BadgeCheck className="size-4" aria-hidden="true" /> Badge: Energy Explorer
              </p>
              <div className="mt-6">
                <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
                  <Link to="/learning/$unit" params={{ unit: "2" }}>
                    Lanjut ke Activity 2 <ArrowRight className="size-4" aria-hidden="true" />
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

/* --------------------------- drag ke sumber energi -------------------------- */

function DragToSource({
  placed,
  checked,
  onPlace,
  onCheck,
}: {
  placed: Record<string, string>;
  checked: boolean;
  onPlace: (id: string, value: string) => void;
  onCheck: () => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {A1_ENERGY_SOURCES.map((source) => (
          <button
            key={source}
            type="button"
            draggable
            onDragStart={(e) => e.dataTransfer.setData("text/plain", source)}
            onClick={() => setPicked(picked === source ? null : source)}
            aria-pressed={picked === source}
            className={cn(
              "flex cursor-grab items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors",
              picked === source
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-muted",
            )}
          >
            <GripVertical className="size-3.5 opacity-60" aria-hidden="true" />
            {source}
          </button>
        ))}
      </div>

      <ul className="mt-4 space-y-3">
        {A1_DRAG_ITEMS.map((item) => {
          const value = placed[item.id];
          const correct = checked && value === item.answer;
          const wrong = checked && value && value !== item.answer;
          return (
            <li
              key={item.id}
              className="grid gap-2 rounded-xl border border-border bg-muted/40 p-4 sm:grid-cols-2 sm:items-center"
            >
              <p className="flex items-center gap-2 text-sm font-medium">
                <span aria-hidden="true" className="text-lg">
                  {item.emoji}
                </span>
                {item.label}
              </p>
              <div
                role="button"
                tabIndex={0}
                aria-label={`Sumber energi untuk ${item.label}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  onPlace(item.id, e.dataTransfer.getData("text/plain"));
                }}
                onClick={() => picked && onPlace(item.id, picked)}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && picked) {
                    e.preventDefault();
                    onPlace(item.id, picked);
                  }
                }}
                className={cn(
                  "min-h-11 rounded-xl border border-dashed px-3 py-2.5 text-sm font-medium transition-colors",
                  correct && "border-success bg-success/10 text-success",
                  wrong && "border-destructive bg-destructive/5 text-destructive",
                  !checked && "border-border bg-card",
                  !value && "text-muted-foreground",
                )}
              >
                {value ?? "Letakkan sumber energi di sini"}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button
          className="w-full sm:w-auto"
          disabled={A1_DRAG_ITEMS.some((d) => !placed[d.id]) || checked}
          onClick={onCheck}
        >
          {checked ? "Jawaban terkunci" : "Periksa Jawaban"}
        </Button>
      </div>
    </div>
  );
}
