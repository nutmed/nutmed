"use client";

import { useEffect } from "react";
import { attributionQuery, captureAttribution } from "@/lib/attribution";

// Em todas as páginas: guarda a origem do anúncio (utm_*, gclid, fbclid) e a repassa nos links internos
// marcados com data-keep-query (botões "Conheça outras pós", cards do catálogo, páginas de escolha).
export default function AttributionKeeper() {
  useEffect(() => {
    captureAttribution();
    const q = attributionQuery();
    if (!q) return;
    document.querySelectorAll<HTMLAnchorElement>("a[data-keep-query]").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href.startsWith("/")) a.setAttribute("href", href.split("?")[0] + q);
    });
  }, []);
  return null;
}
