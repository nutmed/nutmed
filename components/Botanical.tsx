// Ramos de ervas em traço fino, usados como elementos que "vazam" das margens.
// Puramente decorativos (aria-hidden) e animados de leve com CSS (balanço).
// Com theme="clinical" (LPs de clínica/hospital) cada ramo vira um objeto de saúde no mesmo traço:
// sprig → estetoscópio, leaf → coração com batimento, rosemary → soro.

// Com theme="sport" (Nutrição Esportiva): sprig → cronômetro, leaf → tênis de corrida, rosemary → squeeze.
// Com theme="maternal" (Nutrição Materno-Infantil): sprig → mamadeira, leaf → chupeta, rosemary → chocalho.
// Com theme="onco" (Nutrição em Oncologia): sprig → laço da conscientização com um broto, leaf → mãos acolhendo
// um coração, rosemary → hélice de DNA.
// Com theme="woman" (Nutrição em Saúde da Mulher, Emagrecimento e Estética): sprig → símbolo feminino com um broto,
// leaf → espelho de mão (estética), rosemary → fita métrica (emagrecimento).
// Com theme="feeding" (Terapia Alimentar): sprig → pratinho infantil com divisórias e carinha sorrindo,
// leaf → toque de chef (aulas práticas no laboratório), rosemary → colher infantil.

// Com theme="supplement" (atualização em Suplementação em Pediatria): sprig → frasco conta-gotas com rótulo,
// leaf → cápsulas soltas com gotas, rosemary → colher dosadora.

// Com theme="management" (MBA em Gestão de Negócios de Alimentação e Nutrição): sprig → prancheta com checklist,
// leaf → cloche de serviço sobre a bandeja, rosemary → termômetro de alimentos (espeto).
// Com theme="quality" (MBA em Gestão da Qualidade e Segurança de Alimentos): sprig → lupa sobre uma gota (análise),
// leaf → placa de Petri com colônias (microbiologia), rosemary → tubo de ensaio na estante.

// Com theme="exam" (Preparatório): sprig → folha de gabarito, leaf → caderno com marca-texto, rosemary → lápis.
// Com theme="mentoring" (Mentoria NutMed: do diploma à carreira clínica): sprig → bússola (direção de carreira),
// leaf → balões de conversa (mentora por perto), rosemary → caderno espiral com o plano de carreira.

type Props = { className?: string; variant?: "sprig" | "leaf" | "rosemary"; theme?: "herbs" | "clinical" | "sport" | "maternal" | "onco" | "woman" | "feeding" | "management" | "quality" | "mentoring" | "exam" | "supplement" };

