# Riven

Oyunlaştırılmış kişisel gelişim sitesi: günlük görevlerini koy, her gün tik at, istikrarlı ol ve seviye atla.

"Web Application Development" dersi projesi. Ekip: Alper, Fırat, Arda.

## Gerekenler

- [Node.js](https://nodejs.org) 22.13 veya üstü (biz 26 kullanıyoruz)
- [Git](https://git-scm.com)

## Kurulum

Bir kere yapılır.

```
git clone https://github.com/Ash3877/Riven.git
cd Riven

cd server
npm install

cd ../client
npm install
```

Veritabanı (`server/riven.db`) server ilk açıldığında kendiliğinden oluşur.

## Geliştirirken çalıştırma

İki terminal açılır.

1. terminal, Express (API):
```
cd server
npm run dev
```

2. terminal, React:
```
cd client
npm run dev
```

Tarayıcıda http://localhost:5173 açılır. React `/api` isteklerini 3000 portundaki Express'e aktarır.
Kod kaydedilince ikisi de kendiliğinden yenilenir.

## Sunum için çalıştırma

Tek terminal ve tek adres yeter.

```
cd client
npm run build

cd ../server
npm run seed
npm run demo
```

Tarayıcıda http://localhost:3000 açılır.

- `npm run build`: React kodunu `client/dist` klasörüne derler. Express bu klasörü sunar.
- `npm run seed`: veritabanını sıfırlar ve örnek verileri doldurur. Server kapalıyken çalıştırılmalıdır, çünkü Windows açık veritabanı dosyasının silinmesine izin vermez.
- `npm run demo`: server'ı demo modunda açar, Bugün sayfasında "Sonraki güne geç" butonu görünür. Demo modu olmadan açmak için `npm start`.

Demo hesabı: kullanıcı adı `demo`, şifre `riven123`.
