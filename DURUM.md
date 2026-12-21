# Durum

Herkes sadece kendi bölümünü günceller. Güncelleme Pull Request açmadan önce yapılır, böylece kodla birlikte `main`e gelir.

## Alper

Son güncelleme: 21 Aralık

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

**Üzerinde çalışılan**
- Yok

**Sırada**
- Birleştirme ve hata düzeltme (22 Aralık)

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

Son güncelleme: 21 Aralık

**`main`de olanlar**
- Ortak tasarım ve menü (`client/src/components/`): `Layout.jsx`, `Button.jsx`, `Input.jsx`, `ErrorMessage.jsx`
- Arkadaşlık API'si (`server/routes/friends.js`): `GET /api/friends`, `POST /api/friends`, `PATCH /api/friends/:id`, `DELETE /api/friends/:id`
- Leaderboard API'si (`server/routes/friends.js`): `GET /api/leaderboard`
- Arkadaşlar sayfası (`client/src/pages/Friends.jsx`): sıralama tablosu, kullanıcı adıyla arkadaş ekleme, gelen/gönderilen istekler ve arkadaşlar listesi

**Üzerinde çalışılan**
- Yok

**Sırada**
- Birleştirme, hata düzeltme ve sunum provası (22-23 Aralık)

**Beklediği**
- Yok
