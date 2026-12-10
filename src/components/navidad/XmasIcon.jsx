// Siluetas navideñas de un solo trazo, en la línea del logo: grosor fijo, puntas y uniones
// redondeadas, sin rellenos. Toman el color de `currentColor` (usar text-* de Tailwind).
// Con `draw`, se dibujan trazo a trazo cuando el <Reveal> que las contiene se hace visible
// (pathLength=1 en cada trazo es lo que permite animarlo; sin `draw` no cambia nada).
const SHAPES = {
    star: [
        <path key="a" pathLength={1} d="M50 10 L61 37 L90 38 L67 56 L75 86 L50 69 L25 86 L33 56 L10 38 L39 37 Z" />,
    ],
    tree: [
        <path key="a" pathLength={1} d="M50 10 L30 36 H42 L24 60 H40 L20 84 H80 L60 60 H76 L58 36 H70 Z" />,
        <path key="b" pathLength={1} d="M50 84 V94" />,
    ],
    bauble: [
        <circle key="a" pathLength={1} cx="50" cy="60" r="28" />,
        <path key="b" pathLength={1} d="M42 32 V24 H58 V32 M46 16 A4 4 0 1 1 54 16 M24 56 Q50 70 76 56" />,
    ],
    gift: [
        <rect key="a" pathLength={1} x="20" y="44" width="60" height="42" rx="5" />,
        <rect key="b" pathLength={1} x="14" y="32" width="72" height="12" rx="5" />,
        <path key="c" pathLength={1} d="M50 32 V86 M50 32 C42 14 28 18 34 27 C38 32 50 32 50 32 C50 32 62 32 66 27 C72 18 58 14 50 32" />,
    ],
    bell: [
        <path key="a" pathLength={1} d="M28 70 V50 A22 22 0 0 1 72 50 V70 M18 72 H82 M50 28 V20" />,
        <circle key="b" pathLength={1} cx="50" cy="84" r="6" />,
    ],
};

export default function XmasIcon({ name = "star", strokeWidth = 6, draw = false, className = "" }) {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${draw ? "xmas-draw" : ""} ${className}`}
            aria-hidden="true"
            focusable="false"
        >
            {SHAPES[name]}
        </svg>
    );
}
