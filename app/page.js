"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const site = {
  "brandName": "Revitharte",
  "audience": "Mulheres e homens de Dois Irmãos e região do Vale do Sinos que buscam cuidados estéticos com atendimento próximo, agendado e de confiança",
  "pageJob": "Converter visitantes do Instagram em agendamentos, apresentando a clínica com um endereço digital próprio e credível no lugar do link na bio",
  
  "heroTitle": "Cuidar da pele começa com um lugar em que você confia",
  "heroText": "Na Revitharte, cada atendimento é agendado com atenção individual, no centro de Dois Irmãos. Um espaço dedicado à sua rotina de estética, com a constância que resultados verdadeiros pedem.",
  "primaryCta": "Agendar pelo WhatsApp",
  "secondaryCta": "Ver horários de atendimento",
  "aboutTitle": "Um endereço fixo para o cuidado com a sua pele",
  "aboutText": "A Revitharte fica na Avenida Dez de Setembro, no centro de Dois Irmãos, em um consultório reservado para atendimentos individuais. O horário de funcionamento é pensado para caber na sua semana, com agenda organizada e acompanhamento próximo. Aqui, cada pessoa recebe tempo e atenção, sem correria.",
  "servicesTitle": "Atendimento pensado para a sua rotina",
  "servicesIntro": "A clínica trabalha com agendamento individual e horários definidos ao longo da semana, para que o cuidado estético faça parte da sua rotina de forma prática.",
  "services": [
    {
      "title": "Atendimento agendado",
      "description": "Horários definidos de segunda a sexta, com sessão dedicada exclusivamente a você e à sua necessidade."
    },
    {
      "title": "Espaço no centro de Dois Irmãos",
      "description": "Consultório de fácil acesso na Avenida Dez de Setembro, sala 203, para receber você com privacidade."
    },
    {
      "title": "Acompanhamento próximo",
      "description": "Contato direto pelo WhatsApp para tirar dúvidas, marcar e reorganizar sessões com liberdade."
    }
  ],
  "proofTitle": "A confiança de quem já passou por aqui",
  "proofText": "A Revitharte reúne avaliação máxima de 5 estrelas em 18 avaliações de clientes. Uma reputação construída atendimento após atendimento, no cuidado com cada detalhe.",
  "contactTitle": "Marque o seu horário",
  "contactText": "Av. Dez de Setembro, 527 - Sala 203, Centro, Dois Irmãos - RS. Atendimento de segunda a sexta, com quarta-feira das 08h às 16h. Fale pelo WhatsApp (51) 99937-5979 e escolha o melhor horário para você.",
  "seoTitle": "Revitharte | Clínica Estética em Dois Irmãos - RS",
  "seoDescription": "Clínica de estética no centro de Dois Irmãos com atendimento agendado e individual. Avaliação 5 estrelas. Agende pelo WhatsApp (51) 99937-5979.",
  "design": {
    "direction": "editorial",
    "heroLayout": "asymmetric",
    "motion": "subtle",
    "radius": "sharp",
    "signatureLabel": "Prévia desenvolvida por Saulo Pavanello"
  },
  "segment": "Clínica Estética",
  "city": "Dois Irmãos",
  "address": "Av. Dez de Setembro, 527 - Sl 203 - Centro, Dois Irmãos - RS, 93950-000",
  "phone": "(51) 99937-5979",
  "whatsapp": "5551999375979",
  "rating": "5",
  "reviews": "18",
  "mapsLink": "https://maps.google.com/?cid=2215687523051924979&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA",
  "existingWebsite": "https://linktr.ee/revitharte",
  "instagram": "https://www.instagram.com/revitharte1/",
  "hours": [
    "segunda-feira: 08:00 – 12:00, 13:00 – 19:00",
    "terça-feira: 08:00 – 12:00, 13:00 – 19:00",
    "quarta-feira: 08:00 – 16:00",
    "quinta-feira: 08:00 – 12:00, 13:00 – 19:00",
    "sexta-feira: 08:00 – 12:00, 13:00 – 19:00",
    "sábado: Fechado",
    "domingo: Fechado"
  ],
  "hero": {
    "src": "/images/google-place-3.jpg",
    "alt": "Sala de atendimento da Revitharte, com maca reservada para procedimentos individuais"
  },
  "heroSecondary": {
    "src": "/images/google-place-4.jpg",
    "alt": "Recepção da Revitharte, com identidade visual em verde-azulado"
  },
  "gallery": [
    { "src": "/images/google-place-2.jpg", "alt": "Identidade visual Revitharte, Saúde & Beleza, aplicada na parede da recepção", "caption": "Identidade" },
    { "src": "/images/google-place-1.jpg", "alt": "Cantinho decorado da Revitharte, com painel de flores", "caption": "Detalhe" },
    { "src": "/images/google-place-5.jpg", "alt": "Corredor de acesso ao espaço de atendimento da Revitharte", "caption": "Acesso" }
  ],
  "attributions": [
    {
      "name": "Revitharte1",
      "uri": "https://maps.google.com/maps/contrib/106624199459882410253"
    },
    {
      "name": "Marlene Lautharte",
      "uri": "https://maps.google.com/maps/contrib/109942266114849198631"
    }
  ]
};

