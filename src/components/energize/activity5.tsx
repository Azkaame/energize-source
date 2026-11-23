import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  PartyPopper,
  RefreshCcw,
  Save,
  Send,
  Target,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  A5_ACTORS,
  A5_ALTERNATIVES,
  A5_ARGUMENT_FIELDS,
  A5_CHANGE_QUESTIONS,
  A5_CHECKLIST,
  A5_CRITERIA,
  A5_EVIDENCE,
  A5_LIKERT_SCALE,
  A5_LIKERT_STATEMENTS,
  A5_MAIN_PROBLEM,
  A5_MISSION_POINTS,
  A5_PLAN_FIELDS,
  A5_PROBLEM_INTRO,
  A5_PROBLEM_OPTIONS,
  A5_RECALL,
  A5_RUBRIC,
  A5_SCORE_LEGEND,
  A5_SCORE_ROWS,
  A5_SOURCES,
  A5_STANCES,
  A5_STANCE_REQUIREMENTS,
} from "@/data/activity5";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

type A5State = {
  started: boolean;
  criteria: string[];
  criteriaSaved: boolean;
  scores: Record<string, number>;
  scoresSaved: boolean;
  evidence: string[];
  evidenceWhy: Record<string, string>;
  evidenceSaved: boolean;
  stance: string;
  stanceReason: string;
  stanceSaved: boolean;
  problems: string[];
  problemOther: string;
  solution: string;
  plan: Record<string, string>;
  actors: string[];
  planSaved: boolean;
  argument: Record<string, string>;
  argumentSaved: boolean;
  checklist: Record<string, "ya" | "belum">;
  submitted: boolean;
  change: Record<string, string>;
  changeSaved: boolean;
  likert: Record<string, number>;
  reflectionSent: boolean;
};

const EMPTY: A5State = {
  started: false,
  criteria: [],
  criteriaSaved: false,
  scores: {},
  scoresSaved: false,
  evidence: [],
  evidenceWhy: {},
  evidenceSaved: false,
  stance: "",
  stanceReason: "",
  stanceSaved: false,
  problems: [],
  problemOther: "",
  solution: "",
  plan: {},
  actors: [],
  planSaved: false,
  argument: {},
  argumentSaved: false,
  checklist: {},
  submitted: false,
  change: {},
  changeSaved: false,
  likert: {},
  reflectionSent: false,
};

