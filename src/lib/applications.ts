export type Locale = "tr" | "en";

export type ApplicationStatus =
  | "Applied"
  | "Screening"
  | "Interview"
  | "Offer"
  | "Rejected";

export type ApplicationPriority = "High" | "Medium" | "Low";

export type Application = {
  id: string;
  company: string;
  role: string;
  location: string;
  source: string;
  salary: string;
  contact: string;
  status: ApplicationStatus;
  priority: ApplicationPriority;
  appliedAt: string;
  nextStepAt: string;
  notes: string;
  tags: string[];
};

export const applicationStorageKey = "career-pulse-applications";

export const statusOrder: ApplicationStatus[] = [
  "Applied",
  "Screening",
  "Interview",
  "Offer",
  "Rejected",
];

export const statusMeta: Record<
  Locale,
  Record<ApplicationStatus, { label: string; summary: string }>
> = {
  tr: {
    Applied: {
      label: "Başvuruldu",
      summary: "İlk yanıt bekleniyor",
    },
    Screening: {
      label: "Ön değerlendirme",
      summary: "İnsan kaynakları ya da kısa görüşme",
    },
    Interview: {
      label: "Görüşme",
      summary: "Teknik ya da ekip görüşmeleri",
    },
    Offer: {
      label: "Teklif",
      summary: "Ücret ve son detaylar",
    },
    Rejected: {
      label: "Reddedildi",
      summary: "Kapanan ya da arşivlenen başvuru",
    },
  },
  en: {
    Applied: {
      label: "Applied",
      summary: "Waiting for the first reply",
    },
    Screening: {
      label: "Screening",
      summary: "Recruiter or phone screen",
    },
    Interview: {
      label: "Interview",
      summary: "Technical or team rounds",
    },
    Offer: {
      label: "Offer",
      summary: "Compensation and final details",
    },
    Rejected: {
      label: "Rejected",
      summary: "Closed or archived",
    },
  },
};

export const priorityOptions: ApplicationPriority[] = ["High", "Medium", "Low"];

export const priorityMeta: Record<Locale, Record<ApplicationPriority, string>> = {
  tr: {
    High: "Yüksek",
    Medium: "Orta",
    Low: "Düşük",
  },
  en: {
    High: "High",
    Medium: "Medium",
    Low: "Low",
  },
};

export const seedApplications: Application[] = [
  {
    id: "app-101",
    company: "Northstar Labs",
    role: "Ön Yüz Geliştirici",
    location: "Berlin / Uzaktan",
    source: "LinkedIn",
    salary: "70.000-85.000 EUR",
    contact: "Mina Carter",
    status: "Interview",
    priority: "High",
    appliedAt: "2026-05-03",
    nextStepAt: "2026-05-14",
    notes:
      "Ürün ekibi analiz çalışma alanını yeniliyor. Veri yoğun arayüzler ve erişilebilirlik kararları için örnekler hazırla.",
    tags: ["React", "TypeScript", "Tasarım Sistemi"],
  },
  {
    id: "app-102",
    company: "Kiteflow",
    role: "Tam Yığın Geliştirici",
    location: "İstanbul",
    source: "Referans",
    salary: "95.000-115.000 TL",
    contact: "Ece Yılmaz",
    status: "Screening",
    priority: "High",
    appliedAt: "2026-05-06",
    nextStepAt: "2026-05-12",
    notes:
      "API tasarımı, panel performansı ve PostgreSQL deneyimi soruldu. Görüşmeden önce iki proje bağlantısı gönder.",
    tags: ["Next.js", "PostgreSQL", "API"],
  },
  {
    id: "app-103",
    company: "Ledgerly",
    role: "Ürün Geliştiricisi",
    location: "Amsterdam / Hibrit",
    source: "Wellfound",
    salary: "80.000-95.000 EUR",
    contact: "",
    status: "Applied",
    priority: "Medium",
    appliedAt: "2026-05-08",
    nextStepAt: "2026-05-15",
    notes:
      "Fintek odaklı rol. Takip mesajını güvenilirlik, kayıt izleri ve okunabilir ürün kararları üzerinden şekillendir.",
    tags: ["Fintek", "UX", "Güvenilirlik"],
  },
  {
    id: "app-104",
    company: "Orbit Desk",
    role: "React Geliştiricisi",
    location: "Uzaktan",
    source: "Şirket sitesi",
    salary: "65.000-78.000 USD",
    contact: "İnsan Kaynakları",
    status: "Rejected",
    priority: "Low",
    appliedAt: "2026-04-22",
    nextStepAt: "",
    notes:
      "İnsan kaynakları görüşmesinden sonra kapandı. Geri bildirim: arayüz tarafı güçlü, rol daha fazla arka uç deneyimi bekliyor.",
    tags: ["React", "SaaS"],
  },
  {
    id: "app-105",
    company: "Buildlane",
    role: "Yazılım Geliştiricisi",
    location: "Londra / Uzaktan",
    source: "Otta",
    salary: "72.000-88.000 GBP",
    contact: "Jon Bell",
    status: "Offer",
    priority: "Medium",
    appliedAt: "2026-04-18",
    nextStepAt: "2026-05-13",
    notes:
      "Teklif değerlendirme görüşmesi. Hisse, destek rotasyonu ve ürün yol haritası için sorular hazırla.",
    tags: ["Node.js", "B2B", "Ürün"],
  },
];

