// Tarihler "YYYY-MM-DD" metni olarak tutulur. Bu biçimde metin karşılaştırması
// tarih karşılaştırmasıyla aynı sonucu verir: "2026-12-09" < "2026-12-10".

// Demo modunda bugünü ileri almak için gün farkı. Server yeniden başlayınca sıfırlanır.
let dayOffset = 0;

// Bir tarihe gün ekler. days negatifse geriye gider.
export function addDays(date, days) {
  // Saat farkları karışmasın diye hesabı UTC'de yapıyoruz.
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Bugünün tarihi, İstanbul saatine göre.
// Oyunla ilgili bütün kodlar bugünü buradan alır; demo modu gün farkını buraya ekler.
export function getToday() {
  // "en-CA" biçimi tarihi doğrudan YYYY-MM-DD olarak yazar.
  const realToday = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });
  if (dayOffset === 0) {
    return realToday;
  }
  return addDays(realToday, dayOffset);
}

// Demo modunda bugünü verilen gün sayısı kadar (varsayılan 1) ileri alır ve yeni tarihi döner.
export function advanceDay(days = 1) {
  dayOffset += days;
  return getToday();
}

// Verilen tarihin içinde bulunduğu haftanın pazartesisini "YYYY-MM-DD" olarak döner.
export function getWeekStart(date) {
  const d = new Date(date + "T00:00:00Z");
  // getUTCDay(): Pazar = 0, Pazartesi = 1 ... Cumartesi = 6.
  // Pazartesi'yi 0, Pazar'ı 6 yapmak için (gün + 6) % 7 hesaplıyoruz.
  const daysSinceMonday = (d.getUTCDay() + 6) % 7;
  return addDays(date, -daysSinceMonday);
}
