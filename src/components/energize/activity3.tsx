import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  A3_ARTICLE,
  A3_ASSESS_INSTRUCTION,
  A3_ASSESS_QUESTIONS,
  A3_ASSESS_SOURCES,
  A3_CHALLENGE_QUESTIONS,
  A3_CHALLENGE_STORY,
  A3_CLARIFICATION,
  A3_CONCEPT_QUESTIONS,
  A3_DID_YOU_KNOW,
  A3_INTRO,
  A3_LIKERT_SCALE,
  A3_LIKERT_STATEMENTS,
  A3_PEER_ANSWERS,
  A3_PREDICTION_FEEDBACK,
  A3_PREDICTION_OPTIONS,
  A3_PREDICTION_QUESTION,
  A3_QUIZ,
  A3_SOURCES,
  A3_TABLE_QUESTIONS,
  A3_TITLE,
} from "@/data/activity3";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

type A3State = {
  started: boolean;
  prediction: string;
  predictionSaved: boolean;
  opened: string[];
  articleAnswers: Record<string, string>;
  articleSent: boolean;
  assess: Record<string, string>;
  savedSources: string[];
  tableAnswers: Record<string, string>;
  tableSent: boolean;
  concept: Record<string, string>;
  conceptSaved: boolean;
  revise: "" | "ya" | "tidak";
  reviseDone: boolean;
  quiz: Record<string, number>;
  quizSubmitted: boolean;
  quizScore: number;
  challenge: Record<string, string>;
  challengeSent: boolean;
  likert: Record<string, number>;
  reflectionNote: string;
  reflectionSent: boolean;
};

const EMPTY: A3State = {
  started: false,
  prediction: "",
  predictionSaved: false,
  opened: [],
  articleAnswers: {},
  articleSent: false,
  assess: {},
  savedSources: [],
  tableAnswers: {},
  tableSent: false,
  concept: {},
  conceptSaved: false,
  revise: "",
  reviseDone: false,
  quiz: {},
  quizSubmitted: false,
  quizScore: 0,
  challenge: {},
  challengeSent: false,
  likert: {},
  reflectionNote: "",
  reflectionSent: false,
};

