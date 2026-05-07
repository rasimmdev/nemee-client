export const INTEREST_OPTIONS = [
  "fashion",
  "beauty",
  "electronics",
  "home",
  "sports",
  "fitness",
  "food",
  "travel",
  "music",
  "art",
  "books",
  "gaming",
  "pets",
  "outdoors",
  "wellness",
] as const;

export type InterestId = (typeof INTEREST_OPTIONS)[number];

export const TOTAL_REGISTER_STEPS = 6;
