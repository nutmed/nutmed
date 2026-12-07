// Folha "de vidro" em 3D, inspirada nos símbolos de % em vidro dos posts da NutMed.
// Decorativa (aria-hidden); flutua devagar com CSS. Cada instância precisa de um id próprio para o degradê.

// shape="dumbbell" e shape="bolt" são as versões do esporte (halter e raio de energia).
// shape="ribbon" (laço da conscientização) é a versão da oncologia, alternando com o coração.
// shape="drop" (gota de leite) é a versão do materno-infantil, alternando com o coração.
// shape="apple" (maçã) é a versão da Terapia Alimentar, alternando com o coração.
// shape="shield" (escudo com check) é a versão do MBA em Qualidade e Segurança de Alimentos, alternando com a gota.
// shape="venus" (símbolo feminino) e shape="flower" (flor) são as versões de Saúde da Mulher.
// shape="chart" (gráfico de barras) e shape="cloche" (cloche de serviço) são as versões de gestão (MBA em UAN).
// shape="star" (estrela, como nos selos das artes da mentoria) e shape="bubble" (balão de conversa) são as versões da Mentoria NutMed.
// shape="cross" e shape="heart" são as versões de saúde (cruz e coração com batimento) para LPs clínicas.

export default function GlassLeaf({ id, className = "", shape = "leaf" }: { id: string; className?: string; shape?: "leaf" | "cross" | "heart" | "dumbbell" | "bolt" | "drop" | "ribbon" | "venus" | "flower" | "apple" | "chart" | "cloche" | "shield" | "star" | "bubble" | "capsule" }) {
  return (
    <svg className={`glass-leaf ${className}`} viewBox="0 0 120 160" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-f`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9c3f2" stopOpacity=".95" />
          <stop offset=".55" stopColor="#8d7fe0" stopOpacity=".75" />
          <stop offset="1" stopColor="#5a3fc2" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity=".15" />
        </linearGradient>
      </defs>
      {shape === "cross" && (
        <>
          <path
            d="M44 30h32a8 8 0 0 1 8 8v26h26a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H84v26a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8v-26H10a8 8 0 0 1-8-8V72a8 8 0 0 1 8-8h26V38a8 8 0 0 1 8-8Z"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-s)`}
            strokeWidth="2.5"
          />
          <ellipse cx="52" cy="52" rx="6" ry="14" fill="#fff" opacity=".35" transform="rotate(20 52 52)" />
        </>
      )}
      {shape === "dumbbell" && (
        <g transform="rotate(-30 60 80)">
          <rect x="34" y="72" width="52" height="16" rx="6" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <rect x="8" y="46" width="28" height="68" rx="10" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <rect x="84" y="46" width="28" height="68" rx="10" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <ellipse cx="18" cy="66" rx="4" ry="12" fill="#fff" opacity=".4" />
          <ellipse cx="94" cy="66" rx="4" ry="12" fill="#fff" opacity=".4" />
        </g>
      )}
      {shape === "ribbon" && (
        <>
          <path d="M70 78 26 150l14-5 6 13 42-70Z" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M50 78l44 72-14-5-6 13-42-70Z" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" strokeLinejoin="round" />
          <path
            fillRule="evenodd"
            d="M60 6C36 6 24 22 24 40c0 18 12 38 36 66 24-28 36-48 36-66C96 22 84 6 60 6Zm0 16c-11 0-18 8-18 18 0 10 6 22 18 38 12-16 18-28 18-38 0-10-7-18-18-18Z"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-s)`}
            strokeWidth="2.5"
          />
          <ellipse cx="34" cy="36" rx="4" ry="12" fill="#fff" opacity=".4" transform="rotate(-18 34 36)" />
        </>
      )}
      {shape === "venus" && (
        <>
          <path
            fillRule="evenodd"
            d="M60 6a40 40 0 0 1 8 79v19h16a6 6 0 0 1 0 12H68v34a8 8 0 0 1-16 0v-34H36a6 6 0 0 1 0-12h16V85A40 40 0 0 1 60 6Zm0 16a24 24 0 1 0 0 48 24 24 0 0 0 0-48Z"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-s)`}
            strokeWidth="2.5"
          />
          <ellipse cx="34" cy="38" rx="5" ry="13" fill="#fff" opacity=".4" transform="rotate(-24 34 38)" />
        </>
      )}
      {shape === "shield" && (
        <>
          <path
            d="M60 14 104 30v40c0 34-18 62-44 76C34 132 16 104 16 70V30L60 14Z"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-s)`}
            strokeWidth="2.5"
          />
          <path d="M40 78l14 14 28-30" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="34" cy="52" rx="5" ry="14" fill="#fff" opacity=".4" transform="rotate(-14 34 52)" />
        </>
      )}
      {shape === "capsule" && (
        <g transform="rotate(-35 60 80)">
          <path d="M60 22a26 26 0 0 1 26 26v32H34V48a26 26 0 0 1 26-26Z" fill="#fff" fillOpacity=".55" stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <path d="M34 80h52v32a26 26 0 0 1-52 0V80Z" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <ellipse cx="46" cy="56" rx="5" ry="16" fill="#fff" opacity=".5" />
        </g>
      )}
      {shape === "apple" && (
        <>
          <path
            d="M60 46c-10-8-24-10-36-4-18 10-22 36-14 60 8 26 26 46 42 46 4 0 6-2 8-2s4 2 8 2c16 0 34-20 42-46 8-24 4-50-14-60-12-6-26-4-36 4Z"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-s)`}
            strokeWidth="2.5"
          />
          <path d="M60 46c0-14 4-26 12-34" fill="none" stroke={`url(#${id}-s)`} strokeWidth="4" strokeLinecap="round" />
          <path d="M66 30c10-14 28-16 38-10-8 14-26 18-38 10Z" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2" />
          <ellipse cx="32" cy="72" rx="6" ry="16" fill="#fff" opacity=".4" transform="rotate(-18 32 72)" />
        </>
      )}
      {shape === "flower" && (
        <>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="60" cy="52" rx="20" ry="32" transform={`rotate(${a} 60 84)`} fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          ))}
          <circle cx="60" cy="84" r="14" fill="#fff" opacity=".55" />
          <ellipse cx="50" cy="40" rx="4" ry="11" fill="#fff" opacity=".4" transform="rotate(-10 50 40)" />
        </>
      )}
      {shape === "star" && (
        <>
          <path
            d="M60 10l15 34 37 4-28 25 8 37-32-19-32 19 8-37L8 48l37-4Z"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-s)`}
            strokeWidth="2.5"
            strokeLinejoin="round"
            transform="translate(0 16)"
          />
          <ellipse cx="44" cy="62" rx="5" ry="13" fill="#fff" opacity=".4" transform="rotate(30 44 62)" />
        </>
      )}
      {shape === "bubble" && (
        <>
          <path
            d="M24 30h72a18 18 0 0 1 18 18v46a18 18 0 0 1-18 18H58l-26 26v-26h-8A18 18 0 0 1 6 94V48a18 18 0 0 1 18-18Z"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-s)`}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="36" cy="71" r="6" fill="#fff" opacity=".7" />
          <circle cx="60" cy="71" r="6" fill="#fff" opacity=".7" />
          <circle cx="84" cy="71" r="6" fill="#fff" opacity=".7" />
          <ellipse cx="26" cy="50" rx="5" ry="10" fill="#fff" opacity=".4" transform="rotate(-30 26 50)" />
        </>
      )}
      {shape === "chart" && (
        <>
          <rect x="8" y="92" width="28" height="58" rx="7" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <rect x="46" y="58" width="28" height="92" rx="7" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <rect x="84" y="20" width="28" height="130" rx="7" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <ellipse cx="93" cy="44" rx="4" ry="14" fill="#fff" opacity=".4" />
        </>
      )}
      {shape === "cloche" && (
        <>
          <path d="M12 116a48 48 0 0 1 96 0Z" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="60" cy="62" r="7" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <rect x="4" y="116" width="112" height="12" rx="6" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <ellipse cx="36" cy="94" rx="5" ry="14" fill="#fff" opacity=".4" transform="rotate(40 36 94)" />
        </>
      )}
      {shape === "drop" && (
        <>
          <path d="M60 8C40 44 18 70 18 100a42 42 0 0 0 84 0C102 70 80 44 60 8Z" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <ellipse cx="42" cy="96" rx="6" ry="16" fill="#fff" opacity=".35" transform="rotate(12 42 96)" />
        </>
      )}
      {shape === "bolt" && (
        <>
          <path d="M74 6 18 94h38l-14 60 62-92H66l8-56Z" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="54" cy="44" rx="5" ry="16" fill="#fff" opacity=".35" transform="rotate(32 54 44)" />
        </>
      )}
      {shape === "heart" && (
        <>
          <path
            d="M60 140C20 110 6 85 6 62 6 40 22 28 40 28c10 0 17 6 20 14 3-8 10-14 20-14 18 0 34 12 34 34 0 23-14 48-54 78Z"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-s)`}
            strokeWidth="2.5"
          />
          <path d="M16 80h24l8-16 10 36 10-44 8 24h28" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="32" cy="50" rx="6" ry="12" fill="#fff" opacity=".35" transform="rotate(-30 32 50)" />
        </>
      )}
      {shape === "leaf" && (
        <>
          <path d="M60 6C104 30 118 82 92 124c-10 16-22 26-32 30C40 146 6 118 6 76 6 44 26 20 60 6Z" fill={`url(#${id}-f)`} stroke={`url(#${id}-s)`} strokeWidth="2.5" />
          <path d="M60 150C56 110 54 64 60 14" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M58 112c-12-6-22-16-28-30M58 80c12-6 20-16 26-28M57 54c-9-5-15-12-19-21" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="36" cy="50" rx="8" ry="18" fill="#fff" opacity=".35" transform="rotate(28 36 50)" />
        </>
      )}
    </svg>
  );
}
