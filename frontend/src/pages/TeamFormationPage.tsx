import { motion } from "framer-motion";
import { ArrowLeft, Copy, Plus, Search, UserPlus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { TeamNetworkScene } from "../components/team/TeamNetworkScene";
import { getTeamNetwork } from "../lib/api";
import { openRoute, setIntent } from "../lib/intents";
import type { SoloParticipant, TeamNode } from "../lib/types";

const fallbackTeams: TeamNode[] = [
  {
    id: "signal",
    name: "Signal Core",
    description: "Делают платформу регистрации и визуализации участников.",
    stack: ["React", "Three.js", "Node.js", "PostgreSQL"],
    needed: ["Backend", "Design"],
    capacity: 5,
    inviteCode: "SIG-2027",
    members: [
      { name: "Alex", role: "Frontend", university: "ITMO", skills: ["React", "Three.js"] },
      { name: "Mira", role: "DevOps", university: "SPbGMTU", skills: ["Docker", "Nginx"] },
      { name: "Dan", role: "AI", university: "HSE", skills: ["Python", "ML"] }
    ]
  }
];

const fallbackSolo: SoloParticipant[] = [
  { name: "Timur", university: "SPbU", role: "Backend", skills: ["Node.js", "Prisma"], level: "Middle", bio: "Любит чистые API и быстрые демо." },
  { name: "Amina", university: "ITMO", role: "Design", skills: ["Figma", "UX"], level: "Junior+", bio: "Ищет команду с сильной идеей." },
  { name: "Roman", university: "HSE", role: "AI", skills: ["Python", "Data"], level: "Middle", bio: "Поможет с аналитикой и умными фичами." }
];

export function TeamFormationPage() {
  const [teams, setTeams] = useState<TeamNode[]>(fallbackTeams);
  const [soloParticipants, setSoloParticipants] = useState<SoloParticipant[]>(fallbackSolo);
  const [selectedTeam, setSelectedTeam] = useState<TeamNode | null>(fallbackTeams[0]);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");

  useEffect(() => {
    getTeamNetwork()
      .then((data) => {
        setTeams(data.teams);
        setSoloParticipants(data.soloParticipants);
        setSelectedTeam((current) => {
          if (current && data.teams.some((team) => team.id === current.id)) return current;
          return data.teams[0] ?? null;
        });
      })
      .catch(() => {
        setTeams(fallbackTeams);
        setSoloParticipants(fallbackSolo);
        setSelectedTeam(fallbackTeams[0]);
      });
  }, []);

  const filteredTeams = useMemo(() => {
    const normalized = query.toLowerCase();
    return teams.filter((team) => {
      const text = [team.name, team.description, ...team.stack, ...team.needed].join(" ").toLowerCase();
      const roleOk = role === "all" || team.needed.map((item) => item.toLowerCase()).includes(role);
      return text.includes(normalized) && roleOk;
    });
  }, [query, role, teams]);

  function handleCreateTeam() {
    setIntent("kodplus:registerMode", "create");
    openRoute("register");
  }

  function handleJoinByCode() {
    setIntent("kodplus:registerMode", "join");
    setIntent("kodplus:teamName", selectedTeam?.name ?? "Signal Core");
    openRoute("register");
  }

  async function copyInviteCode(code: string) {
    await navigator.clipboard.writeText(code);
  }

  return (
    <main className="page-shell">
      <a className="back-link" href="#"><ArrowLeft /> На главную</a>
      <section className="page-head">
        <div>
          <p className="eyebrow">team matching radar</p>
          <h1>Командообразование</h1>
          <p className="page-subtitle">Команды и участники как живая 3D-сеть связей.</p>
        </div>
        <div className="action-stack">
          <button className="button primary" onClick={handleCreateTeam} type="button"><Plus /> Создать команду</button>
          <button className="button ghost" onClick={handleJoinByCode} type="button"><UserPlus /> Вступить по коду</button>
        </div>
      </section>
      <section className="team-layout">
        <aside className="left-actions">
          <button onClick={handleCreateTeam} type="button"><Plus /> Создать команду</button>
          <button onClick={handleJoinByCode} type="button"><Copy /> Invite-код</button>
          <button onClick={() => openRoute("participants")} type="button"><Search /> Найти участника</button>
          <div className="searchbar"><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Команда, стек, роль..." /></div>
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="all">Все роли</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="devops">DevOps</option>
            <option value="design">Design</option>
          </select>
        </aside>
        <div className="network-canvas"><TeamNetworkScene selectedTeam={selectedTeam} onSelect={setSelectedTeam} /></div>
        <motion.aside className="detail-panel" key={selectedTeam?.id ?? "empty"} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }}>
          {selectedTeam && (
            <>
              <small>выбрана команда</small>
              <h2>{selectedTeam.name}</h2>
              <p>{selectedTeam.description}</p>
              <div className="terminal-code">{selectedTeam.inviteCode}</div>
              <div className="chip-row">{selectedTeam.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <p><b>{selectedTeam.members.length}/{selectedTeam.capacity}</b> участников</p>
              <p>Нужны: {selectedTeam.needed.join(", ")}</p>
              <button className="button primary wide" onClick={handleJoinByCode} type="button">Вступить</button>
              <button className="button ghost wide" onClick={() => copyInviteCode(selectedTeam.inviteCode)} type="button">Скопировать код</button>
            </>
          )}
        </motion.aside>
      </section>
      <section className="team-grid cards-section">
        {filteredTeams.map((team) => (
          <article className="team-card interactive" key={team.id} onClick={() => setSelectedTeam(team)}>
            <header><h2>{team.name}</h2><span className="count-pill">{team.members.length}/{team.capacity}</span></header>
            <p>{team.description}</p>
            <div className="chip-row">{team.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="terminal-code">{team.inviteCode}</div>
          </article>
        ))}
      </section>
      <section className="content-band">
        <p className="eyebrow">ищут команду</p>
        <div className="solo-grid">
          {soloParticipants.map((person) => (
            <article className="solo-card" key={person.name}>
              <strong>{person.name}</strong>
              <span>{person.role} · {person.university}</span>
              <p>{person.bio}</p>
              <div className="chip-row">{person.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              <button className="button ghost" type="button" onClick={() => openRoute("profile")}>Пригласить</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
