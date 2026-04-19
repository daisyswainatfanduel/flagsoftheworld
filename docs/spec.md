# Flashcards App Spec Brief: Learn the Flags of the World

## 1. Overview

Build a web application in **TypeScript using Vite + React** to help a single user learn the flags of the world through flashcards and typed-answer quizzes.

The app should focus on **flag recognition first**. Users see a flag, try to recall the country name, submit an answer, and then see whether they were correct. After submission, the app reveals the **country name** and **capital**. The app should also remember mistakes, allow users to retry only missed cards, and provide a more detailed statistics view.

This is a **v1 personal training project**, so the product should stay intentionally simple:

* no accounts
* no backend
* persistence via **local browser storage**
* no spaced repetition yet
* no accessibility scope beyond default sensible implementation
* quiz direction is always **flag first**

## 2. Product Goal

Help the user memorize:

* the **flag**
* the **English country/territory/disputed-state name**
* the **capital**, shown after answer submission

The core learning loop should be fast, clear, and a little ruthless in a useful way. No fluffy gamification required in v1.

## 3. Scope

### In Scope for v1

* Flashcard study mode with one flag shown at a time
* Typed answer input for country name
* Automated grading of typed answers
* Fuzzy matching for:

  * minor typos
  * punctuation differences
  * case differences
* Reveal answer state after submission:

  * correct/incorrect result
  * country name
  * capital
* Track incorrect cards
* “Redo missed cards” mode
* Statistics page with detailed progress metrics
* Local persistence using browser storage
* Dataset includes:

  * sovereign states
  * territories
  * disputed states
* Each entry labeled by classification:

  * `sovereign`
  * `territory`
  * `disputed`

### Out of Scope for v1

* Reversed study direction
* Capital-name grading
* Multiplayer/shared stats
* User accounts or cloud sync
* Spaced repetition scheduling
* Accessibility-specific backlog
* Native mobile app
* Audio, maps, hints, streak rewards, achievements

## 4. User Types

Only one practical user type exists in v1:

### Primary User

A single self-directed learner who wants to repeatedly practice world flags and identify weak spots over time.

## 5. Core User Stories

1. As a user, I want to see a flag and type the country name so I can test my recall.
2. As a user, I want the app to automatically tell me if I was correct so I do not have to self-score.
3. As a user, I want to see the country name and capital after answering so I can reinforce the right answer.
4. As a user, I want the app to remember cards I missed so I can focus on weak areas.
5. As a user, I want to redo only incorrect cards so I can study efficiently.
6. As a user, I want detailed statistics so I can measure progress and identify patterns.
7. As a user, I want progress saved locally so I do not lose my work between sessions.

## 6. Functional Requirements

## 6.1 Data Model Requirements

Each dataset entry must include at minimum:

```ts
type PlaceType = "sovereign" | "territory" | "disputed";

interface CardItem {
  id: string;
  nameEnglish: string;
  capital: string | null;
  flagImageUrl: string;
  type: PlaceType;
  region?: string;
  subregion?: string;
  aliases?: string[];
}
```

### Notes

* `id` should be stable across sessions.
* `nameEnglish` is the primary accepted answer.
* `aliases` may include acceptable alternates for disputed or commonly varied names.
* `capital` may be `null` where a capital is unavailable, disputed, or undefined in the source data.
* `type` is required to keep sovereign states, territories, and disputed states distinct.

## 6.2 Study Mode

### Behavior

* Show **one card at a time**
* Front of card displays:

  * flag image
  * optional progress indicator such as `Card 12 of 265`
* User types country name into an input field
* User submits answer via:

  * button click
  * Enter key

### After Submission

The card enters a revealed result state showing:

* whether answer was correct or incorrect
* correct country name
* capital
* classification label (`sovereign`, `territory`, `disputed`)
* next action button

### Rules

* User cannot submit an empty answer
* User cannot edit the submitted answer after grading without moving on
* After grading, the app records result and moves card state into “answered”

## 6.3 Grading Logic

### Accepted in v1

The app should mark an answer correct when it matches the country name after normalization and light fuzziness.

### Normalization Rules

Before comparison:

* trim whitespace
* collapse repeated internal spaces
* lowercase text
* remove punctuation
* normalize diacritics where reasonable
* compare against primary name and aliases

### Fuzzy Matching Rules

Allow:

* minor typos
* punctuation differences
* simple apostrophe/hyphen differences
* capitalization differences

Do not allow:

* substantially wrong country names
* wrong territory when sovereign state is expected
* wrong sovereign state when territory is expected
* capital names in place of country names

### Suggested v1 strategy

Use a deterministic scoring approach:

1. Normalize input and accepted answers
2. Exact match against primary name or aliases
3. If no exact match, compute similarity using a light edit-distance threshold
4. Accept only if within a conservative threshold

### Threshold Guidance

Suggested rule:

* short names: require exact or near-exact match
* medium names: allow edit distance of 1
* long names: allow edit distance of 2

This should stay strict enough to avoid “France” accidentally becoming “Finland with a hangover.”

## 6.4 Incorrect Card Tracking

