"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { CHURCH } from "@/lib/church";
import { InstagramIcon } from "./BrandIcons";
import Modal from "./Modal";

const photos = [
  { src:"/images/worship-wide.webp", title:"Juntos em adoração", alt:"Imagem ilustrativa de uma comunidade reunida em adoração" },
  { src:"/images/singer.webp", title:"Uma vida de louvor", alt:"Imagem ilustrativa de uma cantora em um momento de louvor" },
  { src:"/images/word.webp", title:"Firmados na Palavra", alt:"Imagem ilustrativa de uma Bíblia aberta" },
  { src:"/images/community.webp", title:"Conexões de verdade", alt:"Imagem ilustrativa de amigas sorrindo juntas" },
];
export default function Gallery() {
  const [index,setIndex] = useState<number|null>(null);
  useEffect(() => { if(index===null)return; const key=(event:KeyboardEvent)=>{if(event.key==="ArrowRight")setIndex(n=>n===null?null:(n+1)%photos.length);if(event.key==="ArrowLeft")setIndex(n=>n===null?null:(n+photos.length-1)%photos.length);};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key); },[index]);
  return <> 
    <section id="galeria" className="reveal-section gallery-section section-space"><div className="container-wide"><div className="gallery-heading"><div><p className="eyebrow"><span className="eyebrow-dot"/>A vida acontece em comunidade</p><h2 className="heading">Fé que se vive. Amor que se compartilha.</h2></div><a href={CHURCH.instagram} target="_blank" rel="noreferrer" className="text-link"><InstagramIcon size={15}/>Siga nossa caminhada <ArrowUpRight size={14}/></a></div><div className="gallery-grid">{photos.map((photo,i)=><button type="button" key={photo.src} className="gallery-tile" onClick={()=>setIndex(i)} aria-label={`Ampliar: ${photo.title}`}><img src={photo.src} alt={photo.alt} loading="lazy"/><span>{photo.title}<Expand size={13}/></span></button>)}</div><p className="image-disclaimer">Imagens ilustrativas. Para ver os registros da nossa igreja, acompanhe {CHURCH.instagramHandle}.</p></div></section>
    <Modal open={index!==null} onClose={()=>setIndex(null)} title={index!==null?photos[index].title:"Galeria"} wide>{index!==null&&<><img className="lightbox-image" src={photos[index].src} alt={photos[index].alt}/><div className="lightbox-actions"><button type="button" className="icon-button" onClick={()=>setIndex((index+photos.length-1)%photos.length)} aria-label="Foto anterior"><ChevronLeft size={17}/></button><small>{index+1} / {photos.length} · Imagem ilustrativa</small><button type="button" className="icon-button" onClick={()=>setIndex((index+1)%photos.length)} aria-label="Próxima foto"><ChevronRight size={17}/></button></div></>}</Modal>
  </>;
}
