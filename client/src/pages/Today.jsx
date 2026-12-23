import { useEffect, useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

// "2026-12-21" -> "21 December 2026"
function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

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
      <Layout title="Today">
        <p className="text-gray-600">Loading...</p>
      </Layout>
    );
  }

  if (error || !data) {
    return (
      <Layout title="Today">
        <div className="space-y-4">
          <ErrorMessage message={error || "Failed to load data"} />
          <Button onClick={loadToday}>Try again</Button>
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
    <Layout title="Today">
      <div className="space-y-8">
        {/* Dönem sonucu mesajı (geçti / kaldı) */}
        {data.period_result && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-2 border-black p-4">
            <p className="font-bold">
              {data.period_result === "passed"
                ? `Congratulations! You completed the period and reached level ${data.level}.`
                : `You did not reach the required ${data.required_rate}% rate this period. Your level was kept and a new period has started.`}
            </p>
            <Button variant="secondary" disabled={busy} onClick={handleDismissResult}>
              Dismiss
            </Button>
          </div>
        )}

        {/* İşlem hatası (tik, görev ekleme, düzenleme vb.) */}
        <ErrorMessage message={actionError} />

        {/* Seviye ve dönem ilerleme özeti */}
        <section className="space-y-4 border border-gray-200 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">Level {data.level}</h2>
            <span className="text-sm text-gray-600">{formatDate(data.today)}</span>
          </div>

          {data.period_days === null ? (
            <p className="text-sm text-gray-600">
              You have reached the final level. Keep checking in on your daily tasks.
            </p>
          ) : data.period_start === null ? (
            <p className="text-sm text-gray-600">
              Add {missingTaskCount} more {missingTaskCount === 1 ? "task" : "tasks"} to start the
              new period.
            </p>
          ) : (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span>
                  Period progress:{" "}
                  <strong>
                    {data.period_ticks} / {data.max_ticks} check-ins
                  </strong>{" "}
                  ({progressPercent}%)
                </span>
                <span className="text-gray-600">
                  {data.days_left === 1
                    ? "Last day (1 day left)"
                    : `${data.days_left} days left`}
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
                Required to level up: {data.required_rate}% (at least {data.min_ticks} /{" "}
                {data.max_ticks} check-ins)
              </p>
            </div>
          )}
        </section>

        {/* Eksik görev varsa görev ekleme formu */}
        {missingTaskCount > 0 && (
          <section className="space-y-3 border border-black p-5">
            <h2 className="text-lg font-bold">Add new task</h2>
            <p className="text-sm text-gray-600">
              Level {data.level} requires {data.required_tasks} tasks ({data.tasks.length} /{" "}
              {data.required_tasks}). The new period starts as soon as all tasks are added.
            </p>

            <form
              onSubmit={handleAddTask}
              className="flex flex-col gap-3 sm:flex-row sm:items-end"
            >
              <Input
                value={newTitle}
                onChange={(event) => setNewTitle(event.target.value)}
                maxLength={60}
                placeholder="e.g. Study for 1 hour"
                disabled={busy}
                className="flex-1"
              />
              <Button type="submit" disabled={busy}>
                Add task
              </Button>
            </form>
          </section>
        )}

        {/* Günlük görev listesi */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Daily tasks</h2>

          {data.tasks.length === 0 ? (
            <p className="border border-gray-200 p-4 text-sm text-gray-600">
              You have no tasks yet. Add your first task above.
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
                        className="flex flex-col gap-2 sm:flex-row sm:items-end"
                      >
                        <Input
                          value={editingTitle}
                          onChange={(event) => setEditingTitle(event.target.value)}
                          maxLength={60}
                          disabled={busy}
                          className="flex-1"
                        />
                        <div className="flex gap-2">
                          <Button type="submit" disabled={busy}>
                            Save
                          </Button>
                          <Button
                            variant="secondary"
                            disabled={busy}
                            onClick={cancelEditing}
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex items-center justify-between gap-4">
                        <button
                          type="button"
                          disabled={busy || !data.period_start}
                          onClick={() => handleToggleTask(task)}
                          className="flex flex-1 cursor-pointer items-center gap-3 text-left disabled:cursor-not-allowed disabled:opacity-60"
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
                          <Button
                            variant="secondary"
                            disabled={busy}
                            onClick={() => startEditing(task)}
                            className="px-2.5 py-1 text-xs"
                          >
                            Edit
                          </Button>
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
              You cannot check in until all required tasks are added.
            </p>
          )}
        </section>

        {/* Sadece demo modunda görünür */}
        {data.is_demo && (
          <section className="flex flex-wrap items-center justify-between gap-4 border border-gray-300 bg-gray-50 p-4">
            <p className="text-sm text-gray-700">
              <strong>Demo mode</strong> · Current date: {formatDate(data.today)}
            </p>
            <Button disabled={busy} onClick={handleNextDay}>
              Next day
            </Button>
          </section>
        )}
      </div>
    </Layout>
  );
}
