import { Link, useLocation } from "react-router-dom";
import type { SessionCompleteLocationState } from "../types/session";

export default function SessionCompletePage() {
  const { state } = useLocation();
  const data = state as SessionCompleteLocationState | null | undefined;

  const valid =
    data &&
    typeof data.totalCards === "number" &&
    typeof data.correct === "number" &&
    typeof data.incorrect === "number" &&
    data.totalCards >= 0 &&
    data.correct >= 0 &&
    data.incorrect >= 0 &&
    data.correct + data.incorrect === data.totalCards;

  if (!valid) {
    return (
      <section>
        <h1>Session complete</h1>
        <p>No session summary found. Start a round from the home screen.</p>
        <p>
          <Link to="/">Home</Link>
        </p>
      </section>
    );
  }

  const { totalCards, correct, incorrect } = data;
  const accuracyPct =
    totalCards === 0 ? 0 : Math.round((correct / totalCards) * 100);

  return (
    <section>
      <h1>Session complete</h1>
      <p>Cards completed: {totalCards}</p>
      <p>
        Correct: {correct} · Incorrect: {incorrect}
      </p>
      <p>Accuracy: {accuracyPct}%</p>
      <nav
        style={{ marginTop: "1.25rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}
        aria-label="Session actions"
      >
        <Link to="/study">Study all cards again</Link>
        <Link to="/">Redo missed cards</Link>
        <Link to="/stats">Go to stats</Link>
      </nav>
      <p style={{ marginTop: "1.5rem" }}>
        <Link to="/">Back to home</Link>
      </p>
    </section>
  );
}
