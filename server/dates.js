// Tarihler "YYYY-MM-DD" metni olarak tutulur. Bu biçimde metin karşılaştırması
// tarih karşılaştırmasıyla aynı sonucu verir: "2026-12-09" < "2026-12-10".

// Bir tarihe gün ekler. days negatifse geriye gider.
export function addDays(date, days) {
  // Saat farkları karışmasın diye hesabı UTC'de yapıyoruz.
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Bugünün tarihi, İstanbul saatine göre.
// Oyunla ilgili bütün kodlar bugünü buradan alır. Demo modu da buraya eklenecek.
export function getToday() {
  // "en-CA" biçimi tarihi doğrudan YYYY-MM-DD olarak yazar.
  return new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });
}
