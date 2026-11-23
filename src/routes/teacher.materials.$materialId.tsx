import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  FileText,
  HelpCircle,
  Link2,
  ListChecks,
  Loader2,
  Save,
  Trash2,
  Youtube,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { LEARNING_UNITS } from "@/data/energize";
import {
  BLOCK_LABEL,
  createBlock,
  toMaterial,
  youtubeId,
  type Material,
  type MaterialBlock,
  type MaterialBlockType,
} from "@/lib/materials";

export const Route = createFileRoute("/teacher/materials/$materialId")({
  head: () => ({ meta: [
    { title: "Editor Materi Guru | ENERGIZE" },
    { name: "description", content: "Susun materi, video, artikel, dan soal pembelajaran ENERGIZE." },
    { property: "og:title", content: "Editor Materi Guru | ENERGIZE" },
    { property: "og:description", content: "Penyuntingan materi pembelajaran ENERGIZE oleh guru." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: MaterialEditor,
});

const BLOCK_ICON: Record<MaterialBlockType, typeof FileText> = {
  text: FileText,
  youtube: Youtube,
  article: Link2,
  question: HelpCircle,
  quiz: ListChecks,
};

async function fetchMaterial(id: string): Promise<Material | null> {
  const { data, error } = await supabase.from("teacher_materials").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? toMaterial(data) : null;
}

function MaterialEditor() {
  const { materialId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["teacher-material", materialId],
    queryFn: () => fetchMaterial(materialId),
  });

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [unitSlug, setUnitSlug] = useState<string>("");
  const [published, setPublished] = useState(false);
  const [blocks, setBlocks] = useState<MaterialBlock[]>([]);

  useEffect(() => {
    if (!data) return;
    setTitle(data.title);
    setSummary(data.summary);
    setUnitSlug(data.unit_slug ?? "");
    setPublished(data.published);
    setBlocks(data.blocks);
  }, [data]);

  const save = useMutation({
    mutationFn: async (nextPublished?: boolean) => {
      const { error } = await supabase
        .from("teacher_materials")
        .update({
          title: title.trim() || "Tanpa judul",
          summary: summary.trim(),
          unit_slug: unitSlug || null,
          published: nextPublished ?? published,
          blocks: blocks as unknown as never,
        })
        .eq("id", materialId);
      if (error) throw error;
      return nextPublished ?? published;
    },
    onSuccess: (next) => {
      setPublished(next);
      void queryClient.invalidateQueries({ queryKey: ["teacher-materials"] });
      void queryClient.invalidateQueries({ queryKey: ["teacher-material", materialId] });
      void queryClient.invalidateQueries({ queryKey: ["published-materials"] });
      toast.success(next ? "Materi tersimpan & terbit" : "Materi tersimpan sebagai draf");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const updateBlock = (id: string, patch: Partial<MaterialBlock>) =>
    setBlocks((prev) => prev.map((b) => (b.id === id ? ({ ...b, ...patch } as MaterialBlock) : b)));

  const moveBlock = (index: number, delta: number) =>
    setBlocks((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  if (isLoading) {
    return (
      <div className="grid min-h-[40vh] place-items-center">
        <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="surface-card mx-auto max-w-lg p-6 text-center">
        <h1 className="text-lg font-extrabold tracking-tight">Materi tidak ditemukan</h1>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link to="/teacher/materials">
            <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke daftar materi
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link to="/teacher/materials">
            <ArrowLeft className="size-4" aria-hidden="true" /> Daftar materi
          </Link>
        </Button>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => save.mutate(false)}
            disabled={save.isPending}
          >
            {save.isPending ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="size-4" aria-hidden="true" />
            )}
            Simpan draf
          </Button>
          <Button className="gap-2" onClick={() => save.mutate(true)} disabled={save.isPending}>
            Simpan & terbitkan
          </Button>
        </div>
      </div>

      <section className="surface-card space-y-4 p-5">
        <h1 className="text-lg font-extrabold tracking-tight">Identitas Materi</h1>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="material-title">Judul materi</Label>
            <Input
              id="material-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Energi Terbarukan di Indonesia"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="material-unit">Kaitkan dengan kegiatan</Label>
            <select
              id="material-unit"
              value={unitSlug}
              onChange={(e) => setUnitSlug(e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Materi umum (tanpa kegiatan)</option>
              {LEARNING_UNITS.map((unit) => (
                <option key={unit.slug} value={unit.slug}>
                  Kegiatan {unit.number} — {unit.title}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="material-summary">Deskripsi singkat</Label>
          <Textarea
            id="material-summary"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Ringkasan singkat yang dibaca murid sebelum membuka materi."
            rows={2}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Status saat ini: {published ? "terbit dan terlihat oleh murid" : "draf, belum terlihat murid"}.
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold">Isi Materi</h2>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(BLOCK_LABEL) as MaterialBlockType[]).map((type) => {
              const Icon = BLOCK_ICON[type];
              return (
                <Button
                  key={type}
                  size="sm"
                  variant="outline"
                  className="gap-2"
                  onClick={() => setBlocks((prev) => [...prev, createBlock(type)])}
                >
                  <Icon className="size-4" aria-hidden="true" /> {BLOCK_LABEL[type]}
                </Button>
              );
            })}
          </div>
        </div>

        {blocks.length === 0 ? (
          <p className="surface-card p-6 text-center text-sm text-muted-foreground">
            Belum ada isi. Tambahkan blok teks, video YouTube, artikel, atau pertanyaan di atas.
          </p>
        ) : (
          <ol className="space-y-4">
            {blocks.map((block, index) => {
              const Icon = BLOCK_ICON[block.type];
              return (
                <li key={block.id} className="surface-card space-y-3 p-5">
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold">
                      Bagian {index + 1} · {BLOCK_LABEL[block.type]}
                    </p>
                    <div className="ml-auto flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label="Naikkan bagian"
                        onClick={() => moveBlock(index, -1)}
                      >
                        <ArrowUp className="size-4" aria-hidden="true" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label="Turunkan bagian"
                        onClick={() => moveBlock(index, 1)}
                      >
                        <ArrowDown className="size-4" aria-hidden="true" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label="Hapus bagian"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setBlocks((prev) => prev.filter((b) => b.id !== block.id))}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  {block.type === "text" ? (
                    <div className="space-y-3">
                      <Input
                        value={block.heading}
                        onChange={(e) => updateBlock(block.id, { heading: e.target.value })}
                        placeholder="Judul bagian (opsional)"
                      />
                      <Textarea
                        value={block.body}
                        onChange={(e) => updateBlock(block.id, { body: e.target.value })}
                        placeholder="Tulis penjelasan materi di sini…"
                        rows={5}
                      />
                    </div>
                  ) : block.type === "youtube" ? (
                    <div className="space-y-3">
                      <Input
                        value={block.title}
                        onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                        placeholder="Judul video"
                      />
                      <Input
                        value={block.url}
                        onChange={(e) => updateBlock(block.id, { url: e.target.value })}
                        placeholder="Tempel tautan YouTube, contoh: https://youtu.be/xxxxxxxxxxx"
                      />
                      <Textarea
                        value={block.note}
                        onChange={(e) => updateBlock(block.id, { note: e.target.value })}
                        placeholder="Catatan atau instruksi menonton (opsional)"
                        rows={2}
                      />
                      {block.url ? (
                        youtubeId(block.url) ? (
                          <div className="overflow-hidden rounded-xl border border-border">
                            <iframe
                              className="aspect-video w-full"
                              src={`https://www.youtube.com/embed/${youtubeId(block.url)}`}
                              title={block.title || "Pratinjau video"}
                              loading="lazy"
                              allowFullScreen
                            />
                          </div>
                        ) : (
                          <p className="text-xs text-destructive">Tautan YouTube belum valid.</p>
                        )
                      ) : null}
                    </div>
                  ) : block.type === "article" ? (
                    <div className="space-y-3">
                      <Input
                        value={block.title}
                        onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                        placeholder="Judul artikel"
                      />
                      <Input
                        value={block.source}
                        onChange={(e) => updateBlock(block.id, { source: e.target.value })}
                        placeholder="Sumber, contoh: Kementerian ESDM"
                      />
                      <Input
                        value={block.url}
                        onChange={(e) => updateBlock(block.id, { url: e.target.value })}
                        placeholder="Tautan artikel (https://…)"
                      />
                      <Textarea
                        value={block.excerpt}
                        onChange={(e) => updateBlock(block.id, { excerpt: e.target.value })}
                        placeholder="Kutipan atau ringkasan artikel untuk dibaca murid"
                        rows={4}
                      />
                    </div>
                  ) : block.type === "question" ? (
                    <div className="space-y-3">
                      <Textarea
                        value={block.prompt}
                        onChange={(e) => updateBlock(block.id, { prompt: e.target.value })}
                        placeholder="Tulis pertanyaan untuk murid…"
                        rows={2}
                      />
                      <Input
                        value={block.hint}
                        onChange={(e) => updateBlock(block.id, { hint: e.target.value })}
                        placeholder="Petunjuk menjawab (opsional)"
                      />
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Textarea
                        value={block.prompt}
                        onChange={(e) => updateBlock(block.id, { prompt: e.target.value })}
                        placeholder="Tulis pertanyaan pilihan ganda…"
                        rows={2}
                      />
                      <div className="space-y-2">
                        <Label>Pilihan jawaban (klik lingkaran untuk menandai kunci)</Label>
                        {block.options.map((option, optIndex) => (
                          <div key={optIndex} className="flex items-center gap-2">
                            <input
                              type="radio"
                              name={`answer-${block.id}`}
                              className="size-4 accent-[hsl(var(--primary))]"
                              checked={block.answerIndex === optIndex}
                              onChange={() => updateBlock(block.id, { answerIndex: optIndex })}
                              aria-label={`Jadikan pilihan ${String.fromCharCode(65 + optIndex)} sebagai kunci`}
                            />
                            <span className="w-5 text-xs font-semibold text-muted-foreground">
                              {String.fromCharCode(65 + optIndex)}
                            </span>
                            <Input
                              value={option}
                              onChange={(e) =>
                                updateBlock(block.id, {
                                  options: block.options.map((o, i) => (i === optIndex ? e.target.value : o)),
                                })
                              }
                              placeholder={`Pilihan ${String.fromCharCode(65 + optIndex)}`}
                            />
                            <Button
                              size="icon"
                              variant="ghost"
                              aria-label="Hapus pilihan"
                              className="text-destructive hover:text-destructive"
                              disabled={block.options.length <= 2}
                              onClick={() =>
                                updateBlock(block.id, {
                                  options: block.options.filter((_, i) => i !== optIndex),
                                  answerIndex:
                                    block.answerIndex > optIndex
                                      ? block.answerIndex - 1
                                      : block.answerIndex === optIndex
                                        ? 0
                                        : block.answerIndex,
                                })
                              }
                            >
                              <Trash2 className="size-4" aria-hidden="true" />
                            </Button>
                          </div>
                        ))}
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={block.options.length >= 6}
                          onClick={() => updateBlock(block.id, { options: [...block.options, ""] })}
                        >
                          Tambah pilihan
                        </Button>
                      </div>
                      <Textarea
                        value={block.explanation}
                        onChange={(e) => updateBlock(block.id, { explanation: e.target.value })}
                        placeholder="Pembahasan yang muncul setelah murid menjawab (opsional)"
                        rows={2}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" className="gap-2" onClick={() => void navigate({ to: "/teacher/materials" })}>
          Selesai
        </Button>
        <Button className="gap-2" onClick={() => save.mutate(undefined)} disabled={save.isPending}>
          {save.isPending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}
          Simpan materi
        </Button>
      </div>
    </div>
  );
}
