import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BedDouble, Bath, Users, Waves, Wind, Wifi, Utensils, MapPin, Menu, X, Sun, Moon, ShieldCheck, PawPrint, ChevronDown } from "lucide-react";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import { siteContent } from "./lib/siteContent.js";

const logoUrl = "https://casaacacia.com/wp-content/uploads/Casa_acacia_logo_clear_web.png";
const cocosLogoUrl = "https://l.icdbcdn.com/oh/8cf244e3-5bb3-4e9c-9072-8a3aa656debb.jpg?w=500";
// Lodgify booking URLs are supplied through Vite environment variables once
// the property owner provides the official URLs. Until then, keep the current
// booking destinations as a clearly identified fallback.
const lodgifyBookingListings = {
  casa: import.meta.env.VITE_LODGIFY_CASA_URL?.trim() || "",
  cocos: import.meta.env.VITE_LODGIFY_COCOS_URL?.trim() || "",
};
const fallbackBookingListings = {
  casa: "https://holboxbeachrental.com/en/casa-acacia",
  cocos: "https://holboxbeachrental.com/en/los-cocos-holbox-beach-rental",
};
const bookingListings = {
  casa: lodgifyBookingListings.casa || fallbackBookingListings.casa,
  cocos: lodgifyBookingListings.cocos || fallbackBookingListings.cocos,
};
const isLodgifyConfigured = {
  casa: Boolean(lodgifyBookingListings.casa),
  cocos: Boolean(lodgifyBookingListings.cocos),
};
const photos = [
  "https://casaacacia.com/wp-content/uploads/Casa_color-1.jpg",
  "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-34-02.jpg",
  "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-33-38.jpg",
  "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-33-39_1.jpg",
  "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-33-36.jpg",
  "https://casaacacia.com/wp-content/uploads/IMG_6431_1-scaled.jpg",
  "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-33-57.jpg",
  "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-33-40_1.jpg",
  "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-33-54.jpg",
  "https://casaacacia.com/wp-content/uploads/PHOTO-2020-01-29-10-34-05.jpg",
];

// Respaldo temporal: imágenes públicas asociadas a los anuncios de las propiedades.
// Las URLs históricas oficiales siguen siendo la fuente principal. Estas alternativas
// no se presentan como los archivos históricos originales.
const photoFallbacks = [
  "https://a0.muscache.com/im/pictures/f70c6033-89ef-4ce6-9ba2-45886caec122.jpg?im_w=1200",
  "https://l.icdbcdn.com/oh/88f15831-ac40-4cd7-9185-c5d3e7ae0017.jpg?w=1200",
  "https://l.icdbcdn.com/oh/c6aa6524-16b2-406c-8dee-4e17880226d4.jpg?w=1200",
  "https://l.icdbcdn.com/oh/88f15831-ac40-4cd7-9185-c5d3e7ae0017.jpg?w=1200",
  "https://l.icdbcdn.com/oh/c6aa6524-16b2-406c-8dee-4e17880226d4.jpg?w=1200",
  "https://l.icdbcdn.com/oh/88f15831-ac40-4cd7-9185-c5d3e7ae0017.jpg?w=1200",
  "https://a0.muscache.com/im/pictures/f70c6033-89ef-4ce6-9ba2-45886caec122.jpg?im_w=1200",
  "https://l.icdbcdn.com/oh/88f15831-ac40-4cd7-9185-c5d3e7ae0017.jpg?w=1200",
  "https://l.icdbcdn.com/oh/c6aa6524-16b2-406c-8dee-4e17880226d4.jpg?w=1200",
  "https://l.icdbcdn.com/oh/88f15831-ac40-4cd7-9185-c5d3e7ae0017.jpg?w=1200",
];

const handlePhotoError = (event, index) => {
  const fallback = photoFallbacks[index];
  if (fallback && event.currentTarget.dataset.fallbackUsed !== "true") {
    event.currentTarget.dataset.fallbackUsed = "true";
    event.currentTarget.src = fallback;
  } else {
    event.currentTarget.style.visibility = "hidden";
  }
};

