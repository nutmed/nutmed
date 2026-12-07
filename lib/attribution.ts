// Origem do anúncio (utm_*, gclid, fbclid) guardada no navegador para não se perder quando a pessoa
// troca de página (LP -> catálogo da home -> outra LP). Pedido da Juliana, 06/12/2026.
// Regra: a origem da URL atual vale mais; sem parâmetros na URL, usa a última origem guardada (até 90 dias).
export const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

const STORAGE_KEY = "nm_attribution";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

type Stored = { params: Record<string, string>; landingPage: string; savedAt: number };

function fromUrl(): Record<string, string> {
  const q = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  ATTRIBUTION_KEYS.forEach((k) => {
    const v = q.get(k);
    if (v) out[k] = v.slice(0, 200);
  });
  return out;
}

/** Chamado em toda página: se a URL trouxe parâmetros de anúncio, guarda como a origem atual. */
export function captureAttribution() {
  try {
    const params = fromUrl();
    if (!Object.keys(params).length) return;
    // Mesmos parâmetros levados pelos links internos: mantém a página de entrada original.
    const prev = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") as Stored | null;
    if (prev && JSON.stringify(prev.params) === JSON.stringify(params)) return;
    const data: Stored = { params, landingPage: window.location.origin + window.location.pathname, savedAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* navegador sem localStorage (modo privado antigo): segue só com a URL */
  }
}

/** Origem para o formulário: a da URL atual ou, se não houver, a guardada. */
export function getAttribution(): { params: Record<string, string>; landingPage?: string } {
  const params = fromUrl();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? (JSON.parse(raw) as Stored) : null;
    const fresh = data?.params && Date.now() - data.savedAt <= MAX_AGE_MS ? data : null;
    if (Object.keys(params).length) {
      const same = fresh && JSON.stringify(fresh.params) === JSON.stringify(params);
      return { params, landingPage: same ? fresh.landingPage : window.location.origin + window.location.pathname };
    }
    return fresh ? { params: fresh.params, landingPage: fresh.landingPage } : { params: {} };
  } catch {
    return Object.keys(params).length ? { params } : { params: {} };
  }
}

/** Query string da origem (para levar nos links internos). */
export function attributionQuery(): string {
  const { params } = getAttribution();
  const q = new URLSearchParams(params).toString();
  return q ? `?${q}` : "";
}
