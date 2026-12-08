// src/types/index.ts

export const locales = ["en", "ko", "uk"] as const;
export type Locale = (typeof locales)[number];

// Text in all three languages — TypeScript errors if one is missing
export type Localized = Record<Locale, string>;

// Either a plain string (same in every language, e.g. "Java") or a Localized object
export type Text = string | Localized;

// Returns the right string for the current locale
export function localize(value: Text, locale: Locale): string {
    return typeof value === "string" ? value : value[locale];
}