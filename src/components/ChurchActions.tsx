"use client";

import { createContext, useContext, useState, type ReactNode, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, LockKeyhole, MapPin, Send } from "lucide-react";
import Modal from "./Modal";
import { CHURCH } from "@/lib/church";

const VisitContext = createContext<(() => void) | null>(null);
export function VisitButton({ children, className = "button button-dark" }: { children?: ReactNode; className?: string }) {
  const open = useContext(VisitContext);
  return <button type="button" className={className} onClick={() => open?.()}>{children ?? <>Planejar minha visita <ArrowUpRight size={15} /></>}</button>;
}

function VisitForm() {
  const [form, setForm] = useState({ name: "", email: "", visitDate: "", people: "1", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setSending(true); setError("");
    try {
      const response = await fetch("/api/visits", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, people: Number(form.people) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Não foi possível enviar. Tente novamente.");
      setSent(true);
    } catch (error) { setError(error instanceof Error ? error.message : "Não foi possível enviar."); }
    finally { setSending(false); }
  };
  if (sent) return <div className="form-success" role="status"><CheckCircle2 size={42} strokeWidth={1.4} /><h3>Vai ser bom ter você aqui.</h3><p>Seu interesse foi registrado para nossa equipe. Antes da visita, confirme o horário do encontro pelo Instagram da igreja.</p><a href={CHURCH.instagram} target="_blank" rel="noreferrer" className="button button-dark">Falar com a igreja <ArrowUpRight size={14} /></a></div>;
  return <>
    <p className="modal-intro">Pode vir como você é. Deixe seus dados para que nossa equipe saiba que você quer conhecer a Palavra da Vida.</p>
    <form onSubmit={submit}>
      <div className="form-field"><label htmlFor="visit-name">Como você se chama?</label><input id="visit-name" autoComplete="name" required maxLength={80} placeholder="Seu nome" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
      <div className="form-field"><label htmlFor="visit-email">Seu e-mail</label><input id="visit-email" type="email" autoComplete="email" required maxLength={150} placeholder="voce@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
      <div className="form-row">
        <div className="form-field"><label htmlFor="visit-date">Quando pensa em vir? <span>Opcional</span></label><input id="visit-date" type="date" min={today} value={form.visitDate} onChange={e => setForm({ ...form, visitDate: e.target.value })} /></div>
        <div className="form-field"><label htmlFor="visit-people">Quantas pessoas?</label><select id="visit-people" value={form.people} onChange={e => setForm({ ...form, people: e.target.value })}>{[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? "pessoa" : "pessoas"}</option>)}</select></div>
      </div>
      <div className="form-field"><label htmlFor="visit-message">Algo que queira nos contar? <span>Opcional</span></label><textarea id="visit-message" rows={2} maxLength={400} placeholder="É sua primeira vez em uma igreja? Está vindo com crianças?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="button button-dark button-full" disabled={sending}>{sending ? "Enviando…" : "Quero conhecer a igreja"}<Send size={14} /></button>
      <p className="form-note"><LockKeyhole size={10} /> Seus dados são usados apenas para acolher a sua visita.</p>
    </form>
    <p className="visit-note"><MapPin size={12} style={{ display: "inline", marginRight: 5 }} /> {CHURCH.address} — {CHURCH.district}, {CHURCH.city}.</p>
  </>;
}

export default function ChurchActions({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <VisitContext.Provider value={() => setOpen(true)}>{children}<Modal open={open} onClose={() => setOpen(false)} title="Sua primeira visita começa aqui."><VisitForm /></Modal></VisitContext.Provider>;
}
