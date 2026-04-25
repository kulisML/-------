import { useEffect, useState } from "react";
import { ArrowLeft, Download, LogOut, MessageSquare, QrCode, UserRound } from "lucide-react";
import { getProfileParticipant } from "../lib/api";
import { openRoute } from "../lib/intents";
import type { Participant } from "../lib/types";

export function ProfilePage() {
  const [participant, setParticipant] = useState<Participant | null>(null);

  useEffect(() => {
    getProfileParticipant()
      .then(setParticipant)
      .catch(() => setParticipant(null));
  }, []);

  const displayName = participant?.fullName ?? "Alex Ivanov";
  const role = participant?.role ?? "Frontend Engineer";
  const org = participant?.organization ?? "ИТМО";
  const status = participant?.status ?? "approved";
  const teamName = participant?.teamName ?? "Signal Core";

  async function downloadPass() {
    const text = `KOD+ 2027\n${displayName}\n${role}\n${org}`;
    await navigator.clipboard.writeText(text);
  }

  return (
    <main className="page-shell profile-page">
      <a className="back-link" href="#"><ArrowLeft /> На главную</a>
      <header className="profile-header">
        <div>
          <p className="eyebrow">личный кабинет</p>
          <h1>{displayName}</h1>
        </div>
        <nav>
          <a href="#profile">Мой профиль</a>
          <a href="#teams">Моя команда</a>
          <a href="#profile-pass">QR-пропуск</a>
          <button className="button ghost" type="button" onClick={() => openRoute("home")}><LogOut /> Выход</button>
        </nav>
      </header>
      <section className="profile-grid">
        <article className="profile-card main-profile">
          <div className="avatar"><UserRound /></div>
          <div>
            <h2>{role}</h2>
            <p>{org} · статус: <span className={`status ${status}`}>{status === "approved" ? "подтвержден" : status}</span></p>
            <div className="chip-row"><span>React</span><span>Three.js</span><span>CSS</span><span>UX</span></div>
          </div>
        </article>
        <article className="profile-card">
          <h2>Команда</h2>
          <p><b>{teamName}</b> · в процессе</p>
          <p>3 участника · invite-код доступен в командном центре</p>
          <a className="button ghost" href="#teams">Открыть команду</a>
        </article>
        <article className="profile-card qr-card" id="profile-pass">
          <QrCode />
          <div className="fake-qr" />
          <h2>QR-пропуск</h2>
          <p>KOD-2027-{displayName.toUpperCase().replace(/\s+/g, "-").slice(0, 14)}</p>
          <button className="button primary" type="button" onClick={downloadPass}><Download /> Скачать пропуск</button>
        </article>
        <article className="profile-card actions-card">
          <h2>Действия</h2>
          <button className="button ghost" type="button" onClick={() => openRoute("register")}>Редактировать профиль</button>
          <button className="button ghost" type="button" onClick={() => openRoute("teams")}><MessageSquare /> Сообщение команде</button>
          <button className="button ghost" type="button" onClick={() => openRoute("admin")}><MessageSquare /> Организаторам</button>
        </article>
      </section>
    </main>
  );
}
