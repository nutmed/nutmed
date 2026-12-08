import Image from "next/image";
import type { EventPage, Speaker } from "@/content/types";
import { eventJsonLd } from "@/lib/jsonld";
import Icon from "./Icon";
import Reveal from "./Reveal";

// LP de evento com a identidade do simpósio (artes oficiais), diferente das LPs de pós (pedido da Juliana, 12/2026):
// azul-marinho de palco com luz violeta e magenta, foto real da plateia, "SIMPÓSIO" fino entre fios,
// lettering em Montserrat 800 e o formato de ingresso das artes.
// Compra: os CTAs levam ao checkout do site (WooCommerce) e disparam begin_checkout.
// Desde 02/12/2026 a página não tem formulário (pedido da Juliana): no fim entra a FAQ. Para voltar com o
// formulário (RD + generate_lead), use <LeadForm courseSlug={event.slug} courseName={event.name}
// conversionId={event.rdConversionId} formId="form-final" /> dentro de um .ev-ticket.ev-ticket--small
// (estilos mantidos em globals.css; versão anterior no histórico do git).
// Os scripts desta página são inline e sem dependências (também rodam na prévia em HTML único).

function Lettering({ event, as: Tag = "h1" }: { event: EventPage; as?: "h1" | "h2" }) {
  return (
    <Tag className="ev-lettering">
      <span className="ev-lettering__eyebrow">{event.hero.eyebrow}</span>
      <span className="ev-lettering__line">{event.hero.title[0]}</span>
      <span className="ev-lettering__line">{event.hero.title[1]}</span>
      <span className="visually-hidden"> NutMed 2027</span>
    </Tag>
  );
}

function DatePill({ event }: { event: EventPage }) {
  return (
    <div className="ev-date">
      <span className="ev-date__pill">
        <i>{event.hero.weekday}</i>
        <b>{event.hero.date}</b>
      </span>
    </div>
  );
}

function checkoutHref(event: EventPage) {
  const url = new URL(event.checkout.url);
  Object.entries(event.checkout.utm).forEach(([k, v]) => url.searchParams.set(k, v));
  return url.toString();
}

function CheckoutButton({ event, cta, className = "" }: { event: EventPage; cta: string; className?: string }) {
  return (
    <a href={checkoutHref(event)} className={`btn-nm btn-nm--accent ${className}`} data-checkout data-cta={cta}>
      Garantir minha vaga <Icon name="arrow" size={18} />
    </a>
  );
}

/**
 * Ingresso de compra: canhoto, picote e recortes nas laterais, sem preço.
 * Data e local aparecem só no topo da página e no ingresso final (no máximo 2 vezes cada, pedido da Juliana).
 */
function BuyTicket({ event, cta, final = false }: { event: EventPage; cta: string; final?: boolean }) {
  return (
    <div className="ev-ticket ev-ticket--buy">
      <div className="ev-ticket__stub">
        <span>Ingresso</span>
        <b>Simpósio NutMed 2027</b>
      </div>
      <div className="ev-buy">
        <p className="ev-buy__eyebrow">{event.hero.eyebrow}</p>
        <p className="ev-buy__name">
          {event.hero.title[0]} {event.hero.title[1]}
        </p>
        {final ? (
          <ul className="ev-buy__rows">
            <li>
              <Icon name="calendar" size={20} />
              <span>
                <i>{event.hero.weekday}</i> <b>{event.hero.date}</b>
              </span>
            </li>
            <li>
              <Icon name="pin" size={20} />
              <span>
                {event.venue.name}, {event.venue.street}, {event.venue.district}, {event.venue.city}
              </span>
            </li>
          </ul>
        ) : (
          <ul className="ev-buy__rows">
            <li>
              <Icon name="clock" size={20} />
              <span>Um dia inteiro, das 8h às 19h</span>
            </li>
          </ul>
        )}
        {final ? <div className="ev-buy__rule" /> : <p className="ev-buy__limit">Vagas limitadas</p>}
        <CheckoutButton event={event} cta={cta} className="w-100" />
        <p className="ev-buy__note">A inscrição é feita no site da NutMed, com pagamento seguro.</p>
      </div>
    </div>
  );
}

