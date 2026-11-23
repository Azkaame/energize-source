import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BookPlus, Eye, EyeOff, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toMaterial, type Material } from "@/lib/materials";
import { LEARNING_UNITS } from "@/data/energize";

export const Route = createFileRoute("/teacher/materials/")({
  head: () => ({ meta: [
    { title: "Kelola Materi Guru | ENERGIZE" },
    { name: "description", content: "Kelola materi pembelajaran ENERGIZE untuk murid." },
    { property: "og:title", content: "Kelola Materi Guru | ENERGIZE" },
    { property: "og:description", content: "Daftar materi yang disusun guru ENERGIZE." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: TeacherMaterials,
});

async function fetchMaterials(): Promise<Material[]> {
  const { data, error } = await supabase
    .from("teacher_materials")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(toMaterial);
}

function unitLabel(slug: string | null) {
  if (!slug) return "Materi umum";
  const unit = LEARNING_UNITS.find((u) => u.slug === slug);
  return unit ? `Kegiatan ${unit.number}` : "Materi umum";
}

function TeacherMaterials() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ["teacher-materials"], queryFn: fetchMaterials });

  const createMaterial = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Sesi guru tidak ditemukan");
      const { data: row, error: insertError } = await supabase
        .from("teacher_materials")
        .insert({ author_id: user.id, title: "Materi baru", summary: "", blocks: [] })
        .select("*")
        .single();
      if (insertError) throw insertError;
      return toMaterial(row);
    },
    onSuccess: (material) => {
      void queryClient.invalidateQueries({ queryKey: ["teacher-materials"] });
      void navigate({ to: "/teacher/materials/$materialId", params: { materialId: material.id } });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const togglePublish = useMutation({
    mutationFn: async (material: Material) => {
      const { error: updateError } = await supabase
        .from("teacher_materials")
        .update({ published: !material.published })
        .eq("id", material.id);
      if (updateError) throw updateError;
      return !material.published;
    },
    onSuccess: (published) => {
      void queryClient.invalidateQueries({ queryKey: ["teacher-materials"] });
      toast.success(published ? "Materi diterbitkan ke murid" : "Materi disembunyikan dari murid");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const removeMaterial = useMutation({
    mutationFn: async (id: string) => {
      const { error: deleteError } = await supabase.from("teacher_materials").delete().eq("id", id);
      if (deleteError) throw deleteError;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["teacher-materials"] });
      toast.success("Materi dihapus");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold tracking-tight">Materi Tambahan</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Susun materi seperti kegiatan pembelajaran: teks penjelasan, video YouTube, artikel, dan
            pertanyaan untuk murid.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="gap-2">
            <Link to="/teacher">Kembali</Link>
          </Button>
          <Button
            className="gap-2"
            onClick={() => createMaterial.mutate()}
            disabled={createMaterial.isPending}
          >
            {createMaterial.isPending ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Plus className="size-4" aria-hidden="true" />
            )}
            Materi baru
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid min-h-[30vh] place-items-center">
          <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
        </div>
      ) : error ? (
        <p className="surface-card p-6 text-sm text-destructive">Gagal memuat materi.</p>
      ) : (data ?? []).length === 0 ? (
        <div className="surface-card p-8 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
            <BookPlus className="size-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-bold">Belum ada materi tambahan</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Buat materi pertama Anda, lalu terbitkan agar muncul di menu Materi Guru milik murid.
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {(data ?? []).map((material) => (
            <li key={material.id} className="surface-card flex flex-col p-5">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-muted-foreground">
                    {unitLabel(material.unit_slug)} · {material.blocks.length} blok
                  </p>
                  <h2 className="mt-1 truncate text-sm font-bold">{material.title || "Tanpa judul"}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {material.summary || "Belum ada deskripsi singkat."}
                  </p>
                </div>
                <span
                  className={
                    material.published
                      ? "shrink-0 rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-semibold text-success"
                      : "shrink-0 rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"
                  }
                >
                  {material.published ? "Terbit" : "Draf"}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild size="sm" className="gap-2">
                  <Link to="/teacher/materials/$materialId" params={{ materialId: material.id }}>
                    <Pencil className="size-4" aria-hidden="true" /> Edit
                  </Link>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-2"
                  onClick={() => togglePublish.mutate(material)}
                  disabled={togglePublish.isPending}
                >
                  {material.published ? (
                    <>
                      <EyeOff className="size-4" aria-hidden="true" /> Sembunyikan
                    </>
                  ) : (
                    <>
                      <Eye className="size-4" aria-hidden="true" /> Terbitkan
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="gap-2 text-destructive hover:text-destructive"
                  onClick={() => {
                    if (window.confirm("Hapus materi ini?")) removeMaterial.mutate(material.id);
                  }}
                  disabled={removeMaterial.isPending}
                >
                  <Trash2 className="size-4" aria-hidden="true" /> Hapus
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
