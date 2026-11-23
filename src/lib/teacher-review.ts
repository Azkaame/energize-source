import { LEARNING_UNITS, QUIZ } from "@/data/energize";
import {
  POSTTEST_ATTITUDE,
  POSTTEST_EMPTY,
  POSTTEST_ESSAYS,
  POSTTEST_ITEMS,
  type PosttestState,
} from "@/data/posttest";
import { A1_CHALLENGE_QUESTIONS, A1_QUIZ } from "@/data/activity1";
import { A2_CHALLENGE_QUESTIONS, A2_QUIZ } from "@/data/activity2";
import { A3_CHALLENGE_QUESTIONS, A3_QUIZ } from "@/data/activity3";
import { A4_CHALLENGE_QUESTIONS, A4_QUIZ } from "@/data/activity4";
import { A5_ARGUMENT_FIELDS } from "@/data/activity5";
import { initialState, type ProgressState } from "@/hooks/use-progress";
import { PRETEST_ESSAYS, PRETEST_ATTITUDE, type PretestExtraState } from "@/data/pretest";

export type ChoiceReview = {
  id: string;
  question: string;
  answerText: string | null;
  correctText: string;
  isCorrect: boolean;
};

export type EssayReview = {
  /** Kunci unik penilaian, mis. "posttest:p9" atau "activity1:ch1". */
  key: string;
  group: string;
  question: string;
  answer: string;
};

export type ActivityReview = {
  number: number;
  title: string;
  started: boolean;
  submitted: boolean;
  completed: boolean;
  quizSubmitted: boolean;
  quizScore: number;
  choices: ChoiceReview[];
  essays: EssayReview[];
  openAnswers: { label: string; value: string }[];
  reflectionNote: string;
  reflectionLevel: number | null;
};

export type StudentReview = {
  pretest: { submitted: boolean; score: number; choices: ChoiceReview[]; essays: EssayReview[]; attitude: { text: string; value: number | null }[] };
  posttest: {
    submitted: boolean;
    score: number;
    choices: ChoiceReview[];
    essays: EssayReview[];
    attitude: { text: string; value: number | null }[];
    attitudeAverage: number | null;
  };
  activities: ActivityReview[];
  essays: EssayReview[];
  completedActivities: number;
};

type QuizLike = { id: string; question: string; options: string[]; correct: number };

const ACTIVITY_QUIZ: Record<number, QuizLike[]> = {
  1: A1_QUIZ,
  2: A2_QUIZ as QuizLike[],
  3: A3_QUIZ as QuizLike[],
  4: A4_QUIZ as QuizLike[],
};

const ACTIVITY_CHALLENGE: Record<number, { id: string; text: string }[]> = {
  1: A1_CHALLENGE_QUESTIONS,
  2: A2_CHALLENGE_QUESTIONS,
  3: A3_CHALLENGE_QUESTIONS,
  4: A4_CHALLENGE_QUESTIONS,
};

/** Label ramah untuk jawaban terbuka yang tidak masuk daftar penilaian. */
const OPEN_LABELS: Record<string, string> = {
  prediction: "Prediksi awal",
  articleAnswer: "Jawaban artikel",
  tableAnswer: "Tabel investigasi",
  finalAnswer: "Jawaban akhir",
  issueReason: "Alasan sikap terhadap isu",
  issueStance: "Sikap terhadap isu",
  recall: "Mengingat kembali",
  stance: "Sikap",
  stanceReason: "Alasan sikap",
  solution: "Solusi yang dipilih",
  problemOther: "Masalah lain",
  reflectionNote: "Catatan refleksi",
  videoAnswers: "Jawaban video",
  observe: "Pengamatan animasi",
  articleAnswers: "Jawaban artikel",
  concept: "Konstruksi konsep",
  tableAnswers: "Tabel ringkasan",
  chainAnswers: "Rantai energi",
  findings: "Temuan artikel",
  caseReason: "Alasan studi kasus",
  evidence: "Bukti",
  evidenceWhy: "Alasan pemilihan bukti",
  plan: "Rencana aksi",
  change: "Perubahan cara berpikir",
  assess: "Penilaian sumber",
};

