# 🧭 Flashcards App — Cursor To-Do List

## Phase 0: Project Setup (Do Not Skip, Future You Will Thank You)

### 0.1 Initialize Project

* [x] Create Vite + React + TypeScript project
* [x] Install dependencies:

  * react-router-dom
* [x] Set up folder structure:

  ```
  src/
    components/
    pages/
    hooks/
    utils/
    data/
    types/
  ```

### 0.2 Basic App Shell

* [x] Set up React Router with routes:

  * `/` → HomePage
  * `/study` → StudyPage
  * `/stats` → StatsPage
  * `/complete` → SessionCompletePage
* [x] Create placeholder pages for all routes

---

## Phase 1: Data Layer (Quietly the Most Important Part)

### 1.1 Define Types

* [x] Create `types/cards.ts`
* [x] Define:

  * `CardItem`
  * `PlaceType`
* [x] Create `types/stats.ts` for session + progress types

### 1.2 Dataset (Start Simple, Don’t Over-engineer Yet)

* [x] Create `src/data/cards.json`
* [x] Manually seed with ~10–20 entries first (for testing)
* [x] Include:

  * id
  * nameEnglish
  * capital
  * flagImageUrl
  * type (sovereign/territory/disputed)

⚠️ Do NOT integrate API yet. That’s a trap at this stage.

### 1.3 Data Loader

* [x] Create utility to load cards from JSON
* [x] Ensure typing works correctly across app

---

## Phase 2: Core Study Flow (The Beating Heart)

### 2.1 Study State Hook

* [x] Create `useStudySession.ts`
* [x] Responsibilities:

  * track current card index
  * store answers
  * track correct/incorrect
  * expose:

    * `currentCard`
    * `submitAnswer(answer)`
    * `goToNextCard()`
    * `isComplete`

---

### 2.2 Study Page UI (First Working Version)

* [x] Display:

  * flag image
  * text input
  * submit button
* [x] On submit:

  * store answer
  * temporarily mock correctness (true/false)

Do NOT build fancy UI yet. Ugly but working wins.

---

## Phase 3: Grading Engine (Where Subtle Bugs Love to Hide)

### 3.1 Normalization Utility

* [x] Create `utils/normalizeAnswer.ts`
* [x] Implement:

  * lowercase
  * trim
  * remove punctuation
  * collapse whitespace
  * basic diacritics normalization

---

### 3.2 Fuzzy Matching

* [x] Create `utils/grading.ts`
* [x] Implement:

  * exact match check
  * fallback to edit distance (Levenshtein)
* [x] Add logic:

  * short words: strict
  * longer words: allow small distance

⚠️ Keep this conservative. Over-forgiving grading will poison your learning.

---

### 3.3 Hook Up Grading

* [x] Replace mock grading with real logic
* [x] Compare against:

  * `nameEnglish`
  * optional `aliases`

---

## Phase 4: Result State + Flow

### 4.1 Result UI

* [x] After submission, show:

  * Correct / Incorrect
  * Correct country name
  * Capital
  * Type label

### 4.2 Navigation

* [x] Add “Next Card” button
* [x] Move to next card on click

### 4.3 Completion

* [x] When all cards answered:

  * redirect to `/complete`

---

## Phase 5: Persistence (Make It Stick)

### 5.1 Storage Utility

* [ ] Create `utils/storage.ts`
* [ ] Implement:

  * saveProgress()
  * loadProgress()
  * safe fallback if corrupted

---

### 5.2 Progress Model

* [ ] Implement:

  * per-card stats:

    * seenCount
    * correctCount
    * incorrectCount
    * lastSeenAt
    * lastCorrectAt
    * lastIncorrectAt

---

### 5.3 Save on Answer

* [ ] Persist after every submitted answer
* [ ] Persist session data

---

## Phase 6: Redo Missed Cards (High Leverage Feature)

### 6.1 Missed Logic

* [ ] Define rule:

  * last answer was incorrect

### 6.2 Deck Builder

* [ ] Create utility:

  * `getMissedCards(cards, progress)`

### 6.3 UI Integration

* [ ] Add button on Home:

  * “Redo Missed Cards”
* [ ] Route into StudyPage with filtered deck

---

## Phase 7: Stats Page (Where Insight Lives)

### 7.1 Stats Utility

* [ ] Create `utils/stats.ts`
* [ ] Compute:

  * total answers
  * correct / incorrect
  * accuracy %
  * cards seen
  * missed pool size

---

### 7.2 Hardest Cards

* [ ] Identify cards with:

  * highest incorrect count
  * lowest accuracy

---

### 7.3 Stats UI

* [ ] Display:

  * summary metrics
  * hardest cards list
  * classification breakdown:

    * sovereign accuracy
    * territory accuracy
    * disputed accuracy

---

### 7.4 Session History

* [ ] Show recent sessions:

  * date
  * accuracy
  * cards studied

---

## Phase 8: Session Completion Screen

* [ ] Show:

  * total cards
  * correct / incorrect
  * accuracy %
* [ ] Buttons:

  * study all again
  * redo missed
  * go to stats

---

## Phase 9: Polish (Resist Overdoing This)

### 9.1 UX Improvements

* [ ] Disable submit on empty input
* [ ] Allow Enter key submission
* [ ] Prevent double submit

### 9.2 Edge Cases

* [ ] Handle:

  * no missed cards
  * missing capital
  * broken flag image

### 9.3 Shuffle Cards

* [ ] Shuffle deck at session start

---

## Phase 10: Real Dataset Integration (Only After Everything Works)

### 10.1 Fetch Data

* [ ] Write script:

  * `scripts/buildDataset.ts`
* [ ] Fetch from REST Countries

### 10.2 Normalize Data

* [ ] Map to your `CardItem` format
* [ ] Add:

  * type classification manually or via rules

### 10.3 Replace Local JSON

* [ ] Swap test dataset with full dataset

---

# ⚠️ Strategic Warnings (Read This Like a Postmortem From the Future)

### 1. Don’t overbuild fuzzy matching

You are not building Google Search. If it's too lenient, you will train yourself incorrectly.

### 2. Don’t start with API integration

That’s a productivity black hole dressed as progress.

### 3. Don’t overcomplicate state

You don’t need Redux. If you feel tempted, step away from the keyboard slowly.

### 4. Keep the loop sacred

Flag → Answer → Feedback → Next
If this loop is fast and clean, the app works. If it’s clunky, nothing else matters.
