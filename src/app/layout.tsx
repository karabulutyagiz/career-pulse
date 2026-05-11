import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kariyer Nabzı | İş Başvurusu Takip Sistemi",
  description:
    "İş başvurularını, görüşmeleri, takip tarihlerini ve hazırlık notlarını düzenli şekilde takip etmek için sade bir çalışma alanı.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
