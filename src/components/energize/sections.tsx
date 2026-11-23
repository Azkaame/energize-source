import { Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, ExternalLink, ListChecks, PlayCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import heroImage from "@/assets/hero-energi.png";
import { ARTICLES, LEARNING_INFO, OBJECTIVES, VIDEO } from "@/data/energize";
import { useProgress } from "@/hooks/use-progress";
import { Target } from "lucide-react";

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2>
      {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}

export function Hero() {
  return (
    <section className="surface-card grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div>
        <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
          E-Modul IPA • Fase D
        </span>
        <h1 className="mt-4 text-2xl leading-tight font-extrabold tracking-tight sm:text-4xl">
          Energi untuk Masa Depan Indonesia
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Indonesia sedang menghadapi tantangan dalam memenuhi kebutuhan energi sekaligus mengurangi
          emisi gas rumah kaca. Salah satu strategi yang dilakukan pemerintah adalah mempercepat
          penggunaan kendaraan listrik serta membangun industri baterai melalui program hilirisasi
          nikel. Kebijakan tersebut diharapkan dapat mendukung transisi menuju energi yang lebih
          bersih dan memperkuat ketahanan energi nasional. Namun, di balik berbagai manfaat tersebut
          terdapat tantangan lingkungan, ekonomi, dan sosial yang perlu dipahami melalui kajian
          ilmiah. Melalui e-modul ENERGIZE, kamu akan mempelajari konsep energi sekaligus
          menganalisis isu tersebut sebelum mengambil keputusan berdasarkan bukti ilmiah.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link to="/learning/$unit" params={{ unit: "1" }}>
              Mulai Belajar
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <Link to="/profile">Lihat Progres</Link>
          </Button>
        </div>
        <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden="true" /> 45 menit
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ListChecks className="size-4" aria-hidden="true" /> 5 kegiatan pembelajaran
          </span>
        </div>
      </div>
      <img
        src={heroImage}
        alt="Ilustrasi kendaraan listrik, baterai, nikel, dan sumber energi terbarukan di Indonesia"
        width={1200}
        height={912}
        className="mx-auto w-full max-w-md rounded-2xl bg-primary-soft/60 p-4"
      />
    </section>
  );
}

export function ProgressSummary() {
  const progress = useProgress();
  return (
    <section className="surface-card p-6">
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold tracking-tight">Ringkasan Progres Pembelajaran</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {progress.completedUnits} dari 5 kegiatan pembelajaran selesai
          </p>
        </div>
        <p className="text-3xl font-extrabold text-primary sm:text-right">{progress.percent}%</p>
      </div>
      <Progress value={progress.percent} className="mt-4 h-2.5" />
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-primary-soft/50 p-4">
          <dt className="text-xs font-semibold text-primary">Kegiatan saat ini</dt>
          <dd className="mt-1 text-sm font-medium">
            Kegiatan {progress.currentUnit.number}: {progress.currentUnit.title}
          </dd>
        </div>
        <div className="rounded-xl border border-border bg-muted/60 p-4">
          <dt className="text-xs font-semibold text-muted-foreground">Kegiatan berikutnya</dt>
          <dd className="mt-1 text-sm font-medium">
            Kegiatan {progress.nextUnit.number}: {progress.nextUnit.title}
          </dd>
        </div>
      </dl>
      <Button asChild className="mt-5 w-full gap-2 sm:w-auto">
        <Link to="/learning/$unit" params={{ unit: progress.currentUnit.slug }}>
          Lanjutkan Aktivitas <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Button>
    </section>
  );
}

export function VideoSection() {
  const progress = useProgress();
  const watched = progress.state.videoWatched;
  return (
    <div className="surface-card overflow-hidden">
      <div className="aspect-video w-full bg-primary-dark">
        <iframe
          className="size-full"
          src={`https://www.youtube-nocookie.com/embed/${VIDEO.id}`}
          title={VIDEO.title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold">{VIDEO.title}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary">
            {VIDEO.source}
          </span>
          <span
            className={
              watched
                ? "rounded-full bg-success/10 px-2.5 py-1 font-semibold text-success"
                : "rounded-full bg-muted px-2.5 py-1 font-semibold text-muted-foreground"
            }
          >
            {watched ? "Selesai" : "Belum selesai"}
          </span>
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild variant="outline" className="w-full gap-2 sm:w-auto">
            <a href={VIDEO.url} target="_blank" rel="noreferrer">
              <PlayCircle className="size-4" aria-hidden="true" /> Tonton di YouTube
            </a>
          </Button>
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox
              checked={watched}
              onCheckedChange={(v) => {
                progress.setVideoWatched(Boolean(v));
                if (v) toast.success("Video ditandai sudah ditonton");
              }}
              aria-label="Tandai video sudah ditonton"
            />
            Tandai Sudah Ditonton
          </label>
        </div>
      </div>
    </div>
  );
}

export function SourcesSection() {
  const progress = useProgress();
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {ARTICLES.map((article) => {
        const read = Boolean(progress.state.readArticles[article.id]);
        return (
          <article key={article.id} className="surface-card flex flex-col p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                {article.number}
              </span>
              <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary">
                {article.category}
              </span>
            </div>
            <h3 className="mt-4 text-sm leading-snug font-bold">{article.title}</h3>
            <p className="mt-2 text-xs font-medium text-muted-foreground">
              {article.institution} • {article.date}
            </p>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{article.description}</p>
            <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4">
              <Button asChild variant="outline" size="sm" className="w-full gap-2">
                <a href={article.url} target="_blank" rel="noreferrer">
                  Baca Artikel <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <label className="flex items-center gap-2.5 text-sm font-medium">
                <Checkbox
                  checked={read}
                  onCheckedChange={(v) => {
                    progress.setArticleRead(article.id, Boolean(v));
                    if (v) toast.success("Artikel ditandai sudah dibaca");
                  }}
                  aria-label={`Tandai artikel ${article.number} sudah dibaca`}
                />
                Sudah Dibaca
                {read ? <CheckCircle2 className="size-4 text-success" aria-hidden="true" /> : null}
              </label>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function LearningInfoSection() {
  return (
    <section className="surface-card p-6">
      <h2 className="text-lg font-extrabold tracking-tight">Informasi Pembelajaran</h2>
      <dl className="mt-5 grid gap-3 md:grid-cols-2">
        {LEARNING_INFO.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl border border-border bg-muted/40 p-4"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
              <row.icon className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <dt className="text-xs font-semibold text-muted-foreground">{row.label}</dt>
              <dd className="mt-0.5 text-sm font-medium">{row.value}</dd>
            </span>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function OutcomesSection() {
  return (
    <section>
      <SectionHeading title="Capaian Pembelajaran" />
      <div className="surface-card p-6">
        <p className="rounded-xl bg-primary-soft/60 p-4 text-sm font-medium text-primary">
          Pada akhir fase D, peserta didik mampu memahami hubungan konsep usaha dan energi.
        </p>
        <ul className="mt-5 space-y-3">
          {OBJECTIVES.map((objective) => (
            <li key={objective} className="flex items-start gap-3 text-sm">
              <Target className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
