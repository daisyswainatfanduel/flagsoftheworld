import type { CardItem } from "../types/cards";
import { normalizeAnswer } from "./normalizeAnswer";

/** Maximum Levenshtein distance allowed from normalized length (spec §6.3). */
function maxDistanceForLength(len: number): number {
  if (len <= 4) return 0;
  if (len <= 10) return 1;
  return 2;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const prev = new Array<number>(n + 1);
  const cur = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    const aChar = a[i - 1];
    for (let j = 1; j <= n; j++) {
      const cost = aChar === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + cost,
      );
    }
    for (let j = 0; j <= n; j++) prev[j] = cur[j];
  }
  return prev[n];
}

/**
 * Returns true if the typed answer matches the card’s primary name or an alias
 * after normalization and conservative fuzzy matching.
 */
export function gradeAnswer(userInput: string, card: CardItem): boolean {
  const normalized = normalizeAnswer(userInput);
  if (!normalized) return false;

  const candidates = [card.nameEnglish, ...(card.aliases ?? [])];
  for (const raw of candidates) {
    const target = normalizeAnswer(raw);
    if (!target) continue;
    const dist = levenshtein(normalized, target);
    const span = Math.max(normalized.length, target.length);
    if (dist <= maxDistanceForLength(span)) return true;
  }
  return false;
}