type AgendaItem = { time: string; speaker?: Speaker; title?: string };

export default function EventLanding({ event }: { event: EventPage }) {
  const agenda: AgendaItem[] = [
    ...event.speakers.map((s) => ({ time: s.time, speaker: s })),
    ...event.breaks.map((b) => ({ time: b.time, title: b.title })),
  ].sort((a, b) => toMinutes(a.time) - toMinutes(b.time));
  const first = event.speakers[0];

  return (
    <div className="ev">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd(event)) }} />
      <Reveal />

      <header className="lp-header ev-header">
        <div className="container d-flex align-items-center justify-content-between">
          <a href="https://nutmed.com.br" aria-label="NutMed, cursos de nutrição" className="lp-logo">
            <Image src="/img/nutmed-logo-light.svg" alt="NutMed" width={112} height={70} priority />
          </a>
          <a href={checkoutHref(event)} className="btn-nm btn-nm--accent btn-nm--sm" data-checkout data-cta="header">
            Garantir minha vaga
          </a>
        </div>
      </header>

      <main>
        {/* HERO: plateia real ao fundo, lettering do evento e o ingresso de compra */}
        <section className="ev-hero grain" id="inscricao">
          <div className="ev-hero__photo" aria-hidden="true">
            <Image src={event.hero.image} alt="" fill sizes="100vw" priority />
          </div>
          <div className="ev-tape" aria-hidden="true">
            {/* Marquee sem buraco: duas cópias idênticas, cada uma mais larga que a fita em 1920 px
                (com a rotação), animadas de 0 a -50%. */}
            <div className="ev-tape__track">
              {[0, 1].map((k) => (
                <span className="ev-tape__group" key={k}>
                  {Array.from({ length: 20 }).map((_, i) => (
                    <span key={i}>{event.tape} •</span>
                  ))}
                </span>
              ))}
            </div>
          </div>
          <div className="container position-relative">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-7 rise">
                <Lettering event={event} />
                <DatePill event={event} />
                <p className="ev-place">
                  <Icon name="pin" size={18} /> Local: {event.hero.place}
                </p>
                <p className="ev-sub">{event.hero.subtitle}</p>
              </div>
              <div className="col-lg-5 rise" style={{ animationDelay: ".2s" }}>
                <BuyTicket event={event} cta="hero" />
              </div>
            </div>
          </div>
        </section>

        {/* TEASER EM VÍDEO: logo depois do topo, no mesmo marinho, emendando com a faixa de destaques.
            Sem autoplay: a pessoa clica no play e o vídeo toca com som. */}
        {event.teaser && (
          <section className="ev-teaser grain" id="teaser">
            <div className="container position-relative">
              <div className="ev-title text-center" data-reveal>
                <span className="ev-title__eyebrow ev-title__eyebrow--rules">Teaser</span>
                <h2>{event.teaser.title}</h2>
              </div>
              <div className="ev-teaser__frame" data-teaser>
                <video
                  src={event.teaser.src}
                  poster={event.teaser.poster}
                  preload="none"
                  playsInline
                  controls
                  aria-label={event.teaser.label}
                />
                <button type="button" className="ev-teaser__play" data-teaser-play aria-label={event.teaser.label}>
                  <span className="ev-teaser__pill" aria-hidden="true">
                    <span className="ev-teaser__icon" />
                    Assistir ao teaser <small>0:30</small>
                  </span>
                </button>
              </div>
            </div>
          </section>
        )}
        <script data-inline-keep dangerouslySetInnerHTML={{ __html: TEASER_JS }} />

        {/* NÚMEROS DO EVENTO */}
        <section className="ev-facts grain">
          <div className="container">
            <ul className="ev-facts__list">
              {event.facts.map((f) => (
                <li key={f.label}>
                  <Icon name={f.icon} size={22} />
                  <span>
                    <strong>{f.value}</strong>
                    {f.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PARA QUEM É: papel */}
        <section className="sec paper grain ev-audience">
          <div className="container position-relative">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-lg-6">
                <div className="ev-title ev-title--dark" data-reveal>
                  <span className="ev-title__eyebrow">Público</span>
                  <h2>{event.audience.title}</h2>
                </div>
                <ul className="check-list">
                  {event.audience.bullets.map((b) => (
                    <li key={b}>
                      <Icon name="check" size={20} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-6">
                <div className="ev-topics" data-reveal>
                  <span className="ev-title__eyebrow">Temas do dia</span>
                  <ul>
                    {event.audience.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p>
                    <Icon name="badge" size={18} /> {event.audience.certificate}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PALESTRANTES: degradê violeta das artes */}
        <section className="ev-speakers grain" id="palestrantes">
          <div className="container position-relative">
            <div className="ev-title text-center" data-reveal>
              <span className="ev-title__eyebrow ev-title__eyebrow--rules">Palestrantes</span>
              <h2>{event.speakersTitle}</h2>
            </div>
            <ul className="ev-speakers__grid">
              {event.speakers.map((s) => (
                <li className="ev-speaker" key={s.name} data-reveal>
                  <div className="ev-speaker__photo">
                    <Image src={s.photo} alt={s.name} fill sizes="(min-width: 768px) 120px, 72px" />
                  </div>
                  <div className="ev-speaker__text">
                    <h3>{s.name}</h3>
                    <p className="ev-speaker__bio">{s.bio}</p>
                    <p className="ev-speaker__talk">{s.talk}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PROGRAMAÇÃO: no computador, painel fixo à esquerda (relógio + quem fala) que acompanha a rolagem;
            à direita, a linha do tempo compacta que se preenche. No celular, lista compacta. */}
        <section className="ev-agenda grain" id="programacao">
          <div className="ev-agenda__glow" aria-hidden="true" data-parallax />
          <div className="container position-relative">
            <div className="ev-title" data-reveal>
              <span className="ev-title__eyebrow ev-title__eyebrow--rules">Programação</span>
              <h2>Do credenciamento ao encerramento</h2>
              <p>Palestras de 45 minutos, com coffee break e almoço.</p>
            </div>
            <div className="row g-4 g-lg-5">
              <div className="col-lg-5">
                <div className="ev-agenda__aside">
                  <div className="ev-now" aria-hidden="true">
                    {event.speakers.map((s, i) => (
                      <div className={`ev-now__slide${i === 0 ? " is-on" : ""}`} data-slide={s.time} key={s.time}>
                        <span className="ev-now__clock">{s.time}</span>
                        <div className="ev-now__who">
                          <div className="ev-now__photo">
                            <Image src={s.photo} alt="" fill sizes="88px" />
                          </div>
                          <div>
                            <b>{s.name}</b>
                            <span>{s.talk}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <CheckoutButton event={event} cta="programacao" className="ev-agenda__cta" />
                </div>
              </div>
              <div className="col-lg-7">
                <div className="ev-tl-wrap" data-tl-list>
                <span className="ev-tl__line" aria-hidden="true">
                  <span className="ev-tl__fill" data-tl-fill />
                </span>
                <ol className="ev-tl">
                  {agenda.map((a) =>
                    a.speaker ? (
                      <li className={`ev-tl__talk${a.speaker === first ? " is-active" : ""}`} key={a.time} data-tl data-talk={a.time}>
                        <time>{a.time}</time>
                        <span className="ev-tl__avatar">
                          <Image src={a.speaker.photo} alt="" fill sizes="36px" />
                        </span>
                        <span className="ev-tl__text">
                          <b>{a.speaker.name}</b>
                          <span>{a.speaker.talk}</span>
                        </span>
                      </li>
                    ) : (
                      <li className="ev-tl__break" key={a.time} data-tl>
                        <time>{a.time}</time>
                        <span>{a.title}</span>
                      </li>
                    ),
                  )}
                </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
        <script data-inline-keep dangerouslySetInnerHTML={{ __html: AGENDA_JS }} />

        {/* FAIXA VIBRANTE: nutricionista atendendo gestante sob o degradê violeta (2º post do simpósio) */}
        <section className="ev-band grain" aria-labelledby="ev-band-title">
          <div className="ev-band__photo" aria-hidden="true">
            <Image src={event.band.image} alt="" fill sizes="100vw" />
          </div>
          <div className="container position-relative">
            <div className="ev-band__inner" data-reveal>
              <h2 id="ev-band-title" className="ev-band__title">
                Garanta a sua vaga!
              </h2>
              <p className="ev-band__text">{event.band.text}</p>
              <CheckoutButton event={event} cta="faixa" className="ev-band__btn" />
            </div>
          </div>
        </section>

        {/* CTA FINAL: plateia ao fundo e o ingresso de compra */}
        <section className="ev-final grain" id="vagas">
          <div className="ev-hero__photo ev-hero__photo--soft" aria-hidden="true">
            <Image src={event.hero.image} alt="" fill sizes="100vw" />
          </div>
          <div className="container position-relative">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-lg-6">
                <div className="ev-final__card" data-reveal>
                  <Lettering event={event} as="h2" />
                </div>
                <div className="ev-map" id="local">
                  <div className="ev-map__frame">
                    <iframe
                      src={event.map.embed}
                      title={event.map.title}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                  <a href={event.map.link} className="ev-map__btn" target="_blank" rel="noopener noreferrer" data-cta="mapa">
                    <Icon name="pin" size={18} /> Abrir no Google Maps
                  </a>
                </div>
              </div>
              <div className="col-lg-5 offset-lg-1">
                <BuyTicket event={event} cta="final" final />
              </div>
            </div>
          </div>
        </section>

        {/* PERGUNTAS FREQUENTES: no lugar do formulário (pedido da Juliana, 02/12/2026) */}
        <section className="ev-faq grain" id="perguntas">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(event)) }} />
          <div className="container position-relative">
            <div className="ev-title text-center" data-reveal>
              <span className="ev-title__eyebrow ev-title__eyebrow--rules">Dúvidas</span>
              <h2>Perguntas frequentes</h2>
            </div>
            <div className="ev-faq__list">
              {event.faq.map((f, i) => (
                <details className="ev-faq__item" key={f.q} open={i === 0}>
                  <summary>
                    {f.q}
                    <span className="ev-faq__icon" aria-hidden="true" />
                  </summary>
                  <div className="ev-faq__answer">
                    <p>{f.a}</p>
                    {f.links && (
                      <p className="ev-faq__links">
                        {f.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            data-cta={`faq-${l.label}`}
                          >
                            {l.label} <Icon name="arrow" size={16} />
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
            <div className="text-center mt-5">
              <CheckoutButton event={event} cta="faq" />
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer ev-footer">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-3">
              <Image src="/img/nutmed-logo-light.svg" alt="NutMed" width={96} height={60} />
            </div>
            <div className="col-md-9 text-md-end">
              <p>
                PRONUTRI JFC Treinamento Profissional Ltda · CNPJ 07.704.449/0001-80 ·{" "}
                <a href="https://nutmed.com.br/politica-de-privacidade/" target="_blank" rel="noopener noreferrer">
                  Política de Privacidade
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
      <script
        data-inline-keep
        dangerouslySetInnerHTML={{
          __html: checkoutJs(event.checkout.itemId, event.checkout.itemName),
        }}
      />
    </div>
  );
}

function faqJsonLd(event: EventPage) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: event.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function toMinutes(t: string) {
  const [h, m = "0"] = t.split("h");
  return Number(h) * 60 + Number(m || 0);
}

// Checkout: repassa as UTMs (e gclid/fbclid) da URL da LP para os links de compra, substituindo as padrão,
// e dispara begin_checkout no dataLayer no clique. Não dispara generate_lead.
function checkoutJs(itemId: string, itemName: string) {
  return `(function(){
var keys=["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","fbclid"];
var q=new URLSearchParams(location.search);
var links=document.querySelectorAll("a[data-checkout]");
links.forEach(function(a){
  try{var u=new URL(a.getAttribute("href"));keys.forEach(function(k){var v=q.get(k);if(v)u.searchParams.set(k,v);});a.setAttribute("href",u.toString());}catch(e){}
  a.addEventListener("click",function(){
    var w=window;w.dataLayer=w.dataLayer||[];
    w.dataLayer.push({ecommerce:null});
    var ev={event:"begin_checkout",cta:a.getAttribute("data-cta"),ecommerce:{currency:"BRL",items:[{item_id:${JSON.stringify(itemId)},item_name:${JSON.stringify(itemName)},quantity:1}]}};
    keys.forEach(function(k){var v=q.get(k);if(v)ev[k]=v;});
    w.dataLayer.push(ev);
  });
});
})();`;
}

// Teaser: o botão de play próprio toca o vídeo com som (gesto da pessoa) e some; volta quando o vídeo termina.
// Registra video_start no dataLayer na primeira vez que o vídeo toca.
const TEASER_JS = `(function(){
var f=document.querySelector("[data-teaser]");if(!f)return;
var v=f.querySelector("video"),b=f.querySelector("[data-teaser-play]"),started=false;
v.controls=false;
b.addEventListener("click",function(){v.muted=false;var p=v.play();if(p&&p.catch)p.catch(function(){});});
v.addEventListener("play",function(){f.classList.add("is-playing");v.controls=true;if(!started){started=true;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"video_start",video_title:"Teaser Simpósio Materno-Infantil 2027",video_provider:"html5"});}});
v.addEventListener("ended",function(){f.classList.remove("is-playing");});
})();`;

// Programação: revelação dos itens, item ativo (relógio e foto no painel fixo), linha que se preenche
// e brilhos de palco com leve parallax. Sem animação com prefers-reduced-motion; não trava a rolagem.
const AGENDA_JS = `(function(){
var s=document.getElementById("programacao");if(!s||!("IntersectionObserver" in window))return;
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var items=[].slice.call(s.querySelectorAll("[data-tl]"));
var talks=[].slice.call(s.querySelectorAll("[data-talk]"));
var slides=[].slice.call(s.querySelectorAll("[data-slide]"));
var list=s.querySelector("[data-tl-list]"),fill=s.querySelector("[data-tl-fill]"),glow=s.querySelector("[data-parallax]");
if(!reduce){
  s.classList.add("ev-anim");
  var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");rio.unobserve(e.target);}});},{rootMargin:"0px 0px -8% 0px"});
  items.forEach(function(i){rio.observe(i);});
}
function setActive(t){
  talks.forEach(function(x){x.classList.toggle("is-active",x.getAttribute("data-talk")===t);});
  slides.forEach(function(x){x.classList.toggle("is-on",x.getAttribute("data-slide")===t);});
}
var aio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setActive(e.target.getAttribute("data-talk"));});},{rootMargin:"-45% 0px -50% 0px"});
talks.forEach(function(t){aio.observe(t);});
var ticking=false;
function frame(){
  ticking=false;
  var vh=window.innerHeight;
  if(list&&fill){var r=list.getBoundingClientRect();var p=(vh*0.5-r.top)/r.height;p=Math.max(0,Math.min(1,p));fill.style.transform="scaleY("+p+")";}
  if(glow&&!reduce){var sr=s.getBoundingClientRect();if(sr.bottom>0&&sr.top<vh)glow.style.transform="translate3d(0,"+(sr.top*-0.15).toFixed(1)+"px,0)";}
}
function onScroll(){if(!ticking){ticking=true;window.requestAnimationFrame(frame);}}
window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll);frame();
})();`;
