import { useCallback, useMemo, useState } from "react";
import type { CardItem } from "../types/cards";
import { gradeAnswer } from "../utils/grading";

export interface StudyAnswerRecord {
  cardId: string;
  answer: string;
  isCorrect: boolean;
}

function shuffleIds(ids: string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface UseStudySessionResult {
  currentCard: CardItem | null;
  /** 1-based index for display */
  cardNumber: number;
  totalCards: number;
  phase: "typing" | "review";
  submittedAnswer: string | null;
  isCorrect: boolean | null;
  answers: StudyAnswerRecord[];
  submitAnswer: (answer: string) => void;
  goToNextCard: () => void;
  isComplete: boolean;
}

export function useStudySession(deck: CardItem[]): UseStudySessionResult {
  const cardsById = useMemo(
    () => new Map(deck.map((c) => [c.id, c] as const)),
    [deck],
  );

  const [order] = useState(() => shuffleIds(deck.map((c) => c.id)));
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "review">("typing");
  const [submittedAnswer, setSubmittedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [answers, setAnswers] = useState<StudyAnswerRecord[]>([]);
  const [complete, setComplete] = useState(false);

  const currentCard =
    !complete && order.length > 0
      ? cardsById.get(order[index]) ?? null
      : null;

  const submitAnswer = useCallback(
    (raw: string) => {
      const answer = raw.trim();
      if (!answer || phase !== "typing" || complete || !currentCard) return;
      const ok = gradeAnswer(answer, currentCard);
      setSubmittedAnswer(answer);
      setIsCorrect(ok);
      setPhase("review");
      setAnswers((prev) => [
        ...prev,
        { cardId: currentCard.id, answer, isCorrect: ok },
      ]);
    },
    [phase, complete, currentCard],
  );

  const goToNextCard = useCallback(() => {
    if (phase !== "review" || complete) return;
    if (index >= order.length - 1) {
      setComplete(true);
      return;
    }
    setIndex((i) => i + 1);
    setPhase("typing");
    setSubmittedAnswer(null);
    setIsCorrect(null);
  }, [phase, complete, index, order.length]);

  const totalCards = order.length;
  const cardNumber = complete || totalCards === 0 ? totalCards : index + 1;

  return {
    currentCard,
    cardNumber,
    totalCards,
    phase,
    submittedAnswer,
    isCorrect,
    answers,
    submitAnswer,
    goToNextCard,
    isComplete: complete,
  };
}
