import { motion } from "framer-motion";
import { Activity, Database, LockKeyhole, Network, ShieldCheck, Trophy, Users } from "lucide-react";
import { ArenaScene } from "../components/arena/ArenaScene";
import { bonusCriteria, contacts, organizers, schedule } from "../data/content";

const platformCards = [
  { icon: Users, title: "Команды", text: "Создание команд, поиск участников и прозрачный список заявок." },
  { icon: Network, title: "Инфраструктура", text: "Docker, Nginx, API и база данных собраны в воспроизводимый стенд." },
  { icon: Trophy, title: "Демо", text: "Админ-панель показывает участников, команды, статусы и метрики." },
  { icon: LockKeyhole, title: "Контроль", text: "Локальный вход организатора защищает панель управления заявками." }
];

export function LandingPage() {
  return (
    <main>
      <nav className="topbar">
        <a className="brand" href="#">
          <span>KOD+</span>
          <small>2027</small>
        </a>
        <div className="navlinks">
          <a href="#venue">Карта</a>
          <a href="#teams">Команды</a>
          <a href="#participants">Участники</a>
          <a href="#tournament">Турнир</a>
          <a href="#profile">Кабинет</a>
          <a href="#admin">Админка</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-scene" aria-hidden="true">
          <ArenaScene />
        </div>
        <div className="hero-content">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            Infra Arena для хакатона
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            KOD+ 2027
          </motion.h1>
          <motion.p className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
            Регистрация, команды, участники и DevOps-инфраструктура в одном живом 3D-интерфейсе.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
            <a className="button primary" href="#register">Зарегистрироваться</a>
            <a className="button ghost" href="#venue">3D-карта площадки</a>
            <a className="button ghost" href="#teams">Командообразование</a>
          </motion.div>
          <div className="hero-stats" aria-label="Ключевые возможности">
            <span><Activity /> Live UI</span>
            <span><Database /> PostgreSQL</span>
            <span><ShieldCheck /> Docker + Nginx</span>
          </div>
        </div>
      </section>

      <section id="platform" className="section-grid">
        {platformCards.map((card) => (
          <article className="info-panel" key={card.title}>
            <card.icon />
            <h2>{card.title}</h2>
            <p>{card.text}</p>
          </article>
        ))}
      </section>

      <section className="content-band split-band">
        <div>
          <p className="eyebrow">маршрут участника</p>
          <h2>От заявки до цифровой арены</h2>
          <p>Участник регистрируется, выбирает командный режим, попадает в общий список и появляется в турнирной витрине.</p>
        </div>
        <div className="timeline">
          {schedule.map((item, index) => <span key={item}>{index + 1}. {item}</span>)}
        </div>
      </section>

      <section className="content-band">
        <p className="eyebrow">бонусы задания</p>
        <h2>Технические критерии закрыты в продукте</h2>
        <div className="bonus-grid">
          {bonusCriteria.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="content-band split-band">
        <div>
          <p className="eyebrow">организаторы</p>
          <h2>Контакты и инфраструктура демо</h2>
          <div className="stack-list">
            {organizers.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
        <div className="contact-grid">
          {contacts.map((contact) => (
            <div key={contact.label}>
              <small>{contact.label}</small>
              <strong>{contact.value}</strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
