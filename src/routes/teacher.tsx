import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Loader2, ShieldAlert } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const title = "Dashboard Guru — Pantau & Nilai Siswa | ENERGIZE";
const description =
  "Ruang kerja guru ENERGIZE: melihat jawaban siswa pada pretest, kegiatan 1–5, dan posttest, serta memberi nilai pada jawaban uraian.";

export const Route = createFileRoute("/teacher")({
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
  component: TeacherLayout,
});

function TeacherLayout() {
  const { loading, role } = useAuth();

  if (loading) {
    return (
      <div className="grid min-h-[40vh] place-items-center">
        <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
      </div>
    );
  }

  if (role !== "guru") {
    return (
      <div className="surface-card mx-auto max-w-lg p-6 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-lg font-extrabold tracking-tight">Khusus akun guru</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Halaman ini hanya dapat diakses oleh akun dengan peran guru. Silakan masuk menggunakan
          akun guru Anda.
        </p>
      </div>
    );
  }

  return <Outlet />;
}