const factIcons = [Users, BedDouble, Bath, Waves];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState({ x: "50%", y: "0px" });
  const [languageTransition, setLanguageTransition] = useState("idle");
  const [theme, setTheme] = useState("light");
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lightbox, setLightbox] = useState(-1);
  const [lightboxClosing, setLightboxClosing] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingProperty, setBookingProperty] = useState("casa");
  const [bookingOrigin, setBookingOrigin] = useState({ x: "50%", y: "50%" });
  const [bookingClosing, setBookingClosing] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const [serviceMenuClosing, setServiceMenuClosing] = useState(false);
  const [serviceMenuOrigin, setServiceMenuOrigin] = useState({ x: "50%", y: "-20px" });
  const serviceMenuTriggerRef = useRef(null);
  const serviceMenuPanelRef = useRef(null);
  const [lightboxOrigin, setLightboxOrigin] = useState({ x: "50%", y: "50%" });
  const [lang, setLang] = useState("es");
  const [activeSection, setActiveSection] = useState("casa");
  const [activeProperty, setActiveProperty] = useState("casa");
  const [contactNotice, setContactNotice] = useState(false);

  const showContact = async () => {
    try { await navigator.clipboard.writeText("info@casaacacia.com"); } catch { /* Clipboard may be unavailable in insecure contexts. */ }
    setContactNotice(true);
    window.setTimeout(() => setContactNotice(false), 3200);
  };

  const goToProperty = (property = "casa") => {
    setActiveProperty(property);
    setMenuOpen(false);
    setServiceMenuOpen(false);
    document.getElementById(property === "cocos" ? "los-cocos" : "inicio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openBooking = (event, property = "casa") => {
    setBookingProperty(property);
    const rect = event?.currentTarget?.getBoundingClientRect();
    if (rect) {
      setBookingOrigin({
        x: `${rect.left + rect.width / 2}px`,
        y: `${rect.top + rect.height / 2}px`,
      });
    } else {
      setBookingOrigin({ x: "50%", y: "50%" });
    }
    setBookingOpen(true);
  };
  const closeLightbox = (event) => {
    const rect = event?.currentTarget?.getBoundingClientRect();
    if (rect) setLightboxOrigin({ x: `${rect.left + rect.width / 2}px`, y: `${rect.top + rect.height / 2}px` });
    setLightboxClosing(true);
    window.setTimeout(() => { setLightbox(-1); setLightboxClosing(false); }, 380);
  };
  const closeBooking = (event) => {
    const rect = event?.currentTarget?.getBoundingClientRect();
    if (rect) setBookingOrigin({ x: `${rect.left + rect.width / 2}px`, y: `${rect.top + rect.height / 2}px` });
    setBookingClosing(true);
    window.setTimeout(() => { setBookingOpen(false); setBookingClosing(false); }, 520);
  };
  const closeServiceMenu = () => {
    if (!serviceMenuOpen || serviceMenuClosing) return;
    setServiceMenuClosing(true);
    window.setTimeout(() => { setServiceMenuOpen(false); setServiceMenuClosing(false); }, 520);
  };
  const toggleServiceMenu = () => {
    if (serviceMenuOpen) { closeServiceMenu(); return; }
    setServiceMenuClosing(false);
    setServiceMenuOpen(true);
  };

  // clip-path coordinates are local to the panel, not to the viewport or trigger.
  // Measure both after mount so opening and closing use the exact same point.
  useLayoutEffect(() => {
    if (!serviceMenuOpen) return;
    const trigger = serviceMenuTriggerRef.current?.getBoundingClientRect();
    const panel = serviceMenuPanelRef.current?.getBoundingClientRect();
    if (!trigger || !panel) return;
    setServiceMenuOrigin({
      x: `${trigger.left + trigger.width / 2 - panel.left}px`,
      y: `${trigger.top + trigger.height / 2 - panel.top}px`,
    });
  }, [serviceMenuOpen]);
  const t = siteContent[lang];

  useEffect(() => {
    const stored = window.localStorage.getItem("casa-acacia-lang");
    if (stored === "en" || stored === "es") setLang(stored);
    const savedTheme = window.localStorage.getItem("casa-acacia-theme");
    const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    setTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemDark ? "dark" : "light");
  }, []);

  const changeLanguage = (nextLang) => {
    if (nextLang === lang || languageTransition !== "idle") return;
    setLanguageTransition("exit");
    window.setTimeout(() => {
      setLang(nextLang);
      setLanguageTransition("enter");
      window.setTimeout(() => setLanguageTransition("idle"), 560);
    }, 220);
  };

  const toggleTheme = () => setTheme((current) => {
    const next = current === "dark" ? "light" : "dark";
    window.localStorage.setItem("casa-acacia-theme", next);
    return next;
  });

  useEffect(() => {
    document.body.classList.toggle("language-exit", languageTransition === "exit");
    document.body.classList.toggle("language-enter", languageTransition === "enter");
    return () => { document.body.classList.remove("language-exit", "language-enter"); };
  }, [languageTransition]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("casa-acacia-lang", lang);
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
  }, [lang, t.htmlLang, t.title]);

  useEffect(() => {
    let frame;
    let start;
    const tick = (time) => {
      if (!start) start = time;
      const p = Math.min((time - start) / 1250, 1);
      setProgress(Math.round((1 - Math.pow(1 - p, 2.4)) * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else setLoaded(true);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const ids = ["casa", "galeria", "amenidades", "ubicacion", "politicas", "experiencias", "los-cocos"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) { setActiveSection(visible.target.id); setActiveProperty(visible.target.id === "los-cocos" ? "cocos" : "casa"); }
    }, { rootMargin: "-24% 0px -58% 0px", threshold: [0, .15, .35, .6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [loaded]);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [loaded]);

  useEffect(() => {
    document.body.classList.toggle("booking-active", bookingOpen || lightbox >= 0);
    return () => document.body.classList.remove("booking-active");
  }, [bookingOpen, lightbox]);

  useEffect(() => {
    if (lightbox < 0 && !bookingOpen && !serviceMenuOpen) return;
    const close = (e) => { if (e.key === "Escape") { if (lightbox >= 0) closeLightbox(); if (bookingOpen) closeBooking(); closeServiceMenu(); } if (lightbox >= 0 && e.key === "ArrowRight") setLightbox((v) => (v + 1) % photos.length); if (lightbox >= 0 && e.key === "ArrowLeft") setLightbox((v) => (v + photos.length - 1) % photos.length); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [lightbox, bookingOpen, serviceMenuOpen, serviceMenuClosing]);

  return (
    <>
      <div className={`loader${loaded ? " is-hidden" : ""}`} aria-hidden={loaded}><div className="loader-brand"><img src={logoUrl} alt="Casa Acacia" /></div><p className="loader-caption">{lang === "es" ? "UN REFUGIO FRENTE AL MAR" : "A SEASIDE RETREAT"}</p><div className="loader-track"><span style={{width: progress + "%"}} /></div><div className="loader-bottom"><span>HOLBOX · MÉXICO</span><strong>{progress}%</strong></div></div>
      <a className="skip-link" href="#contenido">{lang === "es" ? "Saltar al contenido" : "Skip to content"}</a>
      <header className="site-header">
        <button className={`wordmark${activeProperty === "cocos" ? " wordmark-cocos" : ""}`} type="button" onClick={() => goToProperty("casa")} aria-label={t.homeAria}>{activeProperty === "cocos" ? <span>LOS COCOS<small>HOLBOX · MÉXICO</small></span> : <img src={logoUrl} alt="Casa Acacia" />}</button>
        <nav className="desktop-nav">{t.nav.map(([label, href]) => <a key={href} href={href} className={activeSection === href.slice(1) ? "is-current" : ""}>{label}</a>)}</nav>
        <div className="header-actions">
          <LanguageSwitcher lang={lang} onChange={changeLanguage} />
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? (lang === "es" ? "Activar modo claro" : "Switch to light mode") : (lang === "es" ? "Activar modo oscuro" : "Switch to dark mode")} aria-pressed={theme === "dark"} title={theme === "dark" ? "Light mode" : "Dark mode"}>{theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <button className="nav-book" type="button" onClick={openBooking}>{t.book} <ArrowUpRight size={15}/></button>
          <div className="service-menu-wrap"><button ref={serviceMenuTriggerRef} className={`service-menu-toggle${serviceMenuOpen && !serviceMenuClosing ? " is-active" : ""}`} type="button" aria-expanded={serviceMenuOpen && !serviceMenuClosing} onClick={toggleServiceMenu}>{lang === "es" ? "Experiencias" : "Experiences"} <ChevronDown size={14}/></button>{serviceMenuOpen && <div ref={serviceMenuPanelRef} className={`service-menu-panel${serviceMenuClosing ? " is-closing" : ""}`} style={{"--menu-origin-x":serviceMenuOrigin.x,"--menu-origin-y":serviceMenuOrigin.y}}><button type="button" onClick={(event) => {closeServiceMenu();openBooking(event);}}>{lang === "es" ? "Reservación" : "Booking"} <ArrowUpRight size={14}/></button><a href="#familia" onClick={closeServiceMenu}>{lang === "es" ? "Familia Casa Acacia" : "Casa Acacia Family"}</a><button type="button" onClick={() => {closeServiceMenu();goToProperty("cocos");}}>Los Cocos · {lang === "es" ? "Ver estancia" : "Explore stay"}</button><button type="button" onClick={() => { closeServiceMenu(); showContact(); }}>Bikes Holbox</button><button type="button" onClick={() => { closeServiceMenu(); showContact(); }}>{lang === "es" ? "Transporte" : "Transportation"} <ArrowUpRight size={13}/></button><button type="button" onClick={() => { closeServiceMenu(); showContact(); }}>Tours</button></div>}</div>
          <button className="menu-toggle" onClick={(event) => { const r = event.currentTarget.getBoundingClientRect(); setMenuOrigin({ x: `${r.left + r.width / 2}px`, y: `${r.top + r.height / 2 - 70}px` }); setMenuOpen((v) => !v); }} aria-label={t.menuAria}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>
      <div className={`mobile-menu${menuOpen ? " is-open" : ""}`} style={{ "--menu-origin-x": menuOrigin.x, "--menu-origin-y": menuOrigin.y }} aria-hidden={!menuOpen}>{t.nav.map(([label, href]) => <a key={href} href={href} className={activeSection === href.slice(1) ? "is-current" : ""} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>{label}<ArrowRight size={16}/></a>)}<button type="button" onClick={(event) => { setMenuOpen(false); openBooking(event); }} tabIndex={menuOpen ? 0 : -1}>{t.bookLong} <ArrowUpRight size={16}/></button><div className="mobile-service-group"><span>{lang === "es" ? "EXPERIENCIAS Y SERVICIOS" : "EXPERIENCES & SERVICES"}</span><a href="#familia" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>Familia Casa Acacia <ArrowRight size={16}/></a><button type="button" onClick={() => goToProperty("cocos")} tabIndex={menuOpen ? 0 : -1}>Los Cocos · {lang === "es" ? "Ver estancia" : "Explore stay"} <ArrowUpRight size={16}/></button><button type="button" onClick={() => { setMenuOpen(false); showContact(); }} tabIndex={menuOpen ? 0 : -1}>Bikes Holbox <ArrowUpRight size={16}/></button><button type="button" onClick={() => { setMenuOpen(false); showContact(); }} tabIndex={menuOpen ? 0 : -1}>{lang === "es" ? "Transporte" : "Transportation"} <ArrowUpRight size={16}/></button><button type="button" onClick={() => { setMenuOpen(false); showContact(); }} tabIndex={menuOpen ? 0 : -1}>Tours <ArrowUpRight size={16}/></button></div></div>

      <main id="contenido">
        <section className="hero" id="inicio">
          <img className="hero-image" src={photos[0]} onError={(event) => handlePhotoError(event, 0)} alt="Casa Acacia, casa vacacional frente al mar en Holbox" loading="eager" fetchPriority="high" />
          <div className="hero-shade"/>
          <div className="hero-content">
            <p className="eyebrow light">{t.hero.eyebrow}</p>
            <h1>{t.hero.titleA}<br/><em>{t.hero.titleEm}</em></h1>
            <p className="hero-copy">{t.hero.copy}</p>
            <button className="button button-light" type="button" onClick={openBooking}>{t.hero.cta} <ArrowUpRight size={17}/></button>
          </div>
          <div className="hero-foot"><span>21°31' N — 87°22' W</span><a href="#casa">{t.hero.scroll} <ArrowDown size={14}/></a></div>
        </section>

        <nav className="journey-nav" aria-label={lang === "es" ? "Explorar la estancia" : "Explore the stay"}><span>{lang === "es" ? "EXPLORA" : "EXPLORE"}</span>{[[lang === "es" ? "La casa" : "The house","#casa"],[lang === "es" ? "Galería" : "Gallery","#galeria"],[lang === "es" ? "Comodidades" : "Amenities","#amenidades"],[lang === "es" ? "Ubicación" : "Location","#ubicacion"],[lang === "es" ? "Políticas" : "Policies","#politicas"],[lang === "es" ? "Experiencias" : "Experiences","#experiencias"],["Los Cocos","#los-cocos"]].map(([label,href]) => <a key={href} href={href}>{label}<ArrowUpRight size={12}/></a>)}</nav>

        <section className="intro section-wrap reveal" id="casa">
          <div className="section-kicker">{t.intro.kicker}</div>
          <div className="intro-grid"><h2>{t.intro.titleA}<br/>{t.intro.titleB} <em>{t.intro.titleEm}</em></h2><div><p className="lead">{t.intro.lead}</p><p>{t.intro.copy}</p><a className="text-link" href="#galeria">{t.intro.link} <ArrowRight size={16}/></a></div></div>
          <div className="facts">{t.intro.facts.map((fact, i) => { const Icon = factIcons[i]; return <div key={fact.label}><Icon/><strong>{fact.value}</strong><span>{fact.label}</span></div>; })}</div>
        </section>

        <section className="stay-compare section-wrap reveal" id="comparar">
          <div className="section-kicker">{lang === "es" ? "ELIGE TU ESTANCIA" : "CHOOSE YOUR STAY"}</div>
          <div className="stay-compare-heading"><h2>{lang === "es" ? <>Dos formas de <em>vivir Holbox.</em></> : <>Two ways to <em>experience Holbox.</em></>}</h2><p>{lang === "es" ? "Compara ambas propiedades y consulta disponibilidad directamente en sus plataformas de reservación." : "Compare both properties and check availability directly on their booking platforms."}</p></div>
          <div className="stay-compare-grid">
            <article className="stay-card stay-card-primary">
              <span className="stay-card-label">01 · CASA ACACIA</span><h3>{lang === "es" ? "Espacio para compartir." : "Room to share."}</h3>
              <p>{lang === "es" ? "Casa vacacional frente al mar, ideal para familias o grupos pequeños." : "A beachfront vacation home, ideal for families or small groups."}</p>
              <div className="stay-card-facts"><span><Users size={15}/> 4 {lang === "es" ? "huéspedes" : "guests"}</span><span><BedDouble size={15}/> 2 {lang === "es" ? "habitaciones" : "bedrooms"}</span><span><Bath size={15}/> 2 {lang === "es" ? "baños" : "bathrooms"}</span></div>
              <button className="button button-dark" type="button" onClick={(event) => openBooking(event, "casa")}>{lang === "es" ? "Consultar Casa Acacia" : "Check Casa Acacia"} <ArrowUpRight size={15}/></button>
            </article>
            <article className="stay-card">
              <span className="stay-card-label">02 · LOS COCOS</span><h3>{lang === "es" ? "Una escapada íntima." : "An intimate escape."}</h3>
              <p>{lang === "es" ? "Cabaña frente al mar para una estancia tranquila de una o dos personas." : "A beachfront cabana for a quiet stay for one or two guests."}</p>
              <div className="stay-card-facts"><span><Users size={15}/> 2 {lang === "es" ? "huéspedes" : "guests"}</span><span><BedDouble size={15}/> 1 {lang === "es" ? "habitación" : "bedroom"}</span><span><Bath size={15}/> 1 {lang === "es" ? "baño" : "bathroom"}</span></div>
              <button className="button button-dark" type="button" onClick={(event) => openBooking(event, "cocos")}>{lang === "es" ? "Consultar Los Cocos" : "Check Los Cocos"} <ArrowUpRight size={15}/></button>
            </article>
          </div>
          <p className="stay-compare-note">{lang === "es" ? "Las tarifas y fechas disponibles se muestran en el motor de reservaciones externo; pueden cambiar según la temporada." : "Rates and available dates are shown by the external booking platform and may vary by season."}</p>
        </section>

        <section className="gallery-section reveal" id="galeria">
          <div className="section-wrap gallery-heading"><div><div className="section-kicker">{t.gallery.kicker}</div><h2>{t.gallery.titleA} <em>{t.gallery.titleEm}</em></h2></div><p>{t.gallery.copy}</p></div>
          <div className="gallery-grid">
            {photos.map((src, i) => <button key={src} className={"gallery-photo photo-" + i} onClick={(event) => { const r = event.currentTarget.getBoundingClientRect(); setLightboxOrigin({x: `${r.left+r.width/2}px`, y: `${r.top+r.height/2}px`}); setLightbox(i); }} aria-label={t.gallery.expand + (i+1)}><img src={src} onError={(event) => handlePhotoError(event, i)} alt={t.gallery.alts[i % t.gallery.alts.length]} loading={i===0?"eager":"lazy"}/><span>{String(i+1).padStart(2,"0")} <ArrowUpRight size={15}/></span></button>)}
          </div>
          <p className="photo-note">{t.gallery.note}</p>
        </section>

        <section className="feature-split section-wrap reveal">
          <div className="feature-image"><img src={photos[4]} onError={(event) => handlePhotoError(event, 4)} alt={t.feature.imageAlt} loading="lazy"/></div>
          <div className="feature-copy"><div className="section-kicker">{t.feature.kicker}</div><h2>{t.feature.titleA}<br/><em>{t.feature.titleEm}</em></h2><p>{t.feature.copy}</p><ul>{t.feature.items.map((item, i) => <li key={item}><span>0{i+1}</span> {item}</li>)}</ul></div>
        </section>

        <section className="amenities reveal" id="amenidades">
          <div className="section-wrap"><div className="section-kicker">{t.amenities.kicker}</div><h2>{t.amenities.titleA}<br/><em>{t.amenities.titleEm}</em></h2><div className="amenity-grid">
            {t.amenities.items.map((item, i) => { const Icon = [Utensils, Wifi, Wind, Sun, ShieldCheck, PawPrint][i]; return <div key={item.title}><Icon/><h3>{item.title}</h3><p>{item.text}</p></div>; })}
          </div></div>
        </section>

        <section className="location section-wrap reveal" id="ubicacion">
          <div className="location-copy"><div className="section-kicker">{t.location.kicker}</div><h2>{t.location.titleA}<br/><em>{t.location.titleEm}</em></h2><p>{t.location.copy}</p><div className="walk"><MapPin/><div><strong>{t.location.walkTitle}</strong><span>{t.location.walkText}</span></div></div><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Casa%20Acacia%20Holbox" target="_blank" rel="noopener noreferrer">{t.location.link} <ArrowUpRight size={16}/></a></div>
          <div className="location-image"><img src={photos[5]} onError={(event) => handlePhotoError(event, 5)} alt={t.location.imageAlt} loading="lazy"/><span>{t.location.imageTag}</span></div>
        </section>

        <section className="policies reveal" id="politicas"><div className="section-wrap"><div className="section-kicker">{t.policies.kicker}</div><h2>{t.policies.titleA} <em>{t.policies.titleEm}</em></h2><div className="policy-grid">{t.policies.items.map((item) => <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></div></section>

        <section className="experiences section-wrap reveal" id="experiencias"><div className="section-kicker">{lang === "es" ? "07 / EXPERIENCIAS" : "07 / EXPERIENCES"}</div><h2>{lang === "es" ? <>Más formas de <em>vivir Holbox.</em></> : <>More ways to <em>experience Holbox.</em></>}</h2><div className="experience-grid"><article id="familia"><span>01</span><h3>Familia Casa Acacia</h3><p>{lang === "es" ? "Servicios y recomendaciones para disfrutar la isla durante tu estancia." : "Services and recommendations to enjoy the island during your stay."}</p></article><article><span>02</span><h3>Bikes Holbox</h3><p>{lang === "es" ? "Consulta opciones de bicicletas y recorridos por la isla." : "Ask about bike rentals and island rides."}</p><button type="button" className="experience-contact" onClick={showContact}>{lang === "es" ? "Consultar opciones" : "Ask about options"} <ArrowUpRight size={14}/></button></article><article><span>03</span><h3>{lang === "es" ? "Transporte" : "Transportation"}</h3><p>{lang === "es" ? "Organiza tu traslado hacia y desde Casa Acacia." : "Arrange your transfer to and from Casa Acacia."}</p><button type="button" className="experience-contact" onClick={showContact}>{lang === "es" ? "Consultar transporte" : "Ask about transport"} <ArrowUpRight size={14}/></button></article><article><span>04</span><h3>{lang === "es" ? "Tours" : "Tours"}</h3><p>{lang === "es" ? "Descubre experiencias y actividades en Holbox." : "Discover experiences and activities in Holbox."}</p><button type="button" className="experience-contact" onClick={showContact}>{lang === "es" ? "Consultar tours" : "Ask about tours"} <ArrowUpRight size={14}/></button></article><article className="experience-feature"><span>05</span><h3>Holbox One</h3><p>{lang === "es" ? "Conoce más opciones de transporte y experiencias." : "Explore more transportation and experience options."}</p><button type="button" className="experience-contact" onClick={showContact}>holboxone.com <ArrowUpRight size={15}/></button></article></div></section>

        <section className="los-cocos section-wrap reveal" id="los-cocos"><div className="los-cocos-image"><img src="https://l.icdbcdn.com/oh/8cf244e3-5bb3-4e9c-9072-8a3aa656debb.jpg?w=1200" alt="Los Cocos, cabaña frente al mar en Holbox" loading="lazy"/></div><div className="los-cocos-copy"><div className="section-kicker">{lang === "es" ? "UNA SEGUNDA ESTANCIA · HOLBOX" : "A SECOND STAY · HOLBOX"}</div><h2>Los Cocos <em>Holbox.</em></h2><p className="los-cocos-lead">{lang === "es" ? "Una cabaña frente al mar, íntima y acogedora, para una o dos personas." : "An intimate, welcoming beachfront cabana for one or two guests."}</p><p>{lang === "es" ? "Cuenta con una habitación con cama queen, aire acondicionado, cocina y baño. Tiene un porche con vistas al océano, ducha exterior entre árboles y hamaca en el jardín." : "It features a queen bedroom, air conditioning, kitchen and bathroom, plus an ocean-view porch, outdoor shower beneath the trees and a garden hammock."}</p><div className="cocos-facts"><span>2 {lang === "es" ? "huéspedes" : "guests"}</span><span>1 {lang === "es" ? "habitación" : "bedroom"}</span><span>1 {lang === "es" ? "baño" : "bathroom"}</span></div><button className="button button-dark" type="button" onClick={(event) => openBooking(event, "cocos")}>{lang === "es" ? "Reservar Los Cocos" : "Book Los Cocos"} <ArrowUpRight size={16}/></button></div></section>

        <section className="closing"><div className="closing-bg"/><div className="closing-content"><p className="eyebrow light">{t.closing.eyebrow}</p><h2>{t.closing.titleA}<br/><em>{t.closing.titleEm}</em></h2><button className="button button-light" type="button" onClick={openBooking}>{t.closing.cta} <ArrowUpRight size={17}/></button></div></section>
      </main>
      <button className="mobile-booking" type="button" onClick={openBooking}>{t.bookLong} <ArrowUpRight size={16}/></button>
      <footer className="footer"><a className="wordmark footer-mark" href="#inicio"><img src={logoUrl} alt="Casa Acacia" /></a><span>{t.footer.tagline}</span><div><a href="#politicas">{t.footer.policies}</a><button type="button" className="footer-contact" onClick={showContact}>{t.footer.contact}</button><button className="footer-book" type="button" onClick={openBooking}>{t.footer.book} <ArrowUpRight size={13}/></button></div><small>© {new Date().getFullYear()} CASA ACACIA</small></footer>


      {bookingOpen && <div className={`booking-overlay${bookingClosing ? " is-closing" : ""}`} style={{ "--booking-origin-x": bookingOrigin.x, "--booking-origin-y": bookingOrigin.y }} role="dialog" aria-modal="true" aria-label={lang === "es" ? "Reservaciones" : "Bookings"} aria-describedby="booking-guidance"><div className="booking-close"><button className="booking-back" type="button" onClick={closeBooking} aria-label={lang === "es" ? "Cerrar reservas" : "Close booking"}><X size={22}/><span>{bookingProperty === "cocos" ? "LOS COCOS · HOLBOX" : "CASA ACACIA · HOLBOX"}</span></button><small>{bookingProperty === "cocos" ? "LOS COCOS HOLBOX" : "CASA ACACIA"}</small><span className="booking-property-label">{lang === "es" ? "Reservaciones" : "Reservations"}</span><a className="booking-external" href={bookingListings[bookingProperty]} target="_blank" rel="noopener noreferrer">{lang === "es" ? "Ver disponibilidad y tarifas" : "View availability & rates"} <ArrowUpRight size={12}/></a></div><div className="booking-safety-note" id="booking-guidance">{isLodgifyConfigured[bookingProperty] ? (lang === "es" ? "Motor de reservas Lodgify conectado. Confirma disponibilidad, tarifas y condiciones antes de completar tu reserva." : "Lodgify booking engine connected. Confirm availability, rates and terms before completing your reservation.") : (lang === "es" ? "La conexión oficial con Lodgify está pendiente de los enlaces de la cuenta del propietario. Por ahora se muestra el canal de reserva existente; confirma disponibilidad y condiciones directamente allí." : "The official Lodgify connection is awaiting the property owner's account links. For now, the existing booking channel is shown; confirm availability and terms directly there.")}</div><iframe title={bookingProperty === "cocos" ? "Reservar Los Cocos" : "Reservar Casa Acacia"} src={bookingListings[bookingProperty]} allow="fullscreen" referrerPolicy="strict-origin-when-cross-origin"/></div>}
      {contactNotice && <a className="contact-notice" href="mailto:info@casaacacia.com" role="status">{lang === "es" ? "Escribir a info@casaacacia.com" : "Email info@casaacacia.com"} <ArrowUpRight size={14}/></a>}
      {lightbox >= 0 && <div className={`lightbox is-open${lightboxClosing ? " is-closing" : ""}`} style={{"--lightbox-origin-x":lightboxOrigin.x,"--lightbox-origin-y":lightboxOrigin.y}} role="dialog" aria-modal="true" aria-label={t.gallery.dialogLabel} onClick={closeLightbox}><button className="lightbox-close" onClick={(event) => { event.stopPropagation(); closeLightbox(event); }} aria-label={t.gallery.close}><X/></button><button className="lightbox-prev" onClick={(e) => {e.stopPropagation();setLightbox((lightbox + photos.length - 1)%photos.length)}} aria-label={t.gallery.prev}>‹</button><img key={photos[lightbox]} src={photos[lightbox]} onError={(event) => handlePhotoError(event, lightbox)} alt={t.gallery.enlarged} onClick={(e) => e.stopPropagation()}/><button className="lightbox-next" onClick={(e) => {e.stopPropagation();setLightbox((lightbox + 1)%photos.length)}} aria-label={t.gallery.next}>›</button><span>{String(lightbox+1).padStart(2,"0")} / {String(photos.length).padStart(2,"0")}</span></div>}
    </>
  );
}