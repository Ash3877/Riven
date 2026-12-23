# Durum

Herkes sadece kendi bölümünü günceller. Güncelleme Pull Request açmadan önce yapılır, böylece kodla birlikte `main`e gelir.

## Alper

Son güncelleme: 23 Aralık

**`main`de olanlar**
- Repo, `AGENTS.md`, `README.md`, `.gitignore`
- Server iskeleti: `index.js`, `db.js`, `schema.sql`, `auth.js` (`requireLogin`), `dates.js` (`getToday`, `addDays`)
- Route dosyaları `index.js`'e bağlı, bilinmeyen `/api` adresleri JSON 404 dönüyor
- Client iskeleti: Vite, React Router, Tailwind, `api.js`, sayfa yolları
- Sunum için tek adres: Express `client/dist` klasörünü sunuyor, README hazır
- Kayıt, giriş, çıkış, beni hatırla: `POST /api/register`, `/api/login`, `/api/logout`, `GET /api/me`
- Giriş ve Kayıt sayfaları
- Giriş yapmamış kullanıcı `/login`'e yönlendiriliyor (`RequireLogin.jsx`)
- Profil: `PATCH /api/me` ve Profil sayfası
- Tutorial: 3 bilgi ekranı ve ilk iki görevin seçilmesi

- 2. aşama planı `AGENTS.md`'de: İngilizce site, koyu tema, demo paneli, About, haftalık afet görevi
- 2. aşama iskeleti: `social_completions` tablosu, `socialTasks.js` (1 görevle), boş `routes/social.js` (`index.js`'e bağlı)

**Üzerinde çalışılan**
- Yok

**Sırada**
- Kendi dosyalarımı İngilizceye çevirmek
- About sayfası, afet görevi içerikleri, rozet SVG'leri, "What I learned"

**Beklediği**
- Yok

## Fırat

Son güncelleme: 23 Aralık

**`main`de olanlar**
- `levels.js`: seviye tablosu (`LEVELS`) ve `updatePeriod`
- `seed.js`: veritabanını sıfırlayan ve demo kullanıcısı + arkadaşlarını oluşturan betik
- `routes/tasks.js`: `GET /api/today`, `POST /api/tasks`, `PUT /api/tasks/:id`, `POST /api/tasks/:id/complete`, `DELETE /api/tasks/:id/complete`
- `dates.js` ve `routes/demo.js`: demo modu gün ilerletme (`advanceDay` ve `POST /api/demo/next-day`)
- `client/src/pages/Today.jsx`: Bugün sayfası (Arda'nın `Layout`, `Button`, `Input`, `ErrorMessage` bileşenleriyle; seviye, dönem ilerlemesi, görev ekleme/düzenleme, tik atma/kaldırma, dönem sonucu mesajı, demo modu butonu)
- 2. aşama: `routes/tasks.js`, `seed.js` ve `Today.jsx` dosyalarındaki tüm arayüz yazıları, örnek görevler ve hata mesajları İngilizceye çevrildi

**Üzerinde çalışılan**
- Yok

**Sırada**
- 2. aşama: `DemoPanel.jsx` ve yeni demo endpoint'leri (`routes/demo.js`), `getWeekStart` (`dates.js`), sosyal görev API'si (`routes/social.js`), `Today.jsx` afet görevi kartı ve `seed.js` güncellemesi (24 Aralık)

**Beklediği**
- Koyu tema renk sınıfları ve `LevelBadge` (Arda) — `Today.jsx` koyu temaya geçirmek için; demo paneli ve sosyal görev API'sine bunları beklemeden başlanabilir

## Arda

Son güncelleme: 23 Aralık

**`main`de olanlar**
- Ortak tasarım ve menü (`client/src/components/`): `Layout.jsx`, `Button.jsx`, `Input.jsx`, `ErrorMessage.jsx`
- Arkadaşlık API'si (`server/routes/friends.js`): `GET /api/friends`, `POST /api/friends`, `PATCH /api/friends/:id`, `DELETE /api/friends/:id`
- Leaderboard API'si (`server/routes/friends.js`): `GET /api/leaderboard`
- Arkadaşlar sayfası (`client/src/pages/Friends.jsx`): sıralama tablosu, kullanıcı adıyla arkadaş ekleme, gelen/gönderilen istekler ve arkadaşlar listesi
- 2. aşama: `friends.js`, `Layout.jsx` ve `Friends.jsx` dosyalarındaki tüm arayüz yazıları ve hata mesajları İngilizceye çevrildi
- 2. aşama: koyu tema renk sınıfları (`client/src/index.css`), ortak bileşenlerin (`Layout`, `Button`, `Input`, `ErrorMessage`) ve `Friends.jsx`'in koyu temaya geçmesi, üst menüye `About` bağlantısı ve `LevelBadge.jsx` (leaderboard ve arkadaş listelerinde rozetler)

**Üzerinde çalışılan**
- Yok

**Sırada**
- Fırat'ın `DemoPanel.jsx` bileşeni `main`'e gelince `Layout.jsx`'e eklemek
- Test listesi, hata düzeltme ve sunum provası (25-26 Aralık)

**Beklediği**
- `client/src/components/DemoPanel.jsx` (Fırat): `Layout.jsx`'e eklemek için
- `client/public/levels/` rozet SVG'leri (Alper): rozetleri görsel olarak kontrol etmek için
