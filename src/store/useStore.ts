/**
 * Global app state. Persists to localStorage via `zustand/middleware/persist`.
 * The persisted slice intentionally excludes ephemeral routing state.
 */

import { create } from "zustand";
import { persist, createJSONStorage, type PersistStorage } from "zustand/middleware";
import { QUESTIONS } from "@/lib/questions";
import { shuffle, weightedSample } from "@/lib/utils";
import type {
  AnswerRecord,
  BestScore,
  PerQuestionStat,
  QuizMode,
  QuizSession,
} from "@/lib/types";
import { type Block } from "@/lib/types";

export type Route =
  | { name: "home" }
  | { name: "quiz" }
  | { name: "results" }
  | { name: "flashcards" }
  | { name: "settings" }
  | { name: "search" }
  | { name: "block-picker" };

export type Theme = "light" | "dark";

type Settings = {
  examMode: boolean;
  shuffleOptions: boolean;
};

type Store = {
  // routing (not persisted)
  route: Route;
  navigate: (r: Route) => void;

  // theme
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;

  // settings
  settings: Settings;
  setExamMode: (b: boolean) => void;
  setShuffleOptions: (b: boolean) => void;

  // per-question stats
  stats: Record<number, PerQuestionStat>;
  wrongIds: number[]; // most recent first
  bestScores: BestScore[];

  // current quiz session (ephemeral but kept across home<->results navs)
  session: QuizSession | null;

  startQuiz: (mode: QuizMode) => void;
  answerCurrent: (index: number, selected: string) => void;
  resetSession: () => void;
  retakeMistakes: () => void;
  retakeSame: () => void;

  // bulk
  resetProgress: () => void;
};

/**
 * Safe storage wrapper - never throws if localStorage is unavailable
 * (private browsing, blocked storage, server-rendering, …).
 */
const safeStorage: PersistStorage<unknown> = (() => {
  const fallback = new Map<string, string>();
  return createJSONStorage(() => ({
    getItem: (key: string) => {
      try {
        return window.localStorage.getItem(key) ?? fallback.get(key) ?? null;
      } catch {
        return fallback.get(key) ?? null;
      }
    },
    setItem: (key: string, value: string) => {
      try {
        window.localStorage.setItem(key, value);
      } catch {
        fallback.set(key, value);
      }
    },
    removeItem: (key: string) => {
      try {
        window.localStorage.removeItem(key);
      } catch {
        fallback.delete(key);
      }
    },
  })) as PersistStorage<unknown>;
})();

const DEFAULT_STATS: PerQuestionStat = {
  timesSeen: 0,
  timesCorrect: 0,
  lastSeenAt: null,
};

/**
 * Spaced-repetition weight. Higher = appear more often.
 * - Never-seen questions get a small boost (1.5).
 * - Recent wrong answers get the biggest boost.
 * - Mastered (high accuracy + lots of practice) gets damped.
 */
function weightFor(stat: PerQuestionStat | undefined): number {
  if (!stat || stat.timesSeen === 0) return 1.5;
  const accuracy = stat.timesCorrect / stat.timesSeen;
  const incorrectness = 1 - accuracy;
  const recencyBoost =
    stat.lastSeenAt && Date.now() - stat.lastSeenAt < 1000 * 60 * 60 * 24
      ? 0.4
      : 0;
  return 0.6 + incorrectness * 1.6 + recencyBoost;
}

function modeLabel(mode: QuizMode): string {
  switch (mode.kind) {
    case "full":
      return "Full test (189)";
    case "blocks":
      return `Blocks: ${mode.blocks.length}`;
    case "quick":
      return `Quick test (${mode.size})`;
    case "mistakes":
      return "Review mistakes";
  }
}

