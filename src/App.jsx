import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, MapPin, Waves, CalendarDays, Users, BedDouble, Mail, Instagram, Check, ShieldCheck } from "lucide-react";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";

const images = {
  hero: "https://casaacacia.com/wp-content/uploads/Casa_color-1.jpg",
  living: "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-34-02.jpg",
  room: "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-33-38.jpg",
  terrace: "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-33-39_1.jpg",
  detail: "https://casaacacia.com/wp-content/uploads/IMG_6431_1-scaled.jpg",
  cocos: "https://l.icdbcdn.com/oh/8cf244e3-5bb3-4e9c-9072-8a3aa656debb.jpg?w=1200",
};
const copy = {
  es: {
    nav: [["La experiencia","#experiencia"],["Las estancias","#estancias"],["Galería","#galeria"],["Holbox","#holbox"]],
    book:"Consultar estancia", eyebrow:"HOLBOX · QUINTANA ROO · MÉXICO",
    headline:<>El tiempo se detiene<br/><i>frente al mar.</i></>,
    intro:"Dos espacios para vivir Holbox con calma. Descubre tu próxima estancia junto al Caribe.",
    explore:"Descubrir las estancias", location:"Una isla, otro ritmo",
    experienceTitle:<>Desconecta del ruido.<br/><i>Conecta con la isla.</i></>,
    experience:"Mañanas de luz natural, tardes junto al mar y la libertad de recorrer Holbox a tu propio ritmo. Casa Acacia y Los Cocos son dos opciones para disfrutar la isla desde una ubicación privilegiada.",
    stays:"Dos maneras de vivir Holbox", staySub:"Encuentra el espacio que mejor acompaña tu viaje.",
    casaTitle:"Casa Acacia", casaText:"Una casa frente al mar pensada para compartir, descansar y disfrutar de espacios abiertos.",
    cocosTitle:"Los Cocos", cocosText:"Una estancia junto a la playa para quienes buscan una escapada tranquila en Holbox.",
    discover:"Conocer la estancia", gallery:"La isla entra en cada espacio", gallerySub:"Luz, texturas y rincones para bajar el ritmo.",
    direct:"Reserva directamente", directSub:"Consulta fechas y recibe atención directa del equipo de Casa Acacia. La solicitud no confirma una reserva: disponibilidad, precio y condiciones se validan antes del pago.",
    property:"Propiedad", arrival:"Llegada", departure:"Salida", guests:"Huéspedes", send:"Solicitar disponibilidad",
    note:"La reserva directa se completará en el motor oficial de Lodgify cuando el propietario facilite el widget de reservas. No se procesa ningún pago en esta página.",
    contact:"¿Tienes alguna pregunta?", contactSub:"Escríbenos y te ayudaremos a organizar tu estancia.",
    email:"Enviar correo", locationTitle:"Holbox, Quintana Roo", locationText:"Una isla caribeña para explorar sin prisa.", footer:"Un refugio junto al mar.", policies:"La información de tarifas, servicios y políticas se confirma antes de reservar.",
    select:"Selecciona una estancia", casa:"Casa Acacia", cocos:"Los Cocos", guestsOpt:"Huéspedes",
  },
  en: {
    nav: [["The experience","#experiencia"],["The stays","#estancias"],["Gallery","#galeria"],["Holbox","#holbox"]],
    book:"Enquire about a stay", eyebrow:"HOLBOX · QUINTANA ROO · MEXICO",
    headline:<>Let time slow down<br/><i>by the sea.</i></>,
    intro:"Two places to experience Holbox at your own pace. Find your next Caribbean escape.",
    explore:"Explore the stays", location:"One island, a different pace",
    experienceTitle:<>Step away from the noise.<br/><i>Reconnect with the island.</i></>,
    experience:"Sunlit mornings, afternoons by the sea and the freedom to explore Holbox at your own pace. Casa Acacia and Los Cocos offer two ways to enjoy the island.",
    stays:"Two ways to experience Holbox", staySub:"Find the space that fits your trip.",
    casaTitle:"Casa Acacia", casaText:"A beachfront home designed for sharing, unwinding and enjoying open spaces.",
    cocosTitle:"Los Cocos", cocosText:"A stay by the beach for travellers looking for a quiet Holbox escape.",
    discover:"Explore this stay", gallery:"The island in every detail", gallerySub:"Light, textures and spaces made for slowing down.",
    direct:"Book direct", directSub:"Ask about your dates and get a direct response from the Casa Acacia team. This enquiry is not a confirmed booking: availability, rates and terms must be confirmed before payment.",
    property:"Property", arrival:"Check-in", departure:"Check-out", guests:"Guests", send:"Request availability",
    note:"Direct booking will be completed through the official Lodgify booking engine once the owner provides its booking widget. No payment is processed on this page.",
    contact:"Have a question?", contactSub:"Get in touch and we'll help plan your stay.",
    email:"Send an email", locationTitle:"Holbox, Quintana Roo", locationText:"A Caribbean island to explore at your own pace.", footer:"A refuge by the sea.", policies:"Rates, amenities and policies are confirmed before booking.",
    select:"Choose a stay", casa:"Casa Acacia", cocos:"Los Cocos", guestsOpt:"Guests",
  }
};

