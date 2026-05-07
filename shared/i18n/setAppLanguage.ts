import type { AppLanguageCode } from "@/shared/constants/languages";
import { LANGUAGES } from "@/shared/constants/languages";
import i18next from "i18next";
import { writeStoredLanguageCode } from "./languageStorage";

const supported = new Set<string>(LANGUAGES.map((l) => l.code));

export async function setAppLanguage(
  code: AppLanguageCode | string,
): Promise<void> {
  const base = String(code).split("-")[0]!.toLowerCase();
  if (!supported.has(base)) {
    if (__DEV__) {
      console.warn(
        `[setAppLanguage] Unsupported locale "${code}", falling back to "en".`,
      );
    }
    await i18next.changeLanguage("en");
    await writeStoredLanguageCode("en");
    return;
  }
  await i18next.changeLanguage(base);
  await writeStoredLanguageCode(base);
}
