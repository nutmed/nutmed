"use client";

import { useRef, useState } from "react";
import type { Testimonial } from "@/content/types";
import "./testimonials.css";

// Vídeos de depoimento (prova social). Pedido da NutMED (08/12/2026) e liberado pela Juliana: toda LP que tiver
// vídeo de depoimento ganha esta seção curta, antes do CTA final. Regras:
// - página leve: só a capa (poster) carrega; o vídeo baixa quando a pessoa toca no play (preload="none");
// - no celular nada de carrossel: os vídeos ficam em grade de 2 colunas (ou um só, centralizado);
// - ao tocar, o vídeo abre em tela cheia no celular; no desktop toca no próprio card;
// - cada play dispara o evento video_depoimento no dataLayer (GTM), com o nome da LP.
type Props = { items: Testimonial[]; page: string; heading: React.ReactNode; tone?: "light" | "dark" };

// Com um vídeo só, título e texto ficam ao lado do vídeo no desktop (sem espaço vazio); com vários, título em cima.
export default function Testimonials({ items, page, heading, tone = "light" }: Props) {
  const count = Math.min(items.length, 4);
  if (count === 1) {
    return (
      <div className={`tm-split tm--${tone}`}>
        <div className="tm-split__text">{heading}</div>
        <div className="tm-grid tm-grid--1">
          <TestimonialCard t={items[0]} page={page} />
        </div>
      </div>
    );
  }
  return (
    <div className={`tm--${tone}`}>
      {heading}
      <div className={`tm-grid tm-grid--${count}`}>
        {items.map((t) => (
          <TestimonialCard key={t.video} t={t} page={page} />
        ))}
      </div>
    </div>
  );
}

function TestimonialCard({ t, page }: { t: Testimonial; page: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const label = t.name ? `Depoimento de ${t.name}` : "Depoimento em vídeo";

  function play() {
    const v = ref.current;
    if (!v) return;
    setPlaying(true);
    v.play().catch(() => undefined);
    // No celular, tela cheia: o card é pequeno (2 colunas).
    if (window.matchMedia("(max-width: 767.98px)").matches) {
      const anyV = v as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
      if (v.requestFullscreen) v.requestFullscreen().catch(() => undefined);
      else anyV.webkitEnterFullscreen?.();
    }
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    (w.dataLayer = w.dataLayer || []).push({ event: "video_depoimento", page, video: t.name ?? t.video });
  }

  return (
    <figure className="tm-card" data-reveal>
      <div className={`tm-frame ${playing ? "is-playing" : ""}`}>
        <video
          ref={ref}
          src={t.video}
          poster={t.poster}
          preload="none"
          playsInline
          controls={playing}
          aria-label={label}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button type="button" className="tm-play" onClick={play} aria-label={`Assistir: ${label}`} data-cta="video-depoimento">
            <span className="tm-play__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
              </svg>
            </span>
            {t.duration && <span className="tm-play__time">{t.duration}</span>}
          </button>
        )}
      </div>
      {(t.name || t.role) && (
        <figcaption className="tm-caption">
          {t.name && <strong>{t.name}</strong>}
          {t.role && <span>{t.role}</span>}
        </figcaption>
      )}
    </figure>
  );
}
