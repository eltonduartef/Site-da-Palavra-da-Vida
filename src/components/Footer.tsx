"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Phone, ShieldCheck } from "lucide-react";
import { CHURCH, hasEmail, hasPhone, hasYoutube, whatsappUrl } from "@/lib/church";
import { InstagramIcon, WhatsAppIcon, YoutubeIcon } from "./BrandIcons";
import Logo from "./Logo";
import Modal from "./Modal";

export default function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");
  const [privacy, setPrivacy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Não conseguimos registrar agora.");
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Tente novamente em instantes.");
      setStatus("idle");
    }
  };

  return (
    <>
      <footer className="footer">
        <div className="container-wide">
          <div className="newsletter">
            <div>
              <p className="eyebrow" style={{ color: "#bba77f", marginBottom: 16 }}><span className="eyebrow-dot" />Continue perto</p>
              <h2>O próximo capítulo<br />pode ser o seu.</h2>
              <p>Cadastre-se para receber novidades, mensagens e os próximos encontros do {CHURCH.name}.</p>
            </div>
            {status === "success" ? (
              <div role="status" style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <CheckCircle2 size={33} color="#c9a65e" strokeWidth={1.3} />
                <div><strong style={{ fontSize: 17, fontWeight: 500 }}>Você está na lista.</strong><p style={{ marginTop: 7 }}>Sua inscrição foi registrada. Que bom caminhar com você!</p></div>
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={submit}>
                <label className="sr-only" htmlFor="newsletter-name">Seu nome</label>
                <input id="newsletter-name" placeholder="Seu nome" autoComplete="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
                <label className="sr-only" htmlFor="newsletter-email">Seu e-mail</label>
                <input id="newsletter-email" type="email" placeholder="Seu melhor e-mail" autoComplete="email" required maxLength={150} value={email} onChange={(e) => setEmail(e.target.value)} />
                <button type="submit" className="button button-gold" disabled={status === "sending"}>{status === "sending" ? "Registrando…" : "Quero ficar por dentro"}<ArrowUpRight size={15} /></button>
                <small>Ao se inscrever, você concorda em receber novidades da igreja. <button type="button" onClick={() => setPrivacy(true)} style={{ textDecoration: "underline", color: "#bcbfae" }}>Saiba como cuidamos dos seus dados.</button></small>
                {error && <span className="form-error" role="alert" style={{ gridColumn: "span 2" }}>{error}</span>}
              </form>
            )}
          </div>

          <div className="footer-main">
            <div className="footer-brand">
              <Logo />
              <p>Uma fé viva. Uma família para você.<br />{CHURCH.tagline}</p>
            </div>
            <nav aria-label="Links do rodapé">
              <h3 className="footer-title">Encontre seu caminho</h3>
              <div className="footer-nav">
                <a href="#igreja">Nossa igreja</a>
                <a href="#conectar">Faça parte</a>
                <a href="#mensagens">Mensagens</a>
                <a href="#agenda">Agenda</a>
                <a href="#oracao">Pedido de oração</a>
              </div>
            </nav>
            <div>
              <h3 className="footer-title">Venha estar com a gente</h3>
              <p className="footer-address">{CHURCH.address}<br />{CHURCH.district} · {CHURCH.city}<br />{CHURCH.fullName}</p>
              {(hasPhone || hasEmail) && (
                <div className="footer-contacts">
                  {hasPhone && <a href={`tel:${CHURCH.phoneRaw}`}><Phone size={12} /> {CHURCH.phone}</a>}
                  {hasEmail && <a href={`mailto:${CHURCH.email}`}><Mail size={12} /> {CHURCH.email}</a>}
                </div>
              )}
              <a href="#localizacao" className="text-link" style={{ color: "#c9b587", fontSize: 10, marginTop: 9 }}>Como chegar <ArrowUpRight size={12} /></a>
            </div>
            <div>
              <h3 className="footer-title">Acompanhe a nossa história</h3>
              <a href={CHURCH.instagram} target="_blank" rel="noreferrer" style={{ fontSize: 10, color: "#d3d4ca" }}>{CHURCH.instagramHandle}</a>
              <div className="social-links">
                <a href={CHURCH.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon size={15} /></a>
                {hasYoutube && <a href={CHURCH.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon size={15} /></a>}
                {hasPhone && <a href={whatsappUrl("Olá! Vim pelo site e quero conversar.")} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={15} /></a>}
              </div>
            </div>
          </div>
          <div className="footer-big" aria-hidden="true">{CHURCH.name}.</div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {CHURCH.fullName} · {CHURCH.cityName}, {CHURCH.state}.</p>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <button type="button" onClick={() => setPrivacy(true)}>Privacidade</button>
              <a href="/admin">Área da equipe <ArrowUpRight size={10} style={{ display: "inline" }} /></a>
            </div>
          </div>
        </div>
      </footer>
      <Modal open={privacy} onClose={() => setPrivacy(false)} title="Sua história merece cuidado.">
        <p className="modal-intro">Usamos os dados dos formulários somente para acolher visitas, receber pedidos de oração e organizar as comunicações da igreja.</p>
        <ul className="modal-detail-points">
          <li><ShieldCheck size={15} />Pedidos de oração são privados por padrão.</li>
          <li><ShieldCheck size={15} />Somente a equipe autenticada acessa os cadastros.</li>
          <li><ShieldCheck size={15} />Não vendemos nem compartilhamos sua lista de contatos.</li>
        </ul>
        <p className="modal-intro">Você pode solicitar a remoção dos seus dados ou interromper as comunicações falando com a equipe pelo perfil oficial. O mapa do Google e o Instagram têm suas próprias políticas de privacidade.</p>
        <a href={CHURCH.instagram} target="_blank" rel="noreferrer" className="button button-dark button-full">Falar com a equipe <ArrowUpRight size={14} /></a>
      </Modal>
    </>
  );
}
