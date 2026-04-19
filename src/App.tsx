import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SessionCompletePage from "./pages/SessionCompletePage";
import StatsPage from "./pages/StatsPage";
import StudyPage from "./pages/StudyPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="app-header">
          <nav className="app-nav" aria-label="Primary">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/study">Study</NavLink>
            <NavLink to="/stats">Stats</NavLink>
            <NavLink to="/complete">Complete</NavLink>
          </nav>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/study" element={<StudyPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/complete" element={<SessionCompletePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