function useActivity5() {
  const progress = useProgress();
  const state = { ...EMPTY, ...(progress.state.activityStates["activity5"] as Partial<A5State> | undefined) };
  const patch = (next: Partial<A5State>) =>
    progress.setActivityState<A5State>("activity5", (previous) => ({ ...EMPTY, ...previous, ...next }));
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
  placeholder = "Tuliskan jawabanmu di sini ...",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <p className="text-sm font-semibold">{label}</p>
      <Textarea
        className="mt-2 resize-y"
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function CheckCard({
  active,
  emoji,
  title,
  text,
  onToggle,
}: {
  active: boolean;
  emoji?: string;
  title: string;
  text?: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      className={cn(
        "flex h-full w-full flex-col rounded-xl border p-4 text-left transition-colors",
        active ? "border-primary bg-primary-soft" : "border-border bg-card hover:bg-muted",
      )}
    >
      <span className="flex items-center gap-2 text-sm font-bold">
        {emoji ? <span aria-hidden="true">{emoji}</span> : null}
        {title}
        {active ? <CheckCircle2 className="ml-auto size-4 text-primary" aria-hidden="true" /> : null}
      </span>
      {text ? <span className="mt-1.5 text-xs text-muted-foreground">{text}</span> : null}
    </button>
  );
}

export function Activity5() {
  const { state: s, patch } = useActivity5();
  const progress = useProgress();

  const toggle = (list: string[], id: string) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  const totals = useMemo(() => {
    return A5_ALTERNATIVES.map((alt) => ({
      id: alt.id,
      total: A5_SCORE_ROWS.reduce((sum, row) => sum + (s.scores[`${row.id}:${alt.id}`] ?? 0), 0),
    }));
  }, [s.scores]);

  const scoresComplete = A5_SCORE_ROWS.every((row) =>
    A5_ALTERNATIVES.every((alt) => s.scores[`${row.id}:${alt.id}`]),
  );
  const checklistComplete = A5_CHECKLIST.every((c) => s.checklist[c.id]);
  const checklistAllYes = A5_CHECKLIST.every((c) => s.checklist[c.id] === "ya");

  const stanceLabel = A5_STANCES.find((p) => p.id === s.stance)?.text ?? "";
  const chosenProblems = A5_PROBLEM_OPTIONS.filter((p) => s.problems.includes(p.id))
    .map((p) => (p.id === "m8" ? s.problemOther || p.text : p.text))
    .join("; ");

  const finished = s.submitted && s.changeSaved && s.reflectionSent;

  return (
    <div className="space-y-6">
      <section className="surface-card overflow-hidden">
        <div className="bg-primary px-5 py-6 text-primary-foreground sm:px-8 sm:py-8">
          <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wide uppercase">
            Activity 5
          </span>
          <h1 className="mt-3 text-xl font-extrabold tracking-tight sm:text-2xl">
            Menentukan Solusi untuk Transisi Energi Indonesia
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-primary-foreground/85">
            Saatnya menggunakan seluruh bukti dari Activity 1–4 untuk mengambil keputusan dan
            merancang solusi yang bertanggung jawab.
          </p>
        </div>
        {!s.started ? (
          <div className="px-5 py-5 sm:px-8">
            <Button className="w-full gap-2 sm:w-auto" onClick={() => patch({ started: true })}>
              Mulai Activity 5 <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </section>

      {s.started ? (
        <>
          {/* BAGIAN 1 */}
          <Block part="Bagian 1" title="🔄 Kembali ke Masalah">
            <div className="space-y-2.5 text-sm text-muted-foreground">
              {A5_PROBLEM_INTRO.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-5 rounded-xl border border-primary/30 bg-primary-soft p-4">
              <p className="flex items-center gap-2 text-xs font-bold text-primary uppercase">
                <HelpCircle className="size-4" aria-hidden="true" /> Masalah utama
              </p>
              <p className="mt-2 text-sm font-semibold">{A5_MAIN_PROBLEM}</p>
            </div>

            <h3 className="mt-6 text-sm font-bold">🔎 Ingat kembali buktinya</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {A5_RECALL.map((r) => (
                <div key={r.id} className="rounded-xl border border-border bg-card p-4">
                  <p className="text-sm font-bold">
                    <span aria-hidden="true">{r.emoji} </span>
                    {r.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">→ {r.text}</p>
                </div>
              ))}
            </div>
          </Block>

          {/* BAGIAN 2 */}
          <Block
            part="Bagian 2"
            title="🧠 Menentukan Kriteria Solusi"
            subtitle="Sebelum membuat solusi, tentukan terlebih dahulu kriteria yang harus dimiliki sebuah solusi. Solusi yang kamu buat sebaiknya tidak hanya menguntungkan satu pihak. Pilih minimal 4 kriteria yang menurutmu paling penting."
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {A5_CRITERIA.map((c) => (
                <CheckCard
                  key={c.id}
                  active={s.criteria.includes(c.id)}
                  emoji={c.emoji}
                  title={c.label}
                  text={c.text}
                  onToggle={() => patch({ criteria: toggle(s.criteria, c.id), criteriaSaved: false })}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                className="w-full gap-2 sm:w-auto"
                disabled={s.criteria.length < 4}
                onClick={() => patch({ criteriaSaved: true })}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan Kriteria
              </Button>
              <p className="text-xs text-muted-foreground">
                Terpilih {s.criteria.length} dari minimal 4 kriteria.
              </p>
            </div>
            {s.criteriaSaved ? (
              <div className="mt-4 rounded-xl border border-success/40 bg-success/10 p-4 text-sm text-success">
                Pilihanmu menunjukkan bahwa solusi untuk masalah ini tidak dapat hanya
                mempertimbangkan satu aspek. Sekarang gunakan kriteria tersebut untuk menilai
                beberapa alternatif tindakan.
              </div>
            ) : null}
          </Block>

          {/* BAGIAN 3 */}
          {s.criteriaSaved ? (
            <Block
              part="Bagian 3"
              title="⚖️ Membandingkan Alternatif"
              subtitle="Indonesia dapat mengambil berbagai langkah dalam mengembangkan kendaraan listrik dan industri baterai. Tidak ada pilihan yang hanya memiliki manfaat — setiap pilihan memiliki konsekuensi yang perlu dipertimbangkan."
            >
              <div className="grid gap-4 lg:grid-cols-3">
                {A5_ALTERNATIVES.map((alt) => (
                  <article key={alt.id} className="flex flex-col rounded-xl border border-border bg-card p-4">
                    <span className="inline-flex w-fit rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold uppercase">
                      Alternatif {alt.id}
                    </span>
                    <h3 className="mt-2.5 text-sm font-extrabold">
                      <span aria-hidden="true">{alt.emoji} </span>
                      {alt.title}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground">{alt.overview}</p>
                    <p className="mt-3 text-xs font-bold text-success">Potensi manfaat</p>
                    <ul className="mt-1.5 space-y-1 text-xs text-muted-foreground">
                      {alt.benefits.map((b) => (
                        <li key={b}>• {b}</li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs font-bold text-warning">
                      {alt.id === "C" ? "Tantangan" : "Hal yang perlu diperhatikan"}
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-muted-foreground">
                      {alt.notes.map((n) => (
                        <li key={n}>• {n}</li>
                      ))}
                    </ul>
                    <p className="mt-3 rounded-lg bg-muted/60 p-3 text-[11px] text-muted-foreground italic">
                      {alt.source}
                    </p>
                  </article>
                ))}
              </div>
            </Block>
          ) : null}

          {/* BAGIAN 4 */}
          {s.criteriaSaved ? (
            <Block
              part="Bagian 4"
              title="📊 Nilai Setiap Alternatif"
              subtitle={A5_SCORE_LEGEND.join("  •  ")}
            >
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-muted text-xs font-semibold">
                    <tr>
                      <th className="px-4 py-3">Kriteria</th>
                      {A5_ALTERNATIVES.map((a) => (
                        <th key={a.id} className="px-3 py-3 text-center">
                          Alternatif {a.id}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {A5_SCORE_ROWS.map((row) => (
                      <tr key={row.id} className="border-t border-border align-middle">
                        <td className="px-4 py-3">{row.label}</td>
                        {A5_ALTERNATIVES.map((alt) => {
                          const key = `${row.id}:${alt.id}`;
                          return (
                            <td key={alt.id} className="px-3 py-3 text-center">
                              <div className="flex justify-center gap-1">
                                {[1, 2, 3, 4, 5].map((v) => (
                                  <button
                                    key={v}
                                    type="button"
                                    aria-label={`${row.label} — Alternatif ${alt.id} — skor ${v}`}
                                    onClick={() =>
                                      patch({
                                        scores: { ...s.scores, [key]: v },
                                        scoresSaved: false,
                                      })
                                    }
                                    className={cn(
                                      "size-7 rounded-md border text-xs font-bold transition-colors",
                                      s.scores[key] === v
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border bg-card hover:bg-muted",
                                    )}
                                  >
                                    {v}
                                  </button>
                                ))}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={!scoresComplete}
                onClick={() => patch({ scoresSaved: true })}
              >
                <ClipboardList className="size-4" aria-hidden="true" /> Hitung Hasil Penilaian
              </Button>
              {s.scoresSaved ? (
                <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4">
                  <p className="text-xs font-bold uppercase">Hasil penilaianmu</p>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {totals.map((t) => (
                      <li key={t.id} className="flex items-center justify-between gap-3">
                        <span>Alternatif {t.id}</span>
                        <span className="font-bold text-primary">{t.total}/30</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Skor ini adalah hasil pertimbanganmu sendiri, bukan jawaban benar atau salah.
                    Gunakan sebagai bahan untuk menyusun keputusan.
                  </p>
                </div>
              ) : null}
            </Block>
          ) : null}

          {/* BAGIAN 5 */}
          {s.scoresSaved ? (
            <Block
              part="Bagian 5"
              title="🔬 Memilih Bukti Pendukung"
              subtitle="Sebuah keputusan ilmiah harus dapat dijelaskan menggunakan bukti. Pilih minimal tiga bukti yang paling mendukung alternatif yang kamu pilih."
            >
              <div className="grid gap-2.5 lg:grid-cols-2">
                {A5_EVIDENCE.map((b) => (
                  <CheckCard
                    key={b.id}
                    active={s.evidence.includes(b.id)}
                    title={b.text}
                    onToggle={() =>
                      patch({ evidence: toggle(s.evidence, b.id), evidenceSaved: false })
                    }
                  />
                ))}
              </div>

              {s.evidence.length >= 3 ? (
                <div className="mt-5 space-y-4">
                  <p className="text-sm font-semibold">
                    Mengapa bukti tersebut penting bagi keputusanmu?
                  </p>
                  {s.evidence.map((id, i) => (
                    <QuestionBox
                      key={id}
                      label={`Bukti ${i + 1}: ${A5_EVIDENCE.find((b) => b.id === id)?.text ?? ""}`}
                      value={s.evidenceWhy[id] ?? ""}
                      onChange={(v) =>
                        patch({ evidenceWhy: { ...s.evidenceWhy, [id]: v }, evidenceSaved: false })
                      }
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-xs text-muted-foreground">
                  Pilih minimal tiga bukti untuk melanjutkan.
                </p>
              )}

              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={
                  s.evidence.length < 3 || s.evidence.some((id) => !(s.evidenceWhy[id] ?? "").trim())
                }
                onClick={() => patch({ evidenceSaved: true })}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan Bukti
              </Button>
            </Block>
          ) : null}

          {/* BAGIAN 6 */}
          {s.evidenceSaved ? (
            <Block part="Bagian 6" title="⚖️ Apa Posisimu?" subtitle="Pilih satu posisi, lalu jelaskan keputusanmu.">
              <div className="space-y-2.5">
                {A5_STANCES.map((p) => (
                  <label
                    key={p.id}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm transition-colors",
                      s.stance === p.id
                        ? "border-primary bg-primary-soft"
                        : "border-border bg-card hover:bg-muted",
                    )}
                  >
                    <input
                      type="radio"
                      name="a5-stance"
                      className="mt-0.5 size-4 accent-[var(--color-primary)]"
                      checked={s.stance === p.id}
                      onChange={() => patch({ stance: p.id, stanceSaved: false })}
                    />
                    <span>{p.text}</span>
                  </label>
                ))}
              </div>

              <div className="mt-5">
                <QuestionBox
                  label="Jelaskan keputusanmu"
                  placeholder="Saya memilih pilihan tersebut karena ..."
                  rows={5}
                  value={s.stanceReason}
                  onChange={(v) => patch({ stanceReason: v, stanceSaved: false })}
                />
              </div>

              <div className="mt-4 rounded-xl border border-warning/40 bg-warning/10 p-4">
                <p className="text-xs font-bold uppercase">Syarat wajib jawaban</p>
                <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                  {A5_STANCE_REQUIREMENTS.map((r) => (
                    <li key={r}>✓ {r}</li>
                  ))}
                </ul>
              </div>

              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={!s.stance || s.stanceReason.trim().length < 40}
                onClick={() => patch({ stanceSaved: true })}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan Keputusan
              </Button>
            </Block>
          ) : null}

          {/* BAGIAN 7 */}
          {s.stanceSaved ? (
            <Block
              part="Bagian 7"
              title="💡 Rancang Solusimu"
              subtitle="Keputusan saja belum cukup. Apa yang harus dilakukan agar keputusan tersebut dapat diterapkan dengan lebih bertanggung jawab?"
            >
              <h3 className="text-sm font-bold">Langkah 1 — Masalah yang ingin diatasi</h3>
              <div className="mt-3 grid gap-2.5 lg:grid-cols-2">
                {A5_PROBLEM_OPTIONS.map((m) => (
                  <CheckCard
                    key={m.id}
                    active={s.problems.includes(m.id)}
                    title={m.text}
                    onToggle={() => patch({ problems: toggle(s.problems, m.id), planSaved: false })}
                  />
                ))}
              </div>
              {s.problems.includes("m8") ? (
                <Input
                  className="mt-3"
                  value={s.problemOther}
                  placeholder="Tuliskan masalah lainnya ..."
                  onChange={(e) => patch({ problemOther: e.target.value, planSaved: false })}
                />
              ) : null}

              <h3 className="mt-6 text-sm font-bold">Langkah 2 — Solusi</h3>
              <div className="mt-3">
                <QuestionBox
                  label="Solusi saya adalah:"
                  rows={4}
                  value={s.solution}
                  onChange={(v) => patch({ solution: v, planSaved: false })}
                />
              </div>

              <h3 className="mt-6 text-sm font-bold">Langkah 3 — Cara melaksanakan</h3>
              <div className="mt-3 space-y-4">
                <QuestionBox
                  label={A5_PLAN_FIELDS[0]!.label}
                  value={s.plan[A5_PLAN_FIELDS[0]!.id] ?? ""}
                  onChange={(v) =>
                    patch({ plan: { ...s.plan, [A5_PLAN_FIELDS[0]!.id]: v }, planSaved: false })
                  }
                />
                <div>
                  <p className="text-sm font-semibold">Siapa yang perlu terlibat?</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {A5_ACTORS.map((a) => (
                      <button
                        key={a}
                        type="button"
                        aria-pressed={s.actors.includes(a)}
                        onClick={() => patch({ actors: toggle(s.actors, a), planSaved: false })}
                        className={cn(
                          "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                          s.actors.includes(a)
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card hover:bg-muted",
                        )}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
                {A5_PLAN_FIELDS.slice(1).map((f) => (
                  <QuestionBox
                    key={f.id}
                    label={f.label}
                    rows={f.rows ?? 3}
                    value={s.plan[f.id] ?? ""}
                    onChange={(v) => patch({ plan: { ...s.plan, [f.id]: v }, planSaved: false })}
                  />
                ))}
              </div>

              <Button
                className="mt-5 w-full gap-2 sm:w-auto"
                disabled={
                  s.problems.length === 0 ||
                  !s.solution.trim() ||
                  s.actors.length === 0 ||
                  A5_PLAN_FIELDS.some((f) => !(s.plan[f.id] ?? "").trim())
                }
                onClick={() => patch({ planSaved: true })}
              >
                <Target className="size-4" aria-hidden="true" /> Simpan Rancangan Solusi
              </Button>
            </Block>
          ) : null}

          {/* BAGIAN 8 */}
          {s.planSaved ? (
            <Block part="Bagian 8" title="📝 Membuat Argumentasi Ilmiah">
              <div className="space-y-4">
                {A5_ARGUMENT_FIELDS.map((f) => (
                  <div key={f.id} className="rounded-xl border border-border bg-card p-4">
                    <p className="text-xs font-bold text-primary uppercase">{f.title}</p>
                    <QuestionBox
                      label={f.prompt}
                      rows={f.rows ?? 3}
                      value={s.argument[f.id] ?? ""}
                      onChange={(v) =>
                        patch({ argument: { ...s.argument, [f.id]: v }, argumentSaved: false })
                      }
                    />
                  </div>
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A5_ARGUMENT_FIELDS.some((f) => !(s.argument[f.id] ?? "").trim())}
                onClick={() => patch({ argumentSaved: true })}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan Argumentasi
              </Button>
            </Block>
          ) : null}

          {/* BAGIAN 9 */}
          {s.argumentSaved ? (
            <Block
              part="Bagian 9"
              title="🔍 Cek Solusi"
              subtitle="Apakah solusi yang kamu buat sudah memenuhi semua kriteria?"
            >
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead className="bg-muted text-xs font-semibold">
                    <tr>
                      <th className="px-4 py-3">Kriteria</th>
                      <th className="px-3 py-3 text-center">Ya</th>
                      <th className="px-3 py-3 text-center">Belum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {A5_CHECKLIST.map((c) => (
                      <tr key={c.id} className="border-t border-border align-middle">
                        <td className="px-4 py-3">{c.text}</td>
                        {(["ya", "belum"] as const).map((v) => (
                          <td key={v} className="px-3 py-3 text-center">
                            <input
                              type="radio"
                              name={`a5-${c.id}`}
                              aria-label={`${c.text} — ${v}`}
                              className="size-4 accent-[var(--color-primary)]"
                              checked={s.checklist[c.id] === v}
                              onChange={() => patch({ checklist: { ...s.checklist, [c.id]: v } })}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {checklistComplete ? (
                <div
                  className={cn(
                    "mt-4 rounded-xl border p-4 text-sm",
                    checklistAllYes
                      ? "border-success/40 bg-success/10 text-success"
                      : "border-warning/40 bg-warning/10",
                  )}
                >
                  {checklistAllYes
                    ? "Solusimu telah memenuhi kriteria dasar solusi berbasis bukti."
                    : "Solusimu masih perlu diperbaiki. Perhatikan kriteria yang belum terpenuhi sebelum mengirimkan jawaban akhir."}
                </div>
              ) : null}
            </Block>
          ) : null}

          {/* BAGIAN 10 */}
          {s.argumentSaved && checklistComplete ? (
            <Block part="Bagian 10" title="🚀 Solusi Akhirku" subtitle="Ringkasan otomatis dari seluruh jawabanmu.">
              <dl className="space-y-3 text-sm">
                {[
                  ["Masalah", chosenProblems],
                  ["Keputusan", stanceLabel],
                  [
                    "Bukti utama",
                    s.evidence
                      .map((id, i) => `${i + 1}. ${A5_EVIDENCE.find((b) => b.id === id)?.text ?? ""}`)
                      .join("\n"),
                  ],
                  ["Tantangan", s.argument["ar4"] ?? ""],
                  ["Solusi", s.solution],
                  ["Pihak yang terlibat", s.actors.join(", ")],
                  ["Alasan ilmiah", s.argument["ar3"] ?? ""],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-border bg-muted/30 p-4">
                    <dt className="text-xs font-bold text-muted-foreground uppercase">{label}</dt>
                    <dd className="mt-1 whitespace-pre-line">{value || "—"}</dd>
                  </div>
                ))}
              </dl>
              <Button
                size="lg"
                className="mt-5 w-full gap-2"
                disabled={s.submitted}
                onClick={() => {
                  patch({ submitted: true });
                  toast.success("Solusimu telah dikirim kepada guru untuk dinilai");
                }}
              >
                <Send className="size-4" aria-hidden="true" />
                {s.submitted ? "Solusi Terkirim" : "✓ Kirim Solusi Akhir"}
              </Button>
              {s.submitted ? (
                <p className="mt-3 text-center text-sm text-success">
                  Solusimu telah dikirim kepada guru untuk dinilai. Nilai tidak langsung ditampilkan.
                </p>
              ) : null}
            </Block>
          ) : null}

          {/* BAGIAN 11 */}
          {s.submitted ? (
            <Block
              part="Bagian 11"
              title="🧑‍🏫 Rubrik Penilaian Guru"
              subtitle={`Guru menilai solusi dan argumentasimu menggunakan rubrik berikut. Skor maksimal: ${A5_RUBRIC.max}.`}
            >
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[720px] text-left text-xs">
                  <thead className="bg-muted font-semibold">
                    <tr>
                      <th className="px-4 py-3">Aspek</th>
                      {[1, 2, 3, 4].map((n) => (
                        <th key={n} className="px-3 py-3">
                          {n}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {A5_RUBRIC.aspects.map((a) => (
                      <tr key={a.aspect} className="border-t border-border align-top">
                        <td className="px-4 py-3 font-semibold">{a.aspect}</td>
                        {a.levels.map((l) => (
                          <td key={l} className="px-3 py-3 text-muted-foreground">
                            {l}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>
          ) : null}

          {/* BAGIAN 12 */}
          {s.submitted ? (
            <Block part="Bagian 12" title="🔄 Apa yang Berubah dalam Cara Berpikirmu?">
              <div className="space-y-4">
                {A5_CHANGE_QUESTIONS.map((q) => (
                  <QuestionBox
                    key={q.id}
                    label={q.label}
                    value={s.change[q.id] ?? ""}
                    onChange={(v) => patch({ change: { ...s.change, [q.id]: v }, changeSaved: false })}
                  />
                ))}
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A5_CHANGE_QUESTIONS.some((q) => !(s.change[q.id] ?? "").trim())}
                onClick={() => {
                  patch({ changeSaved: true });
                  toast.success("Jawaban tersimpan");
                }}
              >
                <RefreshCcw className="size-4" aria-hidden="true" /> Simpan Jawaban
              </Button>
            </Block>
          ) : null}

          {/* BAGIAN 13 */}
          {s.changeSaved ? (
            <Block
              part="Bagian 13"
              title="🪞 Refleksi Literasi Energi"
              subtitle="STS = Sangat Tidak Setuju · TS = Tidak Setuju · S = Setuju · SS = Sangat Setuju"
            >
              <p className="mb-3 text-xs text-muted-foreground">
                  Keterangan: <strong>STS</strong> = Sangat Tidak Setuju, <strong>TS</strong> = Tidak Setuju, <strong>S</strong> = Setuju, <strong>SS</strong> = Sangat Setuju.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-muted text-xs font-semibold">
                    <tr>
                      <th className="px-4 py-3">Pernyataan</th>
                      {A5_LIKERT_SCALE.map((sc) => (
                        <th key={sc} className="px-3 py-3 text-center">
                          {sc}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {A5_LIKERT_STATEMENTS.map((st) => (
                      <tr key={st.id} className="border-t border-border align-middle">
                        <td className="px-4 py-3">{st.text}</td>
                        {A5_LIKERT_SCALE.map((sc, i) => (
                          <td key={sc} className="px-3 py-3 text-center">
                            <input
                              type="radio"
                              name={`a5-lk-${st.id}`}
                              aria-label={`${st.text} — ${sc}`}
                              className="size-4 accent-[var(--color-primary)]"
                              checked={s.likert[st.id] === i + 1}
                              onChange={() => patch({ likert: { ...s.likert, [st.id]: i + 1 } })}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button
                className="mt-4 w-full gap-2 sm:w-auto"
                disabled={A5_LIKERT_STATEMENTS.some((st) => !s.likert[st.id])}
                onClick={() => {
                  const levels = A5_LIKERT_STATEMENTS.map((st) => s.likert[st.id] ?? 0);
                  const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
                  patch({ reflectionSent: true });
                  progress.setTask("kp-5", "decision", true, "Menyelesaikan Kegiatan Pembelajaran 5");
                  progress.setReflection("kp-5", {
                    level: Math.round(avg * 1.25),
                    note: s.change["ch2"] ?? "",
                  });
                  toast.success("Refleksi tersimpan");
                }}
              >
                <Save className="size-4" aria-hidden="true" /> Simpan Refleksi
              </Button>
            </Block>
          ) : null}

          {/* BAGIAN 14 */}
          {finished ? (
            <section className="surface-card p-6 text-center sm:p-10">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-soft">
                <PartyPopper className="size-6 text-primary" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold tracking-tight sm:text-2xl">
                🎉 Misi Selesai!
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
                Kamu telah menyelesaikan penyelidikan mengenai energi, kendaraan listrik, dan
                hilirisasi nikel di Indonesia. Kamu tidak hanya mempelajari apa itu energi, tetapi
                juga belajar bahwa persoalan energi dalam kehidupan nyata memiliki banyak sudut
                pandang.
              </p>
              <ul className="mx-auto mt-5 grid max-w-2xl gap-2 text-left sm:grid-cols-2">
                {A5_MISSION_POINTS.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>

              <div className="mx-auto mt-6 max-w-md rounded-xl border border-border bg-muted/30 p-4 text-left">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <BadgeCheck className="size-4 text-primary" aria-hidden="true" /> 🏅 Energy
                  Decision Maker
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Activity 5 berhasil diselesaikan.
                </p>
                <ul className="mt-3 space-y-1 text-xs">
                  {[
                    "Masalah dianalisis",
                    "Bukti digunakan",
                    "Keputusan dibuat",
                    "Solusi disusun",
                    "Argumentasi dikirim",
                    "Refleksi tersimpan",
                  ].map((t) => (
                    <li key={t} className="text-success">
                      ✓ {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2 text-xs">
                  <span>Penilaian solusi</span>
                  <span className="font-semibold text-muted-foreground">
                    Menunggu validasi guru
                  </span>
                </p>
              </div>

              <div className="mx-auto mt-6 max-w-md text-left">
                <p className="text-xs font-semibold text-muted-foreground">Progress Pembelajaran</p>
                <Progress value={progress.percent} className="mt-2 h-2.5" />
                <p className="mt-1.5 text-xs font-bold text-primary">{progress.percent}%</p>
              </div>

              <div className="mt-6">
                <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
                  <Link to="/profile">
                    Lihat Profil Literasi Energi <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </section>
          ) : null}

          {/* SUMBER */}
          <Block title="📚 Sumber yang Digunakan dalam Activity 5">
            <ul className="space-y-2.5">
              {A5_SOURCES.map((src) => (
                <li key={src.title}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-2 rounded-xl border border-border bg-card p-4 text-sm transition-colors hover:bg-muted"
                  >
                    <ExternalLink className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      <span className="font-semibold">{src.title}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{src.source}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Block>

          <p className="flex items-start gap-2 text-xs text-muted-foreground">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
            Setiap bagian terbuka setelah bagian sebelumnya kamu simpan, agar keputusanmu benar-benar
            disusun dari bukti.
          </p>
        </>
      ) : null}
    </div>
  );
}
