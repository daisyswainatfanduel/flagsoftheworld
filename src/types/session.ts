/** Passed via React Router location state after finishing a study round. */
export interface SessionCompleteLocationState {
  totalCards: number;
  correct: number;
  incorrect: number;
}