export default function Botanical({ className = "", variant = "sprig", theme = "herbs" }: Props) {
  if (theme === "exam") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <path d="M100 86c-22-14-52-18-82-14v118c30-4 60 0 82 14 22-14 52-18 82-14V72c-30-4-60 0-82 14Z" />
          <path d="M100 86v118" />
          <path d="M34 98c18-2 36 0 50 6M34 122c18-2 36 0 50 6M34 146c18-2 36 0 50 6M116 104c14-6 32-8 50-6M116 128c14-6 32-8 50-6" />
          <path d="M128 168l40-70 14 8-40 70-18 8 4-16Z" />
          <path d="M158 116l14 8" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <rect x="40" y="20" width="40" height="34" rx="8" />
          <path d="M40 46h40M40 54v196h40V54" />
          <path d="M60 64v178" />
          <path d="M40 250l20 52 20-52" />
          <path d="M52 282h16" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <rect x="40" y="28" width="180" height="290" rx="18" />
        <path d="M70 66h120" />
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <path d={`M62 ${118 + r * 42}h14`} />
            {[0, 1, 2, 3].map((c) => (
              <circle key={c} cx={102 + c * 30} cy={118 + r * 42} r="10" fill={c === (r * 3 + 1) % 4 ? "currentColor" : "none"} />
            ))}
          </g>
        ))}
      </svg>
    );
  }
  if (theme === "mentoring") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <path d="M28 60h104a16 16 0 0 1 16 16v52a16 16 0 0 1-16 16H74l-26 24v-24H28a16 16 0 0 1-16-16V76a16 16 0 0 1 16-16Z" />
          <path d="M44 92h72M44 112h48" />
          <path d="M160 132h14a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14h-10v20l-22-20h-40a14 14 0 0 1-14-14v-22" />
          <path d="M150 162l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <rect x="22" y="40" width="82" height="250" rx="12" />
          <path d="M14 70h16M14 110h16M14 150h16M14 190h16M14 230h16M14 270h16" />
          <path d="M44 84l7 7 12-14M70 86h22M44 134l7 7 12-14M70 136h22M44 184l7 7 12-14M70 186h18" />
          <path d="M46 236h44M46 256h30" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <circle cx="130" cy="170" r="104" />
        <circle cx="130" cy="170" r="90" />
        <path d="M130 66v16M130 258v16M26 170h16M218 170h16" />
        <path d="M130 170l30-62-30 14-30-14Z" />
        <path d="M130 170l-30 62 30-14 30 14Z" />
        <circle cx="130" cy="170" r="8" />
        <path d="M130 52V30M118 30h24" />
      </svg>
    );
  }
  if (theme === "quality") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <ellipse cx="100" cy="150" rx="84" ry="34" />
          <path d="M16 150v16c0 19 38 34 84 34s84-15 84-34v-16" />
          <ellipse cx="100" cy="146" rx="70" ry="24" />
          <circle cx="72" cy="142" r="6" />
          <circle cx="108" cy="136" r="4" />
          <circle cx="126" cy="152" r="7" />
          <circle cx="92" cy="156" r="3" />
          <path d="M60 60l40 40M86 48l22 22c4 4 4 10 0 14l-6 6c-4 4-10 4-14 0L66 68" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <path d="M42 20h36M48 20v220a12 12 0 0 0 24 0V20" />
          <path d="M48 170h24" />
          <path d="M53 196c4-3 10-3 14 0" />
          <path d="M14 120h92M14 120v190M106 120v190M14 300h92" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <circle cx="112" cy="128" r="84" />
        <circle cx="112" cy="128" r="70" />
        <path d="M172 188l62 62c8 8 8 18 0 26s-18 8-26 0l-62-62" />
        <path d="M112 82c-18 24-28 40-28 52a28 28 0 0 0 56 0c0-12-10-28-28-52Z" />
        <path d="M100 140a12 12 0 0 0 12 12" />
      </svg>
    );
  }
  if (theme === "management") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <path d="M30 170a70 70 0 0 1 140 0" />
          <circle cx="100" cy="92" r="9" />
          <path d="M14 178h172M36 190h128" />
          <path d="M60 140c6-18 18-30 34-34" />
          <path d="M78 64c-6-10 4-16-2-26M100 58c-6-10 4-16-2-26M122 64c-6-10 4-16-2-26" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <circle cx="60" cy="58" r="42" />
          <circle cx="60" cy="58" r="32" />
          <path d="M60 58l16-14M60 30v6M88 58h-6M32 58h6M40 38l4 4M80 38l-4 4" />
          <path d="M55 100h10v186l-5 24-5-24Z" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <rect x="46" y="44" width="168" height="276" rx="18" />
        <rect x="92" y="28" width="76" height="30" rx="10" />
        <path d="M76 108l10 10 18-22M120 110h70M76 168l10 10 18-22M120 170h70M120 230h56" />
        <rect x="74" y="216" width="26" height="26" rx="6" />
        <path d="M120 284h40" />
      </svg>
    );
  }
  if (theme === "supplement") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <g transform="rotate(-28 80 120)">
            <rect x="40" y="96" width="96" height="44" rx="22" />
            <path d="M88 96v44" />
          </g>
          <g transform="rotate(22 140 190)">
            <rect x="104" y="170" width="76" height="36" rx="18" />
            <path d="M142 170v36" />
          </g>
          <path d="M60 196c0 10-8 18-16 18s-16-8-16-18c0-12 16-30 16-30s16 18 16 30Z" />
          <path d="M166 70c0 8-6 14-12 14s-12-6-12-14c0-9 12-22 12-22s12 13 12 22Z" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <path d="M30 40c0-10 14-18 30-18s30 8 30 18v20c0 16-14 26-30 26S30 76 30 60V40Z" />
          <path d="M30 46h60" />
          <path d="M54 86h12v200c0 8-3 14-6 14s-6-6-6-14V86Z" />
          <path d="M60 120v20M60 160v20M60 200v20" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <path d="M112 34h36v30h-36z" />
        <path d="M118 64h24v24h-24z" />
        <path d="M128 16c0-6 4-10 2-14M132 16v18" />
        <path d="M94 88h72c14 0 24 10 24 24v168c0 16-12 28-28 28H98c-16 0-28-12-28-28V112c0-14 10-24 24-24Z" />
        <rect x="88" y="150" width="84" height="86" rx="12" />
        <path d="M130 172c0 0 18 20 18 32 0 10-8 18-18 18s-18-8-18-18c0-12 18-32 18-32Z" />
      </svg>
    );
  }
  if (theme === "feeding") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <path d="M56 150c-26-4-40-26-34-48 6-22 30-32 50-24 6-26 28-40 52-34 20 5 32 22 32 40 22-6 42 8 44 28 2 22-16 38-40 38" />
          <path d="M60 150v62c0 8 6 12 14 12h76c8 0 14-4 14-12v-62" />
          <path d="M60 190h104M92 150v30M132 150v30" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <ellipse cx="60" cy="58" rx="30" ry="44" />
          <ellipse cx="60" cy="56" rx="18" ry="30" />
          <path d="M60 102v34" />
          <path d="M48 136h24c6 0 10 4 10 10v150c0 8-10 14-22 14s-22-6-22-14V146c0-6 4-10 10-10Z" />
          <circle cx="60" cy="282" r="6" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <circle cx="130" cy="170" r="110" />
        <circle cx="130" cy="170" r="94" />
        <path d="M130 76v94M130 170 52 222M130 170l78 52" />
        <circle cx="96" cy="130" r="5" />
        <circle cx="164" cy="130" r="5" />
        <path d="M108 234c12 10 32 10 44 0" />
        <path d="M130 60V40M130 48c-12-12-28-14-36-8 7 12 24 15 36 8Z" />
      </svg>
    );
  }
  if (theme === "woman") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <ellipse cx="100" cy="82" rx="62" ry="72" />
          <ellipse cx="100" cy="82" rx="48" ry="58" />
          <path d="M70 52c8-14 22-22 36-22" />
          <path d="M90 154h20l-2 18h-16l-2-18Z" />
          <path d="M92 172 88 250c0 6 24 6 24 0l-4-78" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <path d="M40 10h40c6 0 10 4 10 10v280c0 6-4 10-10 10H40c-6 0-10-4-10-10V20c0-6 4-10 10-10Z" />
          <path d="M30 40h20M30 60h12M30 80h20M30 100h12M30 120h20M30 140h12M30 160h20M30 180h12M30 200h20M30 220h12M30 240h20M30 260h12M30 280h20" />
          <circle cx="70" cy="40" r="4" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <circle cx="130" cy="140" r="66" />
        <path d="M130 206v126M88 274h84" />
        <path d="M130 74V40M130 56c-14-14-32-16-42-10 8 14 28 18 42 10ZM130 46c12-16 30-20 42-14-8 16-28 20-42 14Z" />
        <circle cx="130" cy="140" r="40" />
      </svg>
    );
  }
  if (theme === "onco") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <path d="M100 136c-30-20-44-38-44-56a22 22 0 0 1 44-8 22 22 0 0 1 44 8c0 18-14 36-44 56Z" />
          <path d="M18 128c4 50 38 86 82 92M182 128c-4 50-38 86-82 92" />
          <path d="M18 128c0-10 12-14 18-4l18 34M182 128c0-10-12-14-18-4l-18 34" />
          <path d="M46 206l-14 46M154 206l14 46" />
          <path d="M100 36v-20M74 44 64 28M126 44l10-16" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <path d="M24 10C24 40 96 40 96 70S24 100 24 130s72 30 72 60-72 30-72 60 72 30 72 60" />
          <path d="M96 10C96 40 24 40 24 70s72 30 72 60-72 30-72 60 72 30 72 60-72 30-72 60" />
          <path d="M34 70h52M44 56h32M44 84h32M34 130h52M44 116h32M44 144h32M34 190h52M44 176h32M44 204h32M34 250h52M44 236h32M44 264h32" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <path d="M130 196c-36-40-52-68-52-94a52 52 0 0 1 104 0c0 26-16 54-52 94Z" />
        <path d="M130 170c-22-26-30-44-30-62a30 30 0 0 1 60 0c0 18-8 36-30 62Z" />
        <path d="M156 156 64 318l22-8 10 24 86-150M104 156l92 162-22-8-10 24-86-150" />
        <path d="M130 50V22M130 34c-10-10-24-12-32-8 6 10 20 14 32 8ZM130 28c8-12 22-16 32-12-6 12-20 16-32 12Z" />
      </svg>
    );
  }
  if (theme === "maternal") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <path d="M100 30c-22 0-36 18-36 40 0 16 8 30 22 38v10h28v-10c14-8 22-22 22-38 0-22-14-40-36-40Z" />
          <path d="M40 118h120c10 0 16 8 14 18l-6 26c-2 8-10 14-18 14H50c-8 0-16-6-18-14l-6-26c-2-10 4-18 14-18Z" />
          <circle cx="100" cy="196" r="38" />
          <circle cx="100" cy="196" r="20" />
          <path d="M70 147h60" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <circle cx="60" cy="58" r="46" />
          <circle cx="60" cy="58" r="30" />
          <circle cx="44" cy="44" r="4" />
          <circle cx="76" cy="50" r="4" />
          <circle cx="58" cy="76" r="4" />
          <path d="M52 104v8h16v-8" />
          <rect x="48" y="112" width="24" height="18" rx="8" />
          <path d="M54 130v150M66 130v150" />
          <rect x="40" y="280" width="40" height="30" rx="14" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <path d="M130 8c-12 0-18 10-18 22v22h36V30c0-12-6-22-18-22Z" />
        <rect x="92" y="52" width="76" height="26" rx="10" />
        <path d="M98 78h64c10 0 18 8 18 18v204c0 16-12 28-28 28h-44c-16 0-28-12-28-28V96c0-10 8-18 18-18Z" />
        <path d="M80 140h20M80 180h28M80 220h20M80 260h28" />
        <path d="M120 236c18 0 32-10 40-24" />
      </svg>
    );
  }
  if (theme === "sport") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <path d="M24 196h146c14 0 22-10 18-22l-5-12c-4-9-13-14-25-16l-38-8-24-32c-5-6-13-8-20-4l-30 17c-12 7-20 19-22 33Z" />
          <path d="M22 180h166M60 196v-16M100 196v-16M140 196v-16" />
          <path d="M92 118l14 9M101 107l14 9M110 97l13 9" />
          <path d="M8 114h40M0 136h30M14 92h28" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <path d="M66 4c-4 10-6 18-6 28" />
          <rect x="42" y="32" width="36" height="22" rx="6" />
          <path d="M32 62h56c7 0 12 5 12 12v214c0 12-9 22-21 22H41c-12 0-21-10-21-22V74c0-7 5-12 12-12Z" />
          <path d="M20 132c28 10 52 10 80 0M20 214c28 10 52 10 80 0" />
          <path d="M60 160c-8 12-12 20-12 26a12 12 0 0 0 24 0c0-6-4-14-12-26Z" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <circle cx="130" cy="200" r="100" />
        <circle cx="130" cy="200" r="82" />
        <rect x="112" y="62" width="36" height="22" rx="6" />
        <path d="M130 84v16M204 118l16-16M212 94l16 16" />
        <path d="M130 200v-62M130 200l40 26" />
        <path d="M130 126v10M130 264v10M56 200h10M194 200h10" />
        <circle cx="130" cy="200" r="6" />
      </svg>
    );
  }
  if (theme === "clinical") {
    if (variant === "leaf") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
          <path d="M100 220C40 170 20 130 20 95 20 60 45 40 72 40c16 0 26 10 28 20 2-10 12-20 28-20 27 0 52 20 52 55 0 35-20 75-80 125Z" />
          <path d="M8 132h52l14-30 18 62 18-86 14 54h68" />
        </svg>
      );
    }
    if (variant === "rosemary") {
      return (
        <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
          <path d="M60 4v10" />
          <rect x="28" y="14" width="64" height="92" rx="16" />
          <path d="M40 46h40M40 64h28" />
          <path d="M60 106v20" />
          <rect x="50" y="126" width="20" height="36" rx="6" />
          <path d="M60 162c0 50-36 80-8 150" />
        </svg>
      );
    }
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
        <circle cx="70" cy="18" r="7" />
        <circle cx="150" cy="18" r="7" />
        <path d="M70 25c-8 60 0 110 40 128M150 25c8 60 0 110-40 128" />
        <path d="M110 153c0 70 40 90 80 112" />
        <circle cx="200" cy="292" r="34" />
        <circle cx="200" cy="292" r="16" />
      </svg>
    );
  }
  if (variant === "leaf") {
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 200 260" fill="none" aria-hidden="true">
        <path d="M100 250C96 190 88 120 104 12" />
        <path d="M104 12C164 52 186 128 150 188c-18 30-40 48-50 62C82 220 30 180 30 120 30 70 64 34 104 12Z" />
        <path d="M100 200c18-14 34-30 44-52M98 160c-14-10-30-26-40-46M101 120c14-12 26-26 34-44M102 84c-10-8-20-20-26-34" />
      </svg>
    );
  }
  if (variant === "rosemary") {
    return (
      <svg className={`botanical ${className}`} viewBox="0 0 120 320" fill="none" aria-hidden="true">
        <path d="M60 315C58 230 62 120 66 8" />
        {Array.from({ length: 12 }).map((_, i) => {
          const y = 290 - i * 23;
          return (
            <g key={i}>
              <path d={`M${61 + i * 0.4} ${y}c-14-6-26-16-34-30`} />
              <path d={`M${61 + i * 0.4} ${y - 10}c14-6 26-16 34-30`} />
            </g>
          );
        })}
      </svg>
    );
  }
  return (
    <svg className={`botanical ${className}`} viewBox="0 0 260 340" fill="none" aria-hidden="true">
      <path d="M40 330C70 250 120 170 230 20" />
      <path d="M78 262c-30-6-52-26-60-58 30 2 52 22 60 58Z" />
      <path d="M78 262c8-30 30-50 62-54-4 30-26 50-62 54Z" />
      <path d="M118 196c-32-2-56-22-66-54 32 2 56 22 66 54Z" />
      <path d="M118 196c4-32 24-56 56-64 0 32-22 56-56 64Z" />
      <path d="M160 136c-30-4-50-24-58-54 30 4 50 24 58 54Z" />
      <path d="M160 136c6-28 26-48 56-54-4 28-24 48-56 54Z" />
      <path d="M200 76c-22-4-36-20-40-42 22 4 36 20 40 42Z" />
      <circle cx="232" cy="18" r="6" />
      <circle cx="214" cy="40" r="4" />
    </svg>
  );
}
