import { useState } from "react";
import { useNavigate } from "react-router";
import { api } from "../api.js";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

// Tutorial'ın 3 bilgi ekranı. Sırayla gösterilir, en sonda görev seçme formu gelir.
const STEPS = [
  {
    title: "Görevlerini seç",
    text: "Her gün yapmak istediğin küçük işleri belirle. Örneğin \"1 saat ders çalış\" veya \"30 dk hareket et\". 1. seviyede 2 görevle başlarsın.",
  },
  {
    title: "Her gün tik at",
    text: "Bir görevi o gün yaptıysan tik at. Tik sadece bugün için atılır, geçmiş günler sonradan değiştirilemez.",
  },
  {
    title: "İstikrarlı ol, seviye atla",
    text: "Her seviyenin bir dönemi var. Dönem sonunda yeterli tik attıysan seviye atlarsın. Seviye arttıkça görev sayısı ve gereken istikrar da artar.",
  },
];

export default function Tutorial() {
  const navigate = useNavigate();

  // 0, 1, 2: bilgi ekranları. 3: görev seçme formu.
  const [step, setStep] = useState(0);
  const [firstTask, setFirstTask] = useState("");
  const [secondTask, setSecondTask] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    // İki görev arka arkaya gönderilir. Biri boşsa ilki kaydedilip ikincisi hata
    // vermesin diye, göndermeden önce ikisini de kontrol ediyoruz.
    if (firstTask.trim() === "" || secondTask.trim() === "") {
      setError("İki görevin de adını yazmalısın");
      return;
    }

    setError("");
    setLoading(true);
    try {
      await api("/tasks", { method: "POST", body: { title: firstTask } });
      // İkinci görev eklenince seviyenin görev sayısı tamamlanır ve dönem bugün başlar.
      await api("/tasks", { method: "POST", body: { title: secondTask } });
      await api("/me", { method: "PATCH", body: { tutorial_done: true } });
      navigate("/");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  // Bilgi ekranları
  if (step < STEPS.length) {
    const current = STEPS[step];
    return (
      <main className="mx-auto max-w-sm px-6 py-16">
        <p className="text-sm text-gray-500">
          {step + 1} / {STEPS.length}
        </p>
        <h1 className="mt-2 text-3xl font-bold">{current.title}</h1>
        <p className="mt-4 text-gray-600">{current.text}</p>

        <div className="mt-10 flex gap-3">
          {step > 0 && (
            <Button variant="secondary" onClick={() => setStep(step - 1)}>
              Geri
            </Button>
          )}
          <Button className="flex-1" onClick={() => setStep(step + 1)}>
            İleri
          </Button>
        </div>
      </main>
    );
  }

  // Görev seçme formu
  return (
    <main className="mx-auto max-w-sm px-6 py-16">
      <h1 className="text-3xl font-bold">İlk iki görevin</h1>
      <p className="mt-2 text-gray-600">
        Her gün yapacağın iki görevi yaz. İkisini de kaydedince ilk dönemin bugün başlar.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
        <ErrorMessage message={error} />

        <Input
          label="1. görev"
          value={firstTask}
          onChange={(event) => setFirstTask(event.target.value)}
          placeholder="Örn: 1 saat ders çalış"
          maxLength={60}
        />
        <Input
          label="2. görev"
          value={secondTask}
          onChange={(event) => setSecondTask(event.target.value)}
          placeholder="Örn: 30 dk hareket et"
          maxLength={60}
        />

        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setStep(STEPS.length - 1)}>
            Geri
          </Button>
          <Button type="submit" disabled={loading} className="flex-1">
            {loading ? "Kaydediliyor..." : "Başla"}
          </Button>
        </div>
      </form>
    </main>
  );
}
