"use client";

import { useRef, type CSSProperties } from "react";
import { LINHA_DO_TEMPO } from "@/lib/viver";
import { Rotulo, Titulo } from "./ui";
import { useProgresso } from "./useProgresso";

const progressoTempo = (r: DOMRect, vh: number) => (vh * 0.8 - r.top) / (r.height + vh * 0.25);

/** Linha do tempo real da clínica (posts de jul–out/2026); o fio dourado se traça com a rolagem. */
export default function Historia() {
  const ref = useRef<HTMLOListElement>(null);

  useProgresso(ref, progressoTempo);

  return (
    <section id="historia" className="bg-linho py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <Rotulo>A clínica</Rotulo>
          <Titulo linhas={["Nova, e já", "*cheia de gente* boa."]} className="text-[2.6rem] leading-[1.02] text-petroleo sm:text-6xl" />
          <p className="reveal mt-6 text-tinta-2" data-reveal>
            Uma história de exemplo: a Vale Viver cresceu aos poucos, sempre com a mesma ideia de juntar no mesmo lugar quem cuida de cada parte de você.
          </p>
        </div>

        <ol ref={ref} className="relative mt-16 grid gap-10 pl-8 md:grid-cols-5 md:gap-6 md:pl-0 md:pt-10" style={{ "--p": 1 } as CSSProperties}>
          <span className="absolute bottom-2 left-[5px] top-2 w-px bg-petroleo/15 md:bottom-auto md:left-0 md:right-0 md:top-[3px] md:h-px md:w-auto" aria-hidden="true" />
          <span className="tempo-fio absolute bottom-2 left-[5px] top-2 w-px bg-ouro md:bottom-auto md:left-0 md:right-0 md:top-[3px] md:h-px md:w-auto" aria-hidden="true" />
          {LINHA_DO_TEMPO.map((m, i) => (
            <li key={m.quando} className="reveal relative" data-reveal style={{ "--i": i } as CSSProperties}>
              <span className="marco-ponto absolute -left-8 top-1.5 h-[11px] w-[11px] rotate-45 border border-ouro-e bg-linho md:-top-[42px] md:left-0" aria-hidden="true" />
              <p className="text-[0.75rem] uppercase tracking-[0.2em] text-ouro-e">{m.quando}</p>
              <h3 className="mt-2 font-title text-2xl font-semibold leading-tight text-petroleo">{m.titulo}</h3>
              <p className="mt-2 text-[0.95rem] text-tinta-2">{m.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
