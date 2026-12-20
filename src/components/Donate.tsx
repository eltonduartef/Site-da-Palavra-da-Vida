"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, HeartHandshake, ShieldCheck, Sprout } from "lucide-react";
import { CHURCH } from "@/lib/church";
import Modal from "./Modal";

type Pix = { available: boolean; qr?: string; payload?: string; receiver?: string; key?: string };
function GivingForm() {
  const [pix, setPix] = useState<Pix | null>(null);
  const [amount, setAmount] = useState(50);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const abort = new AbortController(); setError("");
    fetch(`/api/contribution?amount=${amount}`, { signal: abort.signal }).then(async response => { const data = await response.json(); if (!response.ok) throw new Error(data.error); setPix(data); }).catch(err => { if (err.name !== "AbortError") setError("Não foi possível carregar. Fale com a igreja pelo Instagram."); });
    return () => abort.abort();
  }, [amount]);
  const copy = async () => {
    if (!pix?.payload) return;
    try { await navigator.clipboard.writeText(pix.payload); setCopied(true); window.setTimeout(() => setCopied(false), 2500); }
    catch { setError("Seu navegador não permitiu copiar. Use o QR Code acima."); }
  };
  return <>
    <p className="modal-intro">Generosidade é uma forma de viver a fé. Sua contribuição deve ser feita com liberdade, responsabilidade e informações confirmadas.</p>
    {!pix && !error && <p className="body-copy" role="status">Carregando informações…</p>}
    {pix?.available ? <><div className="pix-options">{[20,50,100,200].map(n => <button type="button" key={n} className={amount === n ? "active" : ""} aria-pressed={amount === n} onClick={() => setAmount(n)}>R$ {n}</button>)}</div><img src={pix.qr} className="pix-code" alt={`QR Code PIX para contribuir com R$ ${amount}`} /><p className="modal-intro" style={{textAlign:"center"}}>Confira o recebedor no seu banco:<br /><strong>{pix.receiver}</strong></p><button onClick={copy} type="button" className="button button-dark button-full">{copied ? "Código copiado" : "Copiar PIX copia e cola"}{copied ? <Check size={15} /> : <Copy size={15} />}</button></> : pix && <><div className="visit-note" style={{marginBottom:22}}><ShieldCheck size={20} style={{marginBottom:10}} />Para sua segurança, os dados bancários ainda não estão publicados neste site. Fale diretamente com a equipe pelo perfil oficial e confirme as informações antes de contribuir.</div><a href={CHURCH.instagram} target="_blank" rel="noreferrer" className="button button-dark button-full">Falar com a equipe no Instagram <ArrowUpRight size={14} /></a></>}
    {error && <p className="form-error" role="alert">{error}</p>}
    <p className="form-note"><ShieldCheck size={12} /> Nunca solicitamos senha ou acesso à sua conta bancária.</p>
  </>;
}
export default function Donate() {
  const [open, setOpen] = useState(false);
  return <>
    <section id="contribuir" className="give-section"><div className="container-wide give-inner"><div><p className="eyebrow" style={{color:"#c3b38e"}}><span className="eyebrow-dot" /> Generosidade que transforma</p><h2 className="heading">Sua fé também<br />pode fazer a diferença.</h2></div><Sprout strokeWidth={.8} className="give-decoration" /><div><p className="give-description">Quando dividimos o que temos, multiplicamos o que podemos fazer juntos. Faça parte dessa história de amor e cuidado.</p><button type="button" className="button button-gold" onClick={() => setOpen(true)}>Quero contribuir <HeartHandshake size={16} /></button></div></div></section>
    <Modal open={open} onClose={() => setOpen(false)} title="Generosidade com propósito."><GivingForm /></Modal>
  </>;
}
