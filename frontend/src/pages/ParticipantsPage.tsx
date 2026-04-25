import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Search, Users } from "lucide-react";
import { getParticipants } from "../lib/api";
import type { Participant } from "../lib/types";

function groupParticipants(participants: Participant[]) {
  return participants.reduce<Record<string, Participant[]>>((groups, participant) => {
    const key = participant.teamName ?? (participant.lookingForTeam ? "Ищут команду" : "Без команды");
    groups[key] = [...(groups[key] ?? []), participant];
    return groups;
  }, {});
}

export function ParticipantsPage() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getParticipants()
      .then(setParticipants)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Не удалось загрузить участников"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return participants;
    return participants.filter((participant) =>
      [participant.fullName, participant.email, participant.organization, participant.role, participant.skills, participant.teamName ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(normalized)
    );
  }, [participants, query]);

  const groups = groupParticipants(filtered);

  return (
    <main className="page-shell">
      <a className="back-link" href="#"><ArrowLeft /> На главную</a>
      <section className="page-head">
        <div>
          <p className="eyebrow">публичный список</p>
          <h1>Участники и команды</h1>
        </div>
        <a className="button ghost" href="#register">Добавить заявку</a>
      </section>

      <div className="searchbar">
        <Search />
        <input value={query} placeholder="Поиск по имени, команде, навыкам..." onChange={(event) => setQuery(event.target.value)} />
      </div>

      {loading && <div className="state-panel">Загрузка участников...</div>}
      {error && <div className="error-box">{error}</div>}
      {!loading && !error && Object.keys(groups).length === 0 && <div className="state-panel">Пока нет заявок.</div>}

      <section className="team-grid">
        {Object.entries(groups).map(([teamName, members]) => (
          <article className="team-card" key={teamName}>
            <header>
              <div>
                <small>команда</small>
                <h2>{teamName}</h2>
              </div>
              <span className="count-pill"><Users /> {members.length}</span>
            </header>
            <div className="member-list">
              {members.map((participant) => (
                <div className="member-row" key={participant.id}>
                  <strong>{participant.fullName}</strong>
                  <span>{participant.role} · {participant.organization}</span>
                  <em>{participant.skills}</em>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
