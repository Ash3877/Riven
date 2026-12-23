# Riven

Riven, oyunlaştırılmış bir kişisel gelişim sitesidir. Kullanıcı kendine günlük görevler koyar ("1 saat ders çalış", "30 dk hareket et"), her gün tik atar ve yeterince istikrarlı olursa seviye atlar. Seviye arttıkça görev sayısı ve gereken istikrar artar.

Bu, 3 öğrencinin "Web Application Development" dersi projesidir. Teslim: 26 Aralık 2026 Cumartesi (23 Aralık'tan ertelendi).

Proje iki aşamada geliştirilir. 1. aşama (temel uygulama) bitti ve `main`de. 2. aşamanın kapsamı ve iş bölümü "İş bölümü ve sıra" içindeki "2. aşama" başlığındadır.

## Her oturumun başında

1. Kendi dalında olduğunu kontrol et (`git branch`). Değilsen kendi dalına geç.
2. `git pull origin main` ile `main`deki yenilikleri kendi dalına çek.
3. `DURUM.md` dosyasını oku: kim neyi bitirdi, `main`de ne var, kim neyi bekliyor.
4. Bu bilgilerle bize kısaca durumu ve sıradaki işi söyle, sonra onay bekle.

## Çalışma akışı

Fırat ve Arda bu akışı ezbere bilmek zorunda değil. Sıradaki adımı sen bilirsin ve uygularsın. Bize "hangisini yapalım?" diye seçenek sunma.

Her parça için sıra hep aynıdır:
1. Parçayı yaz ve dene.
2. Başkasının kullanacağı bir fonksiyon yazdıysan "Ortak arayüzler" bölümünü güncelle.
3. Ne yaptığını açıkla (aşağıdaki "Bizimle nasıl çalışmalısın" bölümüne göre).
4. Sadece şunu sor: "Commit edip push edeyim mi?" Evet denirse kendi dalına commit et ve push et.
5. Bugünün planında başka parça varsa onu söyle ve "Başlayayım mı?" diye sor.
6. Bugünün parçaları bittiyse: `DURUM.md`'deki kendi bölümünü güncelle, commit ve push et. Sonra bize Pull Request açmayı adım adım anlat. Adres: `https://github.com/Ash3877/Riven/compare/main...DAL_ADI` (DAL_ADI yerine kendi dalımız). Ardından "Alper'e PR açtığını haber ver" de.

Soru sorma kuralları:
- Bize sadece evet / hayır ile cevaplanabilecek sorular sor.
- Teknik bir karar gerekiyorsa (dosyayı nasıl bölmeli, hangi sırayla yapmalı gibi) seçenek sunma. Bu dosyaya en uygun olanı seç, ne seçtiğini ve nedenini bir cümleyle söyle.
- Karar başkasının bölümünü, ortak bir dosyayı veya bu dosyadaki bir kuralı etkiliyorsa kendin karar verme. "Bunu Alper'e sormalısın" de ve Alper'e iletilecek soruyu hazır yaz.

## Bizimle nasıl çalışmalısın

React ve Git'te yeniyiz. Sunumda her satırı açıklayabilmemiz gerekiyor, bu yüzden **anlaşılır kod, kısa veya zekice koddan önemlidir.**

- Bizimle Türkçe konuş.
- Her seferinde tek bir küçük parça yap. Bitince dur, sonraki parçaya kendiliğinden geçme.
- Başlamadan önce hangi dosyalara dokunacağını 2-3 cümleyle söyle.
- Bitince şunları anlat: hangi dosya ne yapıyor, istek tarayıcıdan veritabanına nasıl gidip geliyor, hoca bu kısımda ne sorabilir.
- Bitti demeden önce kodu çalıştırıp dene. Deneyemediğin bir şey varsa söyle.
- Bu dosyada olmayan bir özelliği veya paketi ekleme. Gerekli görüyorsan önce sor.
- Bu dosyadaki bir kural belirsiz ya da hatalıysa tahmin etme, sor.

## Teknoloji

| Katman | Kullanılacak |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS |
| Backend | Node.js, Express |
| Veritabanı | SQLite, Node'un içindeki `node:sqlite` modülü |
| Diğer paketler | `bcryptjs` (şifre), `cookie-parser` (cookie okuma) |

Kullanılmayacaklar: TypeScript, ORM, Redux, axios, JWT, hazır bileşen kütüphaneleri, Docker.

Node sürümü en az 22.13 olmalı (`node:sqlite` için). Üçümüz de aynı sürümü kullanırız.

Kod kuralları:
- Sadece JavaScript, ES modules (`import` / `export`).
- React'te fonksiyon bileşenleri, `useState` ve `useEffect` yeterli. API çağrıları `fetch` ile.
- SQL sorguları elle yazılır ve kullanıcıdan gelen değerler her zaman `?` ile verilir.
- Değişken ve fonksiyon adları İngilizce.
- Ekrandaki bütün yazılar ve sunucunun hata mesajları İngilizce.
- Kod yorumları Türkçe, çünkü kodu bizim anlatabilmemiz gerekiyor.
- Ekrandaki terimler her sayfada aynı çevrilir: Bugün → Today, Arkadaşlar → Friends, Profil → Profile, görev → task, tik → check-in (tik atmak → check in), seviye → level, dönem → period, seviye atlamak → level up, istek → request, kullanıcı adı → username, şifre → password, giriş yap → Log in, kayıt ol → Sign up, çıkış yap → Log out, yükleniyor → Loading...
- Yorumlar kısa olsun ve kodun neden öyle olduğunu anlatsın.

## Klasör yapısı

```
riven/
  AGENTS.md            proje kuralları (bu dosya), bütün AI araçları okur
  CLAUDE.md            sadece "@AGENTS.md" satırı: Claude Code'un bu dosyayı okuması için
  DURUM.md             kim neyi bitirdi, neyi bekliyor
  README.md            kurulum ve çalıştırma adımları
  .gitignore           node_modules, dist, *.db
  server/
    package.json
    index.js           Express'i başlatır, route dosyalarını bağlar
    db.js              veritabanını açar, schema.sql'i çalıştırır
    schema.sql         tablolar
    seed.js            veritabanını sıfırlar, örnek veri doldurur
    auth.js            requireLogin: oturumu kontrol eder
    dates.js           getToday, addDays
    levels.js          seviye tablosu ve updatePeriod
    socialTasks.js     sosyal görevlerin içerikleri (sadece veri, kod yok)
    routes/
      account.js       kayıt, giriş, çıkış, profil
      tasks.js         bugün, görevler, tikler
      friends.js       arkadaşlar, leaderboard
      demo.js          sadece demo modunda
      social.js        haftalık afet görevi (sonra: farkındalık günleri, ekstra görevler)
  client/
    package.json
    public/levels/     seviye rozetleri: level-1.svg ... level-10.svg
    vite.config.js     /api isteklerini Express'e yönlendirir
    src/
      main.jsx
      App.jsx          sayfa yolları
      api.js           fetch için tek küçük yardımcı fonksiyon
      index.css
      pages/           Login, Register, Tutorial, Today, Friends, Profile, About
      components/      Button, Input, Layout, LevelBadge, DemoPanel gibi ortak parçalar
```

Geliştirirken iki terminal açılır: `server` içinde `npm run dev`, `client` içinde `npm run dev`.
Sunumda `client` build edilir ve Express `client/dist` klasörünü de sunar. Böylece tek komut ve tek adres yeter.

## Oyun kuralları

| Seviye | Görev sayısı | Süre (gün) | Gereken oran | En az tik |
|---|---|---|---|---|
| 1 | 2 | 7 | %70 | 10 / 14 |
| 2 | 2 | 7 | %75 | 11 / 14 |
| 3 | 3 | 7 | %80 | 17 / 21 |
| 4 | 4 | 10 | %80 | 32 / 40 |
| 5 | 5 | 10 | %85 | 43 / 50 |
| 6 | 6 | 14 | %85 | 72 / 84 |
| 7 | 7 | 14 | %85 | 84 / 98 |
| 8 | 8 | 21 | %90 | 152 / 168 |
| 9 | 9 | 21 | %90 | 171 / 189 |
| 10 | 10 | yok | yok | son seviye |

Bu tablo kodda tek yerde, `levels.js` içinde durur.

**Görevler**
- Bütün görevler günlüktür.
- Kullanıcının görev sayısı, seviyesinin istediği sayıdan azsa "yeni görev ekle" ekranı çıkar. Bu sırada `period_start` NULL olur ve tik atılamaz.
- Görev sayısı tamamlandığı an `period_start` bugün olur ve dönem başlar.
- Görev adı yalnızca içinde bulunulan dönemde hiç tik atılmamışsa değiştirilebilir. Görev silme yoktur.

**Tikler**
- Yalnızca bugün için tik atılabilir veya kaldırılabilir. Tarihi sunucu belirler, tarayıcıdan tarih alınmaz.

**Dönem sonu**
- Dönemin son günü `period_start + süre - 1` günüdür. Bugün bu günden sonraysa dönem bitmiştir.
- Başarı kontrolü tam sayıyla yapılır: `tik * 100 >= oran * görevSayısı * süre`. Sadece o dönemin tarihleri arasındaki tikler sayılır.
- Başarılıysa seviye 1 artar. Yeni seviye daha fazla görev istiyorsa `period_start` NULL olur, istemiyorsa yeni dönem bugün başlar.
- Başarısızsa seviye düşmez, aynı görevlerle yeni dönem bugün başlar.
- Sonuç `users.period_result` alanına `passed` veya `failed` olarak yazılır. Kullanıcı sonuç mesajını kapatınca alan NULL yapılır.
- 10. seviyede dönem kontrolü yapılmaz, kullanıcı günlük tiklerine devam eder.

Gece çalışan ayrı bir program yok. `levels.js` içindeki `updatePeriod(user)` bu kontrolü yapar ve `GET /api/today`, görev ve tik endpoint'lerinin en başında çağrılır. Böylece sayfa gece yarısından sonra açık kalsa bile tik doğru döneme yazılır.

**Tarih**
- Tarihler `YYYY-MM-DD` metni olarak, Europe/Istanbul saatine göre tutulur.
- Oyunla ilgili bütün kodlar bugünü `getToday()` ile alır. Demo modu bu fonksiyon sayesinde çalışır.

## Veritabanı

```sql
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY,
  username      TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  level         INTEGER NOT NULL DEFAULT 1,
  period_start  TEXT,                        -- NULL: görev eklenmesi bekleniyor
  period_result TEXT,                        -- passed, failed veya NULL
  tutorial_done INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token      TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id),
  expires_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tasks (
  id      INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  title   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS completions (
  id      INTEGER PRIMARY KEY,
  task_id INTEGER NOT NULL REFERENCES tasks(id),
  date    TEXT NOT NULL,
  UNIQUE (task_id, date)
);

CREATE TABLE IF NOT EXISTS friendships (
  id           INTEGER PRIMARY KEY,
  requester_id INTEGER NOT NULL REFERENCES users(id),
  receiver_id  INTEGER NOT NULL REFERENCES users(id),
  status       TEXT NOT NULL DEFAULT 'pending',   -- pending veya accepted
  UNIQUE (requester_id, receiver_id)
);

-- 2. aşama: kullanıcının tamamladığı sosyal görevler
CREATE TABLE IF NOT EXISTS social_completions (
  id           INTEGER PRIMARY KEY,
  user_id      INTEGER NOT NULL REFERENCES users(id),
  type         TEXT NOT NULL,      -- weekly (sonra: awareness, extra)
  task_key     TEXT NOT NULL,      -- socialTasks.js içindeki görevin key'i
  period       TEXT NOT NULL,      -- weekly: o haftanın pazartesisi
  answer       TEXT,               -- weekly: "What did you learn?" cevabı
  completed_at TEXT NOT NULL,      -- getToday() tarihi
  UNIQUE (user_id, type, task_key, period)
);
```

Sosyal görevlerin kendisi (başlık, kaynak) veritabanında değil, `server/socialTasks.js` içinde sabit listelerdir. Tabloda sadece kullanıcının neyi tamamladığı tutulur.

Yüzde, toplam tik ve sıralama kaydedilmez, `completions` tablosundan hesaplanır.

## REST API

Bütün cevaplar JSON'dur. Hatalar uygun HTTP koduyla `{ "error": "English message" }` şeklinde döner. Kayıt ve giriş dışındaki her endpoint giriş ister.

| Endpoint | İş |
|---|---|
| `POST /api/register` | `{ username, password }` ile hesap açar ve giriş yapar |
| `POST /api/login` | Giriş yapar |
| `POST /api/logout` | Oturumu veritabanından ve cookie'yi siler |
| `GET /api/me` | Profil: kullanıcı adı, seviye, toplam tik, katılma tarihi, `tutorial_done` |
| `PATCH /api/me` | Tutorial'ı bitti yapar veya dönem sonucu mesajını kapatır |
| `GET /api/today` | Görevler, bugünkü tikler, seviye, dönem ilerlemesi, kalan gün, dönem sonucu, demo modu açık mı |
| `POST /api/tasks` | `{ title }` ile görev ekler, seviyenin görev sınırını aşamaz |
| `PUT /api/tasks/:id` | Görev adını değiştirir |
| `POST /api/tasks/:id/complete` | Bugün için tik atar |
| `DELETE /api/tasks/:id/complete` | Bugünkü tiki kaldırır |
| `GET /api/friends` | Arkadaşlar, gelen istekler, gönderilen istekler |
| `POST /api/friends` | `{ username }` ile istek gönderir |
| `PATCH /api/friends/:id` | İsteği kabul eder, sadece isteği alan kişi yapabilir |
| `DELETE /api/friends/:id` | Reddeder, geri çeker veya arkadaşlıktan çıkarır |
| `GET /api/leaderboard` | Ben ve kabul edilmiş arkadaşlarım |
| `POST /api/demo/next-day` | Sadece demo modunda vardır, bugünü bir gün ileri alır. 2. aşamada `{ days }` alır (1-30, verilmezse 1) |
| `GET /api/demo/status` | 2. aşama, sadece demo modunda vardır: `{ today }` |
| `POST /api/demo/set-level` | 2. aşama, sadece demo modunda: `{ level }` ile giriş yapan kullanıcıyı o seviyeye taşır |
| `GET /api/social` | 2. aşama: bu haftanın afet görevi ve tamamlanıp tamamlanmadığı |
| `POST /api/social/weekly` | 2. aşama: `{ answer }` ile bu haftanın afet görevini tamamlar |
| `GET /api/me/learnings` | 2. aşama: kullanıcının afet görevlerine yazdığı cevaplar, en yeni en üstte |
| `GET /api/me/stats` | 2. aşama (ikinci kısım): istatistikler ve başarılar |
| `POST /api/social/extra/:key` | 2. aşama (ikinci kısım): bugünün ekstra görevlerinden birini tamamlar |
| `POST /api/demo/next-awareness-day` | 2. aşama (ikinci kısım), sadece demo modunda: bugünü bir sonraki farkındalık gününe ileri alır |

Kontroller:
- Kullanıcı adı 3-20 karakter, sadece harf, rakam ve `_` içerir. Şifre en az 8 karakter, görev adı 1-60 karakter.
- Bir kullanıcı başkasının görevine veya arkadaşlık kaydına dokunamaz.
- Kendine istek gönderilemez. İki kişi arasında yönü ne olursa olsun tek kayıt olabilir.
- Leaderboard sırası: önce seviye, eşitlikte toplam tik, sonra kullanıcı adı.

## Ortak arayüzler

Bir kişinin yazıp başkalarının kullandığı fonksiyon ve biçimler. Başkasının kullanacağı yeni bir şey yazan kişi buraya ekler. Buradaki bir şeyi değiştirmek gerekirse önce ekibe sorulur.

**JSON alan adları**
- Cevaplardaki alan adları veritabanı sütun adlarıyla aynıdır (snake_case): `created_at`, `tutorial_done`, `period_start` gibi. Hesaplanan alanlar da aynı biçimde yazılır: `total_ticks`.

**`GET /api/me`** (Alper, hazır)
- Cevap: `{ username, level, total_ticks, created_at, tutorial_done }`. `tutorial_done` 0 veya 1'dir.
- Giriş yoksa 401 döner. React tarafı "kullanıcı giriş yapmış mı?" sorusunu bununla öğrenir.

**`PATCH /api/me`** (Alper, hazır)
- Tutorial'ı bitirmek: `api("/me", { method: "PATCH", body: { tutorial_done: true } })`
- Dönem sonucu mesajını kapatmak (Bugün sayfası): `api("/me", { method: "PATCH", body: { period_result: null } })`
- Cevap: `{ ok: true }`. Başka bir gövdede `400 { error }` döner.

**`server/db.js`** (hazır)
- `export default db`: açık veritabanı. `db.prepare(sql).get(...)` tek satır, `.all(...)` bütün satırlar, `.run(...)` INSERT / UPDATE / DELETE.

**`server/auth.js`** (hazır)
- `requireLogin`: route'un önüne konan middleware. `router.get("/api/today", requireLogin, (req, res) => { ... })`
- Geçerli oturumda `req.user` şu alanları taşır: `id, username, level, period_start, period_result, tutorial_done, created_at`. `password_hash` yoktur.
- Oturum yoksa veya süresi dolmuşsa `401 { error }` döner, route çalışmaz.

**Oturum biçimi** (Alper yazar, `requireLogin` okur)
- Token, `token` adlı cookie'de durur.
- `sessions.expires_at`, `new Date(...).toISOString()` biçiminde yazılır.

**`server/dates.js`** (hazır)
- `getToday()`: bugün, İstanbul saatine göre, `"YYYY-MM-DD"` (demo modunda ilerletilen gün farkını ekler).
- `addDays(date, days)`: `"YYYY-MM-DD"` alır, `"YYYY-MM-DD"` döner. `days` negatif olabilir.
- `advanceDay(days = 1)`: demo modunda bugünü verilen gün sayısı kadar ileri alır ve yeni tarihi döner.

**`server/levels.js`** (hazır)
- `LEVELS`: 1–10 arası seviye tablosu. Her seviye `{ taskCount, days, requiredRate }` taşır (10. seviyede `days` ve `requiredRate` `null`). Kullanımı: `LEVELS[user.level].taskCount`
- `updatePeriod(user)`: `req.user` nesnesini alır, dönem bittiyse veritabanını günceller ve güncel kullanıcıyı döner. Kullanımı: `const user = updatePeriod(req.user);`

**`POST /api/tasks`** (Fırat, hazır)
- İstek: `{ title }` (1–60 karakter). Giriş gerektirir.
- Cevap (`201`): `{ id, title, period_start }`. Seviyenin görev sayısına ulaşıldığında `period_start` bugünün tarihi olur, eksikse `null` döner.
- Görev sınırı doluysa veya başlık geçersizse `400 { error }` döner.

**Demo modu bilgisi** (hazır)
- Her dosya `process.argv.includes("--demo")` ile kendisi okur.

**`client/src/api.js`** (hazır)
- `api(path, options)`: `path` başında `/api` olmadan yazılır. Cevabın JSON'unu döner.
  - `const data = await api("/today");`
  - `await api("/login", { method: "POST", body: { username, password } });`
- Hata kodunda (400, 401, 404...) sunucunun `error` mesajıyla `Error` fırlatır. Sayfada `try/catch` ile yakalanıp `err.message` gösterilir.
- Cookie'ler tarayıcı tarafından kendiliğinden gönderilir, ayrıca bir şey yapmak gerekmez.

**Sayfa yolları** (`client/src/App.jsx`, hazır)
- `/` Bugün, `/login`, `/register`, `/about` (giriş istemez), `/tutorial`, `/friends`, `/profile`. Her sayfa `client/src/pages/` içinde kendi dosyasındadır.

**`client/src/components/Layout.jsx`** (Arda, hazır — 2. aşama koyu tema)
- Giriş yapılmış sayfaların (`Today`, `Friends`, `Profile`) ortak çerçevesi, koyu temalı üst menüsü (`Today`, `Friends`, `Profile`, `About`) ve demo modunda sağ altta görünen `DemoPanel`.
- Kullanımı: `<Layout title="Profile">...içerik...</Layout>` (`title` isteğe bağlıdır; verilmezse `<h1>` çizilmez).

**`client/src/components/Button.jsx`** (Arda, hazır — 2. aşama koyu tema)
- `accent` dolgulu ana buton (`variant="primary"`, varsayılan) veya `surface-2` zeminli ikincil buton (`variant="secondary"`).
- Varsayılan `type="button"`'dır; form gönderen butonlarda `type="submit"` verilir.
- Kullanımı: `<Button type="submit" disabled={loading}>Save</Button>` veya `<Button variant="secondary" onClick={...}>Cancel</Button>`.

**`client/src/components/Input.jsx`** (Arda, hazır — 2. aşama koyu tema)
- Etiketli (`label`), `surface-2` zeminli metin kutusu ve isteğe bağlı alt açıklama (`hint`).
- Kullanımı: `<Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} hint="3-20 characters" />`.

**`client/src/components/ErrorMessage.jsx`** (Arda, hazır — 2. aşama koyu tema)
- `danger` renkli çerçeve ve kalın yazılı hata kutusu. `message` boşsa hiçbir şey çizmez.
- Kullanımı: `<ErrorMessage message={error} />`.

**2. aşama arayüzleri** (henüz yok, yazan kişi "hazır" yapar)

- **Renk sınıfları** (Arda, `client/src/index.css`, hazır): `@theme` içinde tanımlı; sayfalarda renk kodu yazılmaz, Tasarım bölümündeki sınıflar kullanılır: `bg-bg`, `bg-surface`, `bg-surface-2`, `border-line`, `text-text`, `text-muted`, `bg-accent`, `hover:bg-accent-hover`, `border-danger`, `text-danger`, `text-success` gibi.
- **`client/src/components/LevelBadge.jsx`** (Arda, hazır): `<LevelBadge level={3} />` seviyenin rozetini (`/levels/level-N.svg`) çizer. İsteğe bağlı `size` (piksel, varsayılan `24`) ve `className` prop'ları alır.
- **`server/socialTasks.js`** (Alper, sadece veri): `export const WEEKLY_TASKS = [{ key, title, description, sourceName, sourceUrl }]` (21 görev, kaynaklar: e-Devlet, Ready.gov, WHO). `key` hiç değişmez, veritabanında bu tutulur.
- **`getWeekStart(date)`** (Fırat, `server/dates.js`, hazır): verilen tarihin haftasının pazartesisini `"YYYY-MM-DD"` olarak döner.
- **Bu haftanın görevi** (Fırat, hazır): `2026-01-05` pazartesisinden bu yana geçen hafta sayısı `WEEKLY_TASKS.length`'e bölünür, kalan sıradaki görevdir. Liste bitince başa döner.
- **`GET /api/social`** (Fırat, hazır): `{ weekly: { key, title, description, source_name, source_url, week_start, week_end, completed, answer } }`
- **`POST /api/social/weekly`** (Fırat, hazır): `{ answer }`. Cevap boşlukları silindikten sonra 10-500 karakter olmalı. Aynı hafta ikinci kez tamamlanamaz (`409`).
- **`GET /api/me/learnings`** (Alper, `account.js`, hazır): `{ learnings: [{ title, answer, completed_at }] }`, en yeni en üstte. Başlık `socialTasks.js`'ten `key` ile bulunur.
- **`client/src/components/DemoPanel.jsx`** (Fırat, hazır): `<DemoPanel />` prop almaz; `GET /api/demo/status` 404 dönerse hiçbir şey çizmez. `Layout` onu her sayfada çizer (eklendi).

**2. aşama, ikinci kısım arayüzleri** (henüz yok, yazan kişi "hazır" yapar)

- **`server/socialTasks.js`, yeni listeler** (Alper, sadece veri, hazır: 6 farkındalık günü, 10 ekstra görev):
  - `export const AWARENESS_DAYS = [{ key, month, day, title, description, sourceName, sourceUrl }]`: her yıl aynı tarihte olan farkındalık günleri. `month` 1-12, `day` 1-31 sayıdır.
  - `export const EXTRA_TASKS = [{ key, title, description, sourceName, sourceUrl }]`: isteğe bağlı küçük sosyal sorumluluk görevleri.
- **Bugünün ekstra görevleri** (Fırat, hazır): her gün listeden sırayla 2 görev seçilir. `n` = `2026-01-05`'ten bugüne geçen gün sayısı; görevler `EXTRA_TASKS[(2 * n) % length]` ve `EXTRA_TASKS[(2 * n + 1) % length]`. Herkes aynı gün aynı görevleri görür.
- **`GET /api/social`, yeni alanlar** (Fırat, hazır): mevcut `weekly`'ye ek olarak
  - `awareness`: bugün bir farkındalık günüyse `{ key, title, description, source_name, source_url }`, değilse `null`. Sadece bilgi kartıdır, tamamlanmaz.
  - `extras`: `[{ key, title, description, source_name, source_url, completed }]` (bugünün 2 görevi).
- **`POST /api/social/extra/:key`** (Fırat, hazır): `:key` bugünün ekstra görevlerinden biri değilse `400`, bugün zaten tamamlandıysa `409`. Kayıt `social_completions`'a `type = 'extra'`, `period = bugün`, `answer = NULL` ile yazılır. Cevap (`201`): `{ key, completed_at }`. Geri alma yoktur.
- **`POST /api/demo/next-awareness-day`** (Fırat, `routes/demo.js`, hazır): `AWARENESS_DAYS` içinden bugünden **sonraki** en yakın tarihi bulur, gün farkı kadar `advanceDay(fark)` çağırır. Cevap: `{ today }`. (`next-day`'deki 1-30 sınırı burada yoktur.)
- **`GET /api/me/stats`** (Alper, `account.js`, hazır): `{ total_ticks, current_streak, longest_streak, weekly_done, extra_done, achievements: [{ key, title, description, unlocked }] }`
  - Seri (streak): en az bir check-in yapılan gün sayılır. `current_streak` bugünden (bugün henüz check-in yoksa dünden) geriye kesintisiz gün sayısıdır.
  - Başarılar kaydedilmez, her istekte bu sayılardan ve `level`'dan hesaplanır.
- **`client/src/components/Celebration.jsx`** (Arda, hazır): `<Celebration show={celebrate} onDone={() => setCelebrate(false)} />`. `show` true olunca yaklaşık 2 saniyelik bir kutlama efekti çizer (sadece CSS animasyonu, paket yok), bitince `onDone`'u çağırır. Animasyonun `@keyframes`'i `index.css`'te durur.
- **Kutlamanın tetiklenmesi** (Fırat, `Today.jsx`, hazır): bir check-in'den sonra bugünün **bütün** görevleri tamamlanmışsa `setCelebrate(true)`. Sayfa ilk açıldığında zaten hepsi tamamsa kutlama çıkmaz.

## Giriş ve "beni hatırla"

- Şifre `bcryptjs` ile hash'lenir, düz metin olarak saklanmaz ve hiçbir cevapta dönmez.
- Girişte `crypto.randomBytes(32)` ile bir token üretilir. Token `sessions` tablosuna ve 30 günlük bir cookie'ye yazılır.
- Cookie ayarları: `httpOnly: true`, `sameSite: "lax"`.
- Oturum süresi gerçek saate göre kontrol edilir, demo modundaki tarihe göre değil.
- Giriş hatasında "kullanıcı adı veya şifre yanlış" denir, hangisinin yanlış olduğu söylenmez.

## Sayfalar

1. **Giriş / Kayıt:** sade bir form. Riven'ın ne olduğunu anlatan tek cümle.
2. **Tutorial:** ilk girişte 3 kısa ekran. (1) Görevlerini seç. (2) Her gün tik at. (3) İstikrarlı ol, seviye atla. Ardından ilk iki görev seçilir.
3. **Bugün (ana sayfa):** seviye, görev listesi, dönem ilerleme çubuğu, gereken oran, kalan gün. Dönem bittiyse sonuç mesajı, eksik görev varsa görev ekleme formu. 2. aşamada: haftalık afet görevi kartı; ikinci kısımda farkındalık günü kartı (sadece o gün, en üstte), "Extra tasks" bölümü (2 görev, "Done" butonu) ve bütün görevler tamamlanınca kutlama.
4. **Arkadaşlar:** kullanıcı adıyla ekleme, gelen ve gönderilen istekler, leaderboard.
5. **Profil:** kullanıcı adı, seviye, toplam tik, katılma tarihi, çıkış butonu. 2. aşamada "What I learned" (Öğrendiklerim) bölümü eklenir; ikinci kısımda "Stats" (sayılar) ve "Achievements" (kilitli / açık başarılar) bölümleri.
6. **About (2. aşama):** `/about`, giriş yapmadan da açılır. Riven'ın ne olduğu, amacı, nasıl kullanıldığı ve özellikleri. Giriş sayfasından ve üst menüden bağlantı verilir.

Her sayfada yükleniyor, hata ve boş liste durumları görünmeli.

## Tasarım

2. aşamada tasarım değişti: Discord'dan esinlenen, hafif premium hissettiren **tek bir koyu tema**. Açık tema ve tema düğmesi yok.

Renkler `client/src/index.css` içinde Tailwind'in `@theme` bloğunda tek yerde tanımlanır. Sayfalarda renk kodu (`#...`) yazılmaz, bu sınıflar kullanılır:

| Ad | Renk | Nerede |
|---|---|---|
| `bg` | `#1e1f22` | sayfa zemini |
| `surface` | `#2b2d31` | kartlar, menü |
| `surface-2` | `#313338` | kart içindeki alanlar, input zemini |
| `line` | `#3f4147` | ince çizgiler, çerçeveler |
| `text` | `#f2f3f5` | ana yazı |
| `muted` | `#b5bac1` | ikincil yazı |
| `accent` | `#5865f2` | ana buton, vurgu, tamamlanan görev |
| `accent-hover` | `#4752c4` | ana butonun üzerine gelince |
| `danger` | `#f23f43` | hata mesajı |
| `success` | `#23a55a` | başarı mesajı |

- Kartlar hafif yuvarlatılmış köşeli (`rounded-lg`), bol boşluk.
- Ana buton `accent` dolgulu, ikincil buton `surface-2` zeminli.
- Tamamlanan görev `accent` dolgulu kutu ve üstü çizili `muted` yazıyla gösterilir.
- Hata mesajı `danger` renkli çerçeve ve kalın yazıyla gösterilir.
- Her seviyenin bir rozeti vardır (`client/public/levels/level-N.svg`). Rozetler seviye arttıkça daha gösterişli olur. Bugün, Profil ve leaderboard'da görünür.
- Telefonda ve bilgisayarda düzgün görünmeli.

## Demo modu (sunum için)

Seviye atlamak en az 7 gün sürdüğü için sunumda zamanı ilerletmemiz gerekiyor.

- Server `node index.js --demo` ile açılırsa demo modu çalışır. Normal modda `/api/demo/next-day` endpoint'i hiç yoktur.
- `dates.js` içinde bir gün farkı değişkeni tutulur, `getToday()` bunu ekler. Server yeniden başlayınca sıfırlanır.
- Demo modunda Bugün sayfasında "Sonraki güne geç" butonu görünür.
- 2. aşamada bu buton, giriş yapılmış her sayfada sağ alt köşede duran küçük bir **demo paneline** (`DemoPanel`) taşınır. Panelde: "+1 day", "+7 days" ve "Go to level" (1-10).
- "Go to level": kullanıcının seviyesini seçilen seviye yapar, görev sayısı eksikse "Demo task 1", "Demo task 2" gibi görevler ekler, `period_result` NULL ve `period_start` bugün olur. Sadece mevcut seviyeden yükseğe gidilebilir (görev silme olmadığı için). Geri dönmek için `npm run seed`.
- Panelde bir işlem yapılınca sayfa yenilenir (`window.location.reload()`), böylece her sayfa yeni tarihi ve seviyeyi gösterir.
- İkinci kısımda panele "Next awareness day" düğmesi eklenir: farkındalık günü kartını sunumda göstermek için.

`npm run seed` veritabanını sıfırlar ve şunları oluşturur:
- `demo` kullanıcısı (şifre: `riven123`): 2. seviye, dönemin 7. ve son günü, bugüne kadar 10 tik, bugün henüz tik yok, tutorial tamamlanmış.
- 2. aşamada seed `social_completions` tablosunu da temizler (yoksa `users` silinemez) ve `demo` için geçmiş haftalardan 1-2 "What I learned" kaydı ekler. İkinci kısımda geçmiş günlerden birkaç ekstra görev kaydı da ekler, böylece Profil'deki istatistikler boş görünmez.
- Farklı seviyelerde 3 arkadaş ve `demo` kullanıcısına gelmiş 1 bekleyen istek.

Sunum akışı: `demo` ile gir, bir görevi işaretle (11/14, %75 geçildi), "Sonraki güne geç", 3. seviyeye çıkış ve yeni görev ekranı.

## Git kuralları

- Dallar: `main` ve kişi başı bir dal: `alper`, `firat`, `arda`. Başka dal açılmaz.
- `main` her zaman çalışır durumda kalır, doğrudan `main`e commit atılmaz. Tek istisna projenin ilk iskeletidir.
- Herkes yalnızca kendi dalında çalışır. Bir parça bitip denendiğinde GitHub'da Pull Request açılır ve `main`e birleştirilir.
- Pull Request açmadan önce `DURUM.md`'deki kendi bölümün güncellenir, böylece durum kodla birlikte `main`e gelir. Herkes sadece kendi bölümünü değiştirir.
- Başkasının kullanacağı yeni bir fonksiyon yazıldıysa "Ortak arayüzler" bölümüne de eklenir.
- Başkasının işine ihtiyaç duyulursa, o iş `main`e birleştikten sonra kendi dala `main` çekilir (`git pull origin main`).
- Commit'ler küçük olsun, mesajı ne yapıldığını anlatsın. Commit ve push'tan önce bize sor.
- Commit mesajları İngilizce yazılır. Örnek: `Add server skeleton with Express and SQLite`.
- Commit mesajlarına `Co-Authored-By` gibi AI imza satırları eklenmez.
- Commit'ler bu bilgisayarda ayarlı Git kullanıcısıyla atılır. `user.name`, `user.email`, commit yazarı veya tarihi değiştirilmez.
- Başkasının bölümündeki bir dosyayı değiştirmen gerekiyorsa önce söyle.

## İş bölümü ve sıra

Herkes kendi bölümünü kendi bilgisayarında yapar.

İlk iskelet (Alper) ortak temelleri içerir: `schema.sql`, `db.js`, `auth.js` içindeki `requireLogin`, `dates.js` ve `client/src/api.js`. Böylece kimse başkasını beklemeden başlayabilir.

`routes/` içindeki dosyalar `index.js`'e zaten bağlıdır. Herkes sadece kendi route dosyasının içini doldurur, `index.js`'e dokunmaz. Yollar dosyanın içinde tam yazılır: `router.post("/api/login", ...)` gibi.

- **A: Alper** kayıt, giriş, oturum, profil, tutorial (`account.js`, `auth.js`)
- **B: Fırat** görevler, tikler, seviyeler, demo modu (`tasks.js`, `levels.js`, `dates.js`, `seed.js`)
- **C: Arda** arkadaşlar, leaderboard, ortak tasarım (`friends.js`, `components/`)

| Gün | A (Alper) | B (Fırat) | C (Arda) |
|---|---|---|---|
| Cum 18 | Repo ve iskelet | | |
| Cmt 19 | Kayıt, giriş, beni hatırla | `seed.js`, `levels.js` | Ortak tasarım, menü |
| Paz 20 | Profil | Görev ekleme, tik atma | Arkadaş ekleme |
| Pzt 21 | Tutorial | Seviye atlama, demo modu | Leaderboard |
| Sal 22 | Birleştirme, hata düzeltme | Birleştirme, hata düzeltme | Birleştirme, hata düzeltme |
| Çar 23 | Prova, teslim | Prova, teslim | Prova, teslim |

### 2. aşama

Kapsam (önce bunlar):
1. Bütün sitenin İngilizceye çevrilmesi
2. Koyu tema ve seviye rozetleri
3. Demo paneli
4. About sayfası
5. Haftalık afet görevi ve Profil'de "What I learned"

Bu beşi bitti ve `main`de. İkinci kısım aşağıda.

| Kişi | 2. aşama işleri | Dosyalar |
|---|---|---|
| Alper | About sayfası, `socialTasks.js` içerikleri (resmi kaynaklı), `GET /api/me/learnings` ve Profil'de "What I learned", rozet SVG çizimleri | `pages/About.jsx`, `socialTasks.js`, `account.js`, `pages/Profile.jsx`, `public/levels/` |
| Fırat | Demo paneli ve demo endpoint'leri, `getWeekStart`, sosyal görev API'si, Bugün sayfasında afet görevi kartı, seed güncellemesi | `components/DemoPanel.jsx`, `routes/demo.js`, `dates.js`, `routes/social.js`, `pages/Today.jsx`, `seed.js` |
| Arda | Koyu tema renkleri, ortak bileşenlerin ve `Layout`'un yeni temaya geçmesi, `LevelBadge`, menüye About bağlantısı ve `DemoPanel` | `index.css`, `components/` (DemoPanel hariç) |
| Herkes | Kendi dosyalarındaki bütün yazıları ve hata mesajlarını İngilizceye çevirmek | kendi dosyaları |

| Gün | Alper | Fırat | Arda |
|---|---|---|---|
| Çar 23 | Bu dosyanın güncellenmesi, İngilizceye çeviri | İngilizceye çeviri | İngilizceye çeviri |
| Per 24 | About, afet görevi içerikleri, rozetler, What I learned | Demo paneli, sosyal görev API'si, afet görevi kartı | Koyu tema, LevelBadge |
| Cum 25 | Öğlene kadar bitirme, sonra test listesi | aynı | aynı |
| Cmt 26 | Prova, teslim | Prova, teslim | Prova, teslim |

Sıra önemli: önce İngilizceye çeviri birleştirilir, sonra yeni özellikler İngilizce olarak yazılır. Böylece aynı satırlar iki kez değişmez ve çakışma çıkmaz.

Güvenlik kuralı: Cuma öğleden sonraya kadar bitmeyen bir özelliğin Pull Request'i birleştirilmez. Çalışan proje her zaman `main`de güvende kalır.

### 2. aşama, ikinci kısım (24 Aralık)

Hiçbiri seviye sistemine dokunmaz. Ayrıntılar "2. aşama, ikinci kısım arayüzleri" bölümünde.

| Kişi | İşler | Dosyalar |
|---|---|---|
| Alper | `AWARENESS_DAYS` ve `EXTRA_TASKS` içerikleri (resmi kaynaklı), `GET /api/me/stats`, Profil'de Stats ve Achievements | `socialTasks.js`, `account.js`, `pages/Profile.jsx` |
| Fırat | `GET /api/social`'a `awareness` ve `extras`, `POST /api/social/extra/:key`, `POST /api/demo/next-awareness-day` ve paneldeki düğme, Bugün sayfasında farkındalık kartı, Extra tasks bölümü ve kutlamanın tetiklenmesi, seed | `routes/social.js`, `routes/demo.js`, `components/DemoPanel.jsx`, `pages/Today.jsx`, `seed.js` |
| Arda | `Celebration.jsx` ve animasyonu, `Layout`'ta `<main>`'e `pb-40` (demo paneli telefonda içeriği kapatmasın) | `components/Celebration.jsx`, `index.css`, `components/Layout.jsx` |

Sıra: Alper önce `socialTasks.js`'e iki listeyi en az birer örnekle ekler ve birleştirir, Fırat bunu bekler (içerik sonra çoğalır). Arda'nın `Celebration` bileşeni birleşince Fırat onu `Today.jsx`'e bağlar. Birbirini beklemeden başlanabilir: Fırat önce demo endpoint'ini ve seçme mantığını yazabilir.

Bağımlılıklar (2. aşama):
- Sayfaların yeni temaya geçmesi Arda'nın renk sınıflarına bağlıdır. Arda'nınki birleşene kadar sayfalar eski renklerle kalır, sonra herkes kendi sayfasını yeni sınıflara geçirir.
- Fırat'ın afet görevi kartı, Alper'in `socialTasks.js` dosyasına bağlıdır. Dosya iskelette en az bir görevle hazırdır, içerik sonra çoğalır.
- Alper'in "What I learned" bölümü, Fırat'ın `social_completions`'a yazdığı kayıtlara bağlıdır. Tablo iskelette hazırdır, Alper deneme için kaydı elle ekleyebilir.

Bağımlılıklar (1. aşama):
- Tutorial'daki görev seçimi, Fırat'ın görev ekleme endpoint'ine (`POST /api/tasks`) bağlıdır.
- Sayfalar Arda'nın ortak bileşenlerini kullanır. Bileşenler hazır olana kadar düz HTML elemanlarıyla yazılır, sonra değiştirilir.

## Proje ne zaman bitmiş sayılır

- [ ] Repo yeni indirilmiş bir bilgisayarda README'yi izleyerek çalışıyor.
- [ ] Kayıt olan kişi tutorial'ı görüyor, iki görev seçiyor ve dönemi başlıyor.
- [ ] Tarayıcı kapatılıp açılınca giriş devam ediyor, çıkış yapınca bitiyor.
- [ ] Geçmiş güne tik atılamıyor, aynı gün ikinci tik oluşmuyor.
- [ ] 2. seviyede 11 tik ile seviye atlanıyor, 10 tik ile atlanmıyor.
- [ ] 1. seviyeden 2'ye geçince yeni görev istenmiyor, 2'den 3'e geçince isteniyor.
- [ ] Başka kullanıcının görevi API üzerinden değiştirilemiyor.
- [ ] Leaderboard'da sadece ben ve kabul edilmiş arkadaşlarım var.
- [ ] Sunum akışı baştan sona sorunsuz çalışıyor.

2. aşama:
- [ ] Ekranda hiçbir Türkçe yazı veya hata mesajı kalmadı.
- [ ] Bütün sayfalar koyu temada ve telefonda düzgün görünüyor.
- [ ] Demo panelinden 6. seviyeye gidilip o seviyenin ekranı ve rozeti gösterilebiliyor.
- [ ] Bu haftanın afet görevi Bugün sayfasında görünüyor, kaynağı tıklanabiliyor. Boş veya çok kısa cevapla tamamlanamıyor.
- [ ] Tamamlanan afet görevinin cevabı Profil'deki "What I learned" bölümünde görünüyor.
- [ ] About sayfası giriş yapmadan açılıyor.

2. aşama, ikinci kısım:
- [ ] Profil'de istatistikler doğru: toplam check-in, şu anki ve en uzun seri, tamamlanan afet ve ekstra görev sayısı.
- [ ] Başarılar kilitli / açık olarak görünüyor ve koşulu sağlanınca açılıyor.
- [ ] Bugün sayfasında her gün 2 ekstra görev var, "Done" ile tamamlanıyor, yenileyince tamamlanmış kalıyor.
- [ ] Demo panelindeki "Next awareness day" ile farkındalık günü kartı gösterilebiliyor; başka günlerde kart görünmüyor.
- [ ] Günün son görevi işaretlenince kutlama animasyonu çıkıyor ve kendiliğinden kayboluyor.
