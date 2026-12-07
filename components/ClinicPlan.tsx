"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PLAN_CARDS, PLAN_DESKTOP, PLAN_MOBILE, type PlanView } from "@/lib/clinicPlan";
import "./clinic-plan.css";

// Planta da Clínica-Escola com hotspots (pedido da Juliana, 07/12/2026): pontos pulsando sobre a planta,
// cards flutuantes que passam sozinhos a cada 3,5 s e abrem ao tocar/passar o mouse (a troca pausa 8 s).
// Desktop: as duas salas lado a lado, com hotspots. Celular (Juliana, 07/12/2026 17h01): a mesma sala girada 90°,
// com o espelho no meio, só os números na planta e a legenda 1-7 embaixo (sem card flutuante nem troca automática).
const STEP = 3500;
const IDLE = 8000;

function Plan({ view, src, mode, active, onPick }: {
  view: PlanView; src: string; mode: "d" | "m"; active: number; onPick: (n: number) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; up: boolean; ar: number } | null>(null);
  const info = PLAN_CARDS.find((c) => c.n === active);

  const place = useCallback(() => {
    const b = box.current, c = card.current;
    if (!b || !c || !b.offsetParent) return;
    const pin = view.pins.find((p) => p[2] === active);
    if (!pin) return;
    const W = b.clientWidth, H = b.clientHeight;
    const bx = (pin[0] / view.w) * W, by = (pin[1] / view.h) * H;
    const cw = c.offsetWidth, ch = c.offsetHeight, gap = 30;
    const up = by - gap - ch > -24;
    const x = Math.max(4, Math.min(W - cw - 4, bx - cw / 2));
    setPos({ x, y: up ? by - gap - ch : by + gap, up, ar: Math.max(14, Math.min(cw - 30, bx - x - 8)) });
  }, [active, view]);

  useLayoutEffect(() => { place(); }, [place]);
  useEffect(() => {
    const ro = new ResizeObserver(place);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [place]);

  return (
    <div ref={box} className={`cplan__plan cplan__plan--${mode}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={view.w} height={view.h} loading="lazy" decoding="async" />
      {mode === "m" && view.pins.map(([x, y, n]) => (
        <span key={n} className="cplan__hs cplan__hs--static" style={{ left: `${(100 * x) / view.w}%`, top: `${(100 * y) / view.h}%` }} aria-hidden="true">
          <span>{n}</span>
        </span>
      ))}
      {mode === "d" && view.pins.map(([x, y, n]) => {
        const c = PLAN_CARDS.find((k) => k.n === n)!;
        return (
          <button
            key={n}
            type="button"
            className={`cplan__hs${n === active ? " is-on" : ""}`}
            style={{ left: `${(100 * x) / view.w}%`, top: `${(100 * y) / view.h}%` }}
            aria-label={`${c.title}: ${c.text}`}
            aria-pressed={n === active}
            onClick={() => onPick(n)}
            onMouseEnter={() => onPick(n)}
            data-cta="planta-clinica"
          >
            <span>{n}</span>
          </button>
        );
      })}
      {mode === "d" && info && (
        <div
          ref={card}
          key={active}
          className={`cplan__card${pos ? " is-show" : ""}${pos?.up ? " is-up" : " is-down"}`}
          style={pos ? { left: pos.x, top: pos.y } : { left: 0, top: 0 }}
          aria-live="polite"
        >
          <span className="cplan__ar" style={{ left: pos?.ar ?? 20 }} aria-hidden="true" />
          <strong><i>{info.n}</i>{info.title}</strong>
          <p>{info.text}</p>
        </div>
      )}
    </div>
  );
}

export default function ClinicPlan({ kicker, title, intro, address = true }: {
  kicker?: string; title?: string; intro?: string; address?: boolean;
}) {
  const [active, setActive] = useState(1);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);

  const auto = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setActive((a) => (a % PLAN_CARDS.length) + 1), STEP);
  }, []);
  const pick = useCallback((n: number) => {
    setActive(n);
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    if (idle.current) clearTimeout(idle.current);
    idle.current = setTimeout(auto, IDLE);
  }, [auto]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767.98px)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!timer.current && !idle.current && !reduce) auto(); }
      else if (timer.current) { clearInterval(timer.current); timer.current = null; }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer.current) clearInterval(timer.current);
      if (idle.current) clearTimeout(idle.current);
    };
  }, [auto]);

  return (
    <div ref={root} className="cplan" data-reveal>
      {(title || kicker) && (
        <div className="cplan__head">
          {kicker && <span className="cplan__kicker">{kicker}</span>}
          {title && <h3>{title}</h3>}
          {intro && <p>{intro} <span className="cplan__tap">Passe o mouse ou clique nos pontos para conhecer cada espaço.</span></p>}
        </div>
      )}
      <Plan view={PLAN_DESKTOP} src="/img/clinica-escola/planta-desktop.svg" mode="d" active={active} onPick={pick} />
      <Plan view={PLAN_MOBILE} src="/img/clinica-escola/planta-mobile.svg" mode="m" active={active} onPick={pick} />
      <ol className="cplan__legend">
        {PLAN_CARDS.map((c) => (
          <li key={c.n}>
            <i aria-hidden="true">{c.n}</i>
            <div><strong>{c.title}</strong><p>{c.text}</p></div>
          </li>
        ))}
      </ol>
      <div className="cplan__dots" role="group" aria-label="Pontos da planta">
        {PLAN_CARDS.map((c) => (
          <button key={c.n} type="button" className={c.n === active ? "is-on" : undefined} aria-label={c.title} onClick={() => pick(c.n)} />
        ))}
      </div>
      {address && <p className="cplan__addr">Rua da Quitanda, 187 · Centro, Rio de Janeiro</p>}
    </div>
  );
}
