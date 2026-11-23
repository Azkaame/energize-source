import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  BrainCircuit,
  CheckCircle2,
  Clock,
  Heart,
  Lock,
  MessageSquareQuote,
  Wrench,
} from "lucide-react";
import { Suspense, lazy } from "react";

const ProgressLineChart = lazy(() => import("@/components/energize/charts"));
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SectionHeading } from "@/components/energize/sections";
import { CircularProgress } from "@/components/energize/CircularProgress";
import { STUDENT } from "@/data/energize";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";
import studentPhoto from "@/assets/khofifah.jpg";
import { useAuth } from "@/hooks/use-auth";
import { AvatarUploader } from "@/components/energize/avatar-uploader";

const title = "Profile — Progres, Literasi, dan Pencapaian | ENERGIZE";
const description =
  "Profil siswa ENERGIZE: progres pembelajaran, profil literasi energi, grafik perkembangan nilai, riwayat refleksi, dan lencana pencapaian.";

export const Route = createFileRoute("/profile")({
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
  component: ProfilePage,
});

function formatDate(ts: number) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ts));
}

function ProfilePage() {
  const progress = useProgress();
  const { profile, role } = useAuth();
  const unlocked = progress.badges.filter((b) => b.unlocked).length;
  const badgePercent = Math.round((unlocked / progress.badges.length) * 100);

  const totalActivities = progress.units.reduce(
    (acc, u) => acc + u.unit.tasks.length + 1,
    0,
  );
  const doneActivities = progress.units.reduce(
    (acc, u) => acc + u.doneTasks + (u.reflected ? 1 : 0),
    0,
  );
  const lastActivity = progress.state.history[0];

  const pretest = progress.state.quiz.submitted ? progress.state.quiz.score : 0;
  const posttestState = progress.state.activityStates["posttest"] as
    | { submitted?: boolean; score?: number }
    | undefined;
  const posttest = posttestState?.submitted ? (posttestState.score ?? 0) : 0;
  const chartData = [
    { name: "Pretest", short: "Pre", nilai: pretest },
    ...progress.units.map((u) => ({
      name: `Activity ${u.unit.number}`,
      short: `A${u.unit.number}`,
      nilai: u.completed ? u.percent : 0,
    })),

    { name: "Posttest", short: "Post", nilai: posttest },
  ];


  const literacyItems = [
    {
      key: "Pengetahuan",
      value: progress.literacy.pengetahuan,
      icon: BrainCircuit,
      color: "var(--color-chart-1)",
    },
    {
      key: "Sikap",
      value: progress.literacy.sikap,
      icon: Heart,
      color: "var(--color-chart-2)",
    },
    {
      key: "Keterampilan",
      value: progress.literacy.keterampilan,
      icon: Wrench,
      color: "var(--color-chart-4)",
    },
  ];

  const reflectionRows = [
    { id: "awal", label: "Refleksi Awal", to: null as string | null },
    ...progress.units.map((u) => ({
      id: u.unit.id,
      label: `Refleksi Activity ${u.unit.number}`,
      to: u.unit.slug,
    })),
    { id: "akhir", label: "Refleksi Akhir", to: null as string | null },
  ];

  return (
    <div className="space-y-8">
      {/* Identitas + progres */}
      <section className="surface-card p-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
            <AvatarUploader fallbackSrc={studentPhoto} />
            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold tracking-tight">
                {profile?.full_name?.trim() || STUDENT.name}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {role === "guru"
                  ? "Guru IPA"
                  : `Kelas ${profile?.class_name?.trim() || STUDENT.className}`}
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-xs text-muted-foreground">Total aktivitas selesai</p>
                  <p className="text-lg font-extrabold text-primary">
                    {doneActivities}/{totalActivities}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-xs text-muted-foreground">Lencana diperoleh</p>
                  <p className="text-lg font-extrabold text-primary">
                    {unlocked}/{progress.badges.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <CircularProgress
            value={progress.percent}
            size={140}
            stroke={12}
            label="Progress Pembelajaran"
            caption="keseluruhan"
            className="lg:justify-self-end"
          />
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>Learning Progress</span>
            <span className="text-primary">
              {progress.completedUnits}/5 kegiatan selesai
            </span>
          </div>
          <Progress value={progress.percent} className="mt-2 h-2.5" />
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-3 text-sm">
          <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-xs text-muted-foreground">Activity terakhir</span>
            {lastActivity ? (
              <>
                <span className="block font-medium">{lastActivity.label}</span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(lastActivity.at)}
                </span>
              </>
            ) : (
              <span className="block font-medium text-muted-foreground">
                Belum ada aktivitas tercatat
              </span>
            )}
          </span>
        </div>
      </section>

      {/* Literasi */}
      <section>
        <SectionHeading
          title="Profil Literasi Energi"
          subtitle="Diperbarui otomatis dari aktivitas, refleksi, dan hasil evaluasimu."
        />
        <div className="surface-card grid gap-6 p-6 sm:grid-cols-3">
          {literacyItems.map((item) => (
            <div key={item.key} className="flex flex-col items-center gap-2">
              <CircularProgress value={item.value} color={item.color} />
              <p className="inline-flex items-center gap-1.5 text-sm font-bold">
                <item.icon className="size-4 text-primary" aria-hidden="true" />
                {item.key}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Grafik nilai */}
      <section>
        <SectionHeading
          title="Grafik Perkembangan Nilai"
          subtitle="Perbandingan pretest, lima activity pembelajaran, dan posttest."
        />
        <div className="surface-card p-5">
          <div className="h-72 w-full">
            <Suspense
              fallback={<div className="h-full w-full animate-pulse rounded-xl bg-muted" />}
            >
              <ProgressLineChart data={chartData} />
            </Suspense>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Nilai activity dihitung dari penyelesaian tugas dan refleksi tiap kegiatan; posttest
            diambil dari nilai evaluasi akhir.
          </p>
        </div>
      </section>

      {/* Riwayat refleksi */}
      <section>
        <SectionHeading
          title="Riwayat Refleksi"
          subtitle="Catatan pemahaman diri dari awal hingga akhir pembelajaran."
        />
        <ul className="surface-card divide-y divide-border">
          {reflectionRows.map((row) => {
            const reflection = progress.state.reflections[row.id];
            return (
              <li
                key={row.id}
                className="grid gap-3 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
              >
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-2 text-sm font-bold">
                    <MessageSquareQuote className="size-4 text-primary" aria-hidden="true" />
                    {row.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {reflection
                      ? `Tingkat pemahaman ${reflection.level}/5`
                      : "Belum diisi"}
                  </p>
                  {reflection?.note ? (
                    <p className="mt-2 rounded-lg bg-muted/60 p-2 text-xs text-muted-foreground">
                      “{reflection.note}”
                    </p>
                  ) : null}
                </div>
                {row.to ? (
                  <Button asChild variant="outline" size="sm" className="sm:justify-self-end">
                    <Link to="/learning/$unit" params={{ unit: row.to }}>
                      {reflection ? "Tinjau" : "Isi refleksi"}
                    </Link>
                  </Button>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Achievement */}
      <section>
        <SectionHeading
          title="Achievement"
          subtitle="Lencana terbuka otomatis setelah kamu menyelesaikan pencapaian tertentu."
        />
        <div className="surface-card mb-4 p-5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>Progress badge</span>
            <span className="text-primary">
              {unlocked}/{progress.badges.length} ({badgePercent}%)
            </span>
          </div>
          <Progress value={badgePercent} className="mt-2 h-2.5" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {progress.badges.map((badge) => (
            <article
              key={badge.id}
              className={cn(
                "surface-card grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 p-5",
                !badge.unlocked && "opacity-70",
              )}
            >
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-xl",
                  badge.unlocked
                    ? "bg-success/10 text-success"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {badge.unlocked ? (
                  <badge.icon className="size-5" aria-hidden="true" />
                ) : (
                  <Lock className="size-4" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold">{badge.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{badge.description}</p>
                <p
                  className={cn(
                    "mt-2 text-[11px] font-semibold",
                    badge.unlocked ? "text-success" : "text-muted-foreground",
                  )}
                >
                  {badge.unlocked ? "Diperoleh" : "Belum diperoleh"}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Riwayat belajar */}
      <section>
        <SectionHeading
          title="Riwayat Belajar"
          subtitle="Catatan aktivitas terakhir yang tersimpan di perangkat ini."
        />
        <div className="surface-card p-5">
          {progress.state.history.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Belum ada riwayat. Mulai dari Kegiatan Pembelajaran 1 untuk mengisi riwayat belajarmu.
            </p>
          ) : (
            <ol className="space-y-3">
              {progress.state.history.map((entry, index) => (
                <li key={`${entry.at}-${index}`} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block font-medium">{entry.label}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="size-3" aria-hidden="true" /> {formatDate(entry.at)}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {!posttestState?.submitted ? (
        <section className="surface-card grid gap-4 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div className="min-w-0">
            <h2 className="inline-flex items-center gap-2 text-base font-extrabold">
              <Award className="size-5 text-primary" aria-hidden="true" /> Posttest belum dikerjakan
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Selesaikan posttest setelah Kegiatan 5 untuk melengkapi grafik perkembangan nilaimu.
            </p>
          </div>
          <Button asChild className="w-full sm:w-auto">
            <Link to="/assessment">Buka Assessment</Link>
          </Button>
        </section>
      ) : null}
    </div>
  );
}
