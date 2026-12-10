// Gorro de Papá Noel de un solo trazo que reemplaza a la tapa de la olla del logo.
// Va encima de la imagen del logo (el contenedor debe ser `relative` y medir lo mismo que la imagen).
// El viewBox usa las coordenadas en píxeles de logo_blanco.webp (1057 × 282): primero un rectángulo
// del color de la barra tapa la tapa original (x 486–809, y 10–111) y después se dibuja el gorro,
// con el ala en el lugar de la base de la tapa. Se posiciona en % para acompañar el tamaño del logo.
const VIEW = { x: 470, y: -84, w: 400, h: 208 };
const LOGO = { w: 1057, h: 282 };

export default function XmasHat({ className = "" }) {
    return (
        <svg
            viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`absolute pointer-events-none ${className}`}
            style={{
                left: `${(VIEW.x / LOGO.w) * 100}%`,
                top: `${(VIEW.y / LOGO.h) * 100}%`,
                width: `${(VIEW.w / LOGO.w) * 100}%`,
                height: `${(VIEW.h / LOGO.h) * 100}%`,
            }}
            aria-hidden="true"
            focusable="false"
        >
            <rect x="474" y="0" width="348" height="124" className="fill-orange-600" stroke="none" />
            <path d="M496 97 H799" strokeWidth="28" />
            <path d="M522 84 C540 0 600 -68 680 -66 C740 -64 790 -20 812 18" />
            <path d="M774 84 C764 40 736 6 708 -4 C742 2 776 16 800 32" />
            <circle cx="822" cy="34" r="20" strokeWidth="20" />
        </svg>
    );
}
