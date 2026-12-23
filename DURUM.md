# Durum

Herkes sadece kendi bölümünü günceller. Güncelleme Pull Request açmadan önce yapılır, böylece kodla birlikte `main`e gelir.

## Alper

Son güncelleme: 23 Aralık

**`main`de olanlar**
- Repo, `AGENTS.md`, `README.md`, `.gitignore`
- Server ve client iskeleti, `requireLogin`, `dates.js`, `api.js`, sunum modu
- Kayıt, giriş, çıkış, beni hatırla, Profil, Tutorial
- 2. aşama, ikinci kısım: `AWARENESS_DAYS` ve `EXTRA_TASKS` içerikleri, `GET /api/me/stats`, Profil'de Stats ve Achievements, İngilizce README
- 2. aşama: plan, `social_completions` tablosu, 21 haftalık afet görevi (`socialTasks.js`), İngilizce çeviri ve terim sözlüğü, 10 seviye rozeti (`public/levels/`), About sayfası, `GET /api/me/learnings` ve Profil'de "What I learned", sayfalarımın koyu teması

**Üzerinde çalışılan**
- Yok

**Sırada**
- Son test (test listesi, 96 madde) ve sunum provası (25-26 Aralık)

**Beklediği**
- Yok

## Fırat

Son güncelleme: 23 Aralık

**`main`de olanlar**
- `levels.js`: seviye tablosu (`LEVELS`) ve `updatePeriod`
- `seed.js`: veritabanını sıfırlayan ve demo kullanıcısı + arkadaşlarını + geçmiş haftalık ve ekstra `social_completions` kayıtlarını oluşturan betik
- `routes/tasks.js`: `GET /api/today`, `POST /api/tasks`, `PUT /api/tasks/:id`, `POST /api/tasks/:id/complete`, `DELETE /api/tasks/:id/complete`
- `dates.js` ve `routes/demo.js`: demo modu (`advanceDay(days)`, `GET /api/demo/status`, `POST /api/demo/next-day`, `POST /api/demo/set-level`, `POST /api/demo/next-awareness-day`) ve `getWeekStart(date)`
- `client/src/components/DemoPanel.jsx`: sağ alt köşede koyu temalı demo paneli (`+1 day`, `+7 days`, `Next awareness day`, `Go to level`)
- `routes/social.js`: haftalık afet görevi, farkındalık günleri ve günlük 2 ekstra görev API'si (`GET /api/social`, `POST /api/social/weekly`, `POST /api/social/extra/:key`)
- `client/src/pages/Today.jsx`: koyu temalı Bugün sayfası (`LevelBadge`, dönem ilerlemesi, görev ekleme/düzenleme, tik atma/kaldırma, dönem sonucu mesajı, farkındalık günü kartı, haftalık afet görevi kartı, Extra tasks bölümü ve `Celebration` tetiklemesi)
- 2. aşama: `routes/tasks.js`, `seed.js`, `routes/demo.js`, `routes/social.js`, `DemoPanel.jsx` ve `Today.jsx` tamamen İngilizce

**Üzerinde çalışılan**
- Yok

**Sırada**
- Test listesi, hata düzeltme ve sunum provası (25-26 Aralık)

**Beklediği**
- Yok

## Arda

Son güncelleme: 23 Aralık

**`main`de olanlar**
- Ortak tasarım ve menü (`client/src/components/`): `Layout.jsx`, `Button.jsx`, `Input.jsx`, `ErrorMessage.jsx`
- Arkadaşlık API'si (`server/routes/friends.js`): `GET /api/friends`, `POST /api/friends`, `PATCH /api/friends/:id`, `DELETE /api/friends/:id`
- Leaderboard API'si (`server/routes/friends.js`): `GET /api/leaderboard`
- Arkadaşlar sayfası (`client/src/pages/Friends.jsx`): sıralama tablosu, kullanıcı adıyla arkadaş ekleme, gelen/gönderilen istekler ve arkadaşlar listesi
- 2. aşama: `friends.js`, `Layout.jsx` ve `Friends.jsx` dosyalarındaki tüm arayüz yazıları ve hata mesajları İngilizceye çevrildi
- 2. aşama: koyu tema renk sınıfları (`client/src/index.css`), ortak bileşenlerin (`Layout`, `Button`, `Input`, `ErrorMessage`) ve `Friends.jsx`'in koyu temaya geçmesi, üst menüye `About` bağlantısı ve `LevelBadge.jsx` (leaderboard ve arkadaş listelerinde rozetler)
- 2. aşama: `DemoPanel.jsx` bileşeni `Layout.jsx` içine eklendi
- 2. aşama, ikinci kısım: `Celebration.jsx` ve saf CSS kutlama animasyonları (`index.css`), `Layout.jsx` içinde `<main>` için `pb-40` alt boşluğu eklendi

**Üzerinde çalışılan**
- Yok

**Sırada**
- Test listesi, hata düzeltme ve sunum provası (25-26 Aralık)

**Beklediği**
- Yok
