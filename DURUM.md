# Durum

Herkes sadece kendi bölümünü günceller. Güncelleme Pull Request açmadan önce yapılır, böylece kodla birlikte `main`e gelir.

## Alper

Son güncelleme: 19 Aralık

**`main`de olanlar**
- Repo, `AGENTS.md`, `README.md`, `.gitignore`
- Server iskeleti: `index.js`, `db.js`, `schema.sql`
- `auth.js` içinde `requireLogin`
- `dates.js` içinde `getToday`, `addDays`
- Boş route dosyaları, `index.js`'e bağlı: `account.js`, `tasks.js`, `friends.js`, `demo.js`
- Client iskeleti: Vite, React Router, Tailwind, `api.js`, `App.jsx` içinde sayfa yolları, `pages/` içinde boş sayfalar

- Sunum için tek adres: Express `client/dist` klasörünü sunuyor, README'de kurulum ve çalıştırma adımları var
- `server/package.json`'da `npm run seed` komutu hazır (`node seed.js`), sadece `seed.js` yazılacak
- Var olmayan `/api` adresleri JSON 404 dönüyor
- Kayıt, giriş, çıkış, beni hatırla: `POST /api/register`, `/api/login`, `/api/logout`, `GET /api/me`
- Giriş ve Kayıt sayfaları

**Üzerinde çalışılan**
- Yok

**Sırada**
- Giriş yapmamış kullanıcıyı giriş sayfasına yönlendirme, profil (20 Aralık)
- Tutorial (21 Aralık)

**Beklediği**
- Yok

## Fırat

Son güncelleme: 21 Aralık

**`main`de olanlar**
- `levels.js`: seviye tablosu (`LEVELS`) ve `updatePeriod`
- `seed.js`: veritabanını sıfırlayan ve demo kullanıcısı + arkadaşlarını oluşturan betik
- `routes/tasks.js`: `GET /api/today`, `POST /api/tasks`, `PUT /api/tasks/:id`, `POST /api/tasks/:id/complete`, `DELETE /api/tasks/:id/complete`
- `dates.js` ve `routes/demo.js`: demo modu gün ilerletme (`advanceDay` ve `POST /api/demo/next-day`)
- `client/src/pages/Today.jsx`: Bugün sayfası (seviye, dönem ilerlemesi, görev ekleme/düzenleme, tik atma/kaldırma, dönem sonucu mesajı, demo modu butonu)

**Üzerinde çalışılan**
- Yok

**Sırada**
- Birleştirme, hata düzeltme ve sunum provası (22-23 Aralık)

**Beklediği**
- Alper'in `PATCH /api/me` endpoint'i (dönem sonucu mesajını kapatmak için)

## Arda

Son güncelleme: 19 Aralık

**`main`de olanlar**
- Yok

**Üzerinde çalışılan**
- Yok

**Sırada**
- Ortak tasarım ve menü (`client/src/components/`)

**Beklediği**
- Yok. Client iskeleti `main`de, başlanabilir.
