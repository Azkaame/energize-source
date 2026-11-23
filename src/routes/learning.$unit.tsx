import { UNLOCK_ALL } from "@/lib/access";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/use-progress";
import { LEARNING_UNITS } from "@/data/energize";
import { Activity1 } from "@/components/energize/activity1";
import { Activity2 } from "@/components/energize/activity2";
import { Activity3 } from "@/components/energize/activity3";
import { Activity4 } from "@/components/energize/activity4";
import { Activity5 } from "@/components/energize/activity5";


export const Route = createFileRoute("/learning/$unit")({
  loader: ({ params }) => {
    const unit = LEARNING_UNITS.find((u) => u.slug === params.unit);
    if (!unit) throw notFound();
    return { number: unit.number, title: unit.title, summary: unit.summary };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Kegiatan tidak ditemukan | ENERGIZE" }, { name: "robots", content: "noindex" }] };
    }
    const base = `Kegiatan ${loaderData.number}: ${loaderData.title}`;
    const title = base.length > 46 ? `${base.slice(0, 45).trimEnd()}… | ENERGIZE` : `${base} | ENERGIZE`;
    const url = `https://energize.web.id/learning/${params.unit}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: base,
            description: loaderData.summary,
            inLanguage: "id-ID",
            mainEntityOfPage: url,
            isPartOf: {
              "@type": "Course",
              name: "ENERGIZE — E-Modul Pembelajaran IPA Energi",
              url: "https://energize.web.id",
            },
          }),
        },
      ],
    };
  },

  component: UnitPage,
});

function UnitPage() {
  const { unit: slug } = Route.useParams();
  const unit = LEARNING_UNITS.find((u) => u.slug === slug)!;
  const progress = useProgress();

  const prev = LEARNING_UNITS[unit.number - 2];
  const next = LEARNING_UNITS[unit.number];

  const isCompleted = (number: number) =>
    Boolean(progress.units.find((u) => u.unit.number === number)?.completed);
  const pretestDone = progress.state.quiz.submitted;
  const unlocked = UNLOCK_ALL || (pretestDone && (unit.number === 1 || isCompleted(unit.number - 1)));
  const currentDone = UNLOCK_ALL || isCompleted(unit.number);
  const allDone = UNLOCK_ALL || progress.completedUnits === LEARNING_UNITS.length;

  return (
    <div className="space-y-6">
      <nav aria-label="Remah roti" className="text-xs text-muted-foreground">
        <Link to="/learning" className="hover:text-foreground">
          Learning
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-foreground">Kegiatan Pembelajaran {unit.number}</span>
      </nav>

      {!unlocked ? (
        <section className="surface-card p-6 text-center sm:p-10">
          <span className="mx-auto grid size-12 place-items-center rounded-xl bg-muted">
            <Lock className="size-5 text-muted-foreground" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold tracking-tight sm:text-2xl">
            Kegiatan {unit.number} masih terkunci
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            {!pretestDone
              ? "Kerjakan pretest terlebih dahulu di menu Assessment untuk membuka kegiatan pembelajaran."
              : `Selesaikan Kegiatan Pembelajaran ${unit.number - 1} terlebih dahulu (termasuk evaluasi dan refleksi) untuk membuka kegiatan ini.`}
          </p>
          {!pretestDone ? (
            <Button asChild className="mt-6 w-full gap-2 sm:w-auto">
              <Link to="/assessment/pretest">
                <ArrowLeft className="size-4" aria-hidden="true" /> Kerjakan Pretest
              </Link>
            </Button>
          ) : (
            <Button asChild className="mt-6 w-full gap-2 sm:w-auto">
              <Link to="/learning/$unit" params={{ unit: LEARNING_UNITS[unit.number - 2].slug }}>
                <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke Kegiatan{" "}
                {unit.number - 1}
              </Link>
            </Button>
          )}
        </section>
      ) : unit.number === 1 ? (
        <Activity1 />
      ) : unit.number === 2 ? (
        <Activity2 />
      ) : unit.number === 3 ? (
        <Activity3 />
      ) : unit.number === 4 ? (
        <Activity4 />
      ) : unit.number === 5 ? (
        <Activity5 />
      ) : (
        <section className="surface-card p-6 text-center sm:p-10">
          <span className="mx-auto grid size-12 place-items-center rounded-xl bg-muted">
            <Clock className="size-5 text-muted-foreground" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold tracking-tight sm:text-2xl">
            Activity {unit.number}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Materi dan aktivitas untuk kegiatan pembelajaran ini belum tersedia. Kontennya akan
            ditambahkan setelah naskah pembelajaran selesai disusun.
          </p>
          <Button asChild variant="outline" className="mt-6 w-full gap-2 sm:w-auto">
            <Link to="/learning/$unit" params={{ unit: "1" }}>
              <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke Activity 1
            </Link>
          </Button>
        </section>
      )}

      <nav className="grid gap-3 sm:grid-cols-2" aria-label="Navigasi kegiatan">
        {prev ? (
          <Button asChild variant="outline" className="w-full gap-2">
            <Link to="/learning/$unit" params={{ unit: prev.slug }}>
              <ArrowLeft className="size-4" aria-hidden="true" /> Kegiatan {prev.number}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          currentDone ? (
            <Button asChild className="w-full gap-2 sm:col-start-2">
              <Link to="/learning/$unit" params={{ unit: next.slug }}>
                Kegiatan {next.number} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          ) : (
            <Button disabled className="w-full gap-2 sm:col-start-2">
              <Lock className="size-4" aria-hidden="true" /> Selesaikan Kegiatan {unit.number} dulu
            </Button>
          )
        ) : allDone ? (
          <Button asChild className="w-full gap-2 sm:col-start-2">
            <Link to="/assessment">
              Lanjut ke Assessment <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : (
          <Button disabled className="w-full gap-2 sm:col-start-2">
            <Lock className="size-4" aria-hidden="true" /> Selesaikan Kegiatan {unit.number} dulu
          </Button>
        )}
      </nav>
    </div>
  );
}



