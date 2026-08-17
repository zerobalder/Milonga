import type { Product } from "@/lib/menu";

const PALETTES: Record<Product["art"], { from: string; to: string }> = {
  milanesa: { from: "#FFE7C2", to: "#F7C77E" },
  sandwich: { from: "#FFDDD0", to: "#F5B49A" },
  papas: { from: "#FFF0C7", to: "#FBD971" },
  bebida: { from: "#DCEFE4", to: "#A9D6BC" },
};

/**
 * Ilustración de respaldo mientras no hay fotos reales.
 * Cuando existan, basta con setear `image` en el producto.
 */
export function FoodArt({ art, className = "" }: { art: Product["art"]; className?: string }) {
  const p = PALETTES[art];
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(140deg, ${p.from} 0%, ${p.to} 100%)` }}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(27,21,18,.6) 1px, transparent 0)",
          backgroundSize: "14px 14px",
        }}
      />
      <svg viewBox="0 0 120 120" className="relative h-[62%] w-[62%] drop-shadow-sm">
        {art === "milanesa" && (
          <>
            {/* plato */}
            <ellipse cx="60" cy="63" rx="49" ry="37" fill="#fff" opacity=".6" />
            <ellipse cx="60" cy="63" rx="42" ry="31" fill="#fff" opacity=".5" />
            {/* milanesa: contorno irregular, no un círculo */}
            <path
              d="M20 60c-1-13 11-24 24-27 12-3 20 2 28 1 12-2 24 3 28 12 4 8-1 13 0 20 1 9-9 17-24 19-16 2-30 1-40-4-11-5-15-13-16-21Z"
              fill="#C07E2C"
            />
            <path
              d="M25 59c-1-11 10-20 21-22 10-3 17 2 24 1 10-2 20 2 24 10 3 6-1 11 0 17 1 7-8 14-21 16-13 2-25 1-34-4-9-4-13-11-14-18Z"
              fill="#E6A94F"
            />
            <g fill="#B0691F" opacity=".55">
              <circle cx="44" cy="50" r="2.3" />
              <circle cx="59" cy="45" r="1.9" />
              <circle cx="73" cy="52" r="2.5" />
              <circle cx="51" cy="63" r="2.1" />
              <circle cx="67" cy="66" r="2" />
              <circle cx="37" cy="60" r="1.7" />
              <circle cx="80" cy="61" r="1.7" />
              <circle cx="60" cy="76" r="1.8" />
              <circle cx="43" cy="73" r="1.5" />
            </g>
            <path
              d="M40 44c9-5 24-5 33 0"
              stroke="#F6CB8C"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              opacity=".85"
            />
            {/* rodaja de limón */}
            <circle cx="97" cy="84" r="9" fill="#F6D64B" />
            <circle cx="97" cy="84" r="6" fill="#FBEB93" />
          </>
        )}
        {art === "sandwich" && (
          <>
            {/* sánguche cortado en diagonal */}
            <path
              d="M60 18 104 94H16Z"
              fill="#E9B063"
              stroke="#CE9345"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <path d="M60 26 96 88H24Z" fill="#FBEBD2" />
            {/* capas del relleno */}
            <path d="M39 56h42l5.3 9H33.8Z" fill="#F4C64B" />
            <path d="M33.8 65h52.4l5.9 10H27.9Z" fill="#9C5233" />
            <path d="M27.9 75h64.2l6.1 7H21.8Z" fill="#5C9A5C" />
            <g fill="#FFF3E0" opacity=".9">
              <circle cx="55" cy="36" r="1.7" />
              <circle cx="65" cy="43" r="1.5" />
              <circle cx="50" cy="46" r="1.4" />
            </g>
          </>
        )}
        {art === "papas" && (
          <>
            <g fill="#F4C64B" stroke="#D9A62F" strokeWidth="2">
              <rect x="38" y="18" width="9" height="46" rx="4" transform="rotate(-14 42 40)" />
              <rect x="55" y="12" width="9" height="52" rx="4" />
              <rect x="70" y="18" width="9" height="46" rx="4" transform="rotate(13 74 40)" />
              <rect x="47" y="22" width="9" height="44" rx="4" transform="rotate(-4 51 44)" />
              <rect x="64" y="22" width="9" height="44" rx="4" transform="rotate(6 68 44)" />
            </g>
            <path d="M34 58h52l-6 40a8 8 0 0 1-8 7H48a8 8 0 0 1-8-7l-6-40Z" fill="#D7263D" />
            <path d="M40 58h40l-4.5 30h-31L40 58Z" fill="#EE5A6C" opacity=".55" />
          </>
        )}
        {art === "bebida" && (
          <>
            <path d="M40 34h40l-5 62a10 10 0 0 1-10 9H55a10 10 0 0 1-10-9L40 34Z" fill="#E8F3EC" />
            <path d="M44 40h32l-4 52a7 7 0 0 1-7 6h-10a7 7 0 0 1-7-6l-4-52Z" fill="#4E9A6B" />
            <rect x="36" y="24" width="48" height="12" rx="6" fill="#CFE6D9" />
            <path d="M60 24V12" stroke="#CFE6D9" strokeWidth="6" strokeLinecap="round" />
            <circle cx="55" cy="58" r="3" fill="#fff" opacity=".5" />
            <circle cx="66" cy="72" r="2.4" fill="#fff" opacity=".45" />
          </>
        )}
      </svg>
    </div>
  );
}
