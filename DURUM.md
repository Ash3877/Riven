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

Son güncelleme: 19 Aralık

**`main`de olanlar**
- `levels.js`: seviye tablosu (`LEVELS`) ve `updatePeriod`
- `seed.js`: veritabanını sıfırlayan ve demo kullanıcısı + arkadaşlarını oluşturan betik

**Üzerinde çalışılan**
- Yok

**Sırada**
- Görev ekleme, listeleme ve tik atma (`routes/tasks.js`). Hedef: 20 Aralık

**Beklediği**
- Alper'in giriş kodu: görev ve tik endpoint'lerini tarayıcıdan denemek için
- `server/package.json` içine `"seed": "node seed.js"` script'inin eklenmesi (Alper'e sorulacak)

## Arda

Son güncelleme: 21 Aralık

**`main`de olanlar**
- Ortak tasarım ve menü (`client/src/components/`): `Layout.jsx`, `Button.jsx`, `Input.jsx`, `ErrorMessage.jsx`
- `Friends.jsx` iskeleti `Layout`'a bağlandı

**Üzerinde çalışılan**
- Yok

**Sırada**
- Arkadaş ekleme ve istekler (`server/routes/friends.js`, `client/src/pages/Friends.jsx`)
- Leaderboard (`GET /api/leaderboard`)

**Beklediği**
- Yok
