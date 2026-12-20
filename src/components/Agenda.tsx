"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, CalendarPlus, ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { CHURCH, formatDateLong } from "@/lib/church";
import type { Event } from "@/db/schema";
import { VisitButton } from "./ChurchActions";

const todayInRio = () => new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo"}).format(new Date());
const dateIso = (y: number,m: number,d: number) => `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
function calendarLink(event: Event) {
  const start = `${event.eventDate.replaceAll("-","")}T${event.eventTime.replace(":","")}00`;
  const endDate = new Date(`${event.eventDate}T${event.eventTime}:00-03:00`); endDate.setTime(endDate.getTime()+90*60_000);
  const end = endDate.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({action:"TEMPLATE",text:event.title,dates:`${start}/${end}`,ctz:"America/Sao_Paulo",location:event.location,details:event.description})}`;
}
export default function Agenda({ initialEvents }: { initialEvents: Event[] }) {
  const [today] = useState(todayInRio);
  const [cursor,setCursor] = useState(() => new Date(`${todayInRio()}T12:00:00`));
  const [selected,setSelected] = useState(today);
  const byDate = useMemo(() => { const map = new Map<string,Event[]>(); initialEvents.forEach(event => map.set(event.eventDate,[...(map.get(event.eventDate)??[]),event])); return map; },[initialEvents]);
  const selectedEvents = byDate.get(selected)??[];
  const days = useMemo(() => {
    const year=cursor.getFullYear(), month=cursor.getMonth();
    const before=new Date(year,month,1).getDay(), count=new Date(year,month+1,0).getDate();
    return [...Array.from({length:before},()=>null),...Array.from({length:count},(_,i)=>({number:i+1,date:dateIso(year,month,i+1)}))];
  },[cursor]);
  const month = new Intl.DateTimeFormat("pt-BR",{month:"long",year:"numeric"}).format(cursor);
  return <section id="agenda" className="section-space"><div className="container-wide agenda-layout">
    <div className="agenda-copy"><p className="eyebrow"><span className="eyebrow-dot" /> Venha nos conhecer</p><h2 className="heading">Domingo, o melhor dia da semana!<br />Vem ser família conosco,<br />traga sua família e amigos.</h2><p className="body-copy">Confira nossa agenda de cultos, encontros e eventos especiais. Movendo pela fé, um lugar para crescer.</p><VisitButton>Quero estar com vocês <ArrowUpRight size={14} /></VisitButton><div className="location-chip"><span className="circle-arrow" style={{borderColor:"#ddd9cc",color:"#a78037"}}><MapPin size={17} /></span><div><strong>{CHURCH.fullName}</strong><span>{CHURCH.district} · {CHURCH.cityName}, {CHURCH.state}</span></div></div></div>
    <div className="calendar"><div className="calendar-head"><h3 aria-live="polite">{month}</h3><div className="calendar-controls"><button type="button" className="icon-button" onClick={() => setCursor(new Date(cursor.getFullYear(),cursor.getMonth()-1,1))} aria-label="Mês anterior"><ChevronLeft size={14} /></button><button type="button" className="icon-button" onClick={() => setCursor(new Date(cursor.getFullYear(),cursor.getMonth()+1,1))} aria-label="Próximo mês"><ChevronRight size={14} /></button></div></div><div className="calendar-week" aria-hidden="true">{["DOM","SEG","TER","QUA","QUI","SEX","SÁB"].map(day => <span key={day}>{day}</span>)}</div><div className="calendar-days">{days.map((day,i) => day ? <button key={day.date} type="button" aria-label={formatDateLong(day.date)+(byDate.has(day.date)?", com programação":"")} aria-pressed={selected===day.date} className={`calendar-day ${day.date===today?"today":""} ${day.date===selected?"active":""}`} onClick={() => setSelected(day.date)}>{day.number}{byDate.has(day.date)&&<span className="event-dot"/>}</button>:<span key={`empty-${i}`}/>)}</div><div className="calendar-detail" aria-live="polite"><small>{formatDateLong(selected)}</small>{selectedEvents.length ? selectedEvents.map(event => <div className="calendar-event" key={event.id}><strong>{event.title}</strong><span><Clock size={11}/>{event.eventTime} · {event.category}</span>{event.description&&<p>{event.description}</p>}<p>{event.location}</p><a className="text-link" style={{fontSize:10,color:"#8c6d2c"}} href={calendarLink(event)} target="_blank" rel="noreferrer"><CalendarPlus size={12}/>Adicionar à minha agenda</a></div>):<><p>Não temos eventos neste dia, mas nosso culto é todo domingo às 19h. Te esperamos lá!</p><a href={CHURCH.instagram} target="_blank" rel="noreferrer" className="text-link" style={{fontSize:10}}>Ver programação no Instagram <ArrowUpRight size={12}/></a></>}</div></div>
  </div></section>;
}