function asString(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function buildChoices(
  items: QuizLike[],
  answers: Record<string, number> | undefined,
): ChoiceReview[] {
  return items.map((item) => {
    const picked = answers?.[item.id];
    const answerText =
      typeof picked === "number" && item.options[picked] !== undefined
        ? item.options[picked]
        : null;
    return {
      id: item.id,
      question: item.question,
      answerText,
      correctText: item.options[item.correct] ?? "",
      isCorrect: picked === item.correct,
    };
  });
}

function collectOpenAnswers(
  state: Record<string, unknown>,
  skipKeys: string[],
): { label: string; value: string }[] {
  const out: { label: string; value: string }[] = [];
  for (const [key, value] of Object.entries(state)) {
    if (skipKeys.includes(key)) continue;
    const label = OPEN_LABELS[key];
    if (!label) continue;
    if (typeof value === "string") {
      const text = value.trim();
      if (text) out.push({ label, value: text });
    } else if (Array.isArray(value)) {
      const items = value.filter((v): v is string => typeof v === "string" && v.trim() !== "");
      if (items.length) out.push({ label, value: items.join(", ") });
    } else if (isRecord(value)) {
      for (const [subKey, subValue] of Object.entries(value)) {
        const text = asString(subValue);
        if (text) out.push({ label: `${label} (${subKey})`, value: text });
      }
    }
  }
  return out;
}

/** Ubah progres mentah satu murid menjadi data siap tinjau untuk guru. */
export function buildStudentReview(raw: unknown): StudentReview {
  const state: ProgressState = {
    ...initialState,
    ...(isRecord(raw) && (raw as Partial<ProgressState>).schemaVersion === initialState.schemaVersion
      ? (raw as Partial<ProgressState>)
      : {}),
  };
  const activityStates = state.activityStates ?? {};

  const pretestChoices = buildChoices(QUIZ as QuizLike[], state.quiz?.answers);
  const pretestExtra = activityStates["pretest"] as Partial<PretestExtraState> | undefined;
  const pretestEssays = PRETEST_ESSAYS.map((essay) => ({
    key: `pretest:${essay.id}`,
    group: "Pretest — Soal Uraian",
    question: essay.question,
    answer: asString(pretestExtra?.essays?.[essay.id]),
  }));

  const posttestState: PosttestState = {
    ...POSTTEST_EMPTY,
    ...((activityStates["posttest"] as Partial<PosttestState> | undefined) ?? {}),
  };
  const posttestChoices = buildChoices(POSTTEST_ITEMS as QuizLike[], posttestState.answers);
  const posttestEssays: EssayReview[] = POSTTEST_ESSAYS.map((essay) => ({
    key: `posttest:${essay.id}`,
    group: "Posttest — Soal Uraian",
    question: essay.question,
    answer: asString(posttestState.essays?.[essay.id]),
  }));
  const attitude = POSTTEST_ATTITUDE.map((item) => ({
    text: item.text,
    value: typeof posttestState.attitude?.[item.id] === "number"
      ? (posttestState.attitude[item.id] as number)
      : null,
  }));
  const attitudeValues = attitude
    .map((a) => a.value)
    .filter((v): v is number => typeof v === "number");
  const attitudeAverage = attitudeValues.length
    ? Math.round((attitudeValues.reduce((a, b) => a + b, 0) / attitudeValues.length) * 10) / 10
    : null;

  const activities: ActivityReview[] = LEARNING_UNITS.map((unit) => {
    const s = (activityStates[`activity${unit.number}`] as Record<string, unknown> | undefined) ?? {};
    const quizItems = ACTIVITY_QUIZ[unit.number] ?? [];
    const quizAnswers = isRecord(s["quiz"]) ? (s["quiz"] as Record<string, number>) : undefined;

    const challenge = ACTIVITY_CHALLENGE[unit.number];
    let essays: EssayReview[] = [];
    if (challenge) {
      const answers = isRecord(s["challenge"]) ? (s["challenge"] as Record<string, unknown>) : {};
      essays = challenge.map((q) => ({
        key: `activity${unit.number}:${q.id}`,
        group: `Kegiatan ${unit.number} — Energy Challenge`,
        question: q.text,
        answer: asString(answers[q.id]),
      }));
    } else if (unit.number === 5) {
      const answers = isRecord(s["argument"]) ? (s["argument"] as Record<string, unknown>) : {};
      essays = A5_ARGUMENT_FIELDS.map((f) => ({
        key: `activity5:${f.id}`,
        group: "Kegiatan 5 — Argumentasi Ilmiah",
        question: `${f.title}: ${f.prompt}`,
        answer: asString(answers[f.id]),
      }));
    }

    const reflection = state.reflections?.[unit.id];
    const submitted = Boolean(unit.number === 5 ? s["submitted"] : s["quizSubmitted"]);
    const completed = submitted && Boolean(s["reflectionSent"]) && Boolean(unit.number === 5 ? s["changeSaved"] : s["challengeSent"]);

    return {
      number: unit.number,
      title: unit.title,
      started: Boolean(s["started"]),
      submitted,
      completed,
      quizSubmitted: Boolean(s["quizSubmitted"]),
      quizScore: typeof s["quizScore"] === "number" ? (s["quizScore"] as number) : 0,
      choices: buildChoices(quizItems, quizAnswers),
      essays,
      openAnswers: collectOpenAnswers(s, ["challenge", "argument", "quiz"]),
      reflectionNote: asString(s["reflectionNote"]) || asString(reflection?.note),
      reflectionLevel: reflection ? reflection.level : null,
    };
  });

  const completedActivities = activities.filter((a) => a.completed).length;

  return {
    pretest: {
      submitted: Boolean(state.quiz?.submitted),
      score: state.quiz?.score ?? 0,
      choices: pretestChoices,
      essays: pretestEssays,
      attitude: PRETEST_ATTITUDE.map((item) => ({ text: item.text, value: pretestExtra?.attitude?.[item.id] ?? null })),
    },
    posttest: {
      submitted: Boolean(posttestState.submitted),
      score: posttestState.score ?? 0,
      choices: posttestChoices,
      essays: posttestEssays,
      attitude,
      attitudeAverage,
    },
    activities,
    essays: [...pretestEssays, ...activities.flatMap((a) => a.essays), ...posttestEssays],
    completedActivities,
  };
}
