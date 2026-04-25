import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Trophy } from "lucide-react";
import { getParticipants } from "../lib/api";
import type { Participant } from "../lib/types";

function buildRows(participants: Participant[]) {
  const grouped = new Map<string, Participant[]>();
  for (const participant of participants) {
    if (!participant.teamName) continue;
    grouped.set(participant.teamName, [...(grouped.get(participant.teamName) ?? []), participant]);
  }

  return [...grouped.entries()]
    .map(([teamName, members]) => ({
      teamName,
      participants: members.length,
      approved: members.filter((member) => member.status === "approved").length,
      firstCreatedAt: members.map((member) => member.createdAt).sort()[0],
      status: members.length >= 2 ? "ready" : "forming"
    }))
    .sort((left, right) => right.approved - left.approved || left.firstCreatedAt.localeCompare(right.firstCreatedAt))
    .map((row, index) => ({ ...row, rank: index + 1 }));
}

export function TournamentPage() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getParticipants()
      .then(setParticipants)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Не удалось загрузить таблицу"))
      .finally(() => setLoading(false));
  }, []);

  const rows = useMemo(() => buildRows(participants), [participants]);

  return (
    <main className="page-shell">
      <a className="back-link" href="#"><ArrowLeft /> На главную</a>
      <section className="page-head">
        <div>
          <p className="eyebrow">турнирная витрина</p>
          <h1>Таблица команд</h1>
        </div>
        <Trophy className="head-icon" />
      </section>

      {loading && <div className="state-panel">Собираем таблицу...</div>}
      {error && <div className="error-box">{error}</div>}
      {!loading && !error && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Команда</th>
                <th>Участники</th>
                <th>Подтверждены</th>
                <th>Статус</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.teamName}>
                  <td>{row.rank}</td>
                  <td>{row.teamName}</td>
                  <td>{row.participants}</td>
                  <td>{row.approved}</td>
                  <td><span className={`status ${row.status}`}>{row.status === "ready" ? "готова" : "формируется"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <div className="state-panel flat">Команды появятся после регистрации.</div>}
        </div>
      )}
    </main>
  );
}
