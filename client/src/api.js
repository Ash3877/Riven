// Bütün API istekleri bu fonksiyondan geçer.
// Kullanım:
//   const data = await api("/today");
//   await api("/login", { method: "POST", body: { username, password } });
// Hata olursa sunucunun Türkçe mesajıyla Error fırlatır, sayfada try/catch ile yakalanır.
export async function api(path, options = {}) {
  let response;
  try {
    response = await fetch("/api" + path, {
      method: options.method || "GET",
      headers: { "Content-Type": "application/json" },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    // fetch sadece sunucuya hiç ulaşılamazsa hata verir (server kapalıysa gibi).
    throw new Error("Could not reach the server");
  }

  // Sunucumuz her zaman JSON döner. Yine de JSON gelmezse boş nesneyle devam ediyoruz.
  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  // 200-299 dışındaki kodlar (400, 401, 404...) hata demektir.
  if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
  }
  return data;
}
