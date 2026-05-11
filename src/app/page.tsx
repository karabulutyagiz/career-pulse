"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { translations } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

export default function Home() {
  const [locale, setLocale] = useLocale();
  const t = translations[locale];

  return (
    <div className="app-shell">
      <SiteHeader activePage="home" locale={locale} onLocaleChange={setLocale} />

      <main>
        <section className="home-hero" id="top">
          <div className="home-hero-copy">
            <p className="eyebrow">{t.heroEyebrow}</p>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroDescription}</p>
            <div className="hero-actions">
              <Link href="/applications" className="button primary">
                {t.homePrimaryCta}
              </Link>
              <a href="#how-it-works" className="button ghost">
                {t.homeSecondaryCta}
              </a>
            </div>
          </div>

          <aside className="home-visual" aria-label={t.homeVisualTitle}>
            <span className="card-kicker">{t.preview}</span>
            <h2>{t.homeVisualTitle}</h2>
            <p>{t.homeVisualText}</p>
            <div className="visual-rows" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </aside>
        </section>

        <section className="feature-section" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow">{t.homeFeatureEyebrow}</p>
            <h2>{t.homeFeatureTitle}</h2>
          </div>

          <div className="feature-grid">
            <article>
              <span>01</span>
              <h3>{t.homeFeatureOneTitle}</h3>
              <p>{t.homeFeatureOneText}</p>
            </article>
            <article>
              <span>02</span>
              <h3>{t.homeFeatureTwoTitle}</h3>
              <p>{t.homeFeatureTwoText}</p>
            </article>
            <article>
              <span>03</span>
              <h3>{t.homeFeatureThreeTitle}</h3>
              <p>{t.homeFeatureThreeText}</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