export function daysFromToday(dateValue: string) {
  if (!dateValue) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(`${dateValue}T00:00:00`);
  const oneDay = 1000 * 60 * 60 * 24;

  return Math.round((target.getTime() - today.getTime()) / oneDay);
}

export function formatDate(dateValue: string, locale: Locale) {
  if (!dateValue) {
    return locale === "tr" ? "Tarih yok" : "No date set";
  }

  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${dateValue}T00:00:00`));
}

export function relativeDate(dateValue: string, locale: Locale) {
  const days = daysFromToday(dateValue);

  if (days === null) {
    return locale === "tr" ? "Takip tarihi yok" : "No follow-up planned";
  }

  if (days === 0) {
    return locale === "tr" ? "Bugün" : "Today";
  }

  if (days === 1) {
    return locale === "tr" ? "Yarın" : "Tomorrow";
  }

  if (days > 1) {
    return locale === "tr" ? `${days} gün içinde` : `In ${days} days`;
  }

  const overdueDays = Math.abs(days);

  return locale === "tr"
    ? `${overdueDays} gün gecikti`
    : `${overdueDays} days overdue`;
}

export function nextStatus(status: ApplicationStatus): ApplicationStatus {
  const currentIndex = statusOrder.indexOf(status);
  const nextIndex = (currentIndex + 1) % statusOrder.length;

  return statusOrder[nextIndex];
}

export function buildPrepBrief(application: Application, locale: Locale) {
  const tags = application.tags.length
    ? application.tags.join(", ")
    : locale === "tr"
      ? "rolün gereklilikleri"
      : "the role requirements";
  const isReferral = application.source.toLocaleLowerCase("tr-TR").includes("refer");

  if (locale === "tr") {
    const sourceNote = isReferral
      ? "Referansı erken belirt, ardından rol ile neden eşleştiğini kısa anlat."
      : "Genel bir giriş yerine, şirketi neden seçtiğini somut bir nedenle aç.";
    const priorityNote =
      application.priority === "High"
        ? "Problem, karar, ödünleşim ve sonucu net olan kısa bir örnek hazırla."
        : "Mesajı kısa tut; uzun anlatım yerine güçlü bir proje bağlantısı kullan.";

    return [
      `Görüşmeyi ${tags} başlıkları etrafında konumlandır.`,
      sourceNote,
      priorityNote,
      application.notes,
    ];
  }

  const sourceNote = isReferral
    ? "Mention the referral early, then move quickly into why the role fits."
    : "Open with a specific reason for choosing this company, not a generic intro.";
  const priorityNote =
    application.priority === "High"
      ? "Prepare one concise story with problem, decision, tradeoff, and measurable outcome."
      : "Keep the message short and use one strong project link instead of a long pitch.";

  return [
    `Anchor the conversation around ${tags}.`,
    sourceNote,
    priorityNote,
    application.notes,
  ];
}

export function getInitials(company: string) {
  return company
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toLocaleUpperCase("tr-TR");
}
