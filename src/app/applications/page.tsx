"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import {
  type Application,
  type ApplicationPriority,
  type ApplicationStatus,
  type Locale,
  applicationStorageKey,
  buildPrepBrief,
  daysFromToday,
  formatDate,
  getInitials,
  nextStatus,
  priorityMeta,
  priorityOptions,
  relativeDate,
  seedApplications,
  statusMeta,
  statusOrder,
} from "@/lib/applications";
import { translations } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

type Filter = ApplicationStatus | "All";

type ApplicationForm = Omit<Application, "id" | "tags"> & {
  tags: string;
};

function todayValue() {
  return new Date().toISOString().slice(0, 10);
}

function emptyForm(locale: Locale): ApplicationForm {
  return {
    company: "",
    role: "",
    location: locale === "tr" ? "Uzaktan" : "Remote",
    source: "LinkedIn",
    salary: "",
    contact: "",
    status: "Applied",
    priority: "Medium",
    appliedAt: todayValue(),
    nextStepAt: "",
    notes: "",
    tags: "",
  };
}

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

export default function ApplicationsPage() {
  const [locale, setLocale] = useLocale();
  const [applications, setApplications] = useState<Application[]>(seedApplications);
  const [form, setForm] = useState<ApplicationForm>(() => emptyForm("tr"));
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

  const t = translations[locale];
  const localizedStatusMeta = statusMeta[locale];
  const localizedPriorityMeta = priorityMeta[locale];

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

  useEffect(() => {
    if (hasLoadedStorage) {
      window.localStorage.setItem(applicationStorageKey, JSON.stringify(applications));
    }
  }, [applications, hasLoadedStorage]);

  const normalizedQuery = query
    .trim()
    .toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en");
  const visibleApplications = applications.filter((application) => {
    const matchesFilter = filter === "All" || application.status === filter;
    const searchableText = [
      application.company,
      application.role,
      application.location,
      application.source,
      application.notes,
      application.tags.join(" "),
    ]
      .join(" ")
      .toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en");

    return matchesFilter && searchableText.includes(normalizedQuery);
  });

  const totalApplications = applications.length;
  const activeApplications = applications.filter(
    (application) =>
      application.status !== "Rejected" && application.status !== "Offer",
  ).length;
  const interviewCount = applications.filter(
    (application) => application.status === "Interview",
  ).length;
  const responseCount = applications.filter((application) =>
    ["Screening", "Interview", "Offer"].includes(application.status),
  ).length;
  const responseRate = totalApplications
    ? Math.round((responseCount / totalApplications) * 100)
    : 0;
  const nextStepCount = applications.filter((application) => {
    const days = daysFromToday(application.nextStepAt);

    return days !== null && days >= 0 && days <= 7;
  }).length;

  const nextStepQueue = [...applications]
    .filter((application) => application.nextStepAt)
    .sort(
      (first, second) =>
        new Date(`${first.nextStepAt}T00:00:00`).getTime() -
        new Date(`${second.nextStepAt}T00:00:00`).getTime(),
    )
    .slice(0, 4);
  const focusApplication =
    nextStepQueue.find(
      (application) => application.status !== "Rejected",
    ) ?? applications[0];
  const prepBrief = focusApplication
    ? buildPrepBrief(focusApplication, locale)
    : [];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextApplication: Application = {
      ...form,
      id: crypto.randomUUID(),
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    setApplications((currentApplications) => [
      nextApplication,
      ...currentApplications,
    ]);
    setForm(emptyForm(locale));
    setFilter("All");
  }

  function updateStatus(applicationId: string) {
    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === applicationId
          ? { ...application, status: nextStatus(application.status) }
          : application,
      ),
    );
  }

  function removeApplication(applicationId: string) {
    setApplications((currentApplications) =>
      currentApplications.filter((application) => application.id !== applicationId),
    );
  }

  function resetDemoData() {
    setApplications(seedApplications);
    setForm(emptyForm(locale));
    setFilter("All");
    setQuery("");
  }

  function changeLocale(nextLocale: Locale) {
    setForm((currentForm) => ({
      ...currentForm,
      location:
        currentForm.location === "Uzaktan" || currentForm.location === "Remote"
          ? nextLocale === "tr"
            ? "Uzaktan"
            : "Remote"
          : currentForm.location,
    }));
    setLocale(nextLocale);
  }

  return (
    <div className="app-shell">
      <SiteHeader activePage="applications" locale={locale} onLocaleChange={changeLocale} />

      <main>
        <section className="page-heading">
          <p className="eyebrow">{t.applicationsPageEyebrow}</p>
          <h1>{t.applicationsPageTitle}</h1>
          <p>{t.applicationsPageDescription}</p>
        </section>

        <section className="workflow-section" aria-label={t.workflowTitle}>
          <div className="section-heading">
            <p className="eyebrow">{t.workflowEyebrow}</p>
            <h2>{t.workflowTitle}</h2>
          </div>
          <div className="workflow-grid">
            <article>
              <span>01</span>
              <h3>{t.workflowOneTitle}</h3>
              <p>{t.workflowOneText}</p>
            </article>
            <article>
              <span>02</span>
              <h3>{t.workflowTwoTitle}</h3>
              <p>{t.workflowTwoText}</p>
            </article>
            <article>
              <span>03</span>
              <h3>{t.workflowThreeTitle}</h3>
              <p>{t.workflowThreeText}</p>
            </article>
          </div>
        </section>

        <section className="stats-grid" aria-label={t.statsAria}>
          <article className="stat-card">
            <span>{t.totalApplications}</span>
            <strong>{totalApplications}</strong>
            <p>{t.activeApplications(activeApplications)}</p>
          </article>
          <article className="stat-card accent">
            <span>{t.responseRate}</span>
            <strong>{responseRate}%</strong>
            <p>{t.responseDescription}</p>
          </article>
          <article className="stat-card">
            <span>{t.interviews}</span>
            <strong>{interviewCount}</strong>
            <p>{t.interviewsDescription}</p>
          </article>
          <article className="stat-card">
            <span>{t.thisWeek}</span>
            <strong>{nextStepCount}</strong>
            <p>{t.followUpsDescription}</p>
          </article>
        </section>

        <section className="workspace">
          <section className="panel pipeline-panel" id="applications">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">{t.pipeline}</p>
                <h2>{t.stageOverview}</h2>
              </div>
              <button type="button" className="text-button" onClick={resetDemoData}>
                {t.resetSampleData}
              </button>
            </div>

            <div className="pipeline-list">
              {statusOrder.map((status) => {
                const count = applications.filter(
                  (application) => application.status === status,
                ).length;

                return (
                  <article className="stage-card" key={status}>
                    <div>
                      <span className={`status-chip status-${status.toLowerCase()}`}>
                        {localizedStatusMeta[status].label}
                      </span>
                      <p>{localizedStatusMeta[status].summary}</p>
                    </div>
                    <strong>{count}</strong>
                  </article>
                );
              })}
            </div>
          </section>

          <aside className="panel insight-panel" id="brief">
            <div className="panel-heading compact-heading">
              <div>
                <p className="eyebrow">{t.prepBrief}</p>
                <h2>{focusApplication?.company ?? t.noRoleSelected}</h2>
              </div>
              {focusApplication ? (
                <span className={`status-chip status-${focusApplication.status.toLowerCase()}`}>
                  {localizedStatusMeta[focusApplication.status].label}
                </span>
              ) : null}
            </div>
            <ul className="brief-list">
              {prepBrief.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="application-grid">
          <form className="panel application-form" id="new-application" onSubmit={handleSubmit}>
            <div className="panel-heading">
              <div>
                <p className="eyebrow">{t.newApplication}</p>
                <h2>{t.addRole}</h2>
              </div>
            </div>

            <div className="form-grid">
              <label>
                {t.company}
                <input
                  required
                  value={form.company}
                  onChange={(event) =>
                    setForm({ ...form, company: event.target.value })
                  }
                  placeholder={t.companyPlaceholder}
                />
              </label>
              <label>
                {t.role}
                <input
                  required
                  value={form.role}
                  onChange={(event) =>
                    setForm({ ...form, role: event.target.value })
                  }
                  placeholder={t.rolePlaceholder}
                />
              </label>
              <label>
                {t.location}
                <input
                  value={form.location}
                  onChange={(event) =>
                    setForm({ ...form, location: event.target.value })
                  }
                  placeholder={t.locationPlaceholder}
                />
              </label>
              <label>
                {t.source}
                <input
                  value={form.source}
                  onChange={(event) =>
                    setForm({ ...form, source: event.target.value })
                  }
                  placeholder={t.sourcePlaceholder}
                />
              </label>
              <label>
                {t.salaryRange}
                <input
                  value={form.salary}
                  onChange={(event) =>
                    setForm({ ...form, salary: event.target.value })
                  }
                  placeholder={t.salaryPlaceholder}
                />
              </label>
              <label>
                {t.contact}
                <input
                  value={form.contact}
                  onChange={(event) =>
                    setForm({ ...form, contact: event.target.value })
                  }
                  placeholder={t.contactPlaceholder}
                />
              </label>
              <label>
                {t.status}
                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status: event.target.value as ApplicationStatus,
                    })
                  }
                >
                  {statusOrder.map((status) => (
                    <option key={status} value={status}>
                      {localizedStatusMeta[status].label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t.priority}
                <select
                  value={form.priority}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      priority: event.target.value as ApplicationPriority,
                    })
                  }
                >
                  {priorityOptions.map((priority) => (
                    <option key={priority} value={priority}>
                      {localizedPriorityMeta[priority]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t.appliedDate}
                <input
                  type="date"
                  value={form.appliedAt}
                  onChange={(event) =>
                    setForm({ ...form, appliedAt: event.target.value })
                  }
                />
              </label>
              <label>
                {t.nextStep}
                <input
                  type="date"
                  value={form.nextStepAt}
                  onChange={(event) =>
                    setForm({ ...form, nextStepAt: event.target.value })
                  }
                />
              </label>
              <label className="wide-field">
                {t.tags}
                <input
                  value={form.tags}
                  onChange={(event) =>
                    setForm({ ...form, tags: event.target.value })
                  }
                  placeholder={t.tagsPlaceholder}
                />
              </label>
              <label className="wide-field">
                {t.notes}
                <textarea
                  required
                  value={form.notes}
                  onChange={(event) =>
                    setForm({ ...form, notes: event.target.value })
                  }
                  placeholder={t.notesPlaceholder}
                  rows={4}
                />
              </label>
            </div>

            <button className="button primary full" type="submit">
              {t.saveApplication}
            </button>
          </form>

          <section className="panel list-panel">
            <div className="panel-heading list-heading">
              <div>
                <p className="eyebrow">{t.applications}</p>
                <h2>{t.rolesCount(visibleApplications.length)}</h2>
              </div>
              <label className="search-box">
                <span>{t.search}</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.searchPlaceholder}
                />
              </label>
            </div>

            <div className="filter-row" aria-label={t.filterAria}>
              {(["All", ...statusOrder] as Filter[]).map((status) => (
                <button
                  className={filter === status ? "filter active" : "filter"}
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                >
                  {status === "All" ? t.all : localizedStatusMeta[status].label}
                </button>
              ))}
            </div>

            <div className="application-list">
              {visibleApplications.map((application) => (
                <article className="application-card" key={application.id}>
                  <div className="application-main">
                    <span className="avatar small">
                      {getInitials(application.company)}
                    </span>
                    <div>
                      <div className="application-title-row">
                        <h3>{application.company}</h3>
                        <span
                          className={`status-chip status-${application.status.toLowerCase()}`}
                        >
                          {localizedStatusMeta[application.status].label}
                        </span>
                      </div>
                      <p className="role-line">
                        {application.role} / {application.location}
                      </p>
                      <p className="notes-line">{application.notes}</p>
                      <div className="tag-row">
                        {application.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="application-meta">
                    <span>{t.appliedAt(formatDate(application.appliedAt, locale))}</span>
                    <span className={dueClass(application.nextStepAt)}>
                      {relativeDate(application.nextStepAt, locale)}
                    </span>
                    <span>{application.source}</span>
                    {application.salary ? <span>{application.salary}</span> : null}
                  </div>

                  <div className="card-actions">
                    <Link
                      className="button ghost compact"
                      href={`/applications/${application.id}`}
                    >
                      {t.viewDetails}
                    </Link>
                    <button
                      type="button"
                      className="button ghost compact"
                      onClick={() => updateStatus(application.id)}
                    >
                      {t.moveStatus}
                    </button>
                    <button
                      type="button"
                      className="text-button danger-text"
                      onClick={() => removeApplication(application.id)}
                    >
                      {t.remove}
                    </button>
                  </div>
                </article>
              ))}

              {visibleApplications.length === 0 ? (
                <div className="empty-state">
                  <h3>{t.noMatchesTitle}</h3>
                  <p>{t.noMatchesText}</p>
                </div>
              ) : null}
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}
