"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Heart, Play, BookOpen, Clock } from "lucide-react";
import { CHURCH, formatDateLong, hasYoutube } from "@/lib/church";
import type { Sermon } from "@/db/schema";
import { InstagramIcon } from "./BrandIcons";
import Modal from "./Modal";

function safeMediaUrl(value: string) {
  try { const url = new URL(value); return url.protocol === "https:" ? url.toString() : CHURCH.reels; } catch { return CHURCH.reels; }
}
export default function Sermons({ initialSermons }: { initialSermons: Sermon[] }) {
  const [sermons, setSermons] = useState(initialSermons);
  const [selected, setSelected] = useState<number | null>(null);
  const [liked, setLiked] = useState<number[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { try { const saved = JSON.parse(localStorage.getItem("mpv_liked_sermons") ?? "[]"); if (Array.isArray(saved)) setLiked(saved.filter(Number.isInteger)); } catch {} }, []);
  const current = sermons.find(s => s.id === selected);
  const like = async (id: number) => {
    if (liked.includes(id) || busy) return;
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/sermons", { method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({id}) });
      const data = await response.json();
      if (!response.ok) throw new Error();
      setSermons(prev => prev.map(s => s.id === id ? {...s,likes:data.likes} : s));
      const next = [...liked,id]; setLiked(next);
      try { localStorage.setItem("mpv_liked_sermons",JSON.stringify(next)); } catch {}
    } catch { setError("Não foi possível registrar sua reação. Tente novamente."); } finally { setBusy(false); }
  };
  return <>
    <section id="mensagens" className="messages-section section-space"><div className="container-wide">
      <div className="messages-top"><div><p className="eyebrow"><span className="eyebrow-dot" /> A Palavra não fica só no domingo</p><h2 className="heading">Uma mensagem.<br />Um novo olhar para a vida.</h2></div><a href={hasYoutube ? CHURCH.youtube : CHURCH.reels} target="_blank" rel="noreferrer" className="button button-outline">Explore nossas mensagens <ArrowUpRight size={14} /></a></div>
      <div className="featured-message">
        <a href={CHURCH.reels} target="_blank" rel="noreferrer" className="faith-art" aria-label="Acompanhe as mensagens da Palavra da Vida no Instagram"><div className="faith-art-top"><span>{CHURCH.name}<br />{CHURCH.cityName} / {CHURCH.state}</span><ArrowUpRight size={22} strokeWidth={1.2} /></div><div className="faith-art-title">MOVIDOS<em>PELA FÉ.</em></div><div className="faith-art-bottom"><span>Não pelo que vemos.<br />Mas em quem cremos.</span><span className="circle-arrow"><ArrowRight size={22} strokeWidth={1.2} /></span></div></a>
        <div className="featured-message-copy"><span className="tag">Para fortalecer a sua fé</span><h3>Deixe a Palavra fazer<br />parte da sua semana.</h3><p className="body-copy">Uma reflexão pode mudar o rumo do seu dia. Encontre mensagens de esperança, momentos de adoração e um convite para viver mais perto de Jesus.</p><p className="message-meta"><InstagramIcon size={13} /> {CHURCH.instagramHandle}</p><a href={hasYoutube ? CHURCH.youtube : CHURCH.reels} target="_blank" rel="noreferrer" className="button button-dark"><Play size={12} fill="currentColor" /> Assistir às mensagens <ArrowUpRight size={14} /></a></div>
      </div>
      {sermons.length > 0 && <div className="sermon-grid">{sermons.slice(0,6).map(s => <button type="button" className="sermon-card" key={s.id} onClick={() => {setSelected(s.id);setError("");}}><p className="eyebrow" style={{fontSize:8,marginTop:0}}><BookOpen size={12}/>{s.series}</p><h4>{s.title}</h4><p>{s.bibleRef} · {formatDateLong(s.preachedAt)}</p><span className="text-link" style={{padding:0,fontSize:10}}>Ver mensagem <ArrowUpRight size={13} /></span></button>)}</div>}
    </div></section>
    <Modal open={Boolean(current)} onClose={() => setSelected(null)} title={current?.title ?? "Mensagem"}>{current && <><p className="eyebrow" style={{color:"#a78037",marginBottom:20}}>{current.bibleRef}</p><p className="modal-intro">{current.preacher}<br />{formatDateLong(current.preachedAt)}<br /><Clock size={12} style={{display:"inline"}} /> {current.durationMin} minutos</p><a href={safeMediaUrl(current.youtubeUrl)} target="_blank" rel="noreferrer" className="button button-dark button-full">Assistir à mensagem <ArrowUpRight size={15} /></a><button type="button" disabled={liked.includes(current.id)||busy} className="button button-outline button-full" style={{marginTop:10}} onClick={() => like(current.id)}><Heart size={14} fill={liked.includes(current.id)?"currentColor":"none"} />{liked.includes(current.id)?"Essa palavra falou comigo":"Essa palavra falou com você?"} · {current.likes}</button>{error&&<p className="form-error" role="alert">{error}</p>}</>}</Modal>
  </>;
}
