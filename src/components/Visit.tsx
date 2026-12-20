import { ArrowUpRight, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { CHURCH, hasEmail, hasPhone, whatsappUrl } from "@/lib/church";
import { WhatsAppIcon } from "./BrandIcons";
import { VisitButton } from "./ChurchActions";

export default function Visit() {
  const query = encodeURIComponent(CHURCH.mapsQuery);
  return (
    <section id="localizacao" className="section-space">
      <div className="container-wide visit-grid">
        <div className="visit-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />Perto de você. De portas abertas.</p>
          <h2 className="heading">A gente te espera<br />em {CHURCH.cityName}.</h2>
          <p className="body-copy">Um endereço para encontrar pessoas, compartilhar a fé e viver novos começos. Venha conhecer o {CHURCH.name}.</p>
          <div className="visit-address">
            <MapPin size={20} strokeWidth={1.4} />
            <div>
              <strong>{CHURCH.address}</strong>
              <p>{CHURCH.district} · {CHURCH.city}{CHURCH.cep ? ` · CEP ${CHURCH.cep}` : ""}<br />{CHURCH.fullName}</p>
            </div>
          </div>
          <div className="visit-actions">
            <VisitButton className="button button-dark">Minha primeira visita <ArrowUpRight size={14} /></VisitButton>
            <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer" className="button button-outline">Como chegar <Navigation size={13} /></a>
            {hasPhone && <a href={whatsappUrl("Olá! Vim pelo site e quero conversar com a igreja.")} target="_blank" rel="noreferrer" className="button button-outline"><WhatsAppIcon size={14} /> WhatsApp</a>}
          </div>
          {(hasPhone || hasEmail) && (
            <div className="visit-contacts">
              {hasPhone && <a href={`tel:${CHURCH.phoneRaw}`}><Phone size={14} /> {CHURCH.phone}</a>}
              {hasEmail && <a href={`mailto:${CHURCH.email}`}><Mail size={14} /> {CHURCH.email}</a>}
            </div>
          )}
          <p className="visit-note">Consulte os dias e horários dos encontros na nossa agenda ou confirme com a equipe pelo <a href={CHURCH.instagram} target="_blank" rel="noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>Instagram oficial</a>.</p>
        </div>
        <div className="visit-map-wrap">
          <iframe title={`Localização do ${CHURCH.fullName} — ${CHURCH.address}, ${CHURCH.district}, ${CHURCH.city}`} src={`https://www.google.com/maps?q=${query}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
