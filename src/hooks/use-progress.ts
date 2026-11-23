import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ARTICLES,
  BADGES,
  LEARNING_UNITS,
  QUESTIONS,
  QUIZ,
  type Stance,
} from "@/data/energize";
import { useAuth } from "@/hooks/use-auth";
import { progressStorageKey } from "@/lib/progress-storage";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export { progressStorageKey, clearLocalProgressCache } from "@/lib/progress-storage";

export type Answer = { text: string; saved: boolean; stance?: Stance | null };
export type Reflection = { level: number; note: string };
export type Decision = { stance: Stance | null; claim: string; evidence: string; reason: string };

export type ProgressState = {
  schemaVersion: 4;
  videoWatched: boolean;
  readArticles: Record<string, boolean>;
  answers: Record<string, Answer>;
  /** taskId global, mis. "kp-2:match" */
  tasks: Record<string, boolean>;
  reflections: Record<string, Reflection>;
  decision: Decision;
  quiz: { answers: Record<string, number>; submitted: boolean; score: number };
  history: { at: number; label: string }[];
  /** Jawaban lengkap setiap kegiatan, disimpan bersama progres akun. */
  activityStates: Record<string, unknown>;
  /** Waktu perubahan terakhir; dipakai untuk sinkronisasi antar perangkat. */
  updatedAt?: number;
};

export const initialState: ProgressState = {
  schemaVersion: 4,
  videoWatched: false,
  readArticles: {},
  answers: {},
  tasks: {},
  reflections: {},
  decision: { stance: null, claim: "", evidence: "", reason: "" },
  quiz: { answers: {}, submitted: false, score: 0 },
  history: [],
  activityStates: {},
};

function read(userId: string | null): ProgressState {
  if (typeof window === "undefined" || !userId) return initialState;
  try {
    const raw = window.localStorage.getItem(progressStorageKey(userId));
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    if (parsed.schemaVersion !== initialState.schemaVersion) return initialState;
    return { ...initialState, ...parsed };
  } catch {
    return initialState;
  }
}