function useActivity3() {
  const progress = useProgress();
  const state = { ...EMPTY, ...(progress.state.activityStates["activity3"] as Partial<A3State> | undefined) };
  const patch = (next: Partial<A3State>) =>
    progress.setActivityState<A3State>("activity3", (previous) => ({ ...EMPTY, ...previous, ...next }));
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

function SourceCard({
  data,
  open,
  onToggle,
}: {
  data: (typeof A3_SOURCES)[number];
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 text-left"
      >
        <span aria-hidden="true" className="text-2xl">
          {data.emoji}
        </span>
        <span className="flex-1 text-sm font-bold">{data.label}</span>
        <span className="text-xs font-semibold text-primary">{open ? "Tutup" : "Lihat"}</span>
      </button>
      {open ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-success/10 p-3">
            <p className="text-xs font-bold text-success uppercase">Kelebihan</p>
            <ul className="mt-2 space-y-1.5 text-xs text-foreground">
              {data.pros.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-muted p-3">
            <p className="text-xs font-bold text-muted-foreground uppercase">Keterbatasan</p>
            <ul className="mt-2 space-y-1.5 text-xs text-foreground">
              {data.cons.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function Activity3() {
  const { state: s, patch } = useActivity3();
  const progress = useProgress();
  const [openAssess, setOpenAssess] = useState<string | null>(null);

  const allOpened = A3_SOURCES.every((x) => s.opened.includes(x.id));
  const allAssessed = A3_ASSESS_SOURCES.every((x) => s.savedSources.includes(x.id));
  const finished = s.quizSubmitted && s.challengeSent && s.reflectionSent;

  const activeSource = A3_ASSESS_SOURCES.find((x) => x.id === openAssess) ?? null;
  const activeComplete =
    !!activeSource && A3_ASSESS_QUESTIONS.every((q) => s.assess[`${activeSource.id}:${q.id}`]);

  return (
    <div className="space-y-6">
      <section className="surface-card overflow-hidden">
        <div className="bg-primary p-6 text-primary-foreground sm:p-8">
          <p className="text-xs font-semibold tracking-wide uppercase opacity-90">Activity 3</p>
          <h1 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
            {A3_TITLE}
          </h1>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-xs font-bold text-muted-foreground uppercase">Tujuan Aktivitas</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{A3_INTRO}</p>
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
            part="Bagian 1 • Memulai Penyelidikan"
            title="Prediksi Awal"
            subtitle={A3_PREDICTION_QUESTION}
          >
            <div className="mb-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {A3_PREDICTION_OPTIONS.map((o) => (
                <div
                  key={`ill-${o.id}`}
                  className="rounded-xl border border-border bg-muted/40 p-3 text-center"
                >
                  <span aria-hidden="true" className="block text-2xl">
                    {o.emoji}
                  </span>
                  <span className="mt-1 block text-[11px] font-semibold">{o.label}</span>
                </div>
              ))}
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {A3_PREDICTION_OPTIONS.map((o) => (
                <label
                  key={o.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
                    s.prediction === o.label
                      ? "border-primary bg-primary-soft"
                      : "border-border bg-card hover:bg-muted",
                  )}
                >
                  <input
                    type="radio"
                    name="a3-prediction"
                    className="size-4 accent-[var(--color-primary)]"
                    checked={s.prediction === o.label}
                    onChange={() => patch({ prediction: o.label, predictionSaved: false })}
                  />
                  <span aria-hidden="true" className="text-lg">
                    {o.emoji}
                  </span>
                  {o.label}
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
              <Save className="size-4" aria-hidden="true" /> Simpan Prediksi
            </Button>
            {s.predictionSaved ? (
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-primary-soft p-4 text-sm font-medium text-primary">
                <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {A3_PREDICTION_FEEDBACK}
              </p>
            ) : null}
          </Block>

          {s.predictionSaved ? (
            <Block
              part="Bagian 2 • Menyelidiki Bukti"
              title="Kartu Sumber Energi"
              subtitle="Klik satu per satu kartu berikut untuk melihat kelebihan dan keterbatasannya."
            >
              <div className="space-y-3">
                {A3_SOURCES.map((src) => (
                  <SourceCard
                    key={src.id}
                    data={src}
                    open={s.opened.includes(src.id)}
                    onToggle={() =>
                      patch({
                        opened: s.opened.includes(src.id)
                          ? s.opened.filter((x) => x !== src.id)
                          : [...s.opened, src.id],
                      })
                    }
                  />
                ))}
              </div>
            </Block>
          ) : null}

          {allOpened ? (
            <Block
              part="Bagian 3 • Analisis Informasi"
              title={A3_ARTICLE.title}
              subtitle="Baca uraian berikut, lalu jawab pertanyaannya."
            >
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                {A3_ARTICLE.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <p className="mt-5 text-xs font-bold text-muted-foreground uppercase">Sumber</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {A3_ARTICLE.links.map((l) => (
                  <a
                    key={l.url + l.title}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-2 rounded-xl border border-border bg-card p-3 text-xs hover:bg-muted"
                  >
                    <ExternalLink
                      className="mt-0.5 size-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block font-semibold">{l.title}</span>
                      <span className="text-muted-foreground">{l.source}</span>
                      <span className="mt-1 block font-semibold text-primary">{l.label}</span>
                    </span>
                  </a>
                ))}
              </div>
              <div className="mt-5 space-y-4">
                {A3_ARTICLE.questions.map((q, i) => (
                  <QuestionBox
                    key={q.id}
                    label={`${i + 1}. ${q.text}`}
                    value={s.articleAnswers[q.id] ?? ""}
                    onChange={(v) => patch({ articleAnswers: { ...s.articleAnswers, [q.id]: v } })}
                  />
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A3_ARTICLE.questions.some((q) => !(s.articleAnswers[q.id] ?? "").trim())}
                onClick={() => {
                  patch({ articleSent: true });
                  toast.success("Jawabanmu terkirim");
                }}
              >
                <Send className="size-4" aria-hidden="true" /> Kirim Jawaban
              </Button>
            </Block>
          ) : null}

          {s.articleSent ? (
            <Block
              part="Bagian 4 • Menilai Sumber Energi"
              title="Lembar Penilaian Sumber Energi"
              subtitle={A3_ASSESS_INSTRUCTION}
            >
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {A3_ASSESS_SOURCES.map((src) => {
                  const done = s.savedSources.includes(src.id);
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => setOpenAssess(src.id)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border p-4 text-left transition-colors",
                        done
                          ? "border-success bg-success/10"
                          : "border-border bg-card hover:bg-muted",
                      )}
                    >
                      <span aria-hidden="true" className="text-2xl">
                        {src.emoji}
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-bold">{src.label}</span>
                        <span className="block text-xs text-muted-foreground">
                          {done ? "Penilaian tersimpan" : "Klik untuk menilai"}
                        </span>
                      </span>
                      {done ? (
                        <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <Dialog
                open={!!activeSource}
                onOpenChange={(o) => {
                  if (!o) setOpenAssess(null);
                }}
              >
                <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
                  {activeSource ? (
                    <>
                      <DialogHeader>
                        <DialogTitle>
                          <span aria-hidden="true">{activeSource.emoji} </span>
                          {activeSource.label}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="rounded-xl bg-muted/60 p-4">
                        <p className="text-xs font-bold text-muted-foreground uppercase">Fakta</p>
                        <ul className="mt-2 space-y-1.5 text-xs">
                          {activeSource.facts.map((f) => (
                            <li key={f}>• {f}</li>
                          ))}
                        </ul>
                      </div>
                      <p className="text-xs font-bold text-muted-foreground uppercase">
                        Berikan Penilaian
                      </p>
                      <div className="space-y-4">
                        {A3_ASSESS_QUESTIONS.map((q, qi) => (
                          <div key={q.id}>
                            <p className="text-sm font-semibold">
                              {qi + 1}. {q.text}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {q.options.map((opt) => {
                                const key = `${activeSource.id}:${q.id}`;
                                const active = s.assess[key] === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => patch({ assess: { ...s.assess, [key]: opt } })}
                                    className={cn(
                                      "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                                      active
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border bg-card hover:bg-muted",
                                    )}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                      <Button
                        className="w-full gap-2"
                        disabled={!activeComplete}
                        onClick={() => {
                          if (!s.savedSources.includes(activeSource.id)) {
                            patch({ savedSources: [...s.savedSources, activeSource.id] });
                          }
                          setOpenAssess(null);
                          toast.success(`Penilaian ${activeSource.label} tersimpan`);
                        }}
                      >
                        <Save className="size-4" aria-hidden="true" /> Simpan
                      </Button>
                    </>
                  ) : null}
                </DialogContent>
              </Dialog>

              {allAssessed ? (
                <>
                  <div className="mt-6 overflow-x-auto rounded-xl border border-border">
                    <table className="w-full min-w-[560px] text-left text-sm">
                      <thead className="bg-muted text-xs font-semibold">
                        <tr>
                          <th className="px-4 py-3">Sumber Energi</th>
                          <th className="px-4 py-3">Terbarukan</th>
                          <th className="px-4 py-3">Emisi</th>
                          <th className="px-4 py-3">Potensi</th>
                          <th className="px-4 py-3">Cocok untuk EV</th>
                        </tr>
                      </thead>
                      <tbody>
                        {A3_ASSESS_SOURCES.map((src) => (
                          <tr key={src.id} className="border-t border-border">
                            <td className="px-4 py-3 font-medium">{src.label}</td>
                            <td className="px-4 py-3">
                              {s.assess[`${src.id}:renew`] === "Ya" ? "✔" : "✖"}
                            </td>
                            <td className="px-4 py-3">{s.assess[`${src.id}:emisi`]}</td>
                            <td className="px-4 py-3">{s.assess[`${src.id}:potensi`]}</td>
                            <td className="px-4 py-3">{s.assess[`${src.id}:ev`]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-5 text-sm font-semibold">Perhatikan hasil investigasimu.</p>
                  <div className="mt-3 space-y-4">
                    {A3_TABLE_QUESTIONS.map((q, i) => (
                      <QuestionBox
                        key={q.id}
                        label={`${i + 1}. ${q.text}`}
                        value={s.tableAnswers[q.id] ?? ""}
                        onChange={(v) => patch({ tableAnswers: { ...s.tableAnswers, [q.id]: v } })}
                      />
                    ))}
                  </div>
                  <Button
                    className="mt-4 w-full gap-2 sm:w-auto"
                    disabled={A3_TABLE_QUESTIONS.some((q) => !(s.tableAnswers[q.id] ?? "").trim())}
                    onClick={() => {
                      patch({ tableSent: true });
                      toast.success("Analisis tabel terkirim");
                    }}
                  >
                    <Send className="size-4" aria-hidden="true" /> Kirim
                  </Button>
                </>
              ) : null}
            </Block>
          ) : null}

          {s.tableSent ? (
            <Block
              part="Bagian 5 • Membangun Kesimpulan"
              title="Hasil Investigasimu"
              subtitle="Perhatikan kembali seluruh hasil investigasimu, lalu jawab pertanyaan penuntun berikut."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase">Prediksi awal</p>
                  <p className="mt-1 text-sm font-semibold">{s.prediction}</p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase">
                    Sumber dinilai sangat cocok untuk EV
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {A3_ASSESS_SOURCES.filter((x) => s.assess[`${x.id}:ev`] === "Sangat cocok")
                      .map((x) => x.label)
                      .join(", ") || "—"}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {A3_CONCEPT_QUESTIONS.map((q, i) => (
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
                disabled={A3_CONCEPT_QUESTIONS.some((q) => !(s.concept[q.id] ?? "").trim())}
                onClick={() => {
                  patch({ conceptSaved: true });
                  toast.success("Jawabanmu tersimpan");
                }}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan Jawaban
              </Button>

              {s.conceptSaved ? (
                <>
                  <div className="mt-6 space-y-3">
                    <p className="text-xs font-bold text-muted-foreground uppercase">
                      Membandingkan jawaban
                    </p>
                    <div className="rounded-xl border border-primary/40 bg-primary-soft p-4">
                      <p className="text-xs font-bold text-primary">Jawabanmu</p>
                      <ul className="mt-1 space-y-1 text-sm text-foreground">
                        {A3_CONCEPT_QUESTIONS.map((q) => (
                          <li key={q.id}>• {s.concept[q.id]}</li>
                        ))}
                      </ul>
                    </div>
                    {A3_PEER_ANSWERS.map((p) => (
                      <div key={p.name} className="rounded-xl border border-border bg-muted/40 p-4">
                        <p className="text-xs font-bold text-primary">{p.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-sm font-semibold">
                    Apakah kamu ingin memperbaiki jawabanmu setelah membaca pendapat lain?
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(["ya", "tidak"] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => patch({ revise: v, reviseDone: v === "tidak" })}
                        className={cn(
                          "rounded-lg border px-4 py-2 text-xs font-semibold capitalize transition-colors",
                          s.revise === v
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card hover:bg-muted",
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>

                  {s.revise === "ya" ? (
                    <div className="mt-4 space-y-4 rounded-xl border border-border p-4">
                      <p className="text-xs font-bold text-muted-foreground uppercase">
                        Revisi jawabanmu
                      </p>
                      {A3_CONCEPT_QUESTIONS.map((q, i) => (
                        <QuestionBox
                          key={q.id}
                          label={`${i + 1}. ${q.text}`}
                          value={s.concept[q.id] ?? ""}
                          onChange={(v) => patch({ concept: { ...s.concept, [q.id]: v } })}
                        />
                      ))}
                      <Button
                        className="w-full gap-2 sm:w-auto"
                        disabled={A3_CONCEPT_QUESTIONS.some((q) => !(s.concept[q.id] ?? "").trim())}
                        onClick={() => {
                          patch({ reviseDone: true });
                          toast.success("Revisi tersimpan");
                        }}
                      >
                        <Save className="size-4" aria-hidden="true" /> Simpan Revisi
                      </Button>
                    </div>
                  ) : null}

                  {s.reviseDone ? (
                    <>
                      <div className="mt-6 rounded-xl bg-primary-soft p-4">
                        <p className="flex items-center gap-2 text-xs font-bold text-primary uppercase">
                          <CheckCircle2 className="size-4" aria-hidden="true" /> Klarifikasi Konsep
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-primary">
                          {A3_CLARIFICATION}
                        </p>
                      </div>
                      <div className="mt-3 rounded-xl border border-border bg-muted/40 p-4">
                        <p className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase">
                          <Sparkles className="size-4" aria-hidden="true" /> Tahukah Kamu?
                        </p>
                        <p className="mt-2 text-sm leading-relaxed">{A3_DID_YOU_KNOW.text}</p>
                        <a
                          href={A3_DID_YOU_KNOW.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                        >
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                          {A3_DID_YOU_KNOW.source}
                        </a>
                      </div>
                    </>
                  ) : null}
                </>
              ) : null}
            </Block>
          ) : null}

          {s.reviseDone ? (
            <>
              <Block
                part="Evaluasi Formatif"
                title="A. Concept Check (40%)"
                subtitle="Pilih satu jawaban yang paling tepat untuk setiap soal."
              >
                <ol className="space-y-5">
                  {A3_QUIZ.map((q, i) => (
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
                    disabled={A3_QUIZ.some((q) => s.quiz[q.id] === undefined)}
                    onClick={() => {
                      const correct = A3_QUIZ.filter((q) => s.quiz[q.id] === q.correct).length;
                      const score = Math.round((correct / A3_QUIZ.length) * 100);
                      patch({ quizSubmitted: true, quizScore: score });
                      toast.success(`Concept Check selesai — skor ${score}`);
                    }}
                  >
                    <Send className="size-4" aria-hidden="true" /> Kirim Jawaban
                  </Button>
                )}
              </Block>

              <Block title="B. Energy Challenge (40%)" subtitle={A3_CHALLENGE_STORY}>
                <div className="space-y-4">
                  {A3_CHALLENGE_QUESTIONS.map((q, i) => (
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
                  ilmiah, dan solusi yang diberikan, skor 1–4).
                </p>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={A3_CHALLENGE_QUESTIONS.some((q) => !(s.challenge[q.id] ?? "").trim())}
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
                subtitle="Pilih jawaban yang paling sesuai dengan dirimu setelah menyelesaikan Activity 3."
              >
                <p className="mb-3 text-xs text-muted-foreground">
                  Keterangan: <strong>STS</strong> = Sangat Tidak Setuju, <strong>TS</strong> = Tidak Setuju, <strong>S</strong> = Setuju, <strong>SS</strong> = Sangat Setuju.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead className="bg-muted text-xs font-semibold">
                      <tr>
                        <th className="px-4 py-3">Pernyataan</th>
                        {A3_LIKERT_SCALE.map((sc) => (
                          <th key={sc} className="px-3 py-3 text-center">
                            {sc}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {A3_LIKERT_STATEMENTS.map((st) => (
                        <tr key={st.id} className="border-t border-border align-middle">
                          <td className="px-4 py-3">{st.text}</td>
                          {A3_LIKERT_SCALE.map((sc, i) => (
                            <td key={sc} className="px-3 py-3 text-center">
                              <input
                                type="radio"
                                name={`a3-${st.id}`}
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
                    label="Tuliskan satu hal baru yang kamu pelajari tentang sumber energi hari ini."
                    value={s.reflectionNote}
                    onChange={(v) => patch({ reflectionNote: v })}
                    rows={4}
                  />
                </div>
                <Button
                  className="mt-4 w-full gap-2 sm:w-auto"
                  disabled={
                    !s.reflectionNote.trim() || A3_LIKERT_STATEMENTS.some((st) => !s.likert[st.id])
                  }
                  onClick={() => {
                    const levels = A3_LIKERT_STATEMENTS.map((st) => s.likert[st.id] ?? 0);
                    const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
                    patch({ reflectionSent: true });
                    progress.setTask("kp-3", "order", true);
                    progress.setReflection("kp-3", {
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
              <p className="mt-1 text-sm text-muted-foreground">Activity 3 berhasil diselesaikan.</p>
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
                <BadgeCheck className="size-4" aria-hidden="true" /> Badge: Energy Investigator
              </p>
              <div className="mt-6">
                <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
                  <Link to="/learning/$unit" params={{ unit: "4" }}>
                    Lanjut ke Activity 4 <ArrowRight className="size-4" aria-hidden="true" />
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
