// Gorro de Papá Noel de un solo trazo que se apoya sobre la perilla de la olla del logo.
// Va posicionado sobre la imagen del logo (el contenedor debe ser `relative`).
// Las medidas están pensadas para el logo a h-10 (40 px de alto, 150 px de ancho).
export default function XmasHat({ className = "" }) {
    return (
        <svg
            viewBox="0 0 32 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`absolute pointer-events-none ${className}`}
            aria-hidden="true"
            focusable="false"
        >
            <path d="M6 20 H24" strokeWidth="4.5" />
            <path d="M8.5 20 C8.5 10 14 4.5 21.5 6 L26.5 12.5" strokeWidth="3.2" />
            <circle cx="27.5" cy="15.5" r="2.4" strokeWidth="3" />
        </svg>
    );
}
