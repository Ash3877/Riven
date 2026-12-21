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

**Üzerinde çalışılan**
- Yok

**Sırada**
- Tutorial (21 Aralık). Fırat'ın `POST /api/tasks` endpoint'ini kullanır, hazır.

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

Son güncelleme: 19 Aralık

**`main`de olanlar**
- Yok

**Üzerinde çalışılan**
- Yok

**Sırada**
- Ortak tasarım ve menü (`client/src/components/`)

**Beklediği**
- Yok. Client iskeleti `main`de, başlanabilir.
