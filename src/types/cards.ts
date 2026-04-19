export type PlaceType = "sovereign" | "territory" | "disputed";

export interface CardItem {
  id: string;
  nameEnglish: string;
  capital: string | null;
  flagImageUrl: string;
  type: PlaceType;
  region?: string;
  subregion?: string;
  aliases?: string[];
}
