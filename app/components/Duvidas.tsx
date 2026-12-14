"use client";

import { useId, useState } from "react";
import { DUVIDAS, whats } from "@/lib/viver";
import { Botao, IconeZap, Rotulo, Titulo } from "./ui";

export default function Duvidas() {
  const [aberta, setAberta] = useState(0);
  const base = useId();

  return (
    <section id="duvidas" className="bg-linho-2 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Rotulo>Dúvidas</Rotulo>
          <Titulo linhas={["Antes de", "*marcar.*"]} className="text-[2.6rem] leading-[1.02] text-petroleo sm:text-6xl" />
          <p className="reveal mt-6 max-w-sm text-tinta-2" data-reveal>
            Não achou a sua pergunta? A recepção responde pelo WhatsApp.
          </p>
          <div className="reveal mt-7" data-reveal>
            <Botao href={whats("Olá! Tenho uma dúvida sobre os atendimentos da Vale Viver.")} tipo="contorno-escuro" externo>
              <IconeZap className="h-4 w-4 text-zap" /> Tirar uma dúvida
            </Botao>
          </div>
        </div>

        <ul className="border-t border-petroleo/20">
          {DUVIDAS.map((d, i) => {
            const on = aberta === i;
            const id = `${base}-${i}`;
            return (
              <li key={d.p} className="border-b border-petroleo/20">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={id}
                    onClick={() => setAberta(on ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-title text-2xl font-medium text-petroleo sm:text-[1.7rem]"
                  >
                    <span>{d.p}</span>
                    <span className={`relative h-4 w-4 shrink-0 transition duration-500 ${on ? "rotate-180" : ""}`} aria-hidden="true">
                      <span className="absolute left-0 top-1/2 h-px w-4 bg-ouro-e" />
                      <span className={`absolute left-1/2 top-0 h-4 w-px bg-ouro-e transition duration-500 ${on ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div id={id} role="region" aria-label={d.p} className={`sanfona ${on ? "aberta" : ""}`}>
                  <div>
                    <p className="max-w-2xl pb-7 text-tinta-2">{d.r}</p>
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
