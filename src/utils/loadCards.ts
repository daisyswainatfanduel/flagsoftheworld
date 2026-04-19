import type { CardItem } from "../types/cards";
import cardsJson from "../data/cards.json";

const PLACE_TYPES = new Set<CardItem["type"]>([
  "sovereign",
  "territory",
  "disputed",
]);

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null;
}

function isCardItem(x: unknown): x is CardItem {
  if (!isRecord(x)) return false;
  if (typeof x.id !== "string" || x.id.length === 0) return false;
  if (typeof x.nameEnglish !== "string" || x.nameEnglish.length === 0) {
    return false;
  }
  if (x.capital !== null && typeof x.capital !== "string") return false;
  if (typeof x.flagImageUrl !== "string" || x.flagImageUrl.length === 0) {
    return false;
  }
  if (typeof x.type !== "string" || !PLACE_TYPES.has(x.type as CardItem["type"])) {
    return false;
  }
  if ("region" in x && x.region !== undefined && typeof x.region !== "string") {
    return false;
  }
  if (
    "subregion" in x &&
    x.subregion !== undefined &&
    typeof x.subregion !== "string"
  ) {
    return false;
  }
  if ("aliases" in x && x.aliases !== undefined) {
    if (!Array.isArray(x.aliases)) return false;
    if (!x.aliases.every((a) => typeof a === "string")) return false;
  }
  return true;
}

/** Loads and validates the static card dataset. Throws if JSON is invalid. */
export function loadCards(): CardItem[] {
  if (!Array.isArray(cardsJson)) {
    throw new Error("cards.json must be an array");
  }
  const out: CardItem[] = [];
  for (let i = 0; i < cardsJson.length; i++) {
    const row = cardsJson[i];
    if (!isCardItem(row)) {
      throw new Error(`Invalid card at index ${i}`);
    }
    out.push(row);
  }
  return out;
}
