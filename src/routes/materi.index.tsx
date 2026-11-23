import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toMaterial, type Material } from "@/lib/materials";
import { LEARNING_UNITS } from "@/data/energize";

const title = "Materi Guru — Materi Tambahan Energi | ENERGIZE";
const description =
  "Kumpulan materi tambahan dari guru: penjelasan konsep energi, video YouTube, artikel rujukan, dan pertanyaan pendalaman untuk siswa.";

export const Route = createFileRoute("/materi/")({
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
  component: MateriIndex,
});

async function fetchPublished(): Promise<Material[]> {
  const { data, error } = await supabase
    .from("teacher_materials")
    .select("*")
    .eq("published", true)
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

function MateriIndex() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["published-materials"],
    queryFn: fetchPublished,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Materi Guru</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Materi tambahan yang disiapkan guru: penjelasan, video, artikel, dan pertanyaan pendalaman.
        </p>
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
            <BookOpen className="size-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-bold">Belum ada materi tambahan</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Guru belum menerbitkan materi tambahan. Silakan lanjutkan kegiatan pembelajaran seperti biasa.
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {(data ?? []).map((material) => (
            <li key={material.id} className="surface-card flex flex-col p-5">
              <p className="text-xs font-semibold text-muted-foreground">
                {unitLabel(material.unit_slug)} · {material.blocks.length} bagian
              </p>
              <h2 className="mt-2 text-sm font-bold">{material.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                {material.summary || "Materi tambahan dari guru."}
              </p>
              <Button asChild className="mt-4 w-full gap-2">
                <Link to="/materi/$materialId" params={{ materialId: material.id }}>
                  Buka Materi <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
