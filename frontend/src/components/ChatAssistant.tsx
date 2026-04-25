import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { FormEvent, useState } from "react";

type Message = { from: "bot" | "user"; text: string };

const quickReplies = ["Как зарегистрироваться?", "Найти команду", "Таймлайн", "QR-пропуск", "Карта площадки"];

function answer(text: string) {
  const value = text.toLowerCase();
  if (value.includes("рег")) return "Перейди на страницу регистрации: #register. Заполни ФИО, вуз, email, роль, навыки и командный режим.";
  if (value.includes("команд")) return "Для поиска команды открой #teams: там есть 3D-сеть команд, invite-коды и участники без команды.";
  if (value.includes("тайм") || value.includes("расп")) return "Таймлайн: регистрация, формирование команд, DevOps-разработка, демо и защита.";
  if (value.includes("qr")) return "QR-пропуск находится в личном кабинете #profile. Его можно показать на входе или скачать.";
  if (value.includes("карт")) return "Карта площадки доступна на #venue. Там можно выбрать зону и построить маршрут.";
  return "Могу помочь с регистрацией, командами, расписанием, QR-пропуском или картой площадки. Уточни, что нужно.";
}

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Здравствуйте! Чем могу помочь по КОД+ 2027?" }
  ]);

  function send(text: string) {
    if (!text.trim()) return;
    setMessages((current) => [...current, { from: "user", text }, { from: "bot", text: answer(text) }]);
    setInput("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    send(input);
  }

  return (
    <div className="chat-root">
      <AnimatePresence>
        {open && (
          <motion.section className="chat-panel" initial={{ opacity: 0, y: 18, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.96 }}>
            <header>
              <span><Bot /> KOD+ помощник</span>
              <button onClick={() => setOpen(false)} aria-label="Закрыть"><X /></button>
            </header>
            <div className="chat-messages">
              {messages.map((message, index) => <div className={`chat-message ${message.from}`} key={`${message.text}-${index}`}>{message.text}</div>)}
            </div>
            <div className="quick-replies">
              {quickReplies.map((reply) => <button key={reply} onClick={() => send(reply)}>{reply}</button>)}
            </div>
            <form onSubmit={submit}>
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Задай вопрос..." />
              <button type="submit"><Send /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
      <button className="chat-button" onClick={() => setOpen((value) => !value)} aria-label="Открыть чат">
        <Bot />
      </button>
    </div>
  );
}
