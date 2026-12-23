import { useEffect, useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import LevelBadge from "../components/LevelBadge.jsx";
import Celebration from "../components/Celebration.jsx";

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
  const [weekly, setWeekly] = useState(null);
  const [awareness, setAwareness] = useState(null);
  const [extras, setExtras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState(false);

  // Günün bütün görevleri bir check-in ile tamamlandığında kutlama animasyonu açılır.
  const [celebrate, setCelebrate] = useState(false);

  // Yeni görev ekleme formu için state
  const [newTitle, setNewTitle] = useState("");

  // Görev adı değiştirme için state (aynı anda tek görev düzenlenir)
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  // Haftalık afet görevi cevabı için state
  const [weeklyAnswer, setWeeklyAnswer] = useState("");
  const [weeklyError, setWeeklyError] = useState("");
  const [weeklyBusy, setWeeklyBusy] = useState(false);

  // Günlük ekstra görev tamamlama için state
  const [extraBusyKey, setExtraBusyKey] = useState(null);
  const [extraError, setExtraError] = useState("");

  // Günlük görevler ve sosyal görevler (haftalık, farkındalık günü, ekstra) birlikte yüklenir.
  async function loadToday() {
    setError("");
    try {
      const [todayResult, socialResult] = await Promise.all([
        api("/today"),
        api("/social"),
      ]);
      setData(todayResult);
      setWeekly(socialResult.weekly);
      setAwareness(socialResult.awareness || null);
      setExtras(socialResult.extras || []);
      return todayResult;
    } catch (err) {
      setError(err.message);
      return null;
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

    const isCheckingIn = !task.completed;
    setActionError("");
    setBusy(true);

    try {
      await api(`/tasks/${task.id}/complete`, {
        method: task.completed ? "DELETE" : "POST",
      });
      const updatedToday = await loadToday();

      // Sadece yeni bir check-in sonrası günün bütün görevleri tamamlandıysa kutlama çıkar.
      if (
        isCheckingIn &&
        updatedToday &&
        updatedToday.tasks.length > 0 &&
        updatedToday.tasks.every((item) => item.completed)
      ) {
        setCelebrate(true);
      }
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

  async function handleCompleteWeekly(event) {
    event.preventDefault();
    setWeeklyError("");
    setWeeklyBusy(true);

    try {
      await api("/social/weekly", {
        method: "POST",
        body: { answer: weeklyAnswer },
      });
      setWeeklyAnswer("");
      await loadToday();
    } catch (err) {
      setWeeklyError(err.message);
    } finally {
      setWeeklyBusy(false);
    }
  }

  async function handleCompleteExtra(key) {
    setExtraError("");
    setExtraBusyKey(key);

    try {
      await api(`/social/extra/${key}`, { method: "POST" });
      await loadToday();
    } catch (err) {
      setExtraError(err.message);
    } finally {
      setExtraBusyKey(null);
    }
  }

  if (loading) {
    return (
      <Layout title="Today">
        <p className="text-muted">Loading...</p>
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
      <Celebration show={celebrate} onDone={() => setCelebrate(false)} />

      <div className="space-y-6">
        {/* Dönem sonucu mesajı (geçti / kaldı) */}
        {data.period_result && (
          <div
            className={
              data.period_result === "passed"
                ? "flex flex-wrap items-center justify-between gap-4 rounded-lg border-2 border-success bg-surface p-4"
                : "flex flex-wrap items-center justify-between gap-4 rounded-lg border-2 border-danger bg-surface p-4"
            }
          >
            <p
              className={
                data.period_result === "passed"
                  ? "font-bold text-success"
                  : "font-bold text-danger"
              }
            >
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

        {/* Seviye, rozet ve dönem ilerleme özeti */}
        <section className="space-y-4 rounded-lg border border-line bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <LevelBadge level={data.level} size={32} />
              <h2 className="text-xl font-bold text-text">Level {data.level}</h2>
            </div>
            <span className="text-sm text-muted">{formatDate(data.today)}</span>
          </div>

          {data.period_days === null ? (
            <p className="text-sm text-muted">
              You have reached the final level. Keep checking in on your daily tasks.
            </p>
          ) : data.period_start === null ? (
            <p className="text-sm text-muted">
              Add {missingTaskCount} more {missingTaskCount === 1 ? "task" : "tasks"} to start the
              new period.
            </p>
          ) : (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-text">
                  Period progress:{" "}
                  <strong>
                    {data.period_ticks} / {data.max_ticks} check-ins
                  </strong>{" "}
                  <span className="text-muted">({progressPercent}%)</span>
                </span>
                <span className="text-muted">
                  {data.days_left === 1
                    ? "Last day (1 day left)"
                    : `${data.days_left} days left`}
                </span>
              </div>

              {/* Koyu tema ilerleme çubuğu */}
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
                <div
                  className="h-full rounded-full bg-accent transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="text-xs text-muted">
                Required to level up: {data.required_rate}% (at least {data.min_ticks} /{" "}
                {data.max_ticks} check-ins)
              </p>
            </div>
          )}
        </section>

        {/* Sadece farkındalık günlerinde görünen bilgi kartı */}
        {awareness && (
          <section className="space-y-2 rounded-lg border border-accent bg-surface p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-accent">
              Awareness day
            </p>
            <h2 className="text-lg font-bold text-text">{awareness.title}</h2>
            <p className="text-sm text-muted">{awareness.description}</p>
            <p className="text-xs text-muted">
              Source:{" "}
              <a
                href={awareness.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline hover:text-accent-hover"
              >
                {awareness.source_name}
              </a>
            </p>
          </section>
        )}

        {/* Eksik görev varsa görev ekleme formu */}
        {missingTaskCount > 0 && (
          <section className="space-y-3 rounded-lg border border-accent bg-surface p-5">
            <h2 className="text-lg font-bold text-text">Add new task</h2>
            <p className="text-sm text-muted">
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
        <section className="space-y-3 rounded-lg border border-line bg-surface p-5">
          <h2 className="text-lg font-bold text-text">Daily tasks</h2>

          {data.tasks.length === 0 ? (
            <p className="rounded-lg border border-line bg-surface-2 p-4 text-sm text-muted">
              You have no tasks yet. Add your first task above.
            </p>
          ) : (
            <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface-2">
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
                          {/* Tamamlanan görev accent dolgulu kutu, tamamlanmayan surface zeminli kutu */}
                          <span
                            aria-hidden="true"
                            className={
                              task.completed
                                ? "flex h-5 w-5 shrink-0 items-center justify-center rounded border border-accent bg-accent text-xs font-bold text-text"
                                : "flex h-5 w-5 shrink-0 items-center justify-center rounded border border-line bg-surface"
                            }
                          >
                            {task.completed ? "✓" : ""}
                          </span>

                          <span
                            className={
                              task.completed
                                ? "text-muted line-through"
                                : "text-text"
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
            <p className="text-xs text-muted">
              You cannot check in until all required tasks are added.
            </p>
          )}
        </section>

        {/* Haftalık afet hazırlığı görevi kartı */}
        {weekly && (
          <section className="space-y-4 rounded-lg border border-line bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-accent">
                  Weekly preparedness task
                </p>
                <p className="text-xs text-muted">
                  {formatDate(weekly.week_start)} – {formatDate(weekly.week_end)}
                </p>
              </div>
              {weekly.completed && (
                <span className="rounded-full border border-success px-2.5 py-0.5 text-xs font-bold text-success">
                  Completed
                </span>
              )}
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-text">{weekly.title}</h2>
              <p className="text-sm text-muted">{weekly.description}</p>
              <p className="text-xs text-muted">
                Source:{" "}
                <a
                  href={weekly.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline hover:text-accent-hover"
                >
                  {weekly.source_name}
                </a>
              </p>
            </div>

            {weekly.completed ? (
              <div className="space-y-1 rounded-lg border border-line bg-surface-2 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-muted">
                  What I learned
                </p>
                <p className="text-sm text-text">{weekly.answer}</p>
              </div>
            ) : (
              <form onSubmit={handleCompleteWeekly} className="space-y-3">
                <ErrorMessage message={weeklyError} />

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-text">What did you learn?</span>
                  <textarea
                    rows={3}
                    maxLength={500}
                    value={weeklyAnswer}
                    onChange={(event) => setWeeklyAnswer(event.target.value)}
                    disabled={weeklyBusy}
                    placeholder="Write what you learned or checked (10-500 characters)..."
                    className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-text placeholder:text-muted focus:border-accent focus:outline-none disabled:opacity-50"
                  />
                  <span className="text-xs text-muted">
                    {weeklyAnswer.trim().length} / 500 characters (minimum 10)
                  </span>
                </label>

                <Button type="submit" disabled={weeklyBusy}>
                  {weeklyBusy ? "Saving..." : "Complete weekly task"}
                </Button>
              </form>
            )}
          </section>
        )}

        {/* Günlük isteğe bağlı 2 ekstra sosyal görev */}
        {extras.length > 0 && (
          <section className="space-y-4 rounded-lg border border-line bg-surface p-5">
            <div>
              <h2 className="text-lg font-bold text-text">Extra tasks</h2>
              <p className="text-xs text-muted">
                Optional daily actions for social impact. They do not affect your level.
              </p>
            </div>

            <ErrorMessage message={extraError} />

            <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface-2">
              {extras.map((extra) => (
                <li
                  key={extra.key}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1">
                    <p
                      className={
                        extra.completed
                          ? "text-sm font-bold text-muted line-through"
                          : "text-sm font-bold text-text"
                      }
                    >
                      {extra.title}
                    </p>
                    <p className="text-xs text-muted">{extra.description}</p>
                    <p className="text-xs text-muted">
                      Source:{" "}
                      <a
                        href={extra.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline hover:text-accent-hover"
                      >
                        {extra.source_name}
                      </a>
                    </p>
                  </div>

                  <div className="shrink-0">
                    {extra.completed ? (
                      <span className="inline-block rounded-full border border-success px-3 py-1 text-xs font-bold text-success">
                        Done
                      </span>
                    ) : (
                      <Button
                        variant="secondary"
                        disabled={extraBusyKey === extra.key}
                        onClick={() => handleCompleteExtra(extra.key)}
                        className="px-3 py-1.5 text-xs"
                      >
                        {extraBusyKey === extra.key ? "Saving..." : "Done"}
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Layout>
  );
}
