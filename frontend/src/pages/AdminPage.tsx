import { FormEvent, useEffect, useState } from "react";
import { ArrowLeft, LockKeyhole, RefreshCw } from "lucide-react";
import { adminLogin, getAdminSummary, updateParticipantStatus } from "../lib/api";
import type { AdminSummary, ParticipantStatus } from "../lib/types";

export function AdminPage() {
  const [token, setToken] = useState("");
  const [login, setLogin] = useState("admin");
  const [password, setPassword] = useState("kodplus2027");
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadSummary() {
    setLoading(true);
    setError("");
    try {
      setSummary(await getAdminSummary());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Не удалось загрузить админку");
    } finally {
      setLoading(false);
    }
  }

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const nextToken = await adminLogin(login, password);
      setToken(nextToken);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Ошибка входа");
    }
  }

  async function onStatus(id: string, status: ParticipantStatus) {
    await updateParticipantStatus(id, status);
    await loadSummary();
  }

  useEffect(() => {
    if (token) void loadSummary();
  }, [token]);

  if (!token) {
    return (
      <main className="page-shell">
        <a className="back-link" href="#"><ArrowLeft /> На главную</a>
        <section className="login-panel">
          <LockKeyhole />
          <p className="eyebrow">организатор</p>
          <h1>Вход в админ-панель</h1>
          <form className="glass-form compact" onSubmit={onLogin}>
            {error && <div className="error-box">{error}</div>}
            <label>Логин<input value={login} onChange={(event) => setLogin(event.target.value)} /></label>
            <label>Пароль<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
            <button className="button primary wide" type="submit">Войти</button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <a className="back-link" href="#"><ArrowLeft /> На главную</a>
      <section className="page-head">
        <div>
          <p className="eyebrow">командный центр</p>
          <h1>Админ-панель</h1>
        </div>
        <button className="button ghost" onClick={loadSummary} type="button"><RefreshCw /> Обновить</button>
      </section>

      {loading && <div className="state-panel">Загрузка данных...</div>}
      {error && <div className="error-box">{error}</div>}
      {summary && (
        <>
          <section className="metrics-grid">
            <div><small>участников</small><strong>{summary.metrics.totalParticipants}</strong></div>
            <div><small>команд</small><strong>{summary.metrics.totalTeams}</strong></div>
            <div><small>ищут команду</small><strong>{summary.metrics.lookingForTeam}</strong></div>
          </section>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ФИО</th>
                  <th>Email</th>
                  <th>Команда</th>
                  <th>Роль</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                {summary.participants.map((participant) => (
                  <tr key={participant.id}>
                    <td>{participant.fullName}</td>
                    <td>{participant.email}</td>
                    <td>{participant.teamName ?? "ищет команду"}</td>
                    <td>{participant.role}</td>
                    <td>
                      <select value={participant.status} onChange={(event) => onStatus(participant.id, event.target.value as ParticipantStatus)}>
                        <option value="pending">pending</option>
                        <option value="approved">approved</option>
                        <option value="rejected">rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}
