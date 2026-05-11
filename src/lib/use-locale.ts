"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/applications";
import { isLocale, localeStorageKey } from "@/lib/i18n";

export function useLocale() {
  const [locale, setLocale] = useState<Locale>("tr");

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(localeStorageKey);

    if (isLocale(storedLocale)) {
      setLocale(storedLocale);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(localeStorageKey, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  return [locale, setLocale] as const;
}
