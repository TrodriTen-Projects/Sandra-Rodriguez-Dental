'use client'
import { useEffect, useState } from "react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useGoogleAdsConversion } from "@/hooks/useGoogleAdsConversion";
import { whatsAppUrl, WHATSAPP_DEFAULT_MESSAGE } from "@/content";

/** Perfil de Doctoralia donde el paciente reserva la cita online. */
const DOCTORALIA_URL =
  "https://www.doctoralia.co/perfil/sandra-liliana-rodriguez-ariza";

const WhatsAppGlyph = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 448 512"
    className={`fill-current ${className ?? ""}`}
    aria-hidden="true"
  >
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
  </svg>
);

const CalendarGlyph = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={`fill-current ${className ?? ""}`}
    aria-hidden="true"
  >
    <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1Zm12 7H5v10h14V9Zm-9 2v2H8v-2h2Zm3 0v2h-2v-2h2Zm3 0v2h-2v-2h2Z" />
  </svg>
);

const ChatGlyph = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={`fill-current ${className ?? ""}`}
    aria-hidden="true"
  >
    <path d="M12 3C6.98 3 3 6.58 3 11c0 2.02.86 3.86 2.28 5.25-.1 1.1-.5 2.3-1.1 3.2-.2.3.03.69.38.64 1.6-.22 3-.75 4.02-1.46 1.05.3 2.2.46 3.42.46 5.02 0 9-3.58 9-8s-3.98-8-9-8Zm-4 9.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z" />
  </svg>
);

const CloseGlyph = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { trackEvent } = useAnalytics();
  const { reportConversion } = useGoogleAdsConversion();

  const waHref = whatsAppUrl(WHATSAPP_DEFAULT_MESSAGE);

  // Cerrar el menú con la tecla Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();

    trackEvent("contact_whatsapp", {
      source: "omnibutton",
      component_name: "float_button",
    });

    // Reportamos la conversión sin URL para no navegar dos veces.
    reportConversion(undefined, "omnibutton");

    window.open(waHref, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  const handleDoctoraliaClick = () => {
    trackEvent("reservar_doctoralia", {
      source: "doctoralia_cta",
      component_name: "float_button",
    });
    // Sin URL: el <a target="_blank"> abre la página de reserva por su cuenta.
    reportConversion(undefined, "doctoralia_float_button");
    setIsOpen(false);
  };

  const optionBase =
    "flex items-center gap-3 rounded-full text-white shadow-lg pl-5 pr-3 py-2.5 whitespace-nowrap transition-all duration-300 ease-out";
  const optionVisibility = isOpen
    ? "opacity-100 translate-y-0 pointer-events-auto"
    : "opacity-0 translate-y-3 pointer-events-none";

  return (
    <>
      {/* Fondo semitransparente: cierra el menú al tocar fuera. */}
      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      <div
        className="fixed z-50 flex flex-col items-end gap-3"
        style={{ right: "1rem", bottom: "1.5rem" }}
      >
        {/* Opción: reservar en Doctoralia */}
        <a
          href={DOCTORALIA_URL}
          target="_blank"
          rel="nofollow noopener noreferrer"
          title="Reservar cita online en Doctoralia"
          onClick={handleDoctoraliaClick}
          tabIndex={isOpen ? 0 : -1}
          aria-hidden={!isOpen}
          style={{ transitionDelay: isOpen ? "80ms" : "0ms" }}
          className={`${optionBase} bg-secondary hover:bg-primaryDark ${optionVisibility}`}
        >
          <span className="text-sm font-medium">Reservar cita online</span>
          <span className="flex items-center justify-center rounded-full bg-white/20 w-8 h-8 shrink-0">
            <CalendarGlyph className="w-4 h-4" />
          </span>
        </a>

        {/* Opción: contacto por WhatsApp */}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Contáctanos por WhatsApp"
          onClick={handleWhatsAppClick}
          tabIndex={isOpen ? 0 : -1}
          aria-hidden={!isOpen}
          style={{ transitionDelay: isOpen ? "40ms" : "0ms" }}
          className={`${optionBase} bg-primary hover:bg-green-600 ${optionVisibility}`}
        >
          <span className="text-sm font-medium">Información por WhatsApp</span>
          <span className="flex items-center justify-center rounded-full bg-white/20 w-8 h-8 shrink-0">
            <WhatsAppGlyph className="w-4 h-4" />
          </span>
        </a>

        {/* Botón principal: abre / cierra las opciones */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label={
            isOpen ? "Cerrar opciones de contacto" : "Agenda o contáctanos"
          }
          className={`relative flex items-center justify-center rounded-full text-white shadow-lg w-14 h-14 transition-colors duration-300 ${
            isOpen ? "bg-primaryDark" : "bg-primary hover:bg-primaryDark"
          }`}
        >
          {!isOpen && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-primary opacity-40 animate-ping"
            />
          )}
          {isOpen ? (
            <CloseGlyph className="w-6 h-6 relative" />
          ) : (
            <ChatGlyph className="w-7 h-7 relative" />
          )}
        </button>
      </div>
    </>
  );
};
