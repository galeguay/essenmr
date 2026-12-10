// Guirnalda de luces que cuelga bajo la barra de navegación: un cable ondulado fino y bombitas
// con forma de píldora (las mismas de DecorPills) que titilan despacio. Solo decorativa.
const SEGMENTS = 16; // 16 × 160 px cubre pantallas de hasta 2560 px
const BULB_COLORS = ["text-orange-300", "text-amber-300", "text-orange-400"];

export default function XmasGarland() {
    return (
        <div className="absolute inset-x-0 top-full flex h-7 overflow-hidden pointer-events-none" aria-hidden="true">
            {Array.from({ length: SEGMENTS }, (_, i) => (
                <svg key={i} viewBox="0 0 160 28" className="h-7 w-40 shrink-0" fill="none" strokeLinecap="round">
                    <path d="M0 1 Q80 27 160 1" className="stroke-orange-700/50" strokeWidth="2" />
                    <path
                        d="M80 17 V22"
                        stroke="currentColor"
                        strokeWidth="8"
                        className={`xmas-twinkle ${BULB_COLORS[i % BULB_COLORS.length]}`}
                        style={{ animationDelay: `${(i % 3) * 0.9}s` }}
                    />
                </svg>
            ))}
        </div>
    );
}
