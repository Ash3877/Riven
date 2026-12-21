import { useEffect, useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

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
      setNotice(`${created.username} kullanıcısına arkadaşlık isteği gönderildi.`);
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
    <Layout title="Arkadaşlar">
      <div className="space-y-10">
        <ErrorMessage message={error} />

        {loading ? (
          <p className="text-gray-500">Yükleniyor...</p>
        ) : (
          <>
            <section>
              <h2 className="mb-3 text-lg font-bold">Sıralama</h2>
              {leaderboard.length === 0 ? (
                <p className="text-sm text-gray-500">Sıralama bilgisi bulunamadı.</p>
              ) : (
                <>
                  <div className="overflow-x-auto border-y border-gray-200">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-500">
                          <th className="py-2 pr-3 font-medium">#</th>
                          <th className="py-2 pr-3 font-medium">Kullanıcı</th>
                          <th className="py-2 pr-3 text-right font-medium">Seviye</th>
                          <th className="py-2 text-right font-medium">Toplam tik</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {leaderboard.map((row, index) => (
                          <tr key={row.id} className={row.is_me ? "bg-gray-100 font-bold" : ""}>
                            <td className="py-3 pr-3 tabular-nums">{index + 1}</td>
                            <td className="py-3 pr-3">
                              {row.username}
                              {row.is_me && (
                                <span className="ml-2 text-xs font-normal text-gray-600">
                                  (Sen)
                                </span>
                              )}
                            </td>
                            <td className="py-3 pr-3 text-right tabular-nums">{row.level}</td>
                            <td className="py-3 text-right tabular-nums">{row.total_ticks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {leaderboard.length === 1 && (
                    <p className="mt-2 text-sm text-gray-500">
                      Henüz arkadaşın olmadığı için sıralamada sadece sen varsın.
                    </p>
                  )}
                </>
              )}
            </section>

            <section>
              <h2 className="mb-3 text-lg font-bold">Arkadaş ekle</h2>
              <form
                onSubmit={handleSendRequest}
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <Input
                  label="Kullanıcı adı"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Kullanıcı adı yaz"
                  maxLength={20}
                  disabled={sending}
                  className="flex-1"
                />
                <Button type="submit" disabled={sending || username.trim() === ""}>
                  {sending ? "Gönderiliyor..." : "İstek gönder"}
                </Button>
              </form>

              {notice && (
                <p className="mt-3 border border-gray-300 bg-gray-50 p-3 text-sm text-black">
                  {notice}
                </p>
              )}
            </section>

            <section>
              <h2 className="mb-3 text-lg font-bold">Gelen istekler</h2>
              {incoming.length === 0 ? (
                <p className="text-sm text-gray-500">Bekleyen gelen istek yok.</p>
              ) : (
                <ul className="divide-y divide-gray-200 border-y border-gray-200">
                  {incoming.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-bold">{item.username}</p>
                        <p className="text-sm text-gray-500">Seviye {item.level}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          onClick={() => handleAccept(item.id)}
                          disabled={busyId === item.id}
                        >
                          Kabul et
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() => handleRemove(item.id)}
                          disabled={busyId === item.id}
                        >
                          Reddet
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h2 className="mb-3 text-lg font-bold">Gönderilen istekler</h2>
              {outgoing.length === 0 ? (
                <p className="text-sm text-gray-500">Bekleyen gönderilen istek yok.</p>
              ) : (
                <ul className="divide-y divide-gray-200 border-y border-gray-200">
                  {outgoing.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-bold">{item.username}</p>
                        <p className="text-sm text-gray-500">Seviye {item.level}</p>
                      </div>
                      <Button
                        variant="secondary"
                        onClick={() => handleRemove(item.id)}
                        disabled={busyId === item.id}
                      >
                        Geri çek
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h2 className="mb-3 text-lg font-bold">Arkadaşlarım</h2>
              {friends.length === 0 ? (
                <p className="text-sm text-gray-500">
                  Henüz arkadaşın yok. Yukarıdan kullanıcı adıyla ekleyebilirsin.
                </p>
              ) : (
                <ul className="divide-y divide-gray-200 border-y border-gray-200">
                  {friends.map((friend) => (
                    <li
                      key={friend.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-bold">{friend.username}</p>
                        <p className="text-sm text-gray-500">Seviye {friend.level}</p>
                      </div>
                      <Button
                        variant="secondary"
                        onClick={() => handleRemove(friend.id)}
                        disabled={busyId === friend.id}
                      >
                        Çıkar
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
