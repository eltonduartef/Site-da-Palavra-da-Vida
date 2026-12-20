"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Lock, LogOut, ExternalLink, HandHeart, Users, CalendarDays, Mic2, Trash2,
  Check, Copy, Loader2, Inbox, PlusCircle, Globe2, EyeOff, RefreshCw, ListChecks, BookOpen,
} from "lucide-react";
import type { Event, Sermon } from "@/db/schema";
import AdminVisits, { type VisitRow } from "@/components/AdminVisits";
import { TreeMark } from "@/components/Logo";

// ---------- tipos ----------
type PrayerRow = {
  id: number; name: string; request: string; isPublic: boolean;
  status: "pending" | "prayed" | "answered"; prayCount: number; createdAt: string;
};
type SubscriberRow = { id: number; name: string; email: string; createdAt: string };
type EventRow = Event & { createdAt: string };
type SermonRow = Sermon & { createdAt: string };
type Overview = {
  stats: {
    prayersTotal: number; prayersPending: number; prayersAnswered: number;
    subscribers: number; events: number; sermons: number; visits: number;
  };
  prayers: PrayerRow[];
  subscribers: SubscriberRow[];
  events: EventRow[];
  sermons: SermonRow[];
  visits: VisitRow[];
};

const fmtDateTime = (iso: string) =>
  new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

const STATUS_LABEL: Record<PrayerRow["status"], { label: string; cls: string }> = {
  pending: { label: "Pendente", cls: "bg-amber-100 text-amber-800 border-amber-300" },
  prayed: { label: "Orado", cls: "bg-sky-100 text-sky-800 border-sky-300" },
  answered: { label: "Respondida", cls: "bg-emerald-100 text-emerald-800 border-emerald-300" },
};

// ================= LOGIN =================
function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Não foi possível entrar.");
      }
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao entrar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-pine-950 px-4">
      <div className="w-full max-w-md rounded-3xl border border-gold-500/20 bg-pine-900 p-8 shadow-2xl">
        <div className="flex items-center gap-3">
          <TreeMark className="h-14 w-14 text-gold-400" />
          <div>
            <p className="font-display text-2xl font-semibold text-cream">Área da equipe</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-400">Ministério Palavra da Vida</p>
          </div>
        </div>
        <p className="mt-6 text-sm text-cream/70">Área restrita da equipe. Entre com a senha administrativa para acolher visitas e gerenciar orações, agenda, mensagens e contatos.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label htmlFor="admin-password" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-cream/55">Senha</label>
          <div className="flex items-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-4 focus-within:border-gold-500/60">
            <Lock size={18} className="shrink-0 text-gold-500" />
            <input
              id="admin-password"
              type="password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-transparent py-3.5 text-cream outline-none placeholder-cream/30"
            />
          </div>
          {error && <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">{error}</p>}
          <button
            type="submit"
            disabled={loading || !password}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold-500 px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-pine-950 transition-all hover:bg-gold-400 disabled:opacity-50"
          >
            {loading ? <Loader2 size={17} className="animate-spin" /> : <Lock size={16} />} Entrar no painel
          </button>
        </form>
        <a href="/" className="mt-5 flex items-center justify-center gap-1.5 text-xs text-cream/45 transition-colors hover:text-gold-300">
          <ExternalLink size={12} /> Voltar ao site
        </a>
      </div>
    </div>
  );
}

// ================= DASHBOARD =================
type Tab = "visitas" | "oracoes" | "agenda" | "mensagens" | "inscritos";

