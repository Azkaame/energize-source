import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, GripVertical, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  CLASSIFY_ITEMS,
  MATCH_PAIRS,
  ORDER_STEPS,
  STANCE_OPTIONS,
  type Stance,
} from "@/data/energize";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function TaskCard({
  title,
  description,
  done,
  children,
}: {
  title: string;
  description: string;
  done: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="surface-card p-5 sm:p-6">
      <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-extrabold tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <span
          className={cn(
            "w-fit shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
            done ? "bg-success/10 text-success" : "bg-muted text-muted-foreground",
          )}
        >

          {done ? "Selesai" : "Belum selesai"}
        </span>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

/* --------------------------- Mencocokkan (drag) --------------------------- */

export function MatchActivity({ unitId }: { unitId: string }) {
  const progress = useProgress();
  const done = progress.isTaskDone(unitId, "match");
  const [options] = useState(() => shuffle(MATCH_PAIRS.map((p) => p.answer)));
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const assign = (eventId: string, answer: string) => {
    setPlaced((prev) => {
      const next: Record<string, string> = {};
      Object.entries(prev).forEach(([k, v]) => {
        if (v !== answer) next[k] = v;
      });
      next[eventId] = answer;
      return next;
    });
    setPicked(null);
    setChecked(false);
  };

  const allCorrect = MATCH_PAIRS.every((p) => placed[p.id] === p.answer);

  return (
    <div>
      <p className="mb-3 text-xs text-muted-foreground">
        Seret kartu perubahan energi ke peristiwa yang sesuai, atau ketuk kartu lalu ketuk kotak
        tujuannya.
      </p>
      <div className="flex flex-wrap gap-2">
        {options
          .filter((o) => !Object.values(placed).includes(o))
          .map((option) => (
            <button
              key={option}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", option)}
              onClick={() => setPicked(picked === option ? null : option)}
              aria-pressed={picked === option}
              className={cn(
                "flex cursor-grab items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors duration-200",
                picked === option
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:bg-muted",
              )}
            >
              <GripVertical className="size-3.5 opacity-60" aria-hidden="true" />
              {option}
            </button>
          ))}
      </div>

      <ul className="mt-4 space-y-3">
        {MATCH_PAIRS.map((pair) => {
          const value = placed[pair.id];
          const correct = checked && value === pair.answer;
          const wrong = checked && value && value !== pair.answer;
          return (
            <li
              key={pair.id}
              className="grid gap-2 rounded-xl border border-border bg-muted/40 p-4 md:grid-cols-2 md:items-center"
            >
              <p className="text-sm font-medium">{pair.event}</p>
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  assign(pair.id, e.dataTransfer.getData("text/plain"));
                }}
                onClick={() => picked && assign(pair.id, picked)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && picked) {
                    e.preventDefault();
                    assign(pair.id, picked);
                  }
                }}
                aria-label={`Kotak jawaban untuk ${pair.event}`}
                className={cn(
                  "min-h-12 rounded-xl border border-dashed px-3 py-2 text-xs font-medium transition-colors duration-200",
                  correct && "border-success bg-success/10 text-success",
                  wrong && "border-destructive bg-destructive/5 text-destructive",
                  !checked && "border-border bg-card",
                  !value && "text-muted-foreground",
                )}
              >
                {value ?? "Letakkan jawaban di sini"}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button
          className="w-full sm:w-auto"
          disabled={Object.keys(placed).length !== MATCH_PAIRS.length || checked}
          onClick={() => {
            setChecked(true);
            const ok = MATCH_PAIRS.every((p) => placed[p.id] === p.answer);
            progress.setTask(unitId, "match", true, "Menyelesaikan aktivitas mencocokkan energi");
            toast[ok ? "success" : "error"](
              ok ? "Semua pasangan benar. Aktivitas selesai." : "Masih ada pasangan yang keliru.",
            );
          }}
        >
          {checked ? "Jawaban terkunci" : "Periksa Jawaban"}
        </Button>
      </div>
      {done || allCorrect ? (
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-success">
          <CheckCircle2 className="size-4" aria-hidden="true" /> Aktivitas ini sudah kamu selesaikan.
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------ Mengurutkan ------------------------------- */

export function OrderActivity({ unitId }: { unitId: string }) {
  const progress = useProgress();
  const [items, setItems] = useState(() => shuffle(ORDER_STEPS));
  const [checked, setChecked] = useState(false);
  const done = progress.isTaskDone(unitId, "order");

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setItems(next);
    setChecked(false);
  };

  return (
    <div>
      <p className="mb-3 text-xs text-muted-foreground">
        Urutkan aliran energi kendaraan listrik dari sumber hingga roda bergerak. Seret kartu atau
        gunakan tombol panah.
      </p>
      <ol className="space-y-2">
        {items.map((item, index) => {
          const correct = checked && ORDER_STEPS[index].id === item.id;
          const wrong = checked && ORDER_STEPS[index].id !== item.id;
          return (
            <li
              key={item.id}
              draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", String(index))}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                move(Number(e.dataTransfer.getData("text/plain")), index);
              }}
              className={cn(
                "grid cursor-grab grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border p-3 transition-colors duration-200",
                correct && "border-success bg-success/10",
                wrong && "border-destructive bg-destructive/5",
                !checked && "border-border bg-muted/40",
              )}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                {index + 1}
              </span>
              <span className="min-w-0 text-sm font-medium">{item.label}</span>
              <span className="flex shrink-0 gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-8"
                  aria-label={`Pindahkan "${item.label}" ke atas`}
                  onClick={() => move(index, index - 1)}
                >
                  ↑
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-8"
                  aria-label={`Pindahkan "${item.label}" ke bawah`}
                  onClick={() => move(index, index + 1)}
                >
                  ↓
                </Button>
              </span>
            </li>
          );
        })}
      </ol>
      <Button
        className="mt-4 w-full sm:w-auto"
        onClick={() => {
          setChecked(true);
          const ok = items.every((it, i) => it.id === ORDER_STEPS[i].id);
          progress.setTask(unitId, "order", true, "Menyelesaikan aktivitas urutan aliran energi");
          toast[ok ? "success" : "error"](
            ok ? "Urutan sudah tepat. Aktivitas selesai." : "Urutan belum tepat, coba periksa lagi.",
          );
        }}
      >
        Periksa Urutan
      </Button>
      {done ? (
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-success">
          <CheckCircle2 className="size-4" aria-hidden="true" /> Aktivitas ini sudah kamu selesaikan.
        </p>
      ) : null}
    </div>
  );
}

/* ----------------------------- Mengelompokkan ----------------------------- */

export function ClassifyActivity({ unitId }: { unitId: string }) {
  const progress = useProgress();
  const done = progress.isTaskDone(unitId, "classify");
  const [placed, setPlaced] = useState<Record<string, "manfaat" | "tantangan">>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const assign = (itemId: string, group: "manfaat" | "tantangan") => {
    setPlaced((prev) => ({ ...prev, [itemId]: group }));
    setPicked(null);
    setChecked(false);
  };

  const pool = CLASSIFY_ITEMS.filter((i) => !placed[i.id]);

  const Column = ({ group, title }: { group: "manfaat" | "tantangan"; title: string }) => (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        assign(e.dataTransfer.getData("text/plain"), group);
      }}
      onClick={() => picked && assign(picked, group)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && picked) {
          e.preventDefault();
          assign(picked, group);
        }
      }}
      aria-label={`Kolom ${title}`}
      className="min-h-40 rounded-xl border border-dashed border-border bg-muted/40 p-4"
    >
      <h3 className="text-sm font-bold">{title}</h3>
      <ul className="mt-3 space-y-2">
        {CLASSIFY_ITEMS.filter((i) => placed[i.id] === group).map((item) => {
          const correct = checked && item.group === group;
          const wrong = checked && item.group !== group;
          return (
            <li
              key={item.id}
              className={cn(
                "rounded-lg border bg-card px-3 py-2 text-xs font-medium",
                correct && "border-success text-success",
                wrong && "border-destructive text-destructive",
                !checked && "border-border",
              )}
            >
              {item.label}
            </li>
          );
        })}
        {CLASSIFY_ITEMS.filter((i) => placed[i.id] === group).length === 0 ? (
          <li className="text-xs text-muted-foreground">Belum ada pernyataan.</li>
        ) : null}
      </ul>
    </div>
  );

  return (
    <div>
      <p className="mb-3 text-xs text-muted-foreground">
        Kelompokkan setiap pernyataan ke kolom manfaat atau tantangan. Seret kartu, atau ketuk kartu
        lalu ketuk kolom tujuannya.
      </p>
      <div className="flex flex-wrap gap-2">
        {pool.map((item) => (
          <button
            key={item.id}
            type="button"
            draggable
            onDragStart={(e) => e.dataTransfer.setData("text/plain", item.id)}
            onClick={() => setPicked(picked === item.id ? null : item.id)}
            aria-pressed={picked === item.id}
            className={cn(
              "max-w-full rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors duration-200",
              picked === item.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-muted",
            )}
          >
            {item.label}
          </button>
        ))}
        {pool.length === 0 ? (
          <p className="text-xs text-muted-foreground">Semua pernyataan sudah dikelompokkan.</p>
        ) : null}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Column group="manfaat" title="Manfaat" />
        <Column group="tantangan" title="Tantangan" />
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button
          className="w-full sm:w-auto"
          disabled={pool.length > 0 || checked}
          onClick={() => {
            setChecked(true);
            const ok = CLASSIFY_ITEMS.every((i) => placed[i.id] === i.group);
            progress.setTask(unitId, "classify", true, "Menyelesaikan aktivitas pengelompokan");
            toast[ok ? "success" : "error"](
              ok ? "Pengelompokan tepat. Aktivitas selesai." : "Masih ada pernyataan yang keliru.",
            );
          }}
        >
          {checked ? "Jawaban terkunci" : "Periksa Pengelompokan"}
        </Button>
      </div>
      {done ? (
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-success">
          <CheckCircle2 className="size-4" aria-hidden="true" /> Aktivitas ini sudah kamu selesaikan.
        </p>
      ) : null}
    </div>
  );
}

