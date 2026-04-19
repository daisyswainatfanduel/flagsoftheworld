/**
 * Normalize user input and canonical names for comparison (spec §6.3).
 * Order: trim → lowercase → strip diacritics → drop punctuation → collapse spaces.
 */
export function normalizeAnswer(input: string): string {
  let s = input.trim().toLowerCase();
  s = stripDiacritics(s);
  s = s.replace(/[^\p{L}\p{N}]+/gu, " ");
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

function stripDiacritics(s: string): string {
  return s.normalize("NFD").replace(/\p{M}/gu, "");
}