export default function AdminPage() {
  const [auth, setAuth] = useState<"loading" | "login" | "authed">("loading");
  const [data, setData] = useState<Overview | null>(null);
  const [tab, setTab] = useState<Tab>("visitas");
  const [prayerFilter, setPrayerFilter] = useState<"all" | PrayerRow["status"]>("all");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2600);
  };

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.status === 401) {
      setAuth("login");
      return;
    }
    if (!res.ok) throw new Error("Não foi possível carregar o painel.");
    const json = await res.json();
    setData(json);
    setAuth("authed");
  }, []);

  useEffect(() => {
    load().catch(() => setAuth("login"));
  }, [load]);

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuth("login");
    setData(null);
  };

  const setPrayerStatus = async (id: number, status: PrayerRow["status"]) => {
    setData((d) => d ? { ...d, prayers: d.prayers.map((p) => (p.id === id ? { ...p, status } : p)) } : d);
    await fetch("/api/admin/prayer", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    showToast("Pedido atualizado.");
  };

  const deletePrayer = async (id: number) => {
    if (!window.confirm("Excluir este pedido de oração?")) return;
    setData((d) => d ? { ...d, prayers: d.prayers.filter((p) => p.id !== id) } : d);
    await fetch("/api/admin/prayer", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    showToast("Pedido excluído.");
  };

  const filteredPrayers = useMemo(
    () => (data?.prayers ?? []).filter((p) => (prayerFilter === "all" ? true : p.status === prayerFilter)),
    [data, prayerFilter]
  );

  const [eventForm, setEventForm] = useState({ title: "", eventDate: "", eventTime: "19:30", category: "Culto", description: "" });
  const [sermonForm, setSermonForm] = useState({ title: "", preacher: "Pr. Presidente", bibleRef: "", series: "Culto de Celebração", preachedAt: "", durationMin: 45, youtubeUrl: "" });

  const addEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/admin/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(eventForm),
    });
    setBusy(false);
    if (res.ok) {
      setEventForm({ title: "", eventDate: "", eventTime: "19:30", category: "Culto", description: "" });
      await load();
      showToast("Evento adicionado à agenda.");
    } else {
      showToast("Não foi possível adicionar o evento.");
    }
  };

  const deleteEvent = async (id: number) => {
    if (!window.confirm("Excluir este evento?")) return;
    setData((d) => d ? { ...d, events: d.events.filter((x) => x.id !== id) } : d);
    await fetch("/api/admin/events", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    showToast("Evento excluído.");
  };

  const addSermon = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/admin/sermons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sermonForm),
    });
    setBusy(false);
    if (res.ok) {
      setSermonForm({ title: "", preacher: "Pr. Presidente", bibleRef: "", series: "Culto de Celebração", preachedAt: "", durationMin: 45, youtubeUrl: "" });
      await load();
      showToast("Mensagem publicada.");
    } else {
      showToast("Não foi possível publicar a mensagem.");
    }
  };

  const deleteSermon = async (id: number) => {
    if (!window.confirm("Excluir esta mensagem?")) return;
    setData((d) => d ? { ...d, sermons: d.sermons.filter((x) => x.id !== id) } : d);
    await fetch("/api/admin/sermons", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    showToast("Mensagem excluída.");
  };

  const copyEmails = async () => {
    const emails = (data?.subscribers ?? []).map((s) => s.email).join(", ");
    await navigator.clipboard.writeText(emails).catch(() => undefined);
    showToast("E-mails copiados para a área de transferência.");
  };

  // ================= render =================
  if (auth === "loading") {
    return (
      <div className="grid min-h-screen place-items-center bg-pine-950">
        <Loader2 size={32} className="animate-spin text-gold-400" />
      </div>
    );
  }
  if (auth === "login") return <LoginForm onSuccess={() => { setAuth("loading"); load().catch(() => setAuth("login")); }} />;
  if (!data) return null;

  const s = data.stats;
  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "visitas", label: "Visitas", count: s.visits },
    { id: "oracoes", label: "Orações", count: s.prayersTotal },
    { id: "agenda", label: "Agenda", count: s.events },
    { id: "mensagens", label: "Mensagens", count: s.sermons },
    { id: "inscritos", label: "Inscritos", count: s.subscribers },
  ];

  return (
    <div className="min-h-screen bg-[#f3efe3]">
      {/* Barra superior */}
      <header className="sticky top-0 z-40 border-b border-gold-500/20 bg-pine-950 text-cream">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <TreeMark className="h-10 w-10 text-gold-400" />
            <div className="leading-tight">
              <p className="font-display text-base font-semibold">Área da equipe</p>
              <p className="hidden text-[9px] font-bold uppercase tracking-[0.25em] text-gold-400 sm:block">Ministério Palavra da Vida</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={load} className="grid h-10 w-10 place-items-center rounded-xl text-cream/70 transition-colors hover:bg-white/5 hover:text-gold-300" aria-label="Recarregar dados">
              <RefreshCw size={17} />
            </button>
            <a href="/admin/guia" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/12 px-3 text-xs font-semibold text-cream/80 transition-colors hover:border-gold-500/60 hover:text-gold-300">
              <BookOpen size={14} /> <span className="hidden sm:inline">Guia de edição</span>
            </a>
            <a href="/" target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/12 px-3 text-xs font-semibold text-cream/80 transition-colors hover:border-gold-500/60 hover:text-gold-300">
              <ExternalLink size={14} /> <span className="hidden sm:inline">Ver site</span>
            </a>
            <button onClick={logout} className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-gold-500 px-3 text-xs font-bold uppercase tracking-wider text-pine-950 transition-colors hover:bg-gold-400">
              <LogOut size={14} /> <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-pine-900 px-5 py-2.5 text-sm font-semibold text-gold-300 shadow-xl">
          {toast}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Estatísticas */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {[
            { icon: HandHeart, label: "Orações pendentes", value: s.prayersPending, accent: "text-amber-600" },
            { icon: ListChecks, label: "Total de orações", value: s.prayersTotal, accent: "text-pine-700" },
            { icon: Mic2, label: "Respondidas", value: s.prayersAnswered, accent: "text-emerald-700" },
            { icon: Users, label: "Inscritos", value: s.subscribers, accent: "text-sky-700" },
            { icon: CalendarDays, label: "Eventos", value: s.events, accent: "text-gold-700" },
            { icon: Users, label: "Visitas recebidas", value: s.visits, accent: "text-gold-700" },
          ].map(({ icon: Icon, label, value, accent }) => (
            <div key={label} className="rounded-2xl border border-pine-950/10 bg-white p-4 shadow-sm">
              <Icon size={19} className={accent} strokeWidth={1.8} />
              <p className="mt-2 font-display text-3xl font-semibold text-pine-950 tabular">{value}</p>
              <p className="text-[10px] font-bold uppercase leading-tight tracking-wider text-pine-600">{label}</p>
            </div>
          ))}
        </div>

        {/* Abas */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Seções do painel">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all ${
                tab === t.id
                  ? "border-pine-900 bg-pine-900 text-cream shadow"
                  : "border-pine-950/15 bg-white text-pine-800 hover:border-pine-900"
              }`}
            >
              {t.label}
              <span className={`rounded-full px-2 py-0.5 text-[10px] tabular ${tab === t.id ? "bg-gold-500 text-pine-950" : "bg-pine-950/8 text-pine-800"}`}>{t.count}</span>
            </button>
          ))}
        </div>

        {tab === "visitas" && <AdminVisits visits={data.visits} onChange={load} />}

        {/* ===== ORAÇÕES ===== */}
        {tab === "oracoes" && (
          <section className="mt-5 rounded-3xl border border-pine-950/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-pine-950">Pedidos de oração</h2>
              <div className="flex flex-wrap gap-1.5">
                {([
                  ["all", "Todos"],
                  ["pending", "Pendentes"],
                  ["prayed", "Orados"],
                  ["answered", "Respondidas"],
                ] as const).map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setPrayerFilter(value)}
                    aria-pressed={prayerFilter === value}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                      prayerFilter === value ? "bg-pine-900 text-cream" : "bg-pine-950/6 text-pine-800 hover:bg-pine-950/10"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 max-h-[36rem] space-y-3 overflow-y-auto pr-1">
              {filteredPrayers.length === 0 && (
                <p className="grid place-items-center gap-2 py-14 text-center text-sm text-pine-600">
                  <Inbox size={28} strokeWidth={1.5} /> Nenhum pedido nesta categoria ainda.
                </p>
              )}
              {filteredPrayers.map((p) => (
                <article key={p.id} className="rounded-2xl border border-pine-950/10 bg-[#fdfcf7] p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-pine-950">{p.name}</span>
                    <span className="text-[10px] uppercase tracking-wider text-pine-500">{fmtDateTime(p.createdAt)}</span>
                    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest ${STATUS_LABEL[p.status].cls}`}>
                      {STATUS_LABEL[p.status].label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-pine-500" title={p.isPublic ? "Visível no mural público" : "Privado — apenas a equipe"}>
                      {p.isPublic ? <Globe2 size={12} /> : <EyeOff size={12} />}
                      {p.isPublic ? "Mural" : "Privado"}
                    </span>
                    <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold tabular text-pine-600" title="Quantas pessoas oraram">
                      <HandHeart size={12} /> {p.prayCount}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-pine-900">{p.request}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {p.status !== "prayed" && (
                      <button onClick={() => setPrayerStatus(p.id, "prayed")} className="rounded-full border border-sky-300 bg-sky-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-800 transition-colors hover:bg-sky-100">
                        Marcar orado
                      </button>
                    )}
                    {p.status !== "answered" && (
                      <button onClick={() => setPrayerStatus(p.id, "answered")} className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 transition-colors hover:bg-emerald-100">
                        <Check size={10} className="inline" /> Respondida
                      </button>
                    )}
                    {p.status !== "pending" && (
                      <button onClick={() => setPrayerStatus(p.id, "pending")} className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 transition-colors hover:bg-amber-100">
                        Voltar p/ pendente
                      </button>
                    )}
                    <button onClick={() => deletePrayer(p.id)} className="ml-auto grid h-9 w-9 place-items-center rounded-full text-red-500 transition-colors hover:bg-red-50" aria-label="Excluir pedido">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ===== AGENDA ===== */}
        {tab === "agenda" && (
          <div className="mt-5 grid gap-5 lg:grid-cols-5">
            <form onSubmit={addEvent} className="h-fit rounded-3xl border border-pine-950/10 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
              <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-pine-950">
                <PlusCircle size={20} className="text-gold-600" /> Novo evento
              </h2>
              <div className="mt-4 space-y-3">
                <div>
                  <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="ev-title">Título *</label>
                  <input id="ev-title" required value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} placeholder="ex.: Culto de Jovens — Noite de Fogo" className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="ev-date">Data *</label>
                    <input id="ev-date" required type="date" value={eventForm.eventDate} onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })} className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="ev-time">Horário</label>
                    <input id="ev-time" type="time" value={eventForm.eventTime} onChange={(e) => setEventForm({ ...eventForm, eventTime: e.target.value })} className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="ev-cat">Categoria</label>
                  <select id="ev-cat" value={eventForm.category} onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })} className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800">
                    <option>Culto</option>
                    <option>Especial</option>
                    <option>Conferência</option>
                    <option>Ação Social</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="ev-desc">Descrição</label>
                  <textarea id="ev-desc" rows={2} value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} placeholder="Detalhes para o público…" className="w-full resize-none rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                </div>
                <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-pine-900 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-pine-800 disabled:opacity-60">
                  {busy ? <Loader2 size={16} className="animate-spin" /> : <PlusCircle size={16} />} Adicionar à agenda
                </button>
              </div>
            </form>

            <div className="rounded-3xl border border-pine-950/10 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">
              <h2 className="font-display text-2xl font-semibold text-pine-950">Agenda publicada</h2>
              <div className="mt-4 max-h-[34rem] space-y-2 overflow-y-auto pr-1">
                {data.events.length === 0 && <p className="py-10 text-center text-sm text-pine-600">Nenhum evento cadastrado.</p>}
                {data.events.map((ev) => (
                  <div key={ev.id} className="flex items-center gap-3 rounded-2xl border border-pine-950/10 bg-[#fdfcf7] p-3">
                    <div className="w-12 shrink-0 text-center">
                      <p className="font-display text-xl font-semibold leading-none text-pine-900">{ev.eventDate.slice(8, 10)}</p>
                      <p className="text-[9px] font-bold uppercase text-pine-500">{new Intl.DateTimeFormat("pt-BR", { month: "short" }).format(new Date(`${ev.eventDate}T12:00:00`))}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-pine-950">{ev.title}</p>
                      <p className="text-[11px] text-pine-600">{ev.eventTime} · {ev.category}</p>
                    </div>
                    <button onClick={() => deleteEvent(ev.id)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-red-500 transition-colors hover:bg-red-50" aria-label="Excluir evento">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== MENSAGENS ===== */}
        {tab === "mensagens" && (
          <div className="mt-5 grid gap-5 lg:grid-cols-5">
            <form onSubmit={addSermon} className="h-fit rounded-3xl border border-pine-950/10 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
              <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-pine-950">
                <PlusCircle size={20} className="text-gold-600" /> Nova mensagem
              </h2>
              <div className="mt-4 space-y-3">
                <div>
                  <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="sm-title">Título *</label>
                  <input id="sm-title" required value={sermonForm.title} onChange={(e) => setSermonForm({ ...sermonForm, title: e.target.value })} placeholder="ex.: A Palavra que sustenta" className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="sm-preacher">Pregador</label>
                    <input id="sm-preacher" value={sermonForm.preacher} onChange={(e) => setSermonForm({ ...sermonForm, preacher: e.target.value })} className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="sm-ref">Referência</label>
                    <input id="sm-ref" value={sermonForm.bibleRef} onChange={(e) => setSermonForm({ ...sermonForm, bibleRef: e.target.value })} placeholder="Salmos 119:105" className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="sm-series">Série</label>
                    <select id="sm-series" value={sermonForm.series} onChange={(e) => setSermonForm({ ...sermonForm, series: e.target.value })} className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800">
                      <option>Culto de Celebração</option>
                      <option>Culto de Oração</option>
                      <option>Culto de Ensino</option>
                      <option>Conferência</option>
                      <option>Especial</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="sm-date">Data *</label>
                    <input id="sm-date" required type="date" value={sermonForm.preachedAt} onChange={(e) => setSermonForm({ ...sermonForm, preachedAt: e.target.value })} className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                  </div>
                </div>
                <div className="grid grid-cols-[7rem_1fr] gap-3">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="sm-dur">Duração (min)</label>
                    <input id="sm-dur" type="number" min={1} max={300} value={sermonForm.durationMin} onChange={(e) => setSermonForm({ ...sermonForm, durationMin: Number(e.target.value) })} className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pine-600" htmlFor="sm-yt">Link do YouTube</label>
                    <input id="sm-yt" type="url" value={sermonForm.youtubeUrl} onChange={(e) => setSermonForm({ ...sermonForm, youtubeUrl: e.target.value })} placeholder="https://youtube.com/…" className="w-full rounded-xl border border-pine-950/12 bg-[#fdfcf7] px-4 py-2.5 text-sm outline-none focus:border-pine-800" />
                  </div>
                </div>
                <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-pine-900 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-pine-800 disabled:opacity-60">
                  {busy ? <Loader2 size={16} className="animate-spin" /> : <PlusCircle size={16} />} Publicar mensagem
                </button>
              </div>
            </form>

            <div className="rounded-3xl border border-pine-950/10 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">
              <h2 className="font-display text-2xl font-semibold text-pine-950">Mensagens publicadas</h2>
              <div className="mt-4 max-h-[34rem] space-y-2 overflow-y-auto pr-1">
                {data.sermons.length === 0 && <p className="py-10 text-center text-sm text-pine-600">Nenhuma mensagem cadastrada.</p>}
                {data.sermons.map((sm) => (
                  <div key={sm.id} className="flex items-center gap-3 rounded-2xl border border-pine-950/10 bg-[#fdfcf7] p-3">
                    <div className="w-10 shrink-0 text-center">
                      <p className="font-display text-lg font-semibold leading-none text-pine-900">{sm.preachedAt.slice(8, 10)}</p>
                      <p className="text-[9px] font-bold uppercase text-pine-500">{new Intl.DateTimeFormat("pt-BR", { month: "short" }).format(new Date(`${sm.preachedAt}T12:00:00`))}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-pine-950">{sm.title}</p>
                      <p className="truncate text-[11px] text-pine-600">{sm.preacher} · {sm.bibleRef} · {sm.likes} curtidas</p>
                    </div>
                    <button onClick={() => deleteSermon(sm.id)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-red-500 transition-colors hover:bg-red-50" aria-label="Excluir mensagem">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== INSCRITOS ===== */}
        {tab === "inscritos" && (
          <section className="mt-5 rounded-3xl border border-pine-950/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold text-pine-950">Novidades da Palavra</h2>
                <p className="text-sm text-pine-600">{data.subscribers.length} {data.subscribers.length === 1 ? "inscrito" : "inscritos"} nas comunicações da igreja.</p>
              </div>
              <button onClick={copyEmails} className="inline-flex items-center gap-2 rounded-2xl border border-pine-950/15 bg-[#fdfcf7] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-pine-800 transition-colors hover:border-pine-900">
                <Copy size={14} /> Copiar e-mails
              </button>
            </div>
            <div className="mt-4 max-h-[34rem] overflow-y-auto">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead className="sticky top-0 bg-white text-[10px] font-bold uppercase tracking-widest text-pine-500">
                  <tr className="border-b border-pine-950/10">
                    <th className="py-2 pr-4">Nome</th>
                    <th className="py-2 pr-4">E-mail</th>
                    <th className="py-2">Desde</th>
                  </tr>
                </thead>
                <tbody>
                  {data.subscribers.map((sub) => (
                    <tr key={sub.id} className="border-b border-pine-950/6 transition-colors hover:bg-cream/50">
                      <td className="py-2.5 pr-4 font-medium text-pine-950">{sub.name}</td>
                      <td className="py-2.5 pr-4 text-pine-800">{sub.email}</td>
                      <td className="py-2.5 text-pine-600">{new Intl.DateTimeFormat("pt-BR").format(new Date(sub.createdAt))}</td>
                    </tr>
                  ))}
                  {data.subscribers.length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-10 text-center text-sm text-pine-600">Nenhum inscrito ainda. Divulgue o devocional no púlpito!</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