The app must maintain:

* cards answered incorrectly in current session
* cumulative incorrect history across sessions
* last result per card

A card should be considered “missed” if:

* the submitted answer is graded incorrect

## 6.5 Redo Missed Cards Mode

The user should be able to start a study round using only missed cards.

### Requirements

* available from study completion screen and stats page
* uses current cumulative missed set, not only the immediately previous round
* if there are no missed cards, show empty state message

### Optional v1.1 Improvement

Allow:

* redo missed cards from last session only
* redo all-time missed cards
* redo never-correct cards

Not required in v1.

## 6.6 Stats Page

The statistics page should be more detailed than a toy dashboard.

### Required Metrics

* total cards in dataset
* total cards studied
* total answers submitted
* total correct answers
* total incorrect answers
* overall accuracy %
* number of unique cards seen
* number of cards ever answered correctly
* number of cards ever answered incorrectly
* cards currently in missed pool
* most-missed cards
* least-seen cards
* session count
* last study date
* average accuracy per session
* classification breakdown:

  * sovereign accuracy
  * territory accuracy
  * disputed accuracy

### Useful Views

* summary cards at top
* recent session history
* table of hardest cards
* progress by classification
* maybe a simple chart later, but not mandatory in v1

## 6.7 Session Tracking

A session begins when the user starts a study or redo flow.

A session ends when:

* all cards in the chosen deck are answered
* or the user exits and the session is abandoned

### Session data to store

```ts
interface StudySession {
  id: string;
  startedAt: string;
  endedAt?: string;
  mode: "all" | "redoMissed";
  totalCards: number;
  answered: number;
  correct: number;
  incorrect: number;
  cardResults: {
    cardId: string;
    answer: string;
    isCorrect: boolean;
    answeredAt: string;
  }[];
}
```

## 7. Screens and UX

## 7.1 Home Screen

Purpose: entry point

### Content

* app title
* start full study button
* redo missed cards button
* stats button
* optional dataset summary:

  * total sovereign states
  * total territories
  * total disputed states

## 7.2 Study Screen

Purpose: primary learning flow

### Content

* progress indicator
* classification label
* flag image
* answer input
* submit button

### After submission

* correctness result
* correct country name
* capital
* next card button

## 7.3 Session Complete Screen

Purpose: end-of-round summary

### Content

* cards completed
* correct / incorrect
* accuracy %
* buttons:

  * study all again
  * redo missed cards
  * go to stats

## 7.4 Stats Screen

Purpose: long-term progress review

### Content

* summary metrics
* recent session list
* hardest cards
* classification breakdown
* current missed pool count
* optional reset progress action with confirmation

## 8. Data Source Strategy

Use free APIs where practical, but do **not** bind the app too tightly to a live API at runtime if it can be avoided.

### Recommended approach

Use a build-time or one-time fetch process to create a normalized local dataset, then ship the app against that local JSON file.

### Why

Live public APIs are convenient but fragile:

* fields can change
* disputed/territory treatment can be inconsistent
* rate limiting or downtime can break the app
* quiz behavior should not depend on network availability

### Recommended source

REST Countries provides country information including flags and capital data, and exposes broad coverage of over 250 entries. ([restcountries.com][1])

### Important caveat

REST Countries is useful as a base dataset, but classification for `sovereign / territory / disputed` should be normalized in your own application dataset instead of trusting raw API semantics blindly. The source includes many non-sovereign entries and data fields such as `capital`, `flags`, and name variants, but your app should apply its own classification layer for consistency. ([restcountries.com][1])

### Recommendation

Create:

* `scripts/buildDataset.ts`
* fetch and normalize source data
* output `src/data/cards.json`

This keeps the frontend simple and stable.

## 9. Technical Architecture

## 9.1 Stack

* **Vite**
* **React**
* **TypeScript**
* **React Router** for page routing
* browser **localStorage** for persistence
* optional state management via React Context or a lightweight store

## 9.2 Suggested App Structure

```txt
src/
  components/
    FlagCard.tsx
    AnswerInput.tsx
    ResultPanel.tsx
    ProgressBar.tsx
    StatsSummary.tsx
    HardestCardsTable.tsx
  pages/
    HomePage.tsx
    StudyPage.tsx
    StatsPage.tsx
    SessionCompletePage.tsx
  data/
    cards.json
  hooks/
    useStudySession.ts
    useProgressStore.ts
  utils/
    grading.ts
    normalizeAnswer.ts
    storage.ts
    stats.ts
  types/
    cards.ts
    stats.ts
  App.tsx
  main.tsx
```

## 9.3 State Model

Suggested persistent state:

```ts
interface PersistentProgress {
  version: number;
  cardsById: Record<string, {
    seenCount: number;
    correctCount: number;
    incorrectCount: number;
    lastSeenAt?: string;
    lastCorrectAt?: string;
    lastIncorrectAt?: string;
    everCorrect: boolean;
    everIncorrect: boolean;
  }>;
  sessions: StudySession[];
}
```

### Derived state

Do not store everything redundantly. Compute when possible:

