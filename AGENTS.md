# Riven

Riven, oyunlaştırılmış bir kişisel gelişim sitesidir. Kullanıcı kendine günlük görevler koyar ("1 saat ders çalış", "30 dk hareket et"), her gün tik atar ve yeterince istikrarlı olursa seviye atlar. Seviye arttıkça görev sayısı ve gereken istikrar artar.

Bu, 3 öğrencinin "Web Application Development" dersi projesidir. Teslim: 23 Aralık 2026 Çarşamba.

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
- Değişken ve fonksiyon adları İngilizce, ekrandaki yazılar ve yorumlar Türkçe.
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
    routes/
      account.js       kayıt, giriş, çıkış, profil
      tasks.js         bugün, görevler, tikler
      friends.js       arkadaşlar, leaderboard
      demo.js          sadece demo modunda
  client/
    package.json
    vite.config.js     /api isteklerini Express'e yönlendirir
    src/
      main.jsx
      App.jsx          sayfa yolları
      api.js           fetch için tek küçük yardımcı fonksiyon
      index.css
      pages/           Login, Register, Tutorial, Today, Friends, Profile
      components/      Button, Input, Layout gibi ortak parçalar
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
```

Yüzde, toplam tik ve sıralama kaydedilmez, `completions` tablosundan hesaplanır.

## REST API

Bütün cevaplar JSON'dur. Hatalar uygun HTTP koduyla `{ "error": "Türkçe mesaj" }` şeklinde döner. Kayıt ve giriş dışındaki her endpoint giriş ister.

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
| `POST /api/demo/next-day` | Sadece demo modunda vardır, bugünü bir gün ileri alır |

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
- `advanceDay()`: demo modunda bugünü 1 gün ileri alır ve yeni tarihi döner.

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
- `/` Bugün, `/login`, `/register`, `/tutorial`, `/friends`, `/profile`. Her sayfa `client/src/pages/` içinde kendi dosyasındadır.

**`client/src/components/Layout.jsx`** (Arda, hazır)
- Giriş yapılmış sayfaların (`Today`, `Friends`, `Profile`) ortak çerçevesi ve üst menüsü (`Bugün`, `Arkadaşlar`, `Profil`).
- Kullanımı: `<Layout title="Profil">...içerik...</Layout>` (`title` isteğe bağlıdır; verilmezse `<h1>` çizilmez).

**`client/src/components/Button.jsx`** (Arda, hazır)
- Siyah dolgulu ana buton (`variant="primary"`, varsayılan) veya beyaz zeminli siyah çerçeveli ikincil buton (`variant="secondary"`).
- Varsayılan `type="button"`'dır; form gönderen butonlarda `type="submit"` verilir.
- Kullanımı: `<Button type="submit" disabled={loading}>Kaydet</Button>` veya `<Button variant="secondary" onClick={...}>İptal</Button>`.

**`client/src/components/Input.jsx`** (Arda, hazır)
- Etiketli (`label`), ince gri çerçeveli metin kutusu ve isteğe bağlı alt açıklama (`hint`).
- Kullanımı: `<Input label="Kullanıcı adı" value={username} onChange={(e) => setUsername(e.target.value)} hint="3-20 karakter" />`.

**`client/src/components/ErrorMessage.jsx`** (Arda, hazır)
- Kalın yazılı, siyah çerçeveli hata kutusu. `message` boşsa hiçbir şey çizmez.
- Kullanımı: `<ErrorMessage message={error} />`.

## Giriş ve "beni hatırla"

- Şifre `bcryptjs` ile hash'lenir, düz metin olarak saklanmaz ve hiçbir cevapta dönmez.
- Girişte `crypto.randomBytes(32)` ile bir token üretilir. Token `sessions` tablosuna ve 30 günlük bir cookie'ye yazılır.
- Cookie ayarları: `httpOnly: true`, `sameSite: "lax"`.
- Oturum süresi gerçek saate göre kontrol edilir, demo modundaki tarihe göre değil.
- Giriş hatasında "kullanıcı adı veya şifre yanlış" denir, hangisinin yanlış olduğu söylenmez.

## Sayfalar

1. **Giriş / Kayıt:** sade bir form. Riven'ın ne olduğunu anlatan tek cümle.
2. **Tutorial:** ilk girişte 3 kısa ekran. (1) Görevlerini seç. (2) Her gün tik at. (3) İstikrarlı ol, seviye atla. Ardından ilk iki görev seçilir.
3. **Bugün (ana sayfa):** seviye, görev listesi, dönem ilerleme çubuğu, gereken oran, kalan gün. Dönem bittiyse sonuç mesajı, eksik görev varsa görev ekleme formu.
4. **Arkadaşlar:** kullanıcı adıyla ekleme, gelen ve gönderilen istekler, leaderboard.
5. **Profil:** kullanıcı adı, seviye, toplam tik, katılma tarihi, çıkış butonu.

Her sayfada yükleniyor, hata ve boş liste durumları görünmeli.

## Tasarım

- Tek tema: siyah, beyaz ve gri tonları. Başka renk yok, koyu mod düğmesi yok.
- Beyaz zemin, siyah yazı, siyah dolgulu ana buton, ince gri çizgiler, bol boşluk.
- Tamamlanan görev siyah dolgulu kutu ve üstü çizili yazıyla gösterilir.
- Hata mesajı renkle değil, kalın yazı ve siyah çerçeveyle belli edilir.
- Telefonda ve bilgisayarda düzgün görünmeli.

## Demo modu (sunum için)

Seviye atlamak en az 7 gün sürdüğü için sunumda zamanı ilerletmemiz gerekiyor.

- Server `node index.js --demo` ile açılırsa demo modu çalışır. Normal modda `/api/demo/next-day` endpoint'i hiç yoktur.
- `dates.js` içinde bir gün farkı değişkeni tutulur, `getToday()` bunu ekler. Server yeniden başlayınca sıfırlanır.
- Demo modunda Bugün sayfasında "Sonraki güne geç" butonu görünür.

`npm run seed` veritabanını sıfırlar ve şunları oluşturur:
- `demo` kullanıcısı (şifre: `riven123`): 2. seviye, dönemin 7. ve son günü, bugüne kadar 10 tik, bugün henüz tik yok, tutorial tamamlanmış.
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

Bağımlılıklar:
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