function Icon({ name }) {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.92Z"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.arrow}</svg>;
}

function ActionLink({ href, children, className = "", icon = "arrow", ariaLabel }) {
  if (!href) return null;
  const external = href.startsWith("http");
  return <a className={className} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} aria-label={ariaLabel}><span>{children}</span><Icon name={icon}/></a>;
}

export default function Home() {
  const rootRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const firstMenuLinkRef = useRef(null);

  const phoneHref = site.phone ? "tel:" + site.phone.replace(/[^+\d]/g, "") : "";
  const whatsappHref = site.whatsapp ? "https://wa.me/" + site.whatsapp : "";
  const primaryHref = whatsappHref || phoneHref || site.mapsLink || "#contato";
  const motionDistance = 14;

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return undefined;
    let context;
    let active = true;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, triggerModule]) => {
      if (!active || !rootRef.current) return;
      const gsap = gsapModule.gsap;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.utils.toArray("[data-reveal]").forEach(element => {
          gsap.fromTo(element, { y: motionDistance, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 84%", once: true } });
        });
        gsap.utils.toArray("[data-parallax]").forEach(element => {
          const rate = element.dataset.parallax === "plate" ? -14 : -8;
          gsap.to(element, { yPercent: rate, ease: "none", scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.8 } });
        });
      }, rootRef);
    });
    return () => { active = false; if (context) context.revert(); };
  }, [reducedMotion]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKey(event) {
      if (event.key === "Escape") { setMenuOpen(false); menuButtonRef.current?.focus(); }
    }
    document.addEventListener("keydown", handleKey);
    firstMenuLinkRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const heroInitial = reducedMotion ? false : { opacity: 0, y: motionDistance };
  const heroTransition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

  return <main ref={rootRef} data-direction={site.design.direction}>
    <a className="skipLink" href="#top">Pular para o conteúdo principal</a>

    <header className="siteHeader">
      <a className="brand" href="#top" aria-label={"Ir ao início de " + site.brandName}>{site.brandName}</a>

      <button ref={menuButtonRef} type="button" className="menuToggle" aria-expanded={menuOpen} aria-controls="mobileNav" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(open => !open)}>
        <span className="menuIcon" data-open={menuOpen} aria-hidden="true"><span/><span/></span>
      </button>

      <nav className="primaryNav" aria-label="Navegação principal"><a href="#sobre">Sobre</a><a href="#servicos">Diferenciais</a><a href="#contato">Contato</a></nav>

      <ActionLink href={primaryHref} className="headerCta" ariaLabel={site.primaryCta}>{site.primaryCta}</ActionLink>
    </header>

    <AnimatePresence>
      {menuOpen && <motion.nav id="mobileNav" className="mobileNav" aria-label="Navegação móvel" initial={reducedMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
        <a ref={firstMenuLinkRef} href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
        <a href="#servicos" onClick={() => setMenuOpen(false)}>Diferenciais</a>
        <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
      </motion.nav>}
    </AnimatePresence>

    <section className="hero" id="top">
      <motion.div className="heroCopy" initial={heroInitial} animate={{ opacity: 1, y: 0 }} transition={heroTransition}>
        
        <h1>{site.heroTitle}</h1>
        <p>{site.heroText}</p>
        <div className="heroActions"><ActionLink href={primaryHref} className="primary">{site.primaryCta}</ActionLink>{site.mapsLink && <ActionLink href={site.mapsLink} className="secondary" icon="pin">{site.secondaryCta}</ActionLink>}</div>
        <div className="trustLine" aria-label="Informações de confiança">{site.rating && <div><strong>{site.rating}</strong><span>avaliação no Google</span></div>}{site.reviews && <div><strong>{site.reviews}</strong><span>avaliações registradas</span></div>}{site.city && <div><strong>{site.city}</strong><span>atendimento local</span></div>}</div>
      </motion.div>

      <motion.div className="heroVisual" initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...heroTransition, delay: 0.14 }}>
        <div className="heroPlate" data-parallax="plate" aria-hidden="true"/>
        <div className="signatureRail"><span>{site.design.signatureLabel}</span></div>
        <div className="heroImage" data-parallax>{site.hero.src ? <img src={site.hero.src} alt={site.hero.alt}/> : <div className="mediaFallback"><span>{site.brandName.slice(0, 1)}</span><small>{site.segment || "Negócio local"}</small></div>}</div>
        <div className="heroNote"><span>Prévia estratégica</span><strong>{site.pageJob}</strong></div>
        {site.heroSecondary.src && <div className="heroImageSecondary"><img src={site.heroSecondary.src} alt={site.heroSecondary.alt}/></div>}
      </motion.div>
    </section>

    <section className="statement" id="sobre" data-reveal>
      <div><span className="sectionLabel">Direção</span><h2>{site.aboutTitle}</h2></div>
      <div className="statementBody"><p>{site.aboutText}</p><span className="audience">Criado para: {site.audience}</span></div>
    </section>

    <section className="services" id="servicos">
      <div className="sectionHead" data-reveal><div><span className="sectionLabel">Experiência</span><h2>{site.servicesTitle}</h2></div><p>{site.servicesIntro}</p></div>
      <div className="serviceRow">{site.services.map(service => <article className="serviceItem" key={service.title} data-reveal><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>
    </section>

    <section className="gallery" aria-label={"Galeria de " + site.brandName}>{site.gallery.map(image => <figure key={image.src} data-reveal><img src={image.src} alt={image.alt}/><figcaption>{image.caption}</figcaption></figure>)}</section>

    <section className="proof" data-reveal><div className="proofCopy"><span className="sectionLabel">Confiança</span><h2>{site.proofTitle}</h2><p>{site.proofText}</p></div><div className="proofPanel">{site.address && <div><Icon name="pin"/><span><small>Endereço</small><strong>{site.address}</strong></span></div>}{site.hours.length > 0 && <div><Icon name="clock"/><span><small>Horários informados</small><strong>{site.hours.slice(0, 2).join(" · ")}</strong></span></div>}{site.phone && <div><Icon name="phone"/><span><small>Contato</small><strong>{site.phone}</strong></span></div>}</div></section>

    <section className="contact" id="contato" data-reveal><div><span className="sectionLabel">Próximo passo</span><h2>{site.contactTitle}</h2><p>{site.contactText}</p></div><div className="contactActions"><ActionLink href={primaryHref} className="contactPrimary">{site.primaryCta}</ActionLink>{site.mapsLink && <ActionLink href={site.mapsLink} className="contactSecondary" icon="pin">Abrir no Google Maps</ActionLink>}</div></section>

    <footer><div><strong>{site.brandName}</strong><span>{site.segment}{site.city ? " · " + site.city : ""}</span>{site.instagram && <a href={site.instagram} target="_blank" rel="noreferrer" aria-label={"Instagram de " + site.brandName} className="footerInstagram"><Icon name="instagram"/></a>}</div><p>Prévia desenvolvida por Saulo Pavanello</p></footer>
    {site.attributions.length > 0 && <div className="attributions">Fotos: {site.attributions.map((item, index) => <span key={item.name}>{index > 0 ? " · " : ""}{item.uri ? <a href={item.uri} target="_blank" rel="noreferrer">{item.name}</a> : item.name}</span>)}</div>}
    {whatsappHref && <motion.a className="floatingWhatsapp" href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp" whileHover={reducedMotion ? undefined : { y: -3 }} whileTap={reducedMotion ? undefined : { scale: 0.96 }}><Icon name="phone"/><span>WhatsApp</span></motion.a>}
  </main>;
}
