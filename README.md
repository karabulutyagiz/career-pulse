# Kariyer Nabzı / Career Pulse

Kariyer Nabzı, iş başvuru sürecini düzenli takip etmek için geliştirilmiş iki dilli bir web uygulamasıdır. Projenin amacı yalnızca başvuru listesi tutmak değil; her başvurunun durumunu, yazılan notları, takip tarihini ve görüşme hazırlığını okunur bir sistem hâline getirmektir.

Bu proje portfolyo/CV için hazırlanmıştır ve gerçek bir ürün geliştirme yaklaşımını gösterecek şekilde tasarlanmıştır: sade arayüz, route bazlı sayfa yapısı, yerel veri saklama, başvuru detay ekranı, dil desteği ve doğrulanabilir kod kalitesi.

## Öne Çıkan Özellikler

- Türkçe ve İngilizce arayüz desteği
- Ayrı ana sayfa ve başvuru yönetim paneli
- Başvuru ekleme, listeleme, arama ve durum filtreleme
- Başvuru detay sayfası: notlar, kaynak, maaş aralığı, ilgili kişi, takip tarihi ve hazırlık planı
- Başvuru aşamaları: başvuruldu, ön değerlendirme, görüşme, teklif, reddedildi
- Yanıt oranı, aktif başvuru, görüşme ve haftalık takip istatistikleri
- Tarayıcı `localStorage` ile backend gerektirmeden çalışan demo veri akışı
- Responsive, sade ve kurumsal arayüz
- Lint, typecheck ve production build ile doğrulanmış yapı

## Sayfa Yapısı

```text
/
Ana sayfa. Ürünün ne yaptığını, neden var olduğunu ve başvuru paneline geçişi anlatır.

/applications
Başvuru yönetim paneli. İstatistikler, süreç özeti, yeni başvuru formu ve başvuru listesi burada yer alır.

/applications/[id]
Başvuru detay sayfası. Seçilen başvurunun tüm bilgilerini ve görüşme hazırlığını gösterir.
```

## Kullanıcı Akışı

1. Kullanıcı ana sayfada ürünün amacını görür.
2. `Başvurular` sayfasına geçer.
3. Yeni başvuru ekler veya örnek verilerle ilerler.
4. Başvuruları durumuna göre filtreler.
5. Bir başvurunun detayına girerek yazdığı notları, takip tarihini ve hazırlık önerilerini inceler.
6. Sağ üstten Türkçe/İngilizce dilini değiştirir.

## Teknik Stack

- Next.js App Router
- React
- TypeScript
- Custom CSS
- Browser `localStorage`
- ESLint

## Neden Bu Proje?

İş başvurusu takibi çoğu zaman dağınık notlar, Excel dosyaları veya mesaj geçmişleri arasında kalır. Bu proje, başvuru sürecini daha net yönetmek için küçük ama işlevsel bir ürün fikri üzerine kuruludur.

Proje özellikle şu becerileri göstermek için hazırlanmıştır:

- Ürün problemi anlama ve sade çözüm tasarlama
- Route bazlı modern frontend mimarisi kurma
- TypeScript ile veri modellerini belirgin tutma
- Kullanıcı deneyimini gerçek bir akış üzerinden düşünme
- Çok dilli arayüz mantığı kurma
- Responsive ve kurumsal tasarım dili uygulama
- Kod kalitesini lint/typecheck/build ile doğrulama

## Veri Modeli

Başvuru kaydı aşağıdaki temel alanlardan oluşur:

```ts
type Application = {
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
```

## Kurulum

Projeyi yerelde çalıştırmak için:

```bash
npm install
npm run dev
```

Tarayıcıda şu adresi açın:

```text
http://localhost:3000
```

## Komutlar

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Doğrulama

Bu komutlar başarıyla çalıştırılmıştır:

```bash
npm run lint
npm run typecheck
npm run build
npm audit
```

## Geliştirme Notları

- Uygulama şu an frontend-only çalışır.
- Veriler tarayıcı `localStorage` içinde saklanır.
- Backend gerektirmediği için proje hızlıca incelenebilir.
- Gerçek ürünleşme aşamasında PostgreSQL, authentication ve takvim entegrasyonu eklenebilir.

## Geliştirilebilecek Alanlar

- Kullanıcı hesabı ve oturum yönetimi
- PostgreSQL veya Supabase veritabanı entegrasyonu
- Takvim ve e-posta hatırlatma sistemi
- CV ve ön yazı doküman yönetimi
- Gerçek yapay zekâ destekli görüşme/ön yazı önerileri
- Vercel üzerinde canlı demo yayını

## License

MIT
