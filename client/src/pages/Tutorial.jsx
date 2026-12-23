import { useState } from "react";
import { useNavigate } from "react-router";
import { api } from "../api.js";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

// Tutorial'ın 3 bilgi ekranı. Sırayla gösterilir, en sonda görev seçme formu gelir.
const STEPS = [
  {
    title: "Choose your tasks",
    text: "Pick small things you want to do every day, like \"Study for 1 hour\" or \"Move for 30 minutes\". At level 1 you start with 2 tasks.",
  },
  {
    title: "Check in every day",
    text: "If you did a task today, check it off. You can only check in for today; past days cannot be changed later.",
  },
  {
    title: "Stay consistent, level up",
    text: "Every level has a period. If you have enough check-ins at the end of the period, you level up. Higher levels need more tasks and more consistency.",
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
      setError("Please name both tasks");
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
              Back
            </Button>
          )}
          <Button className="flex-1" onClick={() => setStep(step + 1)}>
            Next
          </Button>
        </div>
      </main>
    );
  }

  // Görev seçme formu
  return (
    <main className="mx-auto max-w-sm px-6 py-16">
      <h1 className="text-3xl font-bold">Your first two tasks</h1>
      <p className="mt-2 text-gray-600">
        Write two tasks you will do every day. Once both are saved, your first period starts today.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
        <ErrorMessage message={error} />

        <Input
          label="Task 1"
          value={firstTask}
          onChange={(event) => setFirstTask(event.target.value)}
          placeholder="e.g. Study for 1 hour"
          maxLength={60}
        />
        <Input
          label="Task 2"
          value={secondTask}
          onChange={(event) => setSecondTask(event.target.value)}
          placeholder="e.g. Move for 30 minutes"
          maxLength={60}
        />

        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setStep(STEPS.length - 1)}>
            Back
          </Button>
          <Button type="submit" disabled={loading} className="flex-1">
            {loading ? "Saving..." : "Start"}
          </Button>
        </div>
      </form>
    </main>
  );
}
