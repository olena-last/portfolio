import { defineRouting } from "next-intl/routing";
import { locales } from "@/types";

export const routing = defineRouting({
  locales,              // ["en", "ko", "uk"], one source of truth
  defaultLocale: "en",
});