"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Heart } from "lucide-react";
import { CHURCH } from "@/lib/church";
import { VisitButton } from "./ChurchActions";
import Modal from "./Modal";

const paths = [
  { number:"01", tag:"Pertencer", title:<>Gente de verdade.<br />Fé de verdade.</>, image:"/images/community.webp", alt:"Imagem ilustrativa de amigas sorrindo juntas", modalTitle:"A vida é melhor quando é compartilhada.", text:"A fé também é construída em conversas, amizades e no cuidado com o outro. Não é preciso ter todas as respostas para dar o primeiro passo e conhecer a nossa comunidade.", points:["Venha como você é", "Conheça pessoas e compartilhe a caminhada", "Encontre espaço para a sua história"] },
  { number:"02", tag:"Crescer", title:<>Raízes na Palavra.<br />Vida com propósito.</>, image:"/images/word.webp", alt:"Imagem ilustrativa de uma Bíblia aberta", modalTitle:"Uma Palavra para cada novo começo.", text:"Conhecer Jesus e crescer na Palavra é uma jornada para a vida toda. Acompanhe as reflexões e mensagens no perfil da igreja e descubra como trazer a fé para a sua rotina.", points:["Aproxime-se de Jesus", "Alimente a sua fé com a Palavra", "Converse com a equipe sobre seus próximos passos"] },
  { number:"03", tag:"Viver a fé", title:<>Mais que ouvir.<br />É viver o amor.</>, image:"/images/singer.webp", alt:"Imagem ilustrativa de uma cantora em um momento de louvor", modalTitle:"Seu jeito de servir faz diferença.", text:"Há muitas formas de expressar a fé: adorar, acolher, cuidar e compartilhar. Fale com nossa equipe para conhecer a igreja e saber como caminhar com a gente.", points:["Descubra os seus dons", "Compartilhe o que você tem de melhor", "Saiba como participar da vida da igreja"] },
];
export default function Community() {
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? null : paths[selected];
  return <>
    <section id="igreja" className="section-space"><div className="container-wide">
      <div className="intro-header"><div><p className="eyebrow"><span className="eyebrow-dot" /> Sua história tem lugar aqui</p><h2 className="heading">Não é só sobre ir à igreja.<br />É sobre fazer parte.</h2></div><div className="intro-description"><p className="body-copy">Acreditamos em Jesus, no poder da Palavra e na beleza de caminhar juntos. Somos o {CHURCH.fullName}, em {CHURCH.cityName}. Gente de verdade, vivendo uma fé que transforma o dia a dia.</p><VisitButton className="text-link">Encontre o seu novo começo <ArrowUpRight size={15} /></VisitButton></div></div>
      <div id="conectar" className="connect-cards">{paths.map((path,i) => <button type="button" key={path.number} className="connect-card" onClick={() => setSelected(i)}><img src={path.image} alt={path.alt} loading="lazy" /><span className="card-number">/ {path.number}</span><div className="card-caption"><small>{path.tag}</small><h3>{path.title}</h3><span className="card-arrow"><ArrowUpRight size={17} strokeWidth={1.4} /></span></div></button>)}</div>
    </div></section>
    <Modal open={current !== null} onClose={() => setSelected(null)} title={current?.modalTitle ?? "Faça parte"}>{current && <><img src={current.image} alt={current.alt} className="modal-interest-image" /><p className="modal-intro">{current.text}</p><ul className="modal-detail-points">{current.points.map(point => <li key={point}><Check size={14} color="#a78037" />{point}</li>)}</ul><a href={CHURCH.instagram} target="_blank" rel="noreferrer" className="button button-dark button-full">Conversar com a equipe <Heart size={14} /></a></>}</Modal>
  </>;
}
