import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2, Loader2, Save, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { buildStudentReview, type ChoiceReview, type EssayReview } from "@/lib/teacher-review";
import { DEFAULT_LIKERT_OPTIONS } from "@/components/energize/likert-scale";
import { parseGrade } from "@/lib/grade-validation";

export const Route = createFileRoute("/teacher/$studentId")({
  head: () => ({ meta: [
    { title: "Nilai & Jawaban Siswa | ENERGIZE" },
    { name: "description", content: "Tinjau nilai pretest, evaluasi kegiatan, posttest, dan berikan penilaian uraian siswa ENERGIZE." },
    { property: "og:title", content: "Nilai & Jawaban Siswa | ENERGIZE" },
    { property: "og:description", content: "Peninjauan jawaban dan penilaian siswa ENERGIZE untuk guru." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: StudentDetail,
});

type GradeRow = { item_key: string; score: number | null; feedback: string | null };

const gradesTable = () => supabase.from("essay_grades");

async function fetchStudent(studentId: string) {
  const [{ data: profile, error: profileError }, { data: progress, error: progressError }, { data: grades, error: gradesError }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("id, full_name, class_name")
        .eq("id", studentId)
        .maybeSingle(),
      supabase
        .from("user_progress")
        .select("state, updated_at")
        .eq("user_id", studentId)
        .maybeSingle(),
      gradesTable().select("item_key, score, feedback").eq("student_id", studentId),
    ]);

  if (profileError) throw profileError;
  if (progressError) throw progressError;
  if (gradesError) throw gradesError;

  return {
    profile,
    review: buildStudentReview(progress?.state ?? null),
    updatedAt: progress?.updated_at ?? null,
    grades: (grades ?? []) as GradeRow[],
  };
}

function ChoiceList({ items }: { items: ChoiceReview[] }) {
  if (items.length === 0) return null;
  return (
    <ol className="space-y-2">
      {items.map((item, index) => (
        <li key={item.id} className="rounded-xl border border-border bg-card p-3">
          <p className="text-sm font-semibold">
            {index + 1}. {item.question}
          </p>
          <p className="mt-1 flex items-start gap-1.5 text-sm">
            {item.answerText === null ? (
              <span className="text-muted-foreground">Belum dijawab</span>
            ) : (
              <>
                {item.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                ) : (
                  <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                )}
                <span>{item.answerText}</span>
              </>
            )}
          </p>
          {!item.isCorrect && (
            <p className="mt-1 text-xs text-muted-foreground">Kunci: {item.correctText}</p>
          )}
        </li>
      ))}
    </ol>
  );
}

function EssayGrader({
  studentId,
  essay,
  initial,
}: {
  studentId: string;
  essay: EssayReview;
  initial: GradeRow | undefined;
}) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [score, setScore] = useState(initial?.score != null ? String(initial.score) : "");
  const [feedback, setFeedback] = useState(initial?.feedback ?? "");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (saving || !user) return;
    const parsed = parseGrade(score);
    if (parsed === null) {
      toast.error("Nilai harus berupa bilangan bulat 0–100.");
      return;
    }
    setSaving(true);
    const { error } = await gradesTable().upsert(
      {
        student_id: studentId,
        item_key: essay.key,
        score: parsed,
        feedback: feedback.trim(),
        graded_by: user.id,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "student_id,item_key" },
    );
    setSaving(false);
    if (error) {
      toast.error("Nilai gagal disimpan.", { description: error.message });
      return;
    }
    toast.success("Nilai tersimpan.");
    void queryClient.invalidateQueries({ queryKey: ["teacher", "student", studentId] });
    void queryClient.invalidateQueries({ queryKey: ["teacher", "students"] });
  };

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-sm font-semibold">{essay.question}</p>
      <p className="mt-2 whitespace-pre-wrap rounded-lg bg-muted/40 p-3 text-sm">
        {essay.answer || <span className="text-muted-foreground">Belum dijawab</span>}
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-start">
        <Input
          type="number"
          min={0}
          max={100}
          step={1}
          inputMode="numeric"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="Nilai 0–100"
          aria-label={`Nilai untuk ${essay.question}`}
        />
        <Textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Umpan balik untuk siswa (opsional)"
          aria-label={`Umpan balik untuk ${essay.question}`}
          rows={2}
        />
        <Button onClick={() => void save()} disabled={saving} className="gap-1.5">
          {saving ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}
          Simpan
        </Button>
      </div>
    </div>
  );
}

