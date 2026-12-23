// Sosyal görevlerin içerikleri. Bu dosyada sadece veri var, kod yok.
// Bilgiler uydurulmaz: her görevin altında resmi bir kaynak (AFAD, e-Devlet) gösterilir.
// key hiç değiştirilmez, çünkü veritabanında (social_completions.task_key) bu tutulur.

// Haftalık afet görevleri. Her pazartesi sıradaki görev gelir, liste bitince başa döner.
export const WEEKLY_TASKS = [
  {
    key: "assembly-area",
    title: "Find your nearest emergency assembly area",
    sourceName: "e-Devlet: AFAD Emergency Assembly Area Lookup",
    sourceUrl: "https://www.turkiye.gov.tr/afet-ve-acil-durum-yonetimi-acil-toplanma-alani-sorgulama",
  },
];
