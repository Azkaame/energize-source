import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, FileText, HelpCircle, Link2, ListChecks, Loader2, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { LEARNING_UNITS } from "@/data/energize";
import { MATERIAL_ANSWER_PREFIX, toMaterial, youtubeId, type Material } from "@/lib/materials";

export const Route = createFileRoute("/materi/$materialId")({
  head: () => ({
    meta: [
      { title: "Materi Guru | ENERGIZE" },
      { name: "description", content: "Materi tambahan dari guru untuk pembelajaran energi kelas VIII." },
      { property: "og:title", content: "Materi Guru | ENERGIZE" },
      {
        property: "og:description",
        content: "Materi tambahan dari guru untuk pembelajaran energi kelas VIII.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MateriDetail,
});

async function fetchMaterial(id: string): Promise<Material> {
  const { data, error } = await supabase
    .from("teacher_materials")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw notFound();
  return toMaterial(data);
}

function QuestionBlock({
  storageKey,
  prompt,
  hint,
}: {
  storageKey: string;
  prompt: string;
  hint: string;
}) {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    setValue(window.localStorage.getItem(storageKey) ?? "");
  }, [storageKey]);

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold">{prompt}</p>
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      <Textarea
        value={value}
        rows={4}
        placeholder="Tulis jawabanmu di sini…"
        onChange={(e) => {
          setValue(e.target.value);
          if (typeof window !== "undefined") window.localStorage.setItem(storageKey, e.target.value);
        }}
      />
    </div>
  );
}

function QuizBlock({
  storageKey,
  prompt,
  options,
  answerIndex,
  explanation,
}: {
  storageKey: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}) {
  const [choice, setChoice] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(storageKey);
    setChoice(saved === null || saved === "" ? null : Number(saved));
  }, [storageKey]);

  const locked = choice !== null;

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold">{prompt}</p>
      <div className="space-y-2">
        {options.map((option, index) => {
          const selected = choice === index;
          const isKey = index === answerIndex;
          const tone = !locked
            ? "border-border hover:border-primary"
            : isKey
              ? "border-primary bg-primary-soft"
              : selected
                ? "border-destructive/60 bg-destructive/5"
                : "border-border opacity-70";
          return (
            <button
              key={index}
              type="button"
              disabled={locked}
              onClick={() => {
                setChoice(index);
                if (typeof window !== "undefined") window.localStorage.setItem(storageKey, String(index));
              }}
              className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition ${tone}`}
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full border border-current text-xs font-bold">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      {locked ? (
        <div className="rounded-xl bg-muted/50 p-3 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground">
            {choice === answerIndex ? "Jawabanmu benar." : "Jawabanmu belum tepat."} Jawaban terkunci.
          </p>
          {explanation ? <p className="mt-1 whitespace-pre-line">{explanation}</p> : null}
        </div>
      ) : null}
    </div>
  );
}

function MateriDetail() {
  const { materialId } = Route.useParams();
  const { user } = useAuth();
  const { data, isLoading, error } = useQuery({
    queryKey: ["material", materialId],
    queryFn: () => fetchMaterial(materialId),
  });

  if (isLoading) {
    return (
      <div className="grid min-h-[40vh] place-items-center">
        <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="surface-card mx-auto max-w-lg p-6 text-center">
        <h1 className="text-lg font-extrabold tracking-tight">Materi tidak tersedia</h1>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link to="/materi">
            <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke daftar materi
          </Link>
        </Button>
      </div>
    );
  }

  const unit = LEARNING_UNITS.find((u) => u.slug === data.unit_slug);

  return (
    <div className="space-y-6">
      <nav aria-label="Remah roti" className="text-xs text-muted-foreground">
        <Link to="/materi" className="hover:text-foreground">
          Materi Guru
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-foreground">{data.title}</span>
      </nav>

      <header className="surface-card p-6">
        <p className="text-xs font-semibold text-muted-foreground">
          {unit ? `Kegiatan ${unit.number} — ${unit.title}` : "Materi umum"}
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight">{data.title}</h1>
        {data.summary ? <p className="mt-2 text-sm text-muted-foreground">{data.summary}</p> : null}
      </header>

      {data.blocks.length === 0 ? (
        <p className="surface-card p-6 text-sm text-muted-foreground">Materi ini belum berisi konten.</p>
      ) : (
        <ol className="space-y-5">
          {data.blocks.map((block, index) => (
            <li key={block.id} className="surface-card space-y-3 p-5">
              <div className="flex items-center gap-2">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                  {block.type === "youtube" ? (
                    <Youtube className="size-4" aria-hidden="true" />
                  ) : block.type === "article" ? (
                    <Link2 className="size-4" aria-hidden="true" />
                  ) : block.type === "question" ? (
                    <HelpCircle className="size-4" aria-hidden="true" />
                  ) : block.type === "quiz" ? (
                    <ListChecks className="size-4" aria-hidden="true" />
                  ) : (
                    <FileText className="size-4" aria-hidden="true" />
                  )}
                </span>
                <p className="text-xs font-semibold text-muted-foreground">Bagian {index + 1}</p>
              </div>

              {block.type === "text" ? (
                <div className="space-y-2">
                  {block.heading ? <h2 className="text-sm font-bold">{block.heading}</h2> : null}
                  <p className="whitespace-pre-line text-sm text-muted-foreground">{block.body}</p>
                </div>
              ) : block.type === "youtube" ? (
                <div className="space-y-3">
                  {block.title ? <h2 className="text-sm font-bold">{block.title}</h2> : null}
                  {youtubeId(block.url) ? (
                    <div className="overflow-hidden rounded-xl border border-border">
                      <iframe
                        className="aspect-video w-full"
                        src={`https://www.youtube.com/embed/${youtubeId(block.url)}`}
                        title={block.title || "Video materi"}
                        loading="lazy"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {block.note ? (
                    <p className="whitespace-pre-line text-sm text-muted-foreground">{block.note}</p>
                  ) : null}
                </div>
              ) : block.type === "article" ? (
                <div className="space-y-2">
                  <h2 className="text-sm font-bold">{block.title}</h2>
                  {block.source ? (
                    <p className="text-xs text-muted-foreground">Sumber: {block.source}</p>
                  ) : null}
                  {block.excerpt ? (
                    <p className="whitespace-pre-line text-sm text-muted-foreground">{block.excerpt}</p>
                  ) : null}
                  {block.url ? (
                    <Button asChild variant="outline" size="sm" className="mt-2 gap-2">
                      <a href={block.url} target="_blank" rel="noreferrer noopener">
                        Baca artikel <ExternalLink className="size-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              ) : block.type === "question" ? (
                <QuestionBlock
                  storageKey={`${MATERIAL_ANSWER_PREFIX}${user?.id ?? "anon"}:${data.id}:${block.id}`}
                  prompt={block.prompt}
                  hint={block.hint}
                />
              ) : (
                <QuizBlock
                  storageKey={`${MATERIAL_ANSWER_PREFIX}${user?.id ?? "anon"}:${data.id}:${block.id}`}
                  prompt={block.prompt}
                  options={block.options}
                  answerIndex={block.answerIndex}
                  explanation={block.explanation}
                />
              )}
            </li>
          ))}
        </ol>
      )}

      <Button asChild variant="outline" className="gap-2">
        <Link to="/materi">
          <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke daftar materi
        </Link>
      </Button>
    </div>
  );
}