function StudentDetail() {
  const { studentId } = Route.useParams();
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["teacher", "student", studentId],
    queryFn: () => fetchStudent(studentId),
    refetchInterval: 15_000,
  });

  const gradeByKey = useMemo(
    () => new Map((data?.grades ?? []).map((g) => [g.item_key, g])),
    [data?.grades],
  );

  if (isLoading) {
    return (
      <div className="grid min-h-[40vh] place-items-center">
        <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <p className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
        Gagal memuat data siswa: {(error as Error)?.message ?? "kesalahan tidak diketahui"}
      </p>
    );
  }

  const { review, profile } = data;

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="gap-1.5 px-2">
          <Link to="/teacher">
            <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke daftar siswa
          </Link>
        </Button>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {profile?.full_name?.trim() || "Siswa"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {profile?.class_name ?? "—"} · Pretest{" "}
          {review.pretest.submitted ? `${review.pretest.score}/100` : "belum dikerjakan"} · Posttest{" "}
          {review.posttest.submitted ? `${review.posttest.score}/100` : "belum dikerjakan"}
        </p>
      </div>

      {!data.updatedAt && (
        <p className="rounded-lg border border-border bg-muted p-4 text-sm text-muted-foreground">
          Belum ada jawaban tersinkron dari siswa ini. Jika siswa sudah mengerjakan, buka kembali perangkat yang digunakan mengerjakan dengan akun siswa yang sama dan koneksi internet aktif.
        </p>
      )}

      <section className="surface-card space-y-3 p-5 sm:p-6">
        <h2 className="text-base font-extrabold tracking-tight sm:text-lg">Pretest</h2>
        {review.pretest.submitted ? (
          <>
            <p className="text-sm font-semibold text-primary">Nilai pilihan ganda: {review.pretest.score}/100</p>
            <ChoiceList items={review.pretest.choices} />
            <h3 className="text-sm font-bold">Penilaian jawaban uraian</h3>
            {review.pretest.essays.map((essay) => (
              <EssayGrader key={`${essay.key}-${gradeByKey.get(essay.key)?.score}-${gradeByKey.get(essay.key)?.feedback}`} studentId={studentId} essay={essay} initial={gradeByKey.get(essay.key)} />
            ))}
            <h3 className="text-sm font-bold">Skala sikap energi</h3>
            {review.pretest.attitude.map((item) => (
              <p key={item.text} className="text-sm">{item.text} — <span className="font-semibold text-primary">{DEFAULT_LIKERT_OPTIONS.find((o) => o.value === item.value)?.label ?? "Belum dijawab"}</span></p>
            ))}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Siswa belum mengerjakan pretest.</p>
        )}
      </section>

      {review.activities.map((activity) => (
        <section key={activity.number} className="surface-card space-y-3 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold tracking-tight sm:text-lg">
              Kegiatan {activity.number} — {activity.title}
            </h2>
            <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary">
              {activity.submitted
                ? activity.number === 5 ? "Argumentasi dikumpulkan" : `Evaluasi ${activity.quizScore}/100`
                : activity.started
                  ? "Sedang dikerjakan"
                  : "Belum dimulai"}
            </span>
          </div>

          {activity.choices.length > 0 && activity.quizSubmitted && (
            <ChoiceList items={activity.choices} />
          )}

          {activity.openAnswers.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold">Jawaban terbuka</h3>
              {activity.openAnswers.map((item, index) => (
                <div
                  key={`${item.label}-${index}`}
                  className="rounded-xl border border-border bg-muted/30 p-3"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-sm">{item.value}</p>
                </div>
              ))}
            </div>
          )}

          {activity.essays.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold">Penilaian jawaban uraian</h3>
              {activity.essays.map((essay) => (
                <EssayGrader
                  key={`${essay.key}-${gradeByKey.get(essay.key)?.score}-${gradeByKey.get(essay.key)?.feedback}`}
                  studentId={studentId}
                  essay={essay}
                  initial={gradeByKey.get(essay.key)}
                />
              ))}
            </div>
          )}

          {(activity.reflectionNote || activity.reflectionLevel !== null) && (
            <p className="text-sm text-muted-foreground">
              Refleksi
              {activity.reflectionLevel !== null ? ` (level ${activity.reflectionLevel}/5)` : ""}:{" "}
              {activity.reflectionNote || "tanpa catatan"}
            </p>
          )}
        </section>
      ))}

      <section className="surface-card space-y-3 p-5 sm:p-6">
        <h2 className="text-base font-extrabold tracking-tight sm:text-lg">Posttest</h2>
        {review.posttest.submitted ? (
          <>
            <p className="text-sm font-semibold text-primary">Nilai pilihan ganda: {review.posttest.score}/100</p>
            <ChoiceList items={review.posttest.choices} />
            <div className="space-y-2">
              <h3 className="text-sm font-bold">Penilaian jawaban uraian</h3>
              {review.posttest.essays.map((essay) => (
                <EssayGrader
                  key={`${essay.key}-${gradeByKey.get(essay.key)?.score}-${gradeByKey.get(essay.key)?.feedback}`}
                  studentId={studentId}
                  essay={essay}
                  initial={gradeByKey.get(essay.key)}
                />
              ))}
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold">
                Skala sikap energi
                {review.posttest.attitudeAverage !== null
                  ? ` (rata-rata ${review.posttest.attitudeAverage}/5)`
                  : ""}
              </h3>
              <ul className="space-y-1 text-sm">
                {review.posttest.attitude.map((item) => (
                  <li key={item.text} className="flex flex-wrap justify-between gap-2">
                    <span className="min-w-0 flex-1">{item.text}</span>
                    <span className="font-semibold text-primary">
                      {item.value
                        ? (DEFAULT_LIKERT_OPTIONS.find((o) => o.value === item.value)?.label ??
                          item.value)
                        : "—"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Siswa belum mengerjakan posttest.</p>
        )}
      </section>
    </div>
  );
}
