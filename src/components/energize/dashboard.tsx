import { UNLOCK_ALL } from "@/lib/access";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Heart,
  PlayCircle,
  Quote,
  Save,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import heroImage from "@/assets/hero-energi.png";
import {
  EVIDENCE_1,
  EVIDENCE_2,
  HERO,
  INITIAL_STANCE_OPTIONS,
  LEARNING_INFO,
  LEARNING_UNITS,
} from "@/data/energize";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";


/* ------------------------------- Hero banner ------------------------------ */

export function DashboardHero() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-primary-dark text-primary-foreground shadow-[var(--shadow-card)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-primary/30 blur-3xl"
      />
      <div className="relative grid items-center gap-8 px-6 py-7 sm:px-8 sm:py-9 lg:min-h-[510px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:p-12">
        <div className="min-w-0 lg:max-w-[620px]">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-primary-foreground/85 uppercase">
            E-Modul Interaktif • Kelas VIII
          </span>
          <h1 className="mt-4 text-2xl leading-tight font-extrabold tracking-tight text-balance sm:text-3xl lg:text-[2.1rem]">
            {HERO.title}
          </h1>
          {HERO.paragraphs.map((text) => (
            <p
              key={text.slice(0, 24)}
              className="mt-4 max-w-[52ch] text-sm leading-relaxed text-primary-foreground/80"
            >
              {text}
            </p>
          ))}
          <p className="mt-4 max-w-[52ch] text-sm leading-relaxed font-bold">{HERO.question}</p>
          <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-primary-foreground/80">
            {HERO.closing}
          </p>

          <Button asChild size="lg" variant="secondary" className="mt-6 gap-2">
            <Link to="/learning/$unit" params={{ unit: "1" }}>
              <PlayCircle className="size-4" aria-hidden="true" /> Mulai Pembelajaran
            </Link>
          </Button>
        </div>
        <div className="w-full lg:max-w-[570px] lg:justify-self-end">
          <img
            src={heroImage}
            alt="Ilustrasi kendaraan listrik, baterai nikel, panel surya, dan turbin angin di peta Indonesia"
            width={1656}
            height={936}
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}


/* --------------------------- Konteks isu (bukti) -------------------------- */

