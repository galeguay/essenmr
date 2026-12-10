import { useState } from "react";
import { isChristmasSeason } from "../utils/season";
import XmasGarland from "./navidad/XmasGarland";
import XmasHat from "./navidad/XmasHat";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const navidad = isChristmasSeason();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 text-white bg-orange-600 shadow-xl">
            <div className="container px-4 mx-auto">
                <div className="flex justify-between h-16">

                    {/* Logo / Nombre */}
                    <a href="/" className="flex items-center">
                        <span className="relative ml-2">
                            <img src="https://cgncsclwhqvwxytoibyw.supabase.co/storage/v1/object/public/images/logo_blanco.webp" alt="Logo" className="h-10" />
                            {navidad && <XmasHat className="w-6 h-[18px] -top-[13px] left-[calc(61.3%-11px)] text-white" />}
                        </span>
                    </a>

                    {/* Menú Desktop */}
                    <div className="items-center hidden gap-4 text-base md:py-2 md:flex md:self-end lg:gap-8 lg:text-lg">
                        <a href="/" className="font-medium transition hover:text-orange-200">
                            Inicio
                        </a>
                        <a href="/catalogo" className="font-medium transition hover:text-orange-200">
                            Catálogo
                        </a>
                        <a href="/productos" className="font-medium transition hover:text-orange-200">
                            Productos
                        </a>
                        <a href="/faq" className="font-medium transition hover:text-orange-200">
                            Preguntas frecuentes
                        </a>
                        <a href="/about_me" className="font-medium transition hover:text-orange-200">
                            Sobre mi
                        </a>
                        <a
                            href="https://wa.me/5492235012258"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-1.5 text-base font-semibold text-white transition bg-green-500 rounded-lg shadow hover:bg-green-600"
                        >
                            <i className="bi bi-whatsapp me-1"></i>WhatsApp
                        </a>
                    </div>

                    {/* Botón Hamburguesa (móvil) */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-white md:hidden focus:outline-none"
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                            />
                        </svg>
                    </button>
                </div>

                {/* Menú Móvil */}
                {isOpen && (
                    <div className="pb-4 md:hidden">
                        <div className="flex flex-col gap-4 mt-4">
                            <a href="/" className="px-4 py-2 transition rounded hover:bg-orange-700">
                                Inicio
                            </a>
                            <a href="/catalogo" className="px-4 py-2 transition rounded hover:bg-orange-700">
                                Catálogo
                            </a>
                            <a href="/productos" className="px-4 py-2 transition rounded hover:bg-orange-700">
                                Productos
                            </a>
                            <a href="/faq" className="px-4 py-2 transition rounded hover:bg-orange-700">
                                Preguntas frecuentes
                            </a>
                            <a href="/about_me" className="px-4 py-2 transition rounded hover:bg-orange-700">
                                Sobre mi
                            </a>
                            <a
                                href="https://wa.me/5492235012258"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 font-bold text-center bg-green-500 rounded-lg shadow-md hover:bg-green-600"
                            >
                                WhatsApp
                            </a>
                        </div>
                    </div>
                )}
            </div>
            {navidad && <XmasGarland />}
        </nav>
    );
}