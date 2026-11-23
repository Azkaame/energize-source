import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { QUESTIONS, STANCE_OPTIONS, type Question, type Stance } from "@/data/energize";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

function statusLabel(text: string, saved: boolean) {
  if (saved) return { label: "Selesai", className: "bg-success/10 text-success" };
  if (text.trim().length > 0)
    return { label: "Draf tersimpan", className: "bg-primary-soft text-primary" };
  return { label: "Belum dijawab", className: "bg-muted text-muted-foreground" };
}

function QuestionItem({ question }: { question: Question }) {
  const progress = useProgress();
  const stored = progress.state.answers[question.id];
  const [text, setText] = useState(stored?.text ?? "");

  useEffect(() => {
    setText(stored?.text ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stored?.text === undefined]);

  const status = statusLabel(text, Boolean(stored?.saved));

  return (
    <AccordionItem
      value={question.id}
      className="surface-card overflow-hidden border px-5 data-[state=open]:shadow-card"
    >
      <AccordionTrigger className="gap-3 py-4 text-left hover:no-underline">
        <span className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
            {question.number}
          </span>
          <span className="min-w-0 text-sm font-semibold">{question.text}</span>
        </span>
        <span
          className={cn(
            "ml-auto hidden shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:inline-block",
            status.className,
          )}
        >
          {status.label}
        </span>
      </AccordionTrigger>
      <AccordionContent className="pb-5">
        {question.withStance ? (
          <fieldset className="mb-4">
            <legend className="mb-2 text-xs font-semibold text-muted-foreground">
              Pilih pendapat awalmu
            </legend>
            <div className="flex flex-wrap gap-2">
              {STANCE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => progress.setAnswer(question.id, { stance: option as Stance })}
                  aria-pressed={stored?.stance === option}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                    stored?.stance === option
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:bg-muted",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Setelah memilih, tuliskan alasan dan bukti yang mendukung pendapatmu.
            </p>
          </fieldset>
        ) : null}

        <label htmlFor={`jawaban-${question.id}`} className="text-xs font-semibold">
          Jawabanmu
        </label>
        <Textarea
          id={`jawaban-${question.id}`}
          value={text}
          rows={5}
          placeholder={question.placeholder}
          onChange={(e) => {
            setText(e.target.value);
            progress.setAnswer(question.id, { text: e.target.value, saved: false });
          }}
          className="mt-2 resize-y"
        />
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-muted-foreground">{text.length} karakter</span>
          <Button
            size="sm"
            className="w-full gap-2 sm:w-auto"
            disabled={text.trim().length === 0}
            onClick={() => {
              progress.setAnswer(question.id, { text, saved: true });
              toast.success(`Jawaban pertanyaan ${question.number} berhasil disimpan`);
            }}
          >
            <Save className="size-4" aria-hidden="true" /> Simpan Jawaban
          </Button>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

export function QuestionsSection() {
  const progress = useProgress();
  return (
    <div>
      <p className="mb-4 inline-flex rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
        {progress.answeredCount} dari {QUESTIONS.length} pertanyaan dijawab
      </p>
      <Accordion type="multiple" className="space-y-3">
        {QUESTIONS.map((question) => (
          <QuestionItem key={question.id} question={question} />
        ))}
      </Accordion>
    </div>
  );
}
