import { en, type Content } from "./en";
import { ko } from "./ko";

export type Lang = "en" | "ko";
export type { Content };

// To add a language later (e.g. Traditional Chinese): add the code to Lang,
// create `zh.ts` typed with `Content`, and register it here.
export const content: Record<Lang, Content> = { en, ko };

export function resolveLang(value: string | null | undefined): Lang {
  if (value && value.toLowerCase().startsWith("ko")) return "ko";
  return "en";
}

export const LANG_META: Record<Lang, { htmlLang: string; label: string; href: string }> = {
  en: { htmlLang: "en", label: "EN", href: "/" },
  ko: { htmlLang: "ko", label: "한국어", href: "/ko/" },
};

/** Replace `{key}` placeholders in a copy template. */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}
