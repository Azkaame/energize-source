import { useState } from "react";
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
  Save,
  Search,
  Send,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  A4_ARTICLE,
  A4_CARDS,
  A4_CASES,
  A4_CASE_OPTIONS,
  A4_CATEGORIES,
  A4_CHAIN,
  A4_CHAIN_QUESTIONS,
  A4_CHALLENGE_QUESTIONS,
  A4_CLARIFICATION,
  A4_EVIDENCE_TABLE,
  A4_INTERIM_STANCE,
  A4_INTRO,
  A4_LIKERT_SCALE,
  A4_LIKERT_STATEMENTS,
  A4_QUIZ,
  A4_RECALL_QUESTION,
} from "@/data/activity4";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

type A4State = {
  started: boolean;
  recall: string;
  recallSaved: boolean;
  chainStep: number;
  chainAnswers: Record<string, string>;
  chainSent: boolean;
  findings: Record<string, string>;
  findingsSent: boolean;
  sorted: Record<string, string>;
  sortChecked: boolean;
  stance: string;
  stanceReason: string;
  stanceSaved: boolean;
  caseChoice: Record<string, string>;
  caseReason: Record<string, string>;
  casesSent: boolean;
  evidence: Record<string, string>;
  evidenceSent: boolean;
  quiz: Record<string, number>;
  quizSubmitted: boolean;
  quizScore: number;
  challenge: Record<string, string>;
  challengeSent: boolean;
  likert: Record<string, number>;
  reflectionNote: string;
  reflectionSent: boolean;
};

const EMPTY: A4State = {
  started: false,
  recall: "",
  recallSaved: false,
  chainStep: 0,
  chainAnswers: {},
  chainSent: false,
  findings: {},
  findingsSent: false,
  sorted: {},
  sortChecked: false,
  stance: "",
  stanceReason: "",
  stanceSaved: false,
  caseChoice: {},
  caseReason: {},
  casesSent: false,
  evidence: {},
  evidenceSent: false,
  quiz: {},
  quizSubmitted: false,
  quizScore: 0,
  challenge: {},
  challengeSent: false,
  likert: {},
  reflectionNote: "",
  reflectionSent: false,
};

function useActivity4() {
  const progress = useProgress();
  const state = { ...EMPTY, ...(progress.state.activityStates["activity4"] as Partial<A4State> | undefined) };
  const patch = (next: Partial<A4State>) =>
    progress.setActivityState<A4State>("activity4", (previous) => ({ ...EMPTY, ...previous, ...next }));
  return { state, patch };
}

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

/* -------------------------- memilah bukti (drag) -------------------------- */