/* ---------------------------- Keputusan ilmiah ---------------------------- */

export function DecisionActivity({ unitId }: { unitId: string }) {
  const progress = useProgress();
  const decision = progress.state.decision;
  const done = progress.isTaskDone(unitId, "decision");

  const fields = [
    { key: "claim" as const, label: "Klaim", placeholder: "Tuliskan pendapat atau posisimu terhadap isu ini." },
    {
      key: "evidence" as const,
      label: "Bukti",
      placeholder: "Tuliskan data atau informasi dari sumber resmi yang mendukung klaimmu.",
    },
    {
      key: "reason" as const,
      label: "Alasan",
      placeholder: "Jelaskan hubungan antara bukti tersebut dengan klaim yang kamu susun.",
    },
  ];

  return (
    <div>
      <fieldset className="mb-4">
        <legend className="mb-2 text-xs font-semibold text-muted-foreground">
          Posisimu terhadap percepatan kendaraan listrik dan hilirisasi nikel
        </legend>
        <div className="flex flex-wrap gap-2">
          {STANCE_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => progress.setDecision({ stance: option as Stance })}
              aria-pressed={decision.stance === option}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                decision.stance === option
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-muted",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.key}>
            <label htmlFor={`decision-${field.key}`} className="text-xs font-semibold">
              {field.label}
            </label>
            <Textarea
              id={`decision-${field.key}`}
              rows={3}
              value={decision[field.key]}
              placeholder={field.placeholder}
              onChange={(e) => progress.setDecision({ [field.key]: e.target.value })}
              className="mt-2"
            />
          </div>
        ))}
      </div>

      <Button
        className="mt-4 w-full gap-2 sm:w-auto"
        disabled={
          !decision.stance ||
          !decision.claim.trim() ||
          !decision.evidence.trim() ||
          !decision.reason.trim()
        }
        onClick={() => {
          progress.setTask(unitId, "decision", true, "Menyusun keputusan berbasis bukti");
          toast.success("Keputusanmu berhasil disimpan");
        }}
      >
        <Save className="size-4" aria-hidden="true" /> Simpan Keputusan
      </Button>
      {done ? (
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-success">
          <CheckCircle2 className="size-4" aria-hidden="true" /> Keputusanmu sudah tersimpan.
        </p>
      ) : null}
    </div>
  );
}

