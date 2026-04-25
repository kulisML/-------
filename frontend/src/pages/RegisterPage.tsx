import { FormEvent, useState } from "react";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { registerParticipant } from "../lib/api";
import { consumeIntent } from "../lib/intents";
import type { RegistrationPayload } from "../lib/types";

function getInitialForm(): RegistrationPayload {
  const mode = consumeIntent("kodplus:registerMode");
  const teamName = consumeIntent("kodplus:teamName") ?? "";
  return {
    fullName: "",
    email: "",
    organization: "",
    role: "",
    skills: "",
    teamMode: mode === "join" || mode === "solo" ? mode : "create",
    teamName
  };
}

export function RegisterPage() {
  const [form, setForm] = useState<RegistrationPayload>(() => getInitialForm());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{ fullName: string; teamName: string | null; lookingForTeam: boolean } | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = { ...form, teamName: form.teamMode === "solo" ? undefined : form.teamName };
      const result = await registerParticipant(payload);
      setSuccess(result);
      setForm(getInitialForm());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Не удалось отправить заявку");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <a className="back-link" href="#"><ArrowLeft /> На главную</a>
      <section className="form-layout">
        <div className="form-copy">
          <p className="eyebrow">подключение к арене</p>
          <h1>Регистрация участника</h1>
          <p>Заполни заявку, выбери режим команды и появись в инфраструктуре KOD+ 2027 без перезагрузки страницы.</p>
          <div className="signal-card">
            <strong>Админ-доступ для демо</strong>
            <span>login: admin</span>
            <span>password: kodplus2027</span>
          </div>
        </div>

        <form className="glass-form" onSubmit={onSubmit}>
          {success && (
            <div className="success-box">
              <CheckCircle2 />
              <div>
                <strong>{success.fullName}, заявка принята</strong>
                <span>{success.lookingForTeam ? "Статус: ищет команду" : `Команда: ${success.teamName ?? "будет уточнена"}`}</span>
              </div>
            </div>
          )}
          {error && <div className="error-box">{error}</div>}

          <label>ФИО<input required value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} /></label>
          <label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
          <label>Вуз / организация<input required value={form.organization} onChange={(event) => setForm({ ...form, organization: event.target.value })} /></label>
          <label>Роль<input required value={form.role} placeholder="Frontend, DevOps, Designer..." onChange={(event) => setForm({ ...form, role: event.target.value })} /></label>
          <label>Навыки<textarea required value={form.skills} onChange={(event) => setForm({ ...form, skills: event.target.value })} /></label>

          <div className="segmented" role="group" aria-label="Режим команды">
            {[
              ["create", "Создать"],
              ["join", "Вступить"],
              ["solo", "Ищу команду"]
            ].map(([value, label]) => (
              <button className={form.teamMode === value ? "active" : ""} key={value} type="button" onClick={() => setForm({ ...form, teamMode: value as RegistrationPayload["teamMode"] })}>
                {label}
              </button>
            ))}
          </div>

          {form.teamMode !== "solo" && (
            <label>Название команды<input required value={form.teamName ?? ""} onChange={(event) => setForm({ ...form, teamName: event.target.value })} /></label>
          )}

          <button className="button primary wide" disabled={loading} type="submit">
            <Send /> {loading ? "Отправка..." : "Отправить заявку"}
          </button>
        </form>
      </section>
    </main>
  );
}
