"use client";

import { useId, useState, type CSSProperties } from "react";
import { ESPECIALIDADES, whats } from "@/lib/viver";
import { Rotulo, Seta, Titulo } from "./ui";

/** Índice editorial: cada área é uma linha numerada que se abre com o que é atendido e quem atende. */
export default function Especialidades() {
  const [aberta, setAberta] = useState(0);
  const base = useId();

  return (
    <section id="especialidades" className="bg-linho py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <Rotulo>Especialidades</Rotulo>
            <Titulo linhas={["Seis áreas.", "*Um* só cuidado."]} className="text-[2.6rem] leading-[1.02] text-petroleo sm:text-6xl" />
          </div>
          <p className="reveal max-w-xl text-tinta-2 lg:justify-self-end" data-reveal>
            Cada profissional cuida da sua parte e conversa com os outros quando o seu caso pede. Toque numa área para ver o que é atendido.
          </p>
        </div>

        <ul className="mt-14 border-t border-petroleo/20">
          {ESPECIALIDADES.map((e, i) => {
            const on = aberta === i;
            const id = `${base}-${i}`;
            return (
              <li key={e.id} className={`indice-linha reveal border-b border-petroleo/20 ${on ? "ativa" : ""}`} data-reveal style={{ "--i": i * 0.5 } as CSSProperties}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={id}
                    onClick={() => setAberta(on ? -1 : i)}
                    className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-6 text-left sm:grid-cols-[4.5rem_1fr_1fr_auto] sm:gap-6 sm:py-8"
                  >
                    <span className="font-title text-xl italic text-ouro-e">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`font-title text-[1.9rem] font-medium leading-none transition-[letter-spacing,color] duration-500 sm:text-5xl ${on ? "text-ouro-e" : "text-petroleo group-hover:tracking-[0.01em]"}`}>{e.nome}</span>
                    <span className="hidden text-sm uppercase tracking-[0.18em] text-tinta-2 sm:block">{e.resumo}</span>
                    <span className={`grid h-10 w-10 place-items-center rounded-full border transition duration-500 ${on ? "rotate-45 border-ouro-e bg-ouro-e text-linho" : "border-petroleo/25 text-petroleo"}`} aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div id={id} role="region" aria-label={e.nome} className={`sanfona ${on ? "aberta" : ""}`}>
                  <div>
                    <div className="grid gap-8 pb-10 sm:grid-cols-[4.5rem_1fr_1fr] sm:gap-6">
                      <span className="hidden sm:block" />
                      <div>
                        <p className="text-sm uppercase tracking-[0.18em] text-tinta-2 sm:hidden">{e.resumo}</p>
                        <p className="mt-2 max-w-md text-lg text-tinta sm:mt-0">{e.texto}</p>
                        <p className="mt-5 text-sm uppercase tracking-[0.16em] text-ouro-e">Com {e.quem}</p>
                      </div>
                      <div>
                        <ul className="space-y-2">
                          {e.itens.map((it) => (
                            <li key={it} className="flex items-baseline gap-3 text-tinta-2">
                              <span className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rotate-45 bg-ouro" aria-hidden="true" />
                              {it}
                            </li>
                          ))}
                        </ul>
                        <a
                          href={whats(`Olá! Vim pelo site e gostaria de agendar ${e.nome.toLowerCase()} na Vale Viver.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center gap-2 border-b border-petroleo/40 pb-1 text-[0.8rem] font-medium uppercase tracking-[0.18em] text-petroleo transition hover:border-ouro-e hover:text-ouro-e"
                        >
                          Agendar {e.nome.split(" ")[0].toLowerCase()} <Seta className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
