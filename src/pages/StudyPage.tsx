import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useStudySession } from "../hooks/useStudySession";
import type { SessionCompleteLocationState } from "../types/session";
import { loadCards } from "../utils/loadCards";

const TYPE_LABEL: Record<string, string> = {
  sovereign: "Sovereign state",
  territory: "Territory",
  disputed: "Disputed",
};

export default function StudyPage() {
  const deck = loadCards();
  const {
    currentCard,
    cardNumber,
    totalCards,
    phase,
    submittedAnswer,
    isCorrect,
    answers,
    submitAnswer,
    goToNextCard,
    isComplete,
  } = useStudySession(deck);

  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    setDraft("");
  }, [currentCard?.id]);

  useEffect(() => {
    if (phase === "typing" && !isComplete) {
      inputRef.current?.focus();
    }
  }, [phase, isComplete, currentCard?.id]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (phase !== "typing" || isComplete) return;
    const trimmed = draft.trim();
    if (!trimmed) return;
    submitAnswer(trimmed);
  }

  if (totalCards === 0) {
    return (
      <section>
        <h1>Study</h1>
        <p>No cards in the dataset.</p>
        <p>
          <Link to="/">Back to home</Link>
        </p>
      </section>
    );
  }

  if (isComplete) {
    const correct = answers.filter((a) => a.isCorrect).length;
    const incorrect = answers.length - correct;
    const summary: SessionCompleteLocationState = {
      totalCards,
      correct,
      incorrect,
    };
    return <Navigate to="/complete" replace state={summary} />;
  }

  if (!currentCard) {
    return null;
  }

  const showResult = phase === "review";
  const inputValue = showResult ? (submittedAnswer ?? "") : draft;

  return (
    <section>
      <h1>Study</h1>
      <p>
        Card {cardNumber} of {totalCards}
      </p>
      <p style={{ marginBottom: "0.5rem" }}>
        <span
          style={{
            display: "inline-block",
            padding: "0.15rem 0.5rem",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "0.9rem",
          }}
        >
          {TYPE_LABEL[currentCard.type] ?? currentCard.type}
        </span>
      </p>

      <div style={{ marginBottom: "1rem" }}>
        <img
          src={currentCard.flagImageUrl}
          alt=""
          width={320}
          height={213}
          style={{ maxWidth: "100%", height: "auto", display: "block" }}
        />
      </div>

      <form onSubmit={onSubmit}>
        <label htmlFor={inputId}>Country or territory name</label>
        <div style={{ marginTop: "0.35rem" }}>
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            autoComplete="off"
            value={inputValue}
            onChange={(e) => {
              if (!showResult) setDraft(e.target.value);
            }}
            readOnly={showResult}
            aria-invalid={showResult ? !isCorrect : undefined}
          />
        </div>
        <div style={{ marginTop: "0.75rem" }}>
          {!showResult ? (
            <button type="submit">Submit</button>
          ) : (
            <button type="button" onClick={() => goToNextCard()}>
              Next card
            </button>
          )}
        </div>
      </form>

      {showResult && (
        <div
          style={{ marginTop: "1.25rem" }}
          role="status"
          aria-live="polite"
        >
          <p>
            <strong>{isCorrect ? "Correct" : "Incorrect"}</strong>
          </p>
          <p>Correct answer: {currentCard.nameEnglish}</p>
          <p>Capital: {currentCard.capital ?? "—"}</p>
          <p>Type: {TYPE_LABEL[currentCard.type] ?? currentCard.type}</p>
        </div>
      )}

      <p style={{ marginTop: "1.5rem" }}>
        <Link to="/">Back to home</Link>
      </p>
    </section>
  );
}
