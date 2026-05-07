export const LANGUAGES = [
  { code: "en", label: "English", native: "English", flag: "🇬🇧" },
  { code: "it", label: "Italian", native: "Italiano", flag: "🇮🇹" },
  { code: "fr", label: "French", native: "Français", flag: "🇫🇷" },
  { code: "de", label: "German", native: "Deutsch", flag: "🇩🇪" },
  { code: "ru", label: "Russian", native: "Русский", flag: "🇷🇺" },
] as const;

export type AppLanguageCode = (typeof LANGUAGES)[number]["code"];
