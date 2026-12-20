import { ArrowDown, ArrowDownRight, ArrowUpRight, HeartHandshake, MapPin, Play, Sparkle, Users } from "lucide-react";
import { VisitButton } from "./ChurchActions";
import { TreeMark } from "./Logo";
import { CHURCH } from "@/lib/church";

export default function Hero() {
  return <>
    <div id="inicio" className="hero-wrap">
      <section className="hero" aria-label="Bem-vindo à Palavra da Vida">
        <img className="hero-image" src="/images/worship-wide.webp" alt="Imagem ilustrativa de pessoas reunidas em um momento de adoração" fetchPriority="high" width={2200} height={1200} />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow fade-up"><span className="eyebrow-dot" /> Ministério Palavra da Vida</p>
          <h1 className="fade-up fade-up-d1">Seja Bem Vindo.<br />A Família<br /><span>Palavra da Vida.</span></h1>
          <p className="hero-description fade-up fade-up-d2">Um lugar para crescer, uma família para pertencer.<br />Enquanto Ele não volta, nós adoramos.</p>
          <div className="hero-buttons fade-up fade-up-d3"><VisitButton className="button button-white">Venha nos conhecer <ArrowUpRight size={15} /></VisitButton><a href="#mensagens" className="button button-ghost"><Play size={12} fill="currentColor" /> Uma palavra para você</a></div>
        </div>
        <a href="#igreja" className="hero-stamp" aria-label="Conheça o Ministério Palavra da Vida"><span /><TreeMark className="" /></a>
        <div className="hero-bottom"><a href="#localizacao" className="hero-bottom-address"><span className="hero-location-icon"><MapPin size={15} /></span><p><strong>Nos encontramos em {CHURCH.cityName}, {CHURCH.state}.</strong>{CHURCH.address} · {CHURCH.district}</p></a><a href="#igreja" className="hero-scroll">Tem muito mais para viver <span><ArrowDown size={14} /></span></a></div>
      </section>
    </div>
    <div className="quick-links">
      <VisitButton className="quick-link"><MapPin size={25} strokeWidth={1.3} className="quick-icon" /><span className="quick-label"><small>O primeiro passo pode ser hoje</small><strong>Quero conhecer a igreja</strong></span><ArrowUpRight size={18} strokeWidth={1.3} /></VisitButton>
      <a href="#conectar" className="quick-link"><Users size={25} strokeWidth={1.3} className="quick-icon" /><span className="quick-label"><small>A vida é melhor em comunidade</small><strong>Encontre o seu lugar</strong></span><ArrowUpRight size={18} strokeWidth={1.3} /></a>
      <a href="#oracao" className="quick-link"><HeartHandshake size={25} strokeWidth={1.3} className="quick-icon" /><span className="quick-label"><small>Você não precisa caminhar só</small><strong>Podemos orar por você?</strong></span><ArrowUpRight size={18} strokeWidth={1.3} /></a>
    </div>
  </>;
}

export function FaithTicker() {
  return <div className="faith-ticker" aria-label="Firmados na Palavra. Movidos pela fé."><div className="faith-track" aria-hidden="true">{Array.from({length: 6}, (_, i) => <span key={i} style={{display:"contents"}}><span>Firmados na Palavra.</span><Sparkle size={16} strokeWidth={1.2} /><span>Movidos pela fé.</span><ArrowDownRight size={16} strokeWidth={1.4} /></span>)}</div></div>;
}
