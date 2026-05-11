"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import {
  type Application,
  applicationStorageKey,
  buildPrepBrief,
  daysFromToday,
  formatDate,
  getInitials,
  priorityMeta,
  relativeDate,
  seedApplications,
  statusMeta,
} from "@/lib/applications";
import { translations } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

function dueClass(dateValue: string) {
  const days = daysFromToday(dateValue);

  if (days === null) {
    return "due muted";
  }

  if (days < 0) {
    return "due danger";
  }

  if (days <= 3) {
    return "due warm";
  }

  return "due";
}

function getParamId(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export default function ApplicationDetailPage() {
  const params = useParams<{ id?: string | string[] }>();
  const applicationId = getParamId(params.id);
  const [locale, setLocale] = useLocale();
  const [applications, setApplications] = useState<Application[]>(seedApplications);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

  const t = translations[locale];
  const localizedStatusMeta = statusMeta[locale];
  const localizedPriorityMeta = priorityMeta[locale];
  const application = applications.find((item) => item.id === applicationId);
  const prepBrief = application ? buildPrepBrief(application, locale) : [];

  useEffect(() => {
    const storedApplications = window.localStorage.getItem(applicationStorageKey);

    if (storedApplications) {
      try {
        setApplications(JSON.parse(storedApplications) as Application[]);
      } catch {
        setApplications(seedApplications);
      }
    }

    setHasLoadedStorage(true);
  }, []);

  if (!application && !hasLoadedStorage) {
    return (
      <div className="app-shell">
        <SiteHeader activePage="applications" locale={locale} onLocaleChange={setLocale} />
        <main className="detail-shell">
          <p>{t.loading}</p>
        </main>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="app-shell">
        <SiteHeader activePage="applications" locale={locale} onLocaleChange={setLocale} />
        <main className="detail-shell">
          <Link className="text-button" href="/applications">
            {t.backToApplications}
          </Link>
          <section className="empty-detail">
            <h1>{t.detailNotFoundTitle}</h1>
            <p>{t.detailNotFoundText}</p>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <SiteHeader activePage="applications" locale={locale} onLocaleChange={setLocale} />

      <main className="detail-shell">
        <Link className="text-button" href="/applications">
          {t.backToApplications}
        </Link>

        <section className="detail-heading">
          <div>
            <p className="eyebrow">{t.detailEyebrow}</p>
            <h1>{application.company}</h1>
            <p>
              {application.role} / {application.location}
            </p>
          </div>
          <span className={`status-chip status-${application.status.toLowerCase()}`}>
            {localizedStatusMeta[application.status].label}
          </span>
        </section>

        <section className="detail-purpose">
          <div>
            <p className="eyebrow">{t.workflowEyebrow}</p>
            <h2>{t.detailPurposeTitle}</h2>
          </div>
          <p>{t.detailPurposeText}</p>
        </section>

        <section className="detail-layout">
          <div className="detail-main">
            <section className="detail-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">{t.detailSummary}</p>
                  <h2>{application.role}</h2>
                </div>
              </div>
              <dl className="detail-grid">
                <div>
                  <dt>{t.company}</dt>
                  <dd>{application.company}</dd>
                </div>
                <div>
                  <dt>{t.source}</dt>
                  <dd>{application.source || t.detailEmptyValue}</dd>
                </div>
                <div>
                  <dt>{t.salaryRange}</dt>
                  <dd>{application.salary || t.detailEmptyValue}</dd>
                </div>
                <div>
                  <dt>{t.contact}</dt>
                  <dd>{application.contact || t.detailEmptyValue}</dd>
                </div>
                <div>
                  <dt>{t.detailStatusLabel}</dt>
                  <dd>{localizedStatusMeta[application.status].label}</dd>
                </div>
                <div>
                  <dt>{t.detailPriorityLabel}</dt>
                  <dd>{localizedPriorityMeta[application.priority]}</dd>
                </div>
              </dl>
            </section>

            <section className="detail-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">{t.detailNotes}</p>
                  <h2>{t.notes}</h2>
                </div>
              </div>
              <p className="detail-note">{application.notes}</p>
            </section>

            <section className="detail-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">{t.detailPrep}</p>
                  <h2>{application.company}</h2>
                </div>
              </div>
              <ul className="brief-list numbered-list">
                {prepBrief.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="detail-side">
            <section className="detail-panel compact-detail-panel">
              <p className="eyebrow">{t.detailTimeline}</p>
              <div className="timeline-list">
                <div>
                  <span>{t.detailAppliedLabel}</span>
                  <strong>{formatDate(application.appliedAt, locale)}</strong>
                </div>
                <div>
                  <span>{t.detailNextStepLabel}</span>
                  <strong className={dueClass(application.nextStepAt)}>
                    {relativeDate(application.nextStepAt, locale)}
                  </strong>
                </div>
                <div>
                  <span>{t.detailStatusLabel}</span>
                  <strong>{localizedStatusMeta[application.status].label}</strong>
                </div>
              </div>
            </section>

            <section className="detail-panel compact-detail-panel">
              <p className="eyebrow">{t.detailTags}</p>
              <div className="tag-row detail-tags">
                {application.tags.length ? (
                  application.tags.map((tag) => <span key={tag}>{tag}</span>)
                ) : (
                  <span>{t.detailEmptyValue}</span>
                )}
              </div>
            </section>

            <section className="detail-card">
              <span className="avatar">{getInitials(application.company)}</span>
              <h3>{application.company}</h3>
              <p>{application.role}</p>
            </section>
          </aside>
        </section>
      </main>
    </div>
  );
}
