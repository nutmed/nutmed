"use client";

import Image from "next/image";
import { useRef } from "react";
import Icon from "./Icon";

// Carrossel de fotos (Clínica Escola): rola com o dedo no celular e com as setas no computador.
export default function PhotoCarousel({ photos, label }: { photos: { src: string; alt: string }[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const item = el.querySelector<HTMLElement>(".photo-carousel__item");
    const step = item ? item.offsetWidth + 14 : el.clientWidth * 0.8;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <div className="photo-carousel" role="region" aria-roledescription="carrossel" aria-label={label}>
      <div className="photo-carousel__track" ref={track}>
        {photos.map((p) => (
          <figure className="photo-carousel__item" key={p.src}>
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 992px) 300px, 62vw" />
          </figure>
        ))}
      </div>
      <button type="button" className="photo-carousel__btn photo-carousel__btn--prev" onClick={() => go(-1)} aria-label="Foto anterior">
        <Icon name="arrow" size={20} />
      </button>
      <button type="button" className="photo-carousel__btn photo-carousel__btn--next" onClick={() => go(1)} aria-label="Próxima foto">
        <Icon name="arrow" size={20} />
      </button>
    </div>
  );
}
