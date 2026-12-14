"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { CLINICA, NAV, whats } from "@/lib/viver";
import { Logo } from "./ui";

const ROMANOS = ["I", "II", "III", "IV", "V"];

/** Cabeçalho: transparente sobre o topo escuro, linho depois da rolagem; no celular, menu em folha que desce. */
export default function Topo() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 60);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const claro = !rolou || aberto;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${claro ? (aberto ? "bg-petroleo" : "bg-transparent") : "bg-linho/97 shadow-[0_1px_0_rgb(19_42_38/0.1)]"}`}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-linho focus:px-4 focus:py-2 focus:text-petroleo">
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#inicio" onClick={() => setAberto(false)}>
          <Logo claro={claro} topo />
          <span className="sr-only">, início</span>
        </a>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={`whitespace-nowrap text-[0.8rem] font-medium uppercase tracking-[0.18em] transition hover:text-ouro ${claro ? "text-linho/85" : "text-tinta"}`}>
                  {n.rot}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whats()}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-11 items-center rounded-[2px] px-3.5 text-[0.75rem] font-medium uppercase tracking-[0.14em] transition sm:px-5 sm:tracking-[0.18em] ${claro ? "bg-ouro text-petroleo hover:bg-ouro-claro" : "bg-petroleo text-linho hover:bg-musgo"}`}
          >
            Agendar
          </a>
          <button
            type="button"
            onClick={() => setAberto((a) => !a)}
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className={`grid h-11 w-11 place-items-center xl:hidden ${claro ? "text-linho" : "text-petroleo"}`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {aberto ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M3 8h18M7 16h14" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="menu-celular" className={`folha fixed inset-x-0 bottom-0 top-[72px] bg-petroleo xl:hidden ${aberto ? "aberta" : "pointer-events-none"}`} aria-hidden={!aberto} inert={!aberto}>
        <nav aria-label="Menu do celular" className="flex h-full flex-col justify-between px-6 pb-10 pt-6">
          <ul className="divide-y divide-linho/10 border-y border-linho/10">
            {NAV.map((n, i) => (
              <li key={n.href} className="menu-link" style={{ "--i": i } as CSSProperties}>
                <a href={n.href} onClick={() => setAberto(false)} className="flex items-baseline gap-5 py-5 text-linho">
                  <span className="w-8 font-title text-lg italic text-ouro">{ROMANOS[i]}</span>
                  <span className="font-title text-[2rem] leading-none">{n.rot}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-link text-sm text-linho/70" style={{ "--i": NAV.length } as CSSProperties}>
            <p>{CLINICA.endereco.rua}, Centro</p>
            <p>Vale do Jequitinhonha · MG</p>
            <p className="mt-2 text-ouro">{CLINICA.whatsappVisivel}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
