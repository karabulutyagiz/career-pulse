"use client";

import Link from "next/link";
import type { Locale } from "@/lib/applications";
import { translations } from "@/lib/i18n";

type SiteHeaderProps = {
  activePage: "home" | "applications";
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

export function SiteHeader({ activePage, locale, onLocaleChange }: SiteHeaderProps) {
  const t = translations[locale];

  return (
    <header className="site-header">
      <nav className="topbar" aria-label={t.primaryNavigation}>
        <Link className="brand" href="/" aria-label={t.brandAria}>
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 52 52" role="img">
              <rect width="52" height="52" rx="14" />
              <path d="M14 28h7l4-9 6 18 4-9h5" />
              <circle cx="38" cy="18" r="4" />
            </svg>
          </span>
          <span>
            <strong>{t.brandName}</strong>
            <small>{t.brandSubtitle}</small>
          </span>
        </Link>

        <div className="topbar-actions">
          <Link className={activePage === "home" ? "active-link" : ""} href="/">
            {t.navHome}
          </Link>
          <Link
            className={activePage === "applications" ? "active-link" : ""}
            href="/applications"
          >
            {t.navApplications}
          </Link>
          <Link href="/applications#brief">{t.navPrep}</Link>
          <div className="language-switch" aria-label={t.languageLabel}>
            {(["tr", "en"] as Locale[]).map((language) => (
              <button
                aria-pressed={locale === language}
                className={locale === language ? "language-option active" : "language-option"}
                key={language}
                onClick={() => onLocaleChange(language)}
                type="button"
              >
                {language.toLocaleUpperCase("tr-TR")}
              </button>
            ))}
          </div>
          <Link className="button compact" href="/applications#new-application">
            {t.navNew}
          </Link>
        </div>
      </nav>
    </header>
  );
}
