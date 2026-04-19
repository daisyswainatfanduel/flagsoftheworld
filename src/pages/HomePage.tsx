import { Link } from "react-router-dom";
import { loadCards } from "../utils/loadCards";

export default function HomePage() {
  const count = loadCards().length;

  return (
    <section>
      <h1>Flag Flashcards</h1>
      <p>Home (placeholder)</p>
      <p>Dataset: {count} cards</p>
      <nav aria-label="Main">
        <ul>
          <li>
            <Link to="/study">Study</Link>
          </li>
          <li>
            <Link to="/stats">Stats</Link>
          </li>
          <li>
            <Link to="/complete">Session complete</Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}
