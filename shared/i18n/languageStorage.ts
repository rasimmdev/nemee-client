import { LANGUAGES } from "@/shared/constants/languages";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { LanguageDetectorAsyncModule } from "i18next";

export const APP_LANGUAGE_STORAGE_KEY = "@nemee/app-language";

const supported = new Set<string>(LANGUAGES.map((l) => l.code));

function normalize(code: string | null | undefined): string | null {
  const base = code?.split("-")[0]?.toLowerCase();
  if (!base || !supported.has(base)) return null;
  return base;
}

export async function readStoredLanguageCode(): Promise<string | null> {
  try {
    const raw = await AsyncStorage.getItem(APP_LANGUAGE_STORAGE_KEY);
    return normalize(raw);
  } catch {
    return null;
  }
}

export async function writeStoredLanguageCode(code: string): Promise<void> {
  const n = normalize(code) ?? "en";
  try {
    await AsyncStorage.setItem(APP_LANGUAGE_STORAGE_KEY, n);
  } catch {
    /* ignore */
  }
}


export const asyncLanguageDetector: LanguageDetectorAsyncModule = {
  type: "languageDetector",
  async: true,
  detect(callback) {
    void readStoredLanguageCode().then((lng) => {
      callback(lng ?? "en");
    });
  },
  cacheUserLanguage(lng) {
    void writeStoredLanguageCode(lng);
  },
};
