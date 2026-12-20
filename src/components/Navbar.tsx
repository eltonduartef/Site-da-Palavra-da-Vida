"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, ChevronDown, MapPin } from "lucide-react";
import { CHURCH } from "@/lib/church";
import { InstagramIcon } from "./BrandIcons";
import Logo from "./Logo";
import { VisitButton } from "./ChurchActions";

const links = [
  { label: "Nossa igreja", href: "#igreja", more: true },
  { label: "Faça parte", href: "#conectar", more: true },
  { label: "Mensagens", href: "#mensagens" },
  { label: "Agenda", href: "#agenda" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return <>
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <header className="site-header">
      <div className="topbar"><span style={{ display: "flex", gap: 5, alignItems: "center" }}><MapPin size={9} /> {CHURCH.cityName} · {CHURCH.state}</span><span className="topbar-center">{CHURCH.tagline}</span><a href={CHURCH.instagram} target="_blank" rel="noreferrer"><InstagramIcon size={10} /> {CHURCH.instagramHandle} <ArrowUpRight size={10} /></a></div>
      <div className="navbar"><Logo />
        <nav className="nav-links" aria-label="Menu principal">{links.map(link => <a key={link.href} href={link.href}>{link.label}{link.more && <ChevronDown size={11} />}</a>)}</nav>
        <div className="nav-actions"><a href={CHURCH.instagram} target="_blank" rel="noreferrer" className="nav-social" aria-label="Instagram da Palavra da Vida"><InstagramIcon size={17} /></a><a href="#contribuir" className="nav-give">Contribua</a><VisitButton>Sou novo aqui <ArrowUpRight size={13} /></VisitButton><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-menu">{open ? <X size={22} /> : <Menu size={22} />}</button></div>
      </div>
      {open && <nav className="mobile-nav" id="mobile-menu" aria-label="Menu para celular">{[...links, {label:"Pedido de oração",href:"#oracao"}, {label:"Contribua",href:"#contribuir"},{label:"Onde estamos",href:"#localizacao"}].map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={17} /></a>)}</nav>}
    </header>
  </>;
}
