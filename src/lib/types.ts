/**
 * Core type definitions.
 *
 * Edit `questions.ts` to add/change content — keep `id` stable so persisted
 * stats keep tracking the same question across releases.
 */

export const BLOCKS = [
  "History & Fundamentals",
  "Approaches & Perspectives",
  "Freud & Psychoanalysis",
  "Personality Theories",
  "Motivation",
  "Emotions & EI",
  "Self-Regulation",
  "Conflict",
  "Drama Triangle & Transactional Analysis",
  "Communication",
] as const;

export type Block = (typeof BLOCKS)[number];

export type Question = {
  id: number;
  block: Block;
  question: string;
  answer: string;
  /** Three plausible same-topic wrong answers. */
  distractors: [string, string, string];
};

export type QuizMode =
  | { kind: "full" }
  | { kind: "blocks"; blocks: Block[] }
  | { kind: "quick"; size: 10 | 20 | 50 }
  | { kind: "mistakes" };

export type AnswerRecord = {
  questionId: number;
  selected: string;
  correct: string;
  isCorrect: boolean;
};

export type QuizSession = {
  /** Question IDs in display order */
  order: number[];
  /** Answers indexed by position in `order` */
  answers: (AnswerRecord | null)[];
  mode: QuizMode;
  examMode: boolean;
  startedAt: number;
};

export type PerQuestionStat = {
  timesSeen: number;
  timesCorrect: number;
  /** Unix ms of last attempt — used for spaced-repetition weighting. */
  lastSeenAt: number | null;
};

export type BestScore = {
  modeLabel: string;
  total: number;
  correct: number;
  at: number;
};