function useProgressValue() {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const userIdRef = useRef<string | null>(userId);
  userIdRef.current = userId;

  const [state, setState] = useState<ProgressState>(initialState);
  const [hydrated, setHydrated] = useState(false);
  const saveTimer = useRef<number | null>(null);

  /** Simpan ke database (debounce singkat) agar progres cepat tersedia di perangkat lain. */
  const scheduleRemoteSave = useCallback((id: string, next: ProgressState) => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      const save = async () => {
        for (let attempt = 0; attempt < 3; attempt += 1) {
          const { error } = await supabase
            .from("user_progress")
            .upsert({ user_id: id, state: JSON.parse(JSON.stringify(next)) });
          if (!error) return;
          if (userIdRef.current !== id) return;
          if (attempt < 2) await new Promise((resolve) => window.setTimeout(resolve, 1000 * (attempt + 1)));
        }
        toast.error("Jawaban belum tersinkron ke akun guru.", {
          id: "progress-sync-error",
          description: "Jawaban tetap tersimpan di perangkat ini. Periksa koneksi, lalu muat ulang halaman untuk mencoba lagi.",
        });
      };
      void save();
    }, 250);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setHydrated(false);
    const local = read(userId);
    setState(local);

    if (!userId) {
      setHydrated(true);
      return () => {
        cancelled = true;
      };
    }

    void supabase
      .from("user_progress")
      .select("state")
      .eq("user_id", userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          toast.error("Progres belum berhasil dimuat dari akun Anda.", { id: "progress-load-error", description: "Periksa koneksi sebelum melanjutkan pengerjaan." });
          return;
        }
        const candidate = (data?.state ?? null) as Partial<ProgressState> | null;
        const remote = candidate?.schemaVersion === initialState.schemaVersion
          ? ({ ...initialState, ...candidate } as ProgressState)
          : null;
        if (remote && (remote.updatedAt ?? 0) >= (local.updatedAt ?? 0)) {
          const merged = { ...initialState, ...remote };
          setState(merged);
          try {
            window.localStorage.setItem(progressStorageKey(userId), JSON.stringify(merged));
          } catch {
            /* penyimpanan lokal tidak tersedia */
          }
        } else if ((local.updatedAt ?? 0) > 0) {
          scheduleRemoteSave(userId, local);
        }
      })
      .then(() => {
        if (!cancelled) setHydrated(true);
      });

    return () => {
      cancelled = true;
    };
  }, [userId, scheduleRemoteSave]);

  useEffect(() => {
    if (!userId) return;
    const channel = supabase
      .channel(`progress:${userId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "user_progress", filter: `user_id=eq.${userId}` },
        (payload) => {
          const candidate = (payload.new as { state?: Partial<ProgressState> } | null)?.state;
          if (candidate?.schemaVersion !== initialState.schemaVersion) return;
          setState((current) => {
            if ((candidate.updatedAt ?? 0) <= (current.updatedAt ?? 0)) return current;
            const next = { ...initialState, ...candidate } as ProgressState;
            try {
              window.localStorage.setItem(progressStorageKey(userId), JSON.stringify(next));
            } catch {
              /* penyimpanan lokal tidak tersedia */
            }
            return next;
          });
        },
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [userId]);

  const update = useCallback(
    (updater: (prev: ProgressState) => ProgressState, historyLabel?: string) => {
      setState((prev) => {
        let next = updater(prev);
        if (historyLabel) {
          next = {
            ...next,
            history: [{ at: Date.now(), label: historyLabel }, ...next.history].slice(0, 30),
          };
        }
        next = { ...next, updatedAt: Date.now() };
        const id = userIdRef.current;
        if (!id) return prev;
        try {
          window.localStorage.setItem(progressStorageKey(id), JSON.stringify(next));
        } catch {
          /* penyimpanan lokal tidak tersedia */
        }
        scheduleRemoteSave(id, next);
        return next;
      });
    },
    [scheduleRemoteSave],
  );


  const setVideoWatched = useCallback(
    (value: boolean) =>
      update(
        (p) => ({ ...p, videoWatched: value }),
        value ? "Menonton video pengantar" : undefined,
      ),
    [update],
  );

  const setArticleRead = useCallback(
    (id: string, value: boolean) =>
      update(
        (p) => ({ ...p, readArticles: { ...p.readArticles, [id]: value } }),
        value ? "Menandai satu artikel sudah dibaca" : undefined,
      ),
    [update],
  );

  const setAnswer = useCallback(
    (id: string, patch: Partial<Answer>) =>
      update((p) => ({
        ...p,
        answers: {
          ...p.answers,
          [id]: {
            ...({ text: "", saved: false, stance: null } as Answer),
            ...p.answers[id],
            ...patch,
          },
        },
      })),
    [update],
  );

  const setTask = useCallback(
    (unitId: string, task: string, value: boolean, label?: string) =>
      update(
        (p) => ({ ...p, tasks: { ...p.tasks, [`${unitId}:${task}`]: value } }),
        value ? label : undefined,
      ),
    [update],
  );

  const setReflection = useCallback(
    (unitId: string, reflection: Reflection) =>
      update(
        (p) => ({ ...p, reflections: { ...p.reflections, [unitId]: reflection } }),
        "Mengisi refleksi kegiatan pembelajaran",
      ),
    [update],
  );

  const setDecision = useCallback(
    (patch: Partial<Decision>) =>
      update((p) => ({ ...p, decision: { ...p.decision, ...patch } })),
    [update],
  );

  const setActivityState = useCallback(
    <T,>(activityId: string, updater: (previous: T | undefined) => T) =>
      update((p) => ({
        ...p,
        activityStates: {
          ...p.activityStates,
          [activityId]: updater(p.activityStates[activityId] as T | undefined),
        },
      })),
    [update],
  );

  const setQuizAnswer = useCallback(
    (id: string, option: number) =>
      update((p) => ({
        ...p,
        quiz: { ...p.quiz, answers: { ...p.quiz.answers, [id]: option } },
      })),
    [update],
  );

  const submitQuiz = useCallback(() => {
    let score = 0;
    update((p) => {
      const correct = QUIZ.filter((q) => p.quiz.answers[q.id] === q.correct).length;
      score = Math.round((correct / QUIZ.length) * 100);
      return { ...p, quiz: { ...p.quiz, submitted: true, score } };
    }, "Menyelesaikan evaluasi akhir");
    return score;
  }, [update]);

  const resetQuiz = useCallback(
    () => update((p) => ({ ...p, quiz: { answers: {}, submitted: false, score: 0 } })),
    [update],
  );

  const reset = useCallback(() => update(() => initialState), [update]);

  const derived = useMemo(() => {
    const answeredCount = QUESTIONS.filter((q) => state.answers[q.id]?.saved).length;
    const readCount = ARTICLES.filter((a) => state.readArticles[a.id]).length;

    const isTaskDone = (unitId: string, task: string) => {
      if (unitId === "kp-1") {
        if (task === "video") return state.videoWatched;
        if (task === "artikel") return readCount === ARTICLES.length;
        if (task === "pemantik") return answeredCount === QUESTIONS.length;
      }
      return Boolean(state.tasks[`${unitId}:${task}`]);
    };

    const units = LEARNING_UNITS.map((unit) => {
      const doneTasks = unit.tasks.filter((t) => isTaskDone(unit.id, t)).length;
      const reflected = Boolean(state.reflections[unit.id]);
      const completed = doneTasks === unit.tasks.length && reflected;
      const totalSteps = unit.tasks.length + 1;
      return {
        unit,
        doneTasks,
        reflected,
        completed,
        percent: Math.round(((doneTasks + (reflected ? 1 : 0)) / totalSteps) * 100),
      };
    });

    const completedUnits = units.filter((u) => u.completed).length;
    const percent = Math.round((completedUnits / LEARNING_UNITS.length) * 100);
    const currentUnit = units.find((u) => !u.completed)?.unit ?? LEARNING_UNITS[LEARNING_UNITS.length - 1];
    const nextUnit =
      units.find((u) => !u.completed && u.unit.id !== currentUnit.id)?.unit ??
      LEARNING_UNITS[LEARNING_UNITS.length - 1];

    const reflectionValues = Object.values(state.reflections).map((r) => r.level);
    const avgReflection = reflectionValues.length
      ? reflectionValues.reduce((a, b) => a + b, 0) / reflectionValues.length
      : 0;

    // Semua skor mulai dari 0 untuk akun baru dan hanya naik
    // setelah kegiatan/asesmen benar-benar diselesaikan.
    const literacy = {
      pengetahuan: Math.min(
        100,
        Math.round(percent * 0.6 + (state.quiz.submitted ? state.quiz.score * 0.4 : 0)),
      ),
      sikap: Math.min(
        100,
        Math.round(percent * 0.6 + (avgReflection / 5) * 40),
      ),
      keterampilan: Math.min(
        100,
        Math.round(
          percent * 0.6 +
            (answeredCount / QUESTIONS.length) * 20 +
            (units[4].completed ? 20 : 0),
        ),
      ),
    };


    const badgeState: Record<string, boolean> = {
      b1: units[0].completed,
      b2: readCount === ARTICLES.length,
      b3: units[1].completed && units[2].completed,
      b4: units[3].completed,
      b5: units[4].completed,
      b6: state.quiz.submitted && state.quiz.score >= 80,
      b7: completedUnits === LEARNING_UNITS.length,
    };
    const badges = BADGES.map((b) => ({ ...b, unlocked: Boolean(badgeState[b.id]) }));

    return {
      answeredCount,
      readCount,
      isTaskDone,
      units,
      completedUnits,
      percent,
      currentUnit,
      nextUnit,
      literacy,
      badges,
    };
  }, [state]);

  return {
    state,
    hydrated,
    setVideoWatched,
    setArticleRead,
    setAnswer,
    setTask,
    setReflection,
    setDecision,
    setActivityState,
    setQuizAnswer,
    submitQuiz,
    resetQuiz,
    reset,
    ...derived,
  };
}

export type ProgressApi = ReturnType<typeof useProgressValue>;

const ProgressContext = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const value = useProgressValue();
  return createElement(ProgressContext.Provider, { value }, children);
}

export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress harus digunakan di dalam ProgressProvider");
  return ctx;
}