function EnquiryForm({ t, lang }) {
  const [property,setProperty]=useState("Casa Acacia");
  const [arrival,setArrival]=useState("");
  const [departure,setDeparture]=useState("");
  const [guests,setGuests]=useState("2");
  const submit=(e)=>{
    e.preventDefault();
    const subject=encodeURIComponent((lang==="es"?"Solicitud de disponibilidad — ":"Availability enquiry — ")+property);
    const body=encodeURIComponent(`${t.property}: ${property}\n${t.arrival}: ${arrival}\n${t.departure}: ${departure}\n${t.guests}: ${guests}\n\n${lang==="es"?"Quisiera conocer disponibilidad, tarifa y condiciones para reservar directamente.":"I would like to ask about availability, rates and direct booking terms."}`);
    window.location.href=`mailto:info@casaacacia.com?subject=${subject}&body=${body}`;
  };
  return <form className="enquiry-form" onSubmit={submit}>
    <label>{t.property}<select value={property} onChange={e=>setProperty(e.target.value)}><option>Casa Acacia</option><option>Los Cocos</option></select></label>
    <label>{t.arrival}<input type="date" required value={arrival} min={new Date().toISOString().slice(0,10)} onChange={e=>setArrival(e.target.value)}/></label>
    <label>{t.departure}<input type="date" required value={departure} min={arrival || new Date().toISOString().slice(0,10)} onChange={e=>setDeparture(e.target.value)}/></label>
    <label>{t.guests}<select value={guests} onChange={e=>setGuests(e.target.value)}>{[1,2,3,4,5,6,7,8].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
    <button className="button button-dark" type="submit">{t.send}<ArrowUpRight size={17}/></button>
    <p className="form-note"><ShieldCheck size={15}/>{t.note}</p>
  </form>;
}

export default function HomePage(){
  const [lang,setLang]=useState("es");
  const [menu,setMenu]=useState(false);
  const t=copy[lang];
  return <main>
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Casa Acacia"><span className="brand-mark">CA</span><span>CASA ACACIA<small>HOLBOX · MÉXICO</small></span></a>
      <nav className={menu?"nav nav-open":"nav"}>{t.nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <div className="header-right"><LanguageSwitcher lang={lang} onChange={setLang}/><a className="header-cta" href="#reservar">{t.book}<ArrowUpRight size={15}/></a><button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div>
    </header>
    <section className="hero" id="inicio">
      <img src={images.hero} alt="Casa Acacia junto al mar en Holbox" fetchPriority="high"/>
      <div className="hero-overlay"/>
      <div className="hero-copy"><span className="eyebrow">{t.eyebrow}</span><h1>{t.headline}</h1><p>{t.intro}</p><a className="button button-light" href="#estancias">{t.explore}<ArrowDown size={16}/></a></div>
      <div className="hero-bottom"><span>21°31' N — 87°22' W</span><span>ISLA HOLBOX</span></div>
    </section>
    <section className="intro section" id="experiencia"><div className="intro-photo"><img src={images.terrace} alt="Terraza de la propiedad"/></div><div className="intro-text"><span className="eyebrow dark">{t.location}</span><h2>{t.experienceTitle}</h2><p>{t.experience}</p><div className="small-rule"/></div></section>
    <section className="stays section" id="estancias"><div className="section-heading"><span className="eyebrow dark">CASA ACACIA · LOS COCOS</span><h2>{t.stays}</h2><p>{t.staySub}</p></div><div className="stay-grid">
      <article className="stay-card"><div className="stay-image"><img src={images.living} alt="Interior de Casa Acacia" loading="lazy"/><span>01 / CASA ACACIA</span></div><div className="stay-info"><h3>{t.casaTitle}</h3><p>{t.casaText}</p><a href="#reservar" onClick={()=>setPropertyFromAnchor("Casa Acacia")}>{t.discover}<ArrowUpRight size={16}/></a></div></article>
      <article className="stay-card"><div className="stay-image"><img src={images.cocos} alt="Los Cocos en Holbox" loading="lazy"/><span>02 / LOS COCOS</span></div><div className="stay-info"><h3>{t.cocosTitle}</h3><p>{t.cocosText}</p><a href="#reservar">{t.discover}<ArrowUpRight size={16}/></a></div></article>
    </div></section>
    <section className="gallery section" id="galeria"><div className="section-heading"><span className="eyebrow">A SLOWER KIND OF STAY</span><h2>{t.gallery}</h2><p>{t.gallerySub}</p></div><div className="gallery-grid"><img src={images.room} alt="Habitación de Casa Acacia" loading="lazy"/><img src={images.detail} alt="Detalle de la estancia" loading="lazy"/><img src={images.terrace} alt="Espacio exterior" loading="lazy"/></div></section>
    <section className="booking section" id="reservar"><div className="booking-copy"><span className="eyebrow dark">DIRECT BOOKING · HOLBOX</span><h2>{t.direct}</h2><p>{t.directSub}</p><div className="booking-benefit"><Check size={17}/><span>{lang==="es"?"Atención directa, sin pasar por el checkout de Airbnb.":"Direct contact, without checking out through Airbnb."}</span></div><div className="booking-benefit"><Check size={17}/><span>{lang==="es"?"La disponibilidad se confirmará antes de cualquier pago.":"Availability is confirmed before any payment."}</span></div></div><EnquiryForm t={t} lang={lang}/></section>
    <section className="island" id="holbox"><div><span className="eyebrow">QUINTANA ROO · MÉXICO</span><h2>{t.locationTitle}</h2><p>{t.locationText}</p><a href="https://www.google.com/maps/search/?api=1&query=Holbox+Quintana+Roo+Mexico" target="_blank" rel="noreferrer"> {lang==="es"?"Explorar Holbox":"Explore Holbox"} <ArrowUpRight size={16}/></a></div></section>
    <footer className="footer"><a className="brand brand-footer" href="#inicio"><span className="brand-mark">CA</span><span>CASA ACACIA<small>HOLBOX · MÉXICO</small></span></a><div><p>{t.footer}</p><a href="mailto:info@casaacacia.com">info@casaacacia.com</a></div><span className="footer-note">© {new Date().getFullYear()} CASA ACACIA · HOLBOX</span></footer>
  </main>;
}

function setPropertyFromAnchor(property) {
  const select=document.querySelector('.enquiry-form select');
  if(select) select.value=property;
}