function buildOrder(mode: QuizMode, stats: Record<number, PerQuestionStat>, wrongIds: number[]): number[] {
  let pool = QUESTIONS;
  if (mode.kind === "blocks") {
    const allow = new Set<Block>(mode.blocks);
    pool = pool.filter((q) => allow.has(q.block));
  } else if (mode.kind === "mistakes") {
    const allow = new Set<number>(wrongIds);
    pool = pool.filter((q) => allow.has(q.id));
  }
  if (pool.length === 0) return [];

  if (mode.kind === "quick") {
    const n = Math.min(mode.size, pool.length);
    const sampled = weightedSample(pool, n, (q) => weightFor(stats[q.id]));
    return shuffle(sampled).map((q) => q.id);
  }
  return shuffle(pool).map((q) => q.id);
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      route: { name: "home" },
      navigate: (r) => set({ route: r }),

      theme:
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

      settings: { examMode: false, shuffleOptions: true },
      setExamMode: (b) =>
        set((s) => ({ settings: { ...s.settings, examMode: b } })),
      setShuffleOptions: (b) =>
        set((s) => ({ settings: { ...s.settings, shuffleOptions: b } })),

      stats: {},
      wrongIds: [],
      bestScores: [],
      session: null,

      startQuiz: (mode) => {
        const { stats, wrongIds, settings } = get();
        const order = buildOrder(mode, stats, wrongIds);
        if (order.length === 0) {
          // Don't navigate to an empty quiz; bounce to home with a no-op session.
          set({ session: null, route: { name: "home" } });
          return;
        }
        set({
          session: {
            order,
            answers: order.map(() => null),
            mode,
            examMode: settings.examMode,
            startedAt: Date.now(),
          },
          route: { name: "quiz" },
        });
      },

      answerCurrent: (index, selected) => {
        const { session, stats, wrongIds, bestScores } = get();
        if (!session) return;
        const qId = session.order[index];
        const question = QUESTIONS.find((q) => q.id === qId);
        if (!question) return;
        const isCorrect = selected === question.answer;

        const nextStat: PerQuestionStat = {
          timesSeen: (stats[qId]?.timesSeen ?? 0) + 1,
          timesCorrect: (stats[qId]?.timesCorrect ?? 0) + (isCorrect ? 1 : 0),
          lastSeenAt: Date.now(),
        };

        // Maintain wrongIds set (most recent first, unique).
        let nextWrong = wrongIds.filter((id) => id !== qId);
        if (!isCorrect) nextWrong = [qId, ...nextWrong];

        const record: AnswerRecord = {
          questionId: qId,
          selected,
          correct: question.answer,
          isCorrect,
        };

        const nextAnswers = session.answers.slice();
        nextAnswers[index] = record;
        const allDone = nextAnswers.every((a) => a !== null);

        let nextBest = bestScores;
        if (allDone) {
          const correctCount = nextAnswers.filter(
            (a) => a && a.isCorrect,
          ).length;
          nextBest = updateBest(bestScores, {
            modeLabel: modeLabel(session.mode),
            total: nextAnswers.length,
            correct: correctCount,
            at: Date.now(),
          });
        }

        set({
          stats: { ...stats, [qId]: nextStat },
          wrongIds: nextWrong,
          session: { ...session, answers: nextAnswers },
          bestScores: nextBest,
        });
      },

      resetSession: () => set({ session: null }),

      retakeSame: () => {
        const { session, settings } = get();
        if (!session) return;
        set({
          session: {
            ...session,
            answers: session.order.map(() => null),
            startedAt: Date.now(),
            examMode: settings.examMode,
          },
          route: { name: "quiz" },
        });
      },

      retakeMistakes: () => {
        const { session } = get();
        if (!session) return;
        const wrongInThisSession = session.answers
          .filter((a): a is AnswerRecord => !!a && !a.isCorrect)
          .map((a) => a.questionId);
        if (wrongInThisSession.length === 0) return;
        const order = shuffle(wrongInThisSession);
        set({
          session: {
            order,
            answers: order.map(() => null),
            mode: { kind: "mistakes" },
            examMode: session.examMode,
            startedAt: Date.now(),
          },
          route: { name: "quiz" },
        });
      },

      resetProgress: () =>
        set({
          stats: {},
          wrongIds: [],
          bestScores: [],
          session: null,
        }),
    }),
    {
      name: "psych-trainer-v1",
      storage: safeStorage as PersistStorage<Partial<Store>>,
      // Only persist a curated slice - never the in-flight session/route.
      partialize: (s) => ({
        theme: s.theme,
        settings: s.settings,
        stats: s.stats,
        wrongIds: s.wrongIds,
        bestScores: s.bestScores,
      }),
      // Defensive merge: keep new fields' defaults if old persisted blobs
      // are missing them after a schema change.
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<Store>;
        return {
          ...current,
          ...p,
          settings: { ...current.settings, ...(p.settings ?? {}) },
          stats: { ...(p.stats ?? {}) },
          wrongIds: Array.isArray(p.wrongIds) ? p.wrongIds : [],
          bestScores: Array.isArray(p.bestScores) ? p.bestScores : [],
        };
      },
      version: 1,
    },
  ),
);

function updateBest(list: BestScore[], next: BestScore): BestScore[] {
  const existing = list.find((b) => b.modeLabel === next.modeLabel);
  const nextPct = next.correct / next.total;
  if (!existing) return [next, ...list].slice(0, 12);
  const existingPct = existing.correct / existing.total;
  if (nextPct > existingPct) {
    return [next, ...list.filter((b) => b.modeLabel !== next.modeLabel)].slice(0, 12);
  }
  return list;
}

export { DEFAULT_STATS };
