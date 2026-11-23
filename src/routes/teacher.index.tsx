import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookPlus, Loader2, Search, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { buildStudentReview } from "@/lib/teacher-review";
import { LEARNING_UNITS } from "@/data/energize";

export const Route = createFileRoute("/teacher/")({
  head: () => ({ meta: [
    { title: "Dashboard Nilai Murid | ENERGIZE" },
    { name: "description", content: "Pantau nilai murid ENERGIZE pada pretest, kegiatan pembelajaran, posttest, dan penilaian uraian." },
    { property: "og:title", content: "Dashboard Nilai Murid | ENERGIZE" },
    { property: "og:description", content: "Daftar nilai dan status pengerjaan murid ENERGIZE." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: TeacherHome,
});

type StudentRow = {
  id: string;
  name: string;
  className: string;
  updatedAt: string | null;
  pretestSubmitted: boolean;
  pretestScore: number;
  posttestSubmitted: boolean;
  posttestScore: number;
  activitiesDone: number;
  essaysAnswered: number;
  essaysTotal: number;
  activities: { number: number; submitted: boolean; score: number }[];
  gradedCount: number;
  gradeAverage: number | null;
};

async function fetchStudents(): Promise<StudentRow[]> {
  const [{ data: roles, error: rolesError }, { data: profiles, error: profilesError }, { data: progress, error: progressError }, { data: grades, error: gradesError }] =
    await Promise.all([
      supabase.from("user_roles").select("user_id, role"),
      supabase.from("profiles").select("id, full_name, class_name"),
      supabase.from("user_progress").select("user_id, state, updated_at"),
      supabase.from("essay_grades").select("student_id, item_key, score"),
    ]);

  if (rolesError) throw rolesError;
  if (profilesError) throw profilesError;
  if (progressError) throw progressError;
  if (gradesError) throw gradesError;

  const studentIds = new Set(
    (roles ?? []).filter((r) => r.role === "murid").map((r) => r.user_id),
  );
  const progressById = new Map((progress ?? []).map((p) => [p.user_id, p]));

  return (profiles ?? [])
    .filter((p) => studentIds.has(p.id))
    .map((p) => {
      const row = progressById.get(p.id);
      const review = buildStudentReview(row?.state ?? null);
      const essays = review.essays;
      const studentGrades = (grades ?? []).filter((grade) => grade.student_id === p.id && essays.some((essay) => essay.key === grade.item_key && essay.answer));
      return {
        id: p.id,
        name: p.full_name?.trim() || "Tanpa nama",
        className: p.class_name,
        updatedAt: row?.updated_at ?? null,
        pretestSubmitted: review.pretest.submitted,
        pretestScore: review.pretest.score,
        posttestSubmitted: review.posttest.submitted,
        posttestScore: review.posttest.score,
        activitiesDone: review.completedActivities,
        essaysAnswered: essays.filter((e) => e.answer).length,
        essaysTotal: essays.length,
        activities: review.activities.map((activity) => ({ number: activity.number, submitted: activity.submitted, score: activity.quizScore })),
        gradedCount: studentGrades.length,
        gradeAverage: studentGrades.length ? Math.round(studentGrades.reduce((sum, grade) => sum + grade.score, 0) / studentGrades.length) : null,
      } satisfies StudentRow;
    })
    .sort((a, b) => a.name.localeCompare(b.name, "id"));
}

function formatDate(value: string | null) {
  if (!value) return "Belum ada aktivitas";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return "—";
  }
}

function TeacherHome() {
  const [term, setTerm] = useState("");
  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["teacher", "students"],
    queryFn: fetchStudents,
    staleTime: 30_000,
    refetchInterval: 15_000,
  });

  const students = useMemo(() => {
    const list = data ?? [];
    const q = term.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (s) => s.name.toLowerCase().includes(q) || s.className.toLowerCase().includes(q),
    );
  }, [data, term]);

  const summary = useMemo(() => {
    const list = data ?? [];
    const withPretest = list.filter((s) => s.pretestSubmitted);
    const withPosttest = list.filter((s) => s.posttestSubmitted);
    const avg = (rows: StudentRow[], pick: (s: StudentRow) => number) =>
      rows.length ? Math.round(rows.reduce((a, s) => a + pick(s), 0) / rows.length) : 0;
    return {
      total: list.length,
      pretestCount: withPretest.length,
      posttestCount: withPosttest.length,
      pretestAvg: avg(withPretest, (s) => s.pretestScore),
      posttestAvg: avg(withPosttest, (s) => s.posttestScore),
      needGrading: list.reduce((a, s) => a + Math.max(0, s.essaysAnswered - s.gradedCount), 0),
    };
  }, [data]);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Dashboard Guru</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Pantau pengerjaan siswa pada pretest, Kegiatan 1–5, dan posttest, lalu beri nilai pada
            jawaban uraian.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm" className="gap-2">
            <Link to="/teacher/materials">
              <BookPlus className="size-4" aria-hidden="true" /> Kelola Materi
            </Link>
          </Button>
          <Button variant="outline" size="sm" onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              "Muat ulang"
            )}
          </Button>
        </div>
      </header>


      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Jumlah siswa", value: `${summary.total}`, hint: "Akun murid terdaftar" },
          {
            label: "Pretest dikerjakan",
            value: `${summary.pretestCount}/${summary.total}`,
            hint: `Rata-rata ${summary.pretestAvg}/100`,
          },
          {
            label: "Posttest dikerjakan",
            value: `${summary.posttestCount}/${summary.total}`,
            hint: `Rata-rata ${summary.posttestAvg}/100`,
          },
          {
            label: "Uraian belum dinilai",
            value: `${summary.needGrading}`,
            hint: "Siap diperiksa & dinilai",
          },
        ].map((card) => (
          <div key={card.label} className="surface-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {card.label}
            </p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight">{card.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{card.hint}</p>
          </div>
        ))}
      </section>

      <section className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight sm:text-lg">
            <Users className="size-4 text-primary" aria-hidden="true" /> Daftar Siswa
          </h2>
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Cari nama atau kelas"
              aria-label="Cari siswa"
              className="pl-9"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid place-items-center py-10">
            <Loader2 className="size-5 animate-spin text-primary" aria-hidden="true" />
          </div>
        ) : isError ? (
          <p className="mt-4 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
            Gagal memuat data siswa: {(error as Error)?.message ?? "kesalahan tidak diketahui"}
          </p>
        ) : students.length === 0 ? (
          <p className="mt-4 rounded-xl border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
            Belum ada siswa yang cocok dengan pencarian.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {students.map((s) => (
              <li
                key={s.id}
                className="grid gap-3 rounded-xl border border-border bg-muted/30 p-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)_auto] lg:items-center"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{s.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {s.className} · Aktivitas terakhir {formatDate(s.updatedAt)}
                  </p>
                </div>
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 text-primary">
                      Pretest {s.pretestSubmitted ? `${s.pretestScore}/100` : "belum"}
                    </span>
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 text-primary">
                      Posttest {s.posttestSubmitted ? `${s.posttestScore}/100` : "belum"}
                    </span>
                    <span className="rounded-full border border-border bg-card px-2.5 py-1 text-muted-foreground">
                      Uraian {s.essaysAnswered}/{s.essaysTotal}
                    </span>
                    {s.activities.map((activity) => (
                      <span key={activity.number} className="rounded-full border border-border bg-card px-2.5 py-1 text-foreground">
                        Kegiatan {activity.number}: {activity.submitted ? activity.number === 5 ? "Argumentasi dikumpulkan" : `${activity.score}/100` : "belum dikumpulkan"}
                      </span>
                    ))}
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 text-primary">
                      Nilai uraian: {s.gradeAverage !== null ? `${s.gradeAverage}/100 (${s.gradedCount} dinilai)` : "belum dinilai"}
                    </span>
                  </div>
                  <div>
                    <Progress
                      value={(s.activitiesDone / LEARNING_UNITS.length) * 100}
                      className="h-2"
                    />
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Evaluasi kegiatan selesai {s.activitiesDone}/{LEARNING_UNITS.length}
                    </p>
                  </div>
                </div>
                <Button asChild size="sm" className="gap-1.5 lg:justify-self-end">
                  <Link to="/teacher/$studentId" params={{ studentId: s.id }}>
                    Periksa <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
