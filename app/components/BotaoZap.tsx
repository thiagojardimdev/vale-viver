"use client";

import { useEffect, useState } from "react";
import { whats } from "@/lib/viver";
import { IconeZap } from "./ui";

/** Botão fixo do WhatsApp com anel dourado; depois de alguns segundos mostra um aviso que pode ser fechado. */
export default function BotaoZap() {
  const [visivel, setVisivel] = useState(false);
  const [balao, setBalao] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > window.innerHeight * 0.7);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    const t = window.setTimeout(() => setBalao(true), 7000);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div className={`fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-6 sm:right-6 ${visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      {balao && visivel && (
        <div className="balao relative hidden max-w-[250px] border-l-2 border-ouro bg-linho p-4 pr-9 text-sm shadow-[0_18px_40px_-18px_rgb(16_48_43/0.5)] sm:block">
          <p className="font-title text-lg font-semibold leading-tight text-petroleo">Quer agendar um horário?</p>
          <p className="mt-1 text-tinta-2">A recepção responde pelo WhatsApp.</p>
          <button type="button" onClick={() => setBalao(false)} className="absolute right-2 top-2 grid h-7 w-7 place-items-center text-tinta-2 hover:text-petroleo" aria-label="Fechar aviso">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      )}
      <a
        href={whats()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visivel ? undefined : -1}
        className="anel relative grid h-16 w-16 place-items-center rounded-full bg-zap text-white shadow-[0_14px_30px_-10px_rgb(16_48_43/0.8)] transition hover:scale-105"
        aria-label="Conversar com a clínica pelo WhatsApp"
      >
        <IconeZap className="h-8 w-8" />
      </a>
    </div>
  );
}