function EvidenceSorter({
  sorted,
  checked,
  onPlace,
}: {
  sorted: Record<string, string>;
  checked: boolean;
  onPlace: (cardId: string, category: string) => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const pool = A4_CARDS.filter((c) => !sorted[c.id]);

  return (
    <div>
      <p className="text-xs font-bold text-muted-foreground uppercase">Kartu bukti</p>
      <div className="mt-2 space-y-2">
        {pool.length === 0 ? (
          <p className="text-xs text-muted-foreground">Semua kartu sudah kamu tempatkan.</p>
        ) : (
          pool.map((c) => (
            <button
              key={c.id}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", c.id)}
              onClick={() => setPicked(picked === c.id ? null : c.id)}
              aria-pressed={picked === c.id}
              className={cn(
                "flex w-full cursor-grab items-start gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm",
                picked === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:bg-muted",
              )}
            >
              <GripVertical className="mt-0.5 size-3.5 shrink-0 opacity-60" aria-hidden="true" />
              <span aria-hidden="true">{c.emoji}</span>
              <span>{c.text}</span>
            </button>
          ))
        )}
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {A4_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain");
              if (id) onPlace(id, cat.id);
            }}
            onClick={() => {
              if (picked) {
                onPlace(picked, cat.id);
                setPicked(null);
              }
            }}
            className="min-h-32 rounded-xl border border-dashed border-border bg-muted/30 p-3"
          >
            <p className="text-xs font-bold">
              <span aria-hidden="true">{cat.emoji} </span>
              {cat.label}
            </p>
            <div className="mt-2 space-y-2">
              {A4_CARDS.filter((c) => sorted[c.id] === cat.id).map((c) => {
                const right = c.category === cat.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlace(c.id, "");
                    }}
                    className={cn(
                      "w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors",
                      checked && right && "border-success bg-success/10 text-success",
                      checked && !right && "border-destructive bg-destructive/5 text-destructive",
                      !checked && "border-border bg-card",
                    )}
                  >
                    <span aria-hidden="true">{c.emoji} </span>
                    {c.text}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Activity4() {
  const { state: s, patch } = useActivity4();
  const progress = useProgress();

  const chainDone = s.chainStep >= A4_CHAIN.length;
  const sortComplete = A4_CARDS.every((c) => s.sorted[c.id]);
  const sortCorrect = A4_CARDS.every((c) => s.sorted[c.id] === c.category);
  const finished = s.quizSubmitted && s.challengeSent && s.reflectionSent;

  return (
    <div className="space-y-6">
      <section className="surface-card overflow-hidden">
        <div className="bg-primary p-6 text-primary-foreground sm:p-8">
          <p className="text-xs font-semibold tracking-wide uppercase opacity-90">Activity 4</p>
          <h1 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
            Apa manfaat dan tantangan hilirisasi nikel serta kendaraan listrik?
          </h1>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-muted-foreground">{A4_INTRO}</p>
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
          <Block
            part="Bagian 1 • Mengingat Masalah"
            title="Kembali ke Masalah Utama"
            subtitle="Sebelum menyelidiki lebih jauh, ingat kembali masalah yang sedang kita bahas."
          >
            <QuestionBox
              label={A4_RECALL_QUESTION}
              value={s.recall}
              onChange={(v) => patch({ recall: v })}
              rows={4}
            />
            <Button
              className="mt-4 w-full gap-2 sm:w-auto"
              disabled={!s.recall.trim()}
              onClick={() => {
                patch({ recallSaved: true });
                toast.success("Catatanmu tersimpan");
              }}
            >
              <Save className="size-4" aria-hidden="true" /> Simpan
            </Button>
          </Block>

          {s.recallSaved ? (
            <Block
              part="Bagian 2 • Menghubungkan"
              title="Dari Nikel Menjadi Kendaraan Listrik"
              subtitle="Tekan tombol untuk membuka rantai proses satu per satu, lalu jawab pertanyaannya."
            >
              <ol className="space-y-2">
                {A4_CHAIN.map((step, i) => {
                  const open = i < s.chainStep;
                  return (
                    <li
                      key={step.id}
                      className={cn(
                        "rounded-xl border px-4 py-3 transition-all",
                        open ? "border-primary bg-primary-soft" : "border-border bg-muted/30 opacity-60",
                      )}
                    >
                      <p className="text-sm font-bold">
                        <span aria-hidden="true">{step.emoji} </span>
                        {i + 1}. {step.label}
                      </p>
                      {open ? (
                        <p className="mt-1 text-xs text-muted-foreground">{step.note}</p>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button
                  className="w-full gap-2 sm:w-auto"
                  disabled={chainDone}
                  onClick={() => patch({ chainStep: s.chainStep + 1 })}
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                  {chainDone ? "Rantai lengkap" : "Buka tahap berikutnya"}
                </Button>
              </div>

              {chainDone ? (
                <>
                  <div className="mt-5 space-y-4">
                    {A4_CHAIN_QUESTIONS.map((q, i) => (
                      <QuestionBox
                        key={q.id}
                        label={`${i + 1}. ${q.text}`}
                        value={s.chainAnswers[q.id] ?? ""}
                        onChange={(v) => patch({ chainAnswers: { ...s.chainAnswers, [q.id]: v } })}
                      />
                    ))}
                  </div>
                  <Button
                    className="mt-4 w-full gap-2 sm:w-auto"
                    disabled={A4_CHAIN_QUESTIONS.some((q) => !(s.chainAnswers[q.id] ?? "").trim())}
                    onClick={() => {
                      patch({ chainSent: true });
                      toast.success("Jawabanmu tersimpan");
                    }}
                  >
                    <Save className="size-4" aria-hidden="true" /> Simpan Jawaban
                  </Button>
                </>
              ) : null}
            </Block>
          ) : null}

          {s.chainSent ? (
            <Block
              part="Bagian 3 • Mengumpulkan Bukti"
              title={A4_ARTICLE.title}
              subtitle="Baca uraian dan sumber berikut, lalu catat temuanmu pada tabel."
            >
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                {A4_ARTICLE.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {A4_ARTICLE.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-2 rounded-xl border border-border bg-card p-3 text-xs hover:bg-muted"
                  >
                    <ExternalLink className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold">{l.title}</span>
                      <span className="text-muted-foreground">{l.source}</span>
                    </span>
                  </a>
                ))}
              </div>
              <div className="mt-5 space-y-4">
                {A4_ARTICLE.findings.map((f) => (
                  <QuestionBox
                    key={f.id}
                    label={f.text}
                    value={s.findings[f.id] ?? ""}
                    onChange={(v) => patch({ findings: { ...s.findings, [f.id]: v } })}
                  />
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A4_ARTICLE.findings.some((f) => !(s.findings[f.id] ?? "").trim())}
                onClick={() => {
                  patch({ findingsSent: true });
                  toast.success("Temuanmu tersimpan");
                }}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan Temuan
              </Button>
            </Block>
          ) : null}

          {s.findingsSent ? (
            <Block
              part="Bagian 4 • Memilah Bukti"
              title="Manfaat, Tantangan, atau Masih Perlu Dicari?"
              subtitle="Ketuk sebuah kartu lalu ketuk kotak tujuan, atau seret kartunya. Ketuk kartu di dalam kotak untuk mengembalikannya."
            >
              <EvidenceSorter
                sorted={s.sorted}
                checked={s.sortChecked}
                onPlace={(cardId, category) => {
                  if (s.sortChecked) return;
                  const next = { ...s.sorted };
                  if (category) next[cardId] = category;
                  else delete next[cardId];
                  patch({ sorted: next, sortChecked: false });
                }}
              />
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button
                  className="w-full sm:w-auto"
                  disabled={!sortComplete || s.sortChecked}
                  onClick={() => {
                    patch({ sortChecked: true });
                    toast[sortCorrect ? "success" : "error"](
                      sortCorrect
                        ? "Semua bukti tepat pada kelompoknya!"
                        : "Masih ada kartu yang perlu dipindahkan.",
                    );
                  }}
                >
                  {s.sortChecked ? "Jawaban terkunci" : "Periksa Hasil"}
                </Button>
              </div>

              {s.sortChecked ? (
                <>
                  <div className="mt-5 space-y-2">
                    {A4_CARDS.map((c) => (
                      <p
                        key={c.id}
                        className={cn(
                          "flex items-start gap-2 rounded-lg p-3 text-xs",
                          s.sorted[c.id] === c.category
                            ? "bg-success/10 text-success"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                        {c.feedback}
                      </p>
                    ))}
                  </div>
                  <div className="mt-6 rounded-xl bg-muted/50 p-4">
                    <p className="text-sm font-bold">🤔 Apa yang kamu temukan?</p>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Kendaraan listrik dan hilirisasi nikel memiliki manfaat sekaligus tantangan,
                      dan masih ada pertanyaan yang belum dapat dijawab. Apakah berarti kita harus
                      menolaknya, atau menerimanya tanpa mempertimbangkan dampaknya?
                    </p>
                    <p className="mt-4 text-sm font-semibold">{A4_INTERIM_STANCE.question}</p>
                    <div className="mt-3 space-y-2">
                      {A4_INTERIM_STANCE.options.map((opt) => (
                        <label
                          key={opt}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-colors",
                            s.stance === opt
                              ? "border-primary bg-primary-soft"
                              : "border-border bg-card hover:bg-muted",
                          )}
                        >
                          <input
                            type="radio"
                            name="a4-stance"
                            className="mt-0.5 size-4 accent-[var(--color-primary)]"
                            checked={s.stance === opt}
                            onChange={() => patch({ stance: opt, stanceSaved: false })}
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                    <div className="mt-4">
                      <QuestionBox
                        label="Jelaskan alasanmu."
                        value={s.stanceReason}
                        onChange={(v) => patch({ stanceReason: v })}
                      />
                    </div>
                    <Button
                      className="mt-4 w-full gap-2 sm:w-auto"
                      disabled={!s.stance || !s.stanceReason.trim()}
                      onClick={() => {
                        patch({ stanceSaved: true });
                        toast.success("Pendapat sementaramu tersimpan");
                      }}
                    >
                      <Save className="size-4" aria-hidden="true" /> Simpan Pendapat
                    </Button>
                  </div>
                </>
              ) : null}
            </Block>
          ) : null}

          {s.stanceSaved ? (
            <Block
              part="Bagian 5 • Menilai Kekuatan Bukti"
              title="Mana Informasi yang Lebih Kuat?"
              subtitle="Perhatikan apakah pernyataan terlalu menyederhanakan masalah, mempertimbangkan lebih dari satu aspek, dan didukung bukti."
            >
              <div className="space-y-5">
                {A4_CASES.map((c) => (
                  <div key={c.id} className="rounded-xl border border-border p-4">
                    <p className="text-sm font-bold">{c.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{c.context}</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <div className="rounded-lg bg-muted/50 p-3 text-xs">
                        <p className="font-bold">Pernyataan A</p>
                        <p className="mt-1 text-muted-foreground">{c.a}</p>
                      </div>
                      <div className="rounded-lg bg-muted/50 p-3 text-xs">
                        <p className="font-bold">Pernyataan B</p>
                        <p className="mt-1 text-muted-foreground">{c.b}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm font-semibold">{c.question}</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {A4_CASE_OPTIONS.map((opt) => (
                        <label
                          key={opt}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-sm transition-colors",
                            s.caseChoice[c.id] === opt
                              ? "border-primary bg-primary-soft"
                              : "border-border bg-card hover:bg-muted",
                          )}
                        >
                          <input
                            type="radio"
                            name={`a4-${c.id}`}
                            className="size-4 accent-[var(--color-primary)]"
                            checked={s.caseChoice[c.id] === opt}
                            onChange={() =>
                              patch({ caseChoice: { ...s.caseChoice, [c.id]: opt } })
                            }
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                    <div className="mt-3">
                      <QuestionBox
                        label="Alasan berdasarkan bukti"
                        value={s.caseReason[c.id] ?? ""}
                        onChange={(v) => patch({ caseReason: { ...s.caseReason, [c.id]: v } })}
                      />
                    </div>
                    {s.casesSent ? (
                      <p className="mt-3 flex items-start gap-2 rounded-xl bg-primary-soft p-3 text-xs font-medium text-primary">
                        <Lightbulb className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                        {c.feedback}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={
                  s.casesSent ||
                  A4_CASES.some((c) => !s.caseChoice[c.id] || !(s.caseReason[c.id] ?? "").trim())
                }
                onClick={() => {
                  patch({ casesSent: true });
                  toast.success("Penilaianmu tersimpan");
                }}
              >
                <Send className="size-4" aria-hidden="true" /> Kirim Penilaian
              </Button>
            </Block>
          ) : null}

          {s.casesSent ? (
            <Block
              part="Bagian 6 • Memeriksa Bukti"
              title="Tuliskan bukti yang sudah kamu temukan dan informasi yang masih kamu perlukan."
            >
              <div className="space-y-4">
                {A4_EVIDENCE_TABLE.map((row) => (
                  <div key={row.id} className="rounded-xl border border-border p-4">
                    <p className="text-sm font-bold">{row.question}</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <QuestionBox
                        label="Bukti yang sudah saya temukan"
                        value={s.evidence[`${row.id}:bukti`] ?? ""}
                        onChange={(v) =>
                          patch({ evidence: { ...s.evidence, [`${row.id}:bukti`]: v } })
                        }
                      />
                      <QuestionBox
                        label="Informasi yang masih saya perlukan"
                        value={s.evidence[`${row.id}:perlu`] ?? ""}
                        onChange={(v) =>
                          patch({ evidence: { ...s.evidence, [`${row.id}:perlu`]: v } })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A4_EVIDENCE_TABLE.some(
                  (r) =>
                    !(s.evidence[`${r.id}:bukti`] ?? "").trim() ||
                    !(s.evidence[`${r.id}:perlu`] ?? "").trim(),
                )}
                onClick={() => {
                  patch({ evidenceSent: true });
                  toast.success("Tabel buktimu tersimpan");
                }}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan Tabel
              </Button>
              {s.evidenceSent ? (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-primary-soft p-4 text-sm font-medium text-primary">
                  <Search className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {A4_CLARIFICATION}
                </p>
              ) : null}
            </Block>
          ) : null}

          {s.evidenceSent ? (
            <>
              <Block
                part="Evaluasi Formatif"
                title="A. Concept Check (40%)"
                subtitle="Pilih satu jawaban yang paling tepat untuk setiap soal."
              >
                <ol className="space-y-5">
                  {A4_QUIZ.map((q, i) => (
                    <li key={q.id}>
                      <p className="text-sm font-semibold">
                        {i + 1}. {q.question}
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
                    disabled={A4_QUIZ.some((q) => s.quiz[q.id] === undefined)}
                    onClick={() => {
                      const correct = A4_QUIZ.filter((q) => s.quiz[q.id] === q.correct).length;
                      const score = Math.round((correct / A4_QUIZ.length) * 100);
                      patch({ quizSubmitted: true, quizScore: score });
                      toast.success(`Concept Check selesai — skor ${score}`);
                    }}
                  >
                    <Send className="size-4" aria-hidden="true" /> Kirim Jawaban
                  </Button>
                )}
              </Block>

              <Block
                title="B. Energy Challenge (40%)"
                subtitle="Susun keputusanmu dalam bentuk klaim, bukti, dan alasan."
              >
                <div className="space-y-4">
                  {A4_CHALLENGE_QUESTIONS.map((q, i) => (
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
                  Jawaban Energy Challenge dinilai guru menggunakan rubrik (ketepatan klaim,
                  kelengkapan bukti, dan kekuatan alasan, skor 1–4).
                </p>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={A4_CHALLENGE_QUESTIONS.some((q) => !(s.challenge[q.id] ?? "").trim())}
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
                subtitle="Pilih jawaban yang paling sesuai dengan dirimu setelah menyelesaikan Activity 4."
              >
                <p className="mb-3 text-xs text-muted-foreground">
                  Keterangan: <strong>STS</strong> = Sangat Tidak Setuju, <strong>TS</strong> = Tidak Setuju, <strong>S</strong> = Setuju, <strong>SS</strong> = Sangat Setuju.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead className="bg-muted text-xs font-semibold">
                      <tr>
                        <th className="px-4 py-3">Pernyataan</th>
                        {A4_LIKERT_SCALE.map((sc) => (
                          <th key={sc} className="px-3 py-3 text-center">
                            {sc}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {A4_LIKERT_STATEMENTS.map((st) => (
                        <tr key={st.id} className="border-t border-border align-middle">
                          <td className="px-4 py-3">{st.text}</td>
                          {A4_LIKERT_SCALE.map((sc, i) => (
                            <td key={sc} className="px-3 py-3 text-center">
                              <input
                                type="radio"
                                name={`a4-${st.id}`}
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
                    label="Tuliskan satu hal baru yang kamu pahami tentang hilirisasi nikel dan kendaraan listrik."
                    value={s.reflectionNote}
                    onChange={(v) => patch({ reflectionNote: v })}
                    rows={4}
                  />
                </div>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={
                    !s.reflectionNote.trim() || A4_LIKERT_STATEMENTS.some((st) => !s.likert[st.id])
                  }
                  onClick={() => {
                    const levels = A4_LIKERT_STATEMENTS.map((st) => s.likert[st.id] ?? 0);
                    const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
                    patch({ reflectionSent: true });
                    progress.setTask("kp-4", "classify", true);
                    progress.setReflection("kp-4", {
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
              <p className="mt-1 text-sm text-muted-foreground">Activity 4 berhasil diselesaikan.</p>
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
                <BadgeCheck className="size-4" aria-hidden="true" /> Badge: Evidence Analyst
              </p>
              <div className="mt-6">
                <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
                  <Link to="/learning/$unit" params={{ unit: "5" }}>
                    Lanjut ke Activity 5 <ArrowRight className="size-4" aria-hidden="true" />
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
