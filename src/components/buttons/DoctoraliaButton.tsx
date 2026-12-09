'use client';

import React from "react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useGoogleAdsConversion } from "@/hooks/useGoogleAdsConversion";

/** Perfil de Doctoralia donde el paciente reserva la cita online. */
const DOCTORALIA_URL =
  "https://www.doctoralia.co/perfil/sandra-liliana-rodriguez-ariza";

interface DoctoraliaButtonProps {
  text?: string;
  componentName?: string;
  /** 'lg' (default) = botón grande; 'sm' = píldora compacta. Igual que WhatsAppButtonCTA. */
  size?: "lg" | "sm";
  /**
   * 'solid' (default) = relleno verde (secondary).
   * 'light' = fondo blanco + texto verde y hover que llena con ese color.
   * Pensado para heroes con fondo oscuro.
   */
  variant?: "solid" | "light";
}

const DoctoraliaButton: React.FC<DoctoraliaButtonProps> = ({
  text = "Reservar cita online",
  componentName = "unknown",
  size = "lg",
  variant = "solid",
}) => {
  const { trackEvent } = useAnalytics();
  const { reportConversion } = useGoogleAdsConversion();

  const handleClick = () => {
    trackEvent("reservar_doctoralia", {
      source: "doctoralia_cta",
      component_name: componentName,
    });
    // Report the conversion without a URL: the <a target="_blank"> opens the
    // booking page on its own, so passing a URL would double-navigate.
    reportConversion(undefined, `doctoralia_${componentName}`);
  };

  const sizeClasses =
    size === "sm"
      ? "px-8 py-4 text-sm"
      : "w-full md:w-[400px] py-5 md:px-12 md:py-4 text-lg md:text-2xl";

  const colorClasses =
    variant === "light"
      ? "bg-white text-secondary hover:bg-secondary hover:text-white"
      : "bg-secondary text-white hover:bg-primaryDark";

  const buttonClasses = `
    inline-flex items-center justify-center text-center uppercase rounded-full font-semibold transition tracking-widest
    ${sizeClasses}
    ${colorClasses}
  `;

  return (
    <a
      href={DOCTORALIA_URL}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className={buttonClasses}
      onClick={handleClick}
    >
      {text}
    </a>
  );
};

export default DoctoraliaButton;