/* --------------------------------- Refleksi -------------------------------- */

const LEVEL_LABELS = [
  "Belum paham",
  "Sedikit paham",
  "Cukup paham",
  "Paham",
  "Sangat paham",
];

export function ReflectionActivity({ unitId }: { unitId: string }) {
  const progress = useProgress();
  const saved = progress.state.reflections[unitId];
  const [level, setLevel] = useState(saved?.level ?? 3);
  const [note, setNote] = useState(saved?.note ?? "");

  return (
    <section className="surface-card p-6">
      <h2 className="text-base font-extrabold tracking-tight">Refleksi Singkat</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Seberapa paham kamu terhadap materi pada kegiatan pembelajaran ini?
      </p>

      <div className="mt-5">
        <label htmlFor={`refleksi-${unitId}`} className="text-xs font-semibold">
          Tingkat pemahaman: {level} — {LEVEL_LABELS[level - 1]}
        </label>
        <Slider
          id={`refleksi-${unitId}`}
          className="mt-4"
          min={1}
          max={5}
          step={1}
          value={[level]}
          onValueChange={(v) => setLevel(v[0])}
          aria-label="Tingkat pemahaman dari 1 sampai 5"
        />
        <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
          <span>1 — Belum paham</span>
          <span>5 — Sangat paham</span>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`catatan-${unitId}`} className="text-xs font-semibold">
          Catatan refleksi (opsional)
        </label>
        <Textarea
          id={`catatan-${unitId}`}
          rows={3}
          value={note}
          placeholder="Tuliskan bagian yang masih ingin kamu pelajari lebih lanjut."
          onChange={(e) => setNote(e.target.value)}
          className="mt-2"
        />
      </div>

      <Button
        className="mt-4 w-full sm:w-auto"
        onClick={() => {
          progress.setReflection(unitId, { level, note });
          toast.success("Refleksi berhasil disimpan");
        }}
      >
        Simpan Refleksi
      </Button>
      {saved ? (
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-success">
          <CheckCircle2 className="size-4" aria-hidden="true" /> Refleksi tersimpan pada tingkat{" "}
          {saved.level}.
        </p>
      ) : null}
    </section>
  );
}
