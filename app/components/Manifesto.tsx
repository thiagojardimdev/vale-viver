"use client";

import { useRef, type CSSProperties } from "react";
import { useProgresso } from "./useProgresso";

const FRASE = "Cuidar bem é juntar, no mesmo lugar, quem entende de cada parte de você.";
const DESTAQUE = new Set(["juntar,", "você."]);

const PILARES = [
  { t: "Corpo", d: "Dor, movimento, articulações, pele e audição cuidados por quem entende de cada um." },
  { t: "Mente", d: "Acolhimento e escuta em cada atendimento, porque bem-estar também é sentir-se ouvido." },
  { t: "Qualidade de vida", d: "Alimentação, autoestima e autonomia para viver bem o dia a dia." },
];

/** A frase acende do momento em que entra na tela até o meio dela passar de 45% da altura. */
const progressoFrase = (r: DOMRect, vh: number) => (vh * 0.85 - r.top) / (vh * 0.4 + r.height / 2);

/** A frase de apresentação da clínica acende palavra por palavra conforme a página rola. */
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const palavras = FRASE.split(" ");

  useProgresso(ref, progressoFrase);

  return (
    <section id="manifesto" className="bg-linho py-24 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="rotulo reveal text-ouro-e" data-reveal>
          Por que a Vale Viver existe
        </h2>
        <p ref={ref} className="manifesto mt-8 font-title text-[2.3rem] font-medium leading-[1.12] text-petroleo sm:text-6xl lg:text-[4.6rem]" style={{ "--p": 0, "--n": palavras.length } as CSSProperties}>
          {palavras.map((p, i) => (
            <span key={i}>
              <span className={`w ${DESTAQUE.has(p) ? "italic text-ouro-e" : ""}`} style={{ "--w": i } as CSSProperties}>
                {p}
              </span>
              {i < palavras.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
        <p className="reveal mt-8 text-sm uppercase tracking-[0.2em] text-tinta-2" data-reveal>
          Manifesto da clínica (texto de exemplo)
        </p>

        <ul className="mt-20 grid gap-px overflow-hidden border-y border-petroleo/15 sm:grid-cols-3">
          {PILARES.map((p, i) => (
            <li key={p.t} className="reveal border-t border-petroleo/15 py-8 first:border-t-0 sm:border-t-0 sm:px-8 sm:first:pl-0 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-petroleo/15" data-reveal style={{ "--i": i } as CSSProperties}>
              <span className="font-title text-lg italic text-ouro-e">0{i + 1}</span>
              <h3 className="mt-2 font-title text-3xl font-semibold text-petroleo">{p.t}</h3>
              <p className="mt-3 text-tinta-2">{p.d}</p>
            </li>
          ))}
        </ul>
        <p className="reveal mt-6 text-center font-title text-xl italic text-tinta-2" data-reveal>
          “Corpo, mente e rotina, cuidados em conjunto.”
        </p>
      </div>
    </section>
  );
}
