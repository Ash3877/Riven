import { useEffect, useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import LevelBadge from "../components/LevelBadge.jsx";

export default function Friends() {
  const [friends, setFriends] = useState([]);
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Arkadaş ekleme formu için state
  const [username, setUsername] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");

  // İşlem süren kaydın butonlarını devre dışı bırakmak için ID'si tutulur.
  const [busyId, setBusyId] = useState(null);

  // Arkadaş listeleri ve sıralama birlikte yenilenir; böylece kabul/çıkarma sonrası tablo güncel kalır.
  async function loadData() {
    try {
      const [friendsData, leaderboardData] = await Promise.all([
        api("/friends"),
        api("/leaderboard"),
      ]);
      setFriends(friendsData.friends);
      setIncoming(friendsData.incoming);
      setOutgoing(friendsData.outgoing);
      setLeaderboard(leaderboardData.leaderboard);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSendRequest(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSending(true);

    try {
      const created = await api("/friends", {
        method: "POST",
        body: { username },
      });
      setUsername("");
      setNotice(`Friend request sent to ${created.username}.`);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  async function handleAccept(id) {
    setError("");
    setNotice("");
    setBusyId(id);

    try {
      await api(`/friends/${id}`, { method: "PATCH" });
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  // Reddet, Geri çek ve Çıkar işlemlerinin üçü de aynı DELETE endpoint'ini kullanır.
  async function handleRemove(id) {
    setError("");
    setNotice("");
    setBusyId(id);

    try {
      await api(`/friends/${id}`, { method: "DELETE" });
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <Layout title="Friends">
      <div className="space-y-6">
        <ErrorMessage message={error} />

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : (
          <>
            <section className="rounded-lg border border-line bg-surface p-5">
              <h2 className="mb-4 text-lg font-bold text-text">Leaderboard</h2>
              {leaderboard.length === 0 ? (
                <p className="text-sm text-muted">No leaderboard data found.</p>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-line text-muted">
                          <th className="py-2 pr-3 font-medium">#</th>
                          <th className="py-2 pr-3 font-medium">User</th>
                          <th className="py-2 pr-3 text-right font-medium">Level</th>
                          <th className="py-2 text-right font-medium">Total check-ins</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {leaderboard.map((row, index) => (
                          <tr
                            key={row.id}
                            className={row.is_me ? "bg-surface-2 font-bold" : ""}
                          >
                            <td className="py-3 pl-2 pr-3 tabular-nums text-muted">
                              {index + 1}
                            </td>
                            <td className="py-3 pr-3 text-text">
                              {row.username}
                              {row.is_me && (
                                <span className="ml-2 text-xs font-normal text-muted">
                                  (You)
                                </span>
                              )}
                            </td>
                            <td className="py-3 pr-3 text-right tabular-nums text-text">
                              <span className="inline-flex items-center justify-end gap-2">
                                <LevelBadge level={row.level} size={22} />
                                <span>{row.level}</span>
                              </span>
                            </td>
                            <td className="py-3 pr-2 text-right tabular-nums text-text">
                              {row.total_ticks}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {leaderboard.length === 1 && (
                    <p className="mt-3 text-sm text-muted">
                      You have no friends yet, so only you appear on the leaderboard.
                    </p>
                  )}
                </>
              )}
            </section>

            <section className="rounded-lg border border-line bg-surface p-5">
              <h2 className="mb-4 text-lg font-bold text-text">Add friend</h2>
              <form
                onSubmit={handleSendRequest}
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <Input
                  label="Username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Enter username"
                  maxLength={20}
                  disabled={sending}
                  className="flex-1"
                />
                <Button type="submit" disabled={sending || username.trim() === ""}>
                  {sending ? "Sending..." : "Send request"}
                </Button>
              </form>

              {notice && (
                <p className="mt-3 rounded-lg border border-success bg-success/10 p-3 text-sm font-medium text-success">
                  {notice}
                </p>
              )}
            </section>

            <section className="rounded-lg border border-line bg-surface p-5">
              <h2 className="mb-4 text-lg font-bold text-text">Incoming requests</h2>
              {incoming.length === 0 ? (
                <p className="text-sm text-muted">No pending incoming requests.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {incoming.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <LevelBadge level={item.level} size={28} />
                        <div>
                          <p className="font-bold text-text">{item.username}</p>
                          <p className="text-sm text-muted">Level {item.level}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          onClick={() => handleAccept(item.id)}
                          disabled={busyId === item.id}
                        >
                          Accept
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() => handleRemove(item.id)}
                          disabled={busyId === item.id}
                        >
                          Decline
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-lg border border-line bg-surface p-5">
              <h2 className="mb-4 text-lg font-bold text-text">Outgoing requests</h2>
              {outgoing.length === 0 ? (
                <p className="text-sm text-muted">No pending outgoing requests.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {outgoing.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <LevelBadge level={item.level} size={28} />
                        <div>
                          <p className="font-bold text-text">{item.username}</p>
                          <p className="text-sm text-muted">Level {item.level}</p>
                        </div>
                      </div>
                      <Button
                        variant="secondary"
                        onClick={() => handleRemove(item.id)}
                        disabled={busyId === item.id}
                      >
                        Cancel
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-lg border border-line bg-surface p-5">
              <h2 className="mb-4 text-lg font-bold text-text">My friends</h2>
              {friends.length === 0 ? (
                <p className="text-sm text-muted">
                  You have no friends yet. Add one by username above.
                </p>
              ) : (
                <ul className="divide-y divide-line">
                  {friends.map((friend) => (
                    <li
                      key={friend.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <LevelBadge level={friend.level} size={28} />
                        <div>
                          <p className="font-bold text-text">{friend.username}</p>
                          <p className="text-sm text-muted">Level {friend.level}</p>
                        </div>
                      </div>
                      <Button
                        variant="secondary"
                        onClick={() => handleRemove(friend.id)}
                        disabled={busyId === friend.id}
                      >
                        Remove
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </div>
    </Layout>
  );
}