export function IssueContextSection() {
  const progress = useProgress();
  const watched = progress.state.videoWatched;
  const read2 = Boolean(progress.state.readArticles[EVIDENCE_2.id]);

  return (
    <section>
      <header className="mb-4">
        <h2 className="text-lg font-extrabold tracking-tight">Konteks Isu Sosiosaintifik</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Amati dua bukti berikut sebelum menuliskan pendapat awalmu.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <article className="surface-card overflow-hidden">
          <div className="aspect-video w-full bg-primary-dark">
            <iframe
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${EVIDENCE_1.video.id}`}
              title={EVIDENCE_1.video.title}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="p-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
              <PlayCircle className="size-3.5" aria-hidden="true" /> {EVIDENCE_1.label.toUpperCase()}
            </span>
            <p className="mt-3 text-sm leading-snug font-bold">{EVIDENCE_1.claim}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {EVIDENCE_1.video.title} — {EVIDENCE_1.video.source}
            </p>
            <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild variant="outline" size="sm" className="gap-2">
                <a href={EVIDENCE_1.video.url} target="_blank" rel="noreferrer">
                  Tonton di YouTube <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </Button>
              <a
                href={EVIDENCE_1.article.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary underline-offset-4 hover:underline"
              >
                Baca artikel ESDM <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
              <label className="flex items-center gap-2.5 text-sm font-medium sm:ml-auto">
                <Checkbox
                  checked={watched}
                  onCheckedChange={(v) => {
                    progress.setVideoWatched(Boolean(v));
                    if (v) toast.success("Video ditandai sudah ditonton");
                  }}
                  aria-label="Tandai video sudah ditonton"
                />
                Sudah ditonton
              </label>
            </div>
          </div>
        </article>

        <article className="surface-card flex flex-col p-5">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
            <FileText className="size-3.5" aria-hidden="true" /> {EVIDENCE_2.label.toUpperCase()}
          </span>
          <p className="mt-3 text-sm leading-snug font-bold">{EVIDENCE_2.claim}</p>
          <h3 className="mt-3 text-[13px] leading-snug font-bold">{EVIDENCE_2.article.title}</h3>
          <p className="mt-1 text-[11px] font-medium text-muted-foreground">
            {EVIDENCE_2.article.source}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            {EVIDENCE_2.article.summary}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4">
            <a
              href={EVIDENCE_2.article.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary underline-offset-4 hover:underline"
            >
              Baca Selengkapnya <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
            <label className="ml-auto inline-flex items-center gap-2 text-[11px] font-medium text-muted-foreground">
              <Checkbox
                checked={read2}
                onCheckedChange={(v) => {
                  progress.setArticleRead(EVIDENCE_2.id, Boolean(v));
                  if (v) toast.success("Artikel ditandai sudah dibaca");
                }}
                aria-label="Tandai artikel sudah dibaca"
              />
              Dibaca
            </label>
          </div>
        </article>
      </div>
    </section>
  );
}

/* --------------------------- Pendapat awal siswa -------------------------- */

export function InitialStanceSection() {
  const progress = useProgress();
  const stored = progress.state.answers;
  const choice = stored["dash-opini"]?.text ?? "";
  const [reason, setReason] = useState(stored["dash-alasan"]?.text ?? "");
  const [curious, setCurious] = useState(stored["dash-ingin-tahu"]?.text ?? "");
  const saved = Boolean(stored["dash-alasan"]?.saved);

  return (
    <section className="surface-card p-5 sm:p-6">
      <h2 className="text-lg font-extrabold tracking-tight">Pendapat Awalmu</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Setelah membaca dua informasi tersebut, bagaimana pendapat awalmu?
      </p>

      <fieldset className="mt-4 grid gap-2">
        <legend className="sr-only">Pilih pendapat awal</legend>
        {INITIAL_STANCE_OPTIONS.map((option) => (
          <label
            key={option}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
              choice === option
                ? "border-primary bg-primary-soft text-primary"
                : "border-border hover:bg-muted",
            )}
          >
            <input
              type="radio"
              name="dash-opini"
              className="size-4 accent-[hsl(var(--primary))]"
              checked={choice === option}
              onChange={() => progress.setAnswer("dash-opini", { text: option, saved: true })}
            />
            {option}
          </label>
        ))}
      </fieldset>

      <div className="mt-5 grid gap-4">
        <div>
          <label htmlFor="dash-alasan" className="text-sm font-semibold">
            Mengapa kamu berpendapat demikian?
          </label>
          <Textarea
            id="dash-alasan"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Tuliskan alasanmu berdasarkan bukti yang telah kamu amati."
            className="mt-2 min-h-24"
          />
        </div>
        <div>
          <label htmlFor="dash-ingin-tahu" className="text-sm font-semibold">
            Informasi apa yang masih ingin kamu ketahui sebelum mempelajari materi energi?
          </label>
          <Textarea
            id="dash-ingin-tahu"
            value={curious}
            onChange={(e) => setCurious(e.target.value)}
            placeholder="Tuliskan hal yang masih ingin kamu cari tahu."
            className="mt-2 min-h-24"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            className="gap-2"
            disabled={!choice || !reason.trim()}
            onClick={() => {
              progress.setAnswer("dash-alasan", { text: reason, saved: true });
              progress.setAnswer("dash-ingin-tahu", { text: curious, saved: curious.trim().length > 0 });
              toast.success("Pendapat awalmu tersimpan");
            }}
          >
            <Save className="size-4" aria-hidden="true" /> Simpan pendapat awal
          </Button>
          {saved ? (
            <span className="text-xs font-semibold text-success">Tersimpan</span>
          ) : null}
        </div>
      </div>
    </section>
  );
}


/* ----------------------------- Literasi ringkas ---------------------------- */

function Ring({ value, color }: { value: number; color: string }) {
  return (
    <span
      className="grid size-16 shrink-0 place-items-center rounded-full"
      style={{
        background: `conic-gradient(${color} ${value * 3.6}deg, var(--color-muted) 0deg)`,
      }}
      aria-hidden="true"
    >
      <span className="grid size-12 place-items-center rounded-full bg-card text-sm font-extrabold">
        {value}%
      </span>
    </span>
  );
}

export function LiteracyStrip() {
  const progress = useProgress();
  const items = [
    { key: "Pengetahuan", value: progress.literacy.pengetahuan, icon: BrainCircuit, color: "var(--color-chart-1)" },
    { key: "Sikap", value: progress.literacy.sikap, icon: Heart, color: "var(--color-chart-2)" },
    { key: "Keterampilan", value: progress.literacy.keterampilan, icon: Wrench, color: "var(--color-chart-4)" },
  ];

  return (
    <section className="surface-card p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold tracking-tight">Profil Literasi Energi</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Profil diperbarui secara otomatis berdasarkan aktivitas pembelajaran.
          </p>
        </div>
        <Button asChild variant="outline" size="sm" className="gap-2 sm:justify-self-end">
          <Link to="/profile">
            Lihat Detail di Profil <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.key} className="flex items-center gap-3">
            <Ring value={item.value} color={item.color} />
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-sm font-bold">
                <item.icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {item.key}
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground">
                {item.value >= 70 ? "Berkembang baik" : "Sedang berkembang"}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------- Rail ---------------------------------- */

export function InfoRail() {
  const progress = useProgress();

  return (
    <aside className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-1 2xl:items-start">
      <section className="surface-card p-5">
        <h2 className="text-sm font-extrabold tracking-tight">Informasi Pembelajaran</h2>
        <dl className="mt-4 space-y-3">
          {LEARNING_INFO.map((row) => (
            <div key={row.label} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                <row.icon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <dt className="text-[11px] font-semibold text-muted-foreground">{row.label}</dt>
                <dd className="mt-0.5 text-[13px] leading-snug font-medium">{row.value}</dd>
              </span>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-2xl bg-primary-soft p-5">
        <Quote className="size-5 text-primary" aria-hidden="true" />
        <p className="mt-3 text-sm leading-relaxed font-medium text-primary">
          Energi bukan hanya tentang teknologi, tetapi juga tentang keputusan yang kita ambil hari
          ini untuk masa depan yang berkelanjutan.
        </p>
      </section>

      <section className="surface-card p-5">
        <h2 className="text-sm font-extrabold tracking-tight">Progres Pembelajaran</h2>
        <p className="mt-3 text-3xl font-extrabold text-primary">{progress.percent}%</p>
        <p className="text-xs text-muted-foreground">Pembelajaran selesai</p>
        <Progress value={progress.percent} className="mt-3 h-2" />
        <ul className="mt-5 grid grid-cols-5 gap-1.5">
          {progress.units.map(({ unit, completed, percent }) => (
            <li key={unit.id}>
              <Link
                to="/learning/$unit"
                params={{ unit: unit.slug }}
                className="group grid justify-items-center gap-1.5 text-center"
                title={`Kegiatan ${unit.number}: ${unit.title}`}
              >
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full text-xs font-bold transition-colors duration-200",
                    completed
                      ? "bg-success/15 text-success"
                      : percent > 0
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground group-hover:bg-primary-soft group-hover:text-primary",
                  )}
                >
                  {unit.number}
                </span>
                <span className="text-[10px] leading-tight text-muted-foreground">
                  Kegiatan {unit.number}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Button asChild size="sm" className="mt-5 w-full gap-2">
          <Link to="/learning/$unit" params={{ unit: progress.currentUnit.slug }}>
            Lanjutkan Belajar <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </aside>
  );
}

/* --------------------------------- CTA ----------------------------------- */

export function CtaBand() {
  const progress = useProgress();
  return (
    <section className="grid gap-4 rounded-2xl bg-primary-dark p-5 text-primary-foreground sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6">
      <div className="min-w-0">
        <h2 className="text-base font-extrabold tracking-tight sm:text-lg">
          Siap untuk memahami energi lebih dalam?
        </h2>
        <p className="mt-1 text-sm text-primary-foreground/80">
          Mulailah perjalanan belajarmu sekarang bersama ENERGIZE.
        </p>
      </div>
      <Button asChild variant="secondary" className="gap-2 sm:justify-self-end">
        <Link to="/learning/$unit" params={{ unit: progress.currentUnit.slug }}>
          <PlayCircle className="size-4" aria-hidden="true" /> Mulai Pembelajaran
        </Link>
      </Button>
    </section>
  );
}

/* -------------------------------- Pretest -------------------------------- */

export function PretestBand() {
  const progress = useProgress();
  const done = progress.state.quiz.submitted;
  return (
    <section className="surface-card grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
          <ClipboardCheck className="size-3.5" aria-hidden="true" /> PRETEST
        </span>
        <h2 className="mt-3 text-base font-extrabold tracking-tight sm:text-lg">
          {done
            ? "Pretest sudah selesai — lanjut ke Kegiatan Pembelajaran 1"
            : "Sebelum memulai pembelajaran, kerjakan pretest terlebih dahulu"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {done
            ? `Nilai pretest kamu ${progress.state.quiz.score}/100. Kegiatan Pembelajaran 1 sudah terbuka.`
            : "Pretest digunakan untuk mengetahui pemahaman awalmu tentang energi dan isu transisi energi di Indonesia. Kegiatan Pembelajaran 1 terbuka setelah pretest selesai."}
        </p>
      </div>
      {done ? (
        <Button asChild className="gap-2 sm:justify-self-end">
          <Link to="/learning/$unit" params={{ unit: "1" }}>
            Mulai Kegiatan 1 <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      ) : (
        <Button asChild className="gap-2 sm:justify-self-end">
          <Link to="/assessment/pretest">
            Mulai Pretest <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      )}
    </section>
  );
}

/* -------------------------------- Posttest ------------------------------- */

export function PosttestBand() {
  const progress = useProgress();
  const allDone = UNLOCK_ALL || progress.completedUnits === LEARNING_UNITS.length;
  const posttest = progress.state.activityStates["posttest"] as
    | { submitted?: boolean; score?: number }
    | undefined;
  if (!allDone && !posttest?.submitted) return null;

  return (
    <section className="surface-card grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
          <ClipboardCheck className="size-3.5" aria-hidden="true" /> POSTTEST
        </span>
        <h2 className="mt-3 text-base font-extrabold tracking-tight sm:text-lg">
          {posttest?.submitted
            ? "Posttest sudah selesai"
            : "Kegiatan 1–5 selesai — saatnya mengerjakan posttest"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {posttest?.submitted
            ? `Nilai posttest kamu ${posttest.score ?? 0}/100.`
            : "Posttest mengukur pemahaman akhirmu tentang energi, kendaraan listrik, dan transisi energi Indonesia."}
        </p>
      </div>
      <Button asChild className="gap-2 sm:justify-self-end">
        <Link to="/assessment/posttest">
          {posttest?.submitted ? "Lihat Hasil" : "Mulai Posttest"}{" "}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Button>
    </section>
  );
}
