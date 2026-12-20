"use client";

import { useState } from "react";
import { Flame, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import type { Candle } from "@/db/schema";

function CandleFlame({ seed }: { seed: number }) {
  const delay = -((seed * 137) % 1400) / 1000;
  const duration = 1.35 + (seed % 5) * 0.16;
  return (
    <div
      className="flame h-6 w-4"
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%",
        background:
          "radial-gradient(circle at 50% 74%, #fffbe0 0%, #ffe066 30%, #ffb02e 62%, #ff7a1a 82%, rgba(255,110,20,0) 100%)",
        boxShadow: "0 0 14px 5px rgba(255, 178, 62, 0.5)",
      }}
      aria-hidden
    />
  );
}

export default function Candles({ initialCandles }: { initialCandles: Candle[] }) {
  const [candles, setCandles] = useState(initialCandles);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [justLit, setJustLit] = useState(false);

  const lightCandle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/candles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      const data = await res.json();
      if (res.ok && data.candle) {
        setCandles((prev) => [data.candle, ...prev].slice(0, 48));
        setName("");
        setMessage("");
        setJustLit(true);
        window.setTimeout(() => setJustLit(false), 2600);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="velas" className="relative overflow-hidden bg-pine-950 py-20 text-cream sm:py-24">
      {/* vinheta de capela */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 65% at 50% 115%, rgba(255,176,46,0.14) 0%, transparent 60%), radial-gradient(ellipse 55% 45% at 50% 42%, rgba(255,196,66,0.07) 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          dark
          eyebrow="Tocha de intercessão"
          title="Acenda uma vela"
          sub="Um gesto simples de fé: acenda uma vela, faça silêncio e confie — cada chama aqui é uma vida sendo abençoada."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Formulário */}
          <div className="lg:col-span-2">
            <form
              onSubmit={lightCandle}
              className="rounded-3xl border border-gold-500/25 bg-gradient-to-b from-pine-900 to-pine-950 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-400">
                  <Flame size={24} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-cream">Sua intenção</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400/80">
                    Anônima se preferir
                  </p>
                </div>
              </div>

              <label htmlFor="candle-name" className="mt-6 block text-[11px] font-bold uppercase tracking-[0.18em] text-cream/55">
                Nome <span className="normal-case text-cream/35">(opcional)</span>
              </label>
              <input
                id="candle-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Anônimo"
                maxLength={60}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cream placeholder-cream/30 outline-none focus:border-gold-500/60"
              />

              <label htmlFor="candle-message" className="mt-4 block text-[11px] font-bold uppercase tracking-[0.18em] text-cream/55">
                Por quem ou pelo quê <span className="normal-case text-cream/35">(opcional)</span>
              </label>
              <input
                id="candle-message"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="ex.: pela minha família, por um novo emprego…"
                maxLength={140}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cream placeholder-cream/30 outline-none focus:border-gold-500/60"
              />

              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold-500 px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-pine-950 transition-all enabled:hover:-translate-y-0.5 enabled:hover:bg-gold-400 disabled:opacity-50"
              >
                <Flame size={18} /> {sending ? "Acendendo…" : "Acender vela"}
              </button>

              {justLit && (
                <p className="fade-up mt-4 flex items-center justify-center gap-2 text-center text-sm font-semibold text-gold-300">
                  <Sparkles size={15} /> Sua vela foi acesa. Que ela ilumine!
                </p>
              )}
            </form>

            <blockquote className="mt-6 border-l-2 border-gold-500/60 pl-5 font-display text-lg italic leading-snug text-cream/70">
              “Assim brilhe a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem
              a vosso Pai que está nos céus.”
              <footer className="mt-2 text-[11px] not-italic font-sans font-bold uppercase tracking-[0.2em] text-gold-500">
                Mateus 5:16
              </footer>
            </blockquote>
          </div>

          {/* Mural de luz */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cream/50">
                O santuário de luz
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                <Flame size={11} /> {candles.length} {candles.length === 1 ? "vela acesa" : "velas acesas"}
              </span>
            </div>

            {/* velarium */}
            <div className="candle-glow mt-4 rounded-3xl border border-gold-500/20 bg-[radial-gradient(ellipse_at_50%_100%,#2a2110_0%,#171307_45%,#100e06_100%)] p-5 sm:p-7">
              {candles.length === 0 ? (
                <p className="py-16 text-center text-sm text-cream/45">
                  O santuário está em silêncio… acenda a primeira vela.
                </p>
              ) : (
                <div className="grid grid-cols-4 gap-y-6 sm:grid-cols-6 lg:grid-cols-8">
                  {candles.map((candle, i) => (
                    <div
                      key={candle.id}
                      className="fade-up flex flex-col items-center"
                      style={{ animationDelay: `${Math.min(i * 0.05, 0.6)}s` }}
                      title={candle.message ? `${candle.name}: “${candle.message}”` : candle.name}
                    >
                      <CandleFlame seed={candle.id} />
                      {/* pavio */}
                      <div className="h-1.5 w-0.5 bg-[#3a3122]" aria-hidden />
                      {/* cera */}
                      <div
                        className="h-12 w-5 rounded-t-[4px] shadow-[inset_-2px_0_3px_rgba(0,0,0,0.35),inset_2px_0_3px_rgba(255,255,255,0.5)] sm:h-14"
                        style={{ background: "linear-gradient(180deg,#fffdf2 0%,#efe6cd 55%,#cfc2a0 100%)" }}
                        aria-hidden
                      />
                      <p className="mt-1.5 w-full truncate text-center text-[9px] font-medium leading-tight text-amber-100/55">
                        {candle.name}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              {/* piso */}
              <div className="mt-5 h-1.5 rounded-full bg-gradient-to-r from-transparent via-gold-600/40 to-transparent" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
