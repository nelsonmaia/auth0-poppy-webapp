import type { CategoryId } from "@/lib/catalog";

type Props = { category: CategoryId; colour: string; bg?: string; label: string };

const wood = "#b98d5c";
const dark = "#2b2a28";

function Shape({ category, c }: { category: CategoryId; c: string }) {
  switch (category) {
    case "sofas":
      return (
        <g>
          <rect x="40" y="70" width="160" height="50" rx="12" fill={c} />
          <rect x="30" y="95" width="180" height="45" rx="12" fill={c} />
          <rect x="22" y="88" width="26" height="58" rx="10" fill={c} />
          <rect x="192" y="88" width="26" height="58" rx="10" fill={c} />
          <rect x="48" y="104" width="70" height="18" rx="6" fill="#fff" opacity=".15" />
          <rect x="122" y="104" width="70" height="18" rx="6" fill="#fff" opacity=".15" />
          <rect x="40" y="146" width="6" height="16" fill={dark} />
          <rect x="194" y="146" width="6" height="16" fill={dark} />
        </g>
      );
    case "chairs":
      return (
        <g>
          <path d="M80 40 Q120 28 160 40 L156 110 L84 110 Z" fill={c} />
          <rect x="72" y="104" width="96" height="26" rx="8" fill={c} />
          <line x1="82" y1="130" x2="72" y2="172" stroke={wood} strokeWidth="6" strokeLinecap="round" />
          <line x1="158" y1="130" x2="168" y2="172" stroke={wood} strokeWidth="6" strokeLinecap="round" />
          <line x1="104" y1="130" x2="100" y2="166" stroke={wood} strokeWidth="5" strokeLinecap="round" />
          <line x1="136" y1="130" x2="140" y2="166" stroke={wood} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case "tables":
      return (
        <g>
          <rect x="30" y="76" width="180" height="14" rx="3" fill={c} />
          <rect x="44" y="90" width="8" height="78" fill={c} />
          <rect x="188" y="90" width="8" height="78" fill={c} />
          <rect x="70" y="90" width="6" height="70" fill={c} opacity=".7" />
          <rect x="164" y="90" width="6" height="70" fill={c} opacity=".7" />
          <circle cx="120" cy="62" r="12" fill="#fff" opacity=".8" />
          <rect x="116" y="40" width="8" height="12" rx="2" fill="#6c8f62" />
        </g>
      );
    case "beds":
      return (
        <g>
          <rect x="30" y="50" width="34" height="110" rx="6" fill={c} />
          <rect x="60" y="100" width="156" height="40" rx="6" fill={c} />
          <rect x="64" y="86" width="150" height="20" rx="8" fill="#f8f6f1" />
          <rect x="70" y="74" width="40" height="18" rx="8" fill="#fff" />
          <rect x="120" y="82" width="94" height="26" rx="8" fill="#e5d8c4" />
          <rect x="62" y="140" width="6" height="18" fill={dark} />
          <rect x="208" y="140" width="6" height="18" fill={dark} />
        </g>
      );
    case "storage":
      return (
        <g>
          <rect x="62" y="26" width="116" height="146" rx="3" fill={c} />
          {[0, 1, 2, 3].map((r) => (
            <rect key={r} x="70" y={34 + r * 34} width="100" height="28" fill="#000" opacity=".08" />
          ))}
          <rect x="76" y="42" width="8" height="20" fill="#c8442f" />
          <rect x="86" y="38" width="8" height="24" fill="#5f7a5a" />
          <rect x="96" y="44" width="8" height="18" fill="#d3a33b" />
          <circle cx="150" cy="88" r="10" fill="#3f6b45" />
          <rect x="80" y="112" width="34" height="18" rx="2" fill="#fff" opacity=".7" />
        </g>
      );
    case "lighting":
      return (
        <g>
          <line x1="120" y1="0" x2="120" y2="60" stroke={dark} strokeWidth="2" />
          <path d="M78 104 Q120 40 162 104 Z" fill={c} />
          <ellipse cx="120" cy="104" rx="42" ry="6" fill="#000" opacity=".1" />
          <path d="M92 110 L60 180 L180 180 L148 110 Z" fill="#fff3c4" opacity=".45" />
        </g>
      );
    case "plants":
      return (
        <g>
          <path d="M120 120 C70 110 60 60 90 40 C100 80 115 95 120 120" fill="#3f6b45" />
          <path d="M120 120 C170 110 182 58 150 34 C140 80 126 95 120 120" fill="#527f56" />
          <path d="M120 120 C112 80 118 46 124 26 C134 60 130 92 120 120" fill="#6a9a6c" />
          <path d="M86 118 L154 118 L146 170 L94 170 Z" fill={c} />
          <rect x="82" y="112" width="76" height="10" rx="3" fill={c} />
        </g>
      );
    case "textiles":
      return (
        <g>
          <rect x="52" y="54" width="136" height="96" rx="22" fill={c} />
          <path d="M60 70 Q120 92 180 70" stroke="#fff" strokeOpacity=".25" strokeWidth="3" fill="none" />
          <path d="M60 100 Q120 122 180 100" stroke="#fff" strokeOpacity=".25" strokeWidth="3" fill="none" />
          <path d="M60 130 Q120 152 180 130" stroke="#fff" strokeOpacity=".25" strokeWidth="3" fill="none" />
        </g>
      );
  }
}

export default function ProductArt({ category, colour, bg = "#f2efe9", label }: Props) {
  return (
    <svg viewBox="0 0 240 200" role="img" aria-label={label} className="product-art">
      <rect width="240" height="200" fill={bg} />
      <ellipse cx="120" cy="176" rx="96" ry="8" fill="#000" opacity=".06" />
      <Shape category={category} c={colour} />
    </svg>
  );
}
