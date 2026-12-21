import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";

export default function Today() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState(false);

  // Yeni görev ekleme formu için state
  const [newTitle, setNewTitle] = useState("");

  // Görev adı değiştirme için state (aynı anda tek görev düzenlenir)
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  async function loadToday() {
    setError("");
    try {
      const result = await api("/today");
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadToday();
  }, []);

  async function handleAddTask(event) {
    event.preventDefault();
    setActionError("");
    setBusy(true);

    try {
      await api("/tasks", { method: "POST", body: { title: newTitle } });
      setNewTitle("");
      await loadToday();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleToggleTask(task) {
    // Dönem başlamadıysa (eksik görev varsa) tik atılamaz.
    if (!data.period_start) {
      return;
    }

    setActionError("");
    setBusy(true);

    try {
      await api(`/tasks/${task.id}/complete`, {
        method: task.completed ? "DELETE" : "POST",
      });
      await loadToday();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function startEditing(task) {
    setActionError("");
    setEditingId(task.id);
    setEditingTitle(task.title);
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingTitle("");
  }

  async function handleSaveTitle(event, taskId) {
    event.preventDefault();
    setActionError("");
    setBusy(true);

    try {
      await api(`/tasks/${taskId}`, {
        method: "PUT",
        body: { title: editingTitle },
      });
      setEditingId(null);
      setEditingTitle("");
      await loadToday();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDismissResult() {
    setActionError("");
    setBusy(true);

    try {
      await api("/me", { method: "PATCH", body: { period_result: null } });
      await loadToday();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleNextDay() {
    setActionError("");
    setBusy(true);

    try {
      await api("/demo/next-day", { method: "POST" });
      await loadToday();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <Layout title="Bugün">
        <p className="text-gray-600">Yükleniyor...</p>
      </Layout>
    );
  }

  if (error || !data) {
    return (
      <Layout title="Bugün">
        <div className="space-y-4">
          <p className="border-2 border-black p-3 font-bold">
            {error || "Veriler yüklenemedi"}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={loadToday}
              className="bg-black px-4 py-2 text-sm font-bold text-white"
            >
              Tekrar dene
            </button>
            <Link
              to="/login"
              className="border border-black px-4 py-2 text-sm font-bold text-black"
            >
              Giriş sayfasına git
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const missingTaskCount = Math.max(0, data.required_tasks - data.tasks.length);
  const progressPercent =
    data.max_ticks && data.max_ticks > 0
      ? Math.min(100, Math.round((data.period_ticks / data.max_ticks) * 100))
      : 0;

  return (
    <Layout title="Bugün">
      <div className="space-y-8">
        {/* Dönem sonucu mesajı (geçti / kaldı) */}
        {data.period_result && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-2 border-black p-4">
            <p className="font-bold">
              {data.period_result === "passed"
                ? `Tebrikler! Dönemi geçtin ve ${data.level}. seviyeye çıktın.`
                : `Bu dönemde gereken %${data.required_rate} oranına ulaşılamadı. Seviyen korundu, yeni dönem başladı.`}
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={handleDismissResult}
              className="border border-black px-3 py-1 text-sm font-bold disabled:opacity-50"
            >
              Kapat
            </button>
          </div>
        )}

        {/* İşlem hatası (tik, görev ekleme, düzenleme vb.) */}
        {actionError && (
          <p className="border-2 border-black p-3 font-bold">{actionError}</p>
        )}

        {/* Seviye ve dönem ilerleme özeti */}
        <section className="space-y-4 border border-gray-200 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">Seviye {data.level}</h2>
            <span className="text-sm text-gray-600">{data.today}</span>
          </div>

          {data.period_days === null ? (
            <p className="text-sm text-gray-600">
              Son seviyedesin. Günlük görevlerine tik atmaya devam edebilirsin.
            </p>
          ) : data.period_start === null ? (
            <p className="text-sm text-gray-600">
              Yeni dönemin başlaması için {missingTaskCount} görev daha eklemelisin.
            </p>
          ) : (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span>
                  Dönem ilerlemesi:{" "}
                  <strong>
                    {data.period_ticks} / {data.max_ticks} tik
                  </strong>{" "}
                  (%{progressPercent})
                </span>
                <span className="text-gray-600">
                  {data.days_left === 1
                    ? "Son gün (1 gün kaldı)"
                    : `${data.days_left} gün kaldı`}
                </span>
              </div>

              {/* Siyah-gri ilerleme çubuğu */}
              <div className="h-2.5 w-full bg-gray-200">
                <div
                  className="h-full bg-black transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="text-xs text-gray-600">
                Seviye atlamak için gereken oran: %{data.required_rate} (en az{" "}
                {data.min_ticks} / {data.max_ticks} tik)
              </p>
            </div>
          )}
        </section>

        {/* Eksik görev varsa görev ekleme formu */}
        {missingTaskCount > 0 && (
          <section className="space-y-3 border border-black p-5">
            <h2 className="text-lg font-bold">Yeni görev ekle</h2>
            <p className="text-sm text-gray-600">
              {data.level}. seviye için toplam {data.required_tasks} görev gerekiyor
              ({data.tasks.length} / {data.required_tasks}). Görevler tamamlanınca
              yeni dönem hemen başlar.
            </p>

            <form onSubmit={handleAddTask} className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={newTitle}
                onChange={(event) => setNewTitle(event.target.value)}
                maxLength={60}
                placeholder="Örn: 1 saat ders çalış"
                className="flex-1 border border-gray-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                disabled={busy}
                className="bg-black px-5 py-2 text-sm font-bold text-white disabled:opacity-50"
              >
                Görev ekle
              </button>
            </form>
          </section>
        )}

        {/* Günlük görev listesi */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Günlük görevler</h2>

          {data.tasks.length === 0 ? (
            <p className="border border-gray-200 p-4 text-sm text-gray-600">
              Henüz hiç görevin yok. Yukarıdan ilk görevini ekleyebilirsin.
            </p>
          ) : (
            <ul className="divide-y divide-gray-200 border border-gray-200">
              {data.tasks.map((task) => {
                const isEditing = editingId === task.id;

                return (
                  <li key={task.id} className="p-4">
                    {isEditing ? (
                      <form
                        onSubmit={(event) => handleSaveTitle(event, task.id)}
                        className="flex flex-col gap-2 sm:flex-row"
                      >
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(event) => setEditingTitle(event.target.value)}
                          maxLength={60}
                          className="flex-1 border border-gray-300 px-3 py-1.5 text-sm"
                        />
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            disabled={busy}
                            className="bg-black px-3 py-1.5 text-sm font-bold text-white disabled:opacity-50"
                          >
                            Kaydet
                          </button>
                          <button
                            type="button"
                            onClick={cancelEditing}
                            className="border border-gray-300 px-3 py-1.5 text-sm text-gray-700"
                          >
                            İptal
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex items-center justify-between gap-4">
                        <button
                          type="button"
                          disabled={busy || !data.period_start}
                          onClick={() => handleToggleTask(task)}
                          className="flex flex-1 items-center gap-3 text-left disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {/* Tamamlanan görev siyah dolgulu kutu, tamamlanmayan beyaz kutu */}
                          <span
                            aria-hidden="true"
                            className={
                              task.completed
                                ? "flex h-5 w-5 shrink-0 items-center justify-center border border-black bg-black text-xs font-bold text-white"
                                : "flex h-5 w-5 shrink-0 items-center justify-center border border-black bg-white"
                            }
                          >
                            {task.completed ? "✓" : ""}
                          </span>

                          <span
                            className={
                              task.completed
                                ? "text-gray-500 line-through"
                                : "text-black"
                            }
                          >
                            {task.title}
                          </span>
                        </button>

                        {data.can_edit_tasks && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => startEditing(task)}
                            className="border border-gray-300 px-2.5 py-1 text-xs text-gray-700 hover:border-black hover:text-black disabled:opacity-50"
                          >
                            Düzenle
                          </button>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {data.period_start === null && data.tasks.length > 0 && (
            <p className="text-xs text-gray-600">
              Eksik görevler tamamlanana kadar tik atılamaz.
            </p>
          )}
        </section>

        {/* Sadece demo modunda görünür */}
        {data.is_demo && (
          <section className="flex flex-wrap items-center justify-between gap-4 border border-gray-300 bg-gray-50 p-4">
            <p className="text-sm text-gray-700">
              <strong>Demo modu</strong> · Şu anki tarih: {data.today}
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={handleNextDay}
              className="bg-black px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
            >
              Sonraki güne geç
            </button>
          </section>
        )}
      </div>
    </Layout>
  );
}
