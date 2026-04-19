/** One graded answer within a study session. */
export interface SessionCardResult {
  cardId: string;
  answer: string;
  isCorrect: boolean;
  answeredAt: string;
}

/** A completed or in-progress study round (spec §6.7). */
export interface StudySession {
  id: string;
  startedAt: string;
  endedAt?: string;
  mode: "all" | "redoMissed";
  totalCards: number;
  answered: number;
  correct: number;
  incorrect: number;
  cardResults: SessionCardResult[];
}

/** Per-card cumulative stats stored in local persistence (spec §9.3). */
export interface CardProgress {
  seenCount: number;
  correctCount: number;
  incorrectCount: number;
  lastSeenAt?: string;
  lastCorrectAt?: string;
  lastIncorrectAt?: string;
  everCorrect: boolean;
  everIncorrect: boolean;
}

/** Root object saved to localStorage (spec §9.3). */
export interface PersistentProgress {
  version: number;
  cardsById: Record<string, CardProgress>;
  sessions: StudySession[];
}
