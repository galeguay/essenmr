// Franja de saludo navideño al principio del Home: un pesebre de un solo trazo (establo, estrella,
// María, José y el niño en el pesebre) junto a "¡Felices fiestas!", con las píldoras decorativas
// del sitio a los costados. La guirnalda del NavBar cuelga sobre su parte de arriba (de ahí el pt).
function Pesebre({ className = "" }) {
    return (
        <svg
            viewBox="0 -28 130 124"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            {/* Estrella */}
            <path d="M65 -23 L67.7 -15.7 L75.5 -15.4 L69.4 -10.6 L71.5 -3.1 L65 -7.4 L58.5 -3.1 L60.6 -10.6 L54.5 -15.4 L62.3 -15.7 Z" strokeWidth="4" />
            {/* Establo: techo, postes y suelo */}
            <path d="M5 44 L65 6 L125 44 M13 39 V92 M117 39 V92 M3 92 H127" />
            {/* María */}
            <circle cx="35" cy="58" r="6" />
            <path d="M25 92 C25 76 29 68 35 68 C41 68 45 76 45 92" />
            {/* José, más alto */}
            <circle cx="95" cy="52" r="6" />
            <path d="M84 92 C84 72 89 62 95 62 C101 62 106 72 106 92" />
            {/* Pesebre (cuna) con el niño envuelto */}
            <path d="M54 92 L58 84 M76 92 L72 84 M52 80 Q65 90 78 80" />
            <circle cx="59" cy="76" r="3.5" />
            <path d="M64 78 H72" />
        </svg>
    );
}

export default function XmasGreeting() {
    return (
        <section className="flex items-center justify-center gap-4 px-6 pt-8 pb-4 md:gap-8 md:pt-9 md:pb-5 bg-orange-50">
            <span className="hidden md:flex items-center gap-2 lg:gap-3" aria-hidden="true">
                <span className="w-16 lg:w-32 h-2 rounded-full bg-orange-100"></span>
                <span className="w-8 lg:w-14 h-2 rounded-full bg-orange-200"></span>
            </span>
            <Pesebre className="h-20 md:h-24 w-auto shrink-0 text-orange-500" />
            <p className="text-2xl md:text-4xl font-bold leading-tight text-orange-800">¡Felices fiestas!</p>
            <span className="hidden md:flex items-center gap-2 lg:gap-3" aria-hidden="true">
                <span className="w-8 lg:w-14 h-2 rounded-full bg-orange-200"></span>
                <span className="w-16 lg:w-32 h-2 rounded-full bg-orange-100"></span>
            </span>
        </section>
    );
}