* accuracy %
* hardest cards
* missed pool
* least-seen cards
* classification accuracy

## 10. Local Storage Requirements

### Requirements

* Save progress after every graded answer
* Save completed and partial sessions
* Handle missing or corrupted local data safely
* Include schema version for migration support

### Example keys

```txt
flag-flashcards-progress
flag-flashcards-settings
```

### Failure handling

If local storage is invalid:

* reset to default structure
* avoid app crash
* optionally notify user that progress was reset

## 11. Sorting and Deck Logic

## 11.1 Full Study Deck

Includes all dataset entries.

### Default ordering

Shuffle cards at session start.

## 11.2 Redo Missed Deck

Includes cards with:

* `incorrectCount > correctCount`
  or
* last answer incorrect

For v1, pick **one rule and keep it simple**.

### Recommended v1 rule

A card is in the missed deck if its **last recorded answer was incorrect**.

Why this is better for v1:

* easy to explain
* easy to implement
* easy to verify
* aligns with “redo what I currently don’t know”

## 12. Validation and Edge Cases

The spec should explicitly handle the annoying gremlins:

### Dataset Edge Cases

* capital missing or undefined
* multiple capitals
* disputed capital claims
* territories with unfamiliar English naming
* alternate country names
* SVG or image loading failures

### UX Edge Cases

* user refreshes mid-session
* no missed cards available
* duplicate submit clicks
* empty input
* very long names
* fuzzy match accepts a wrong answer accidentally
* fuzzy match rejects a nearly correct answer frustratingly

### Recommended v1 simplification

For capitals:

* store one display capital string per entry
* if data source returns multiple capitals, normalize into one display string
* if unavailable, display `Capital: N/A`

## 13. Non-Functional Requirements

### Performance

* app should load quickly with bundled local data
* answer grading should be instant
* stats page should compute quickly on a few hundred entries

### Reliability

* app should work offline after initial load if dataset is bundled locally
* progress should survive browser refreshes and reopening

### Maintainability

* grading logic isolated in utility functions
* dataset normalization separated from UI
* persistent schema versioned

## 14. Analytics Events for Internal App Logic

No external analytics needed, but internal event shapes are still useful for structure and debugging.

Suggested event names:

* `session_started`
* `answer_submitted`
* `answer_graded`
* `card_revealed`
* `session_completed`
* `redo_missed_started`
* `stats_viewed`
* `progress_reset`

These do not need to be sent anywhere in v1. They can just shape your internal state updates cleanly.

## 15. Acceptance Criteria

## 15.1 Study Flow

* User can start a full study session from the home screen
* App displays one flag at a time
* User can type a country name and submit
* App automatically grades the answer
* App reveals correct country name and capital after submission
* App lets user continue to next card
* Session completes after all cards in deck are answered

## 15.2 Grading

* App accepts exact matches for the expected English name
* App accepts minor typo variations within configured threshold
* App ignores punctuation and case differences
* App rejects clearly incorrect country names

## 15.3 Persistence

* Progress remains after page refresh
* Progress remains after closing and reopening browser
* Missed cards are preserved in local storage
* Session history is preserved in local storage

## 15.4 Redo Missed

* User can start a session using only missed cards
* If no missed cards exist, app shows appropriate empty state
* Completing missed cards updates stats correctly

## 15.5 Stats

* Stats page shows cumulative totals
* Stats page shows correct vs incorrect counts
* Stats page shows accuracy %
* Stats page shows hardest cards
* Stats page shows classification-level breakdown
* Stats page updates after each completed session

## 16. Suggested Implementation Order

1. **Dataset normalization**

   * fetch free source data
   * create local JSON
   * assign `sovereign / territory / disputed`

2. **Basic routing and pages**

   * home
   * study
   * stats
   * complete

3. **Study loop**

   * show flag
   * type answer
   * grade
   * reveal result
   * next card

4. **Persistence**

   * local storage progress
   * session state

5. **Redo missed cards**

   * derive missed deck
   * launch filtered session

6. **Detailed stats**

   * cumulative metrics
   * hardest cards
   * classification breakdown

7. **Polish**

   * loading states
   * reset progress
   * better result messaging
   * edge-case cleanup

## 17. Open Decisions You Can Defer

These do not need to block v1:

* exact fuzzy threshold values
* whether aliases are hand-curated or source-derived
* whether disputed entities should be hidden by filter
* whether stats include charts
* whether partial sessions count equally with completed sessions
* whether missed pool is based on last answer or lifetime performance

## 18. Recommended v1 Summary

Build a **frontend-only React app** with:

* local bundled dataset
* flag-first study flow
* typed-answer grading
* answer reveal with capital
* local progress tracking
* redo missed cards
* detailed stats

The smartest scope cut here is this: **do not turn v1 into a geography platform**. Make one study loop excellent, stable, and inspectable. Everything else can arrive later with less drama.

If you want, I can turn this into a sharper **PRD-style Markdown spec** next, with tighter headings and less commentary so it looks ready to paste straight into Cursor.

[1]: https://restcountries.com/?utm_source=chatgpt.com "REST Countries - Get information about countries via a RESTful API"
