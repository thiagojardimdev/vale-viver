import type { CSSProperties } from "react";
import { EQUIPE } from "@/lib/viver";
import { Rotulo, Titulo } from "./ui";

function iniciais(nome: string) {
  const partes = nome.replace(/^Dra?\.\s*/, "").split(" ");
  return partes.length > 1 ? partes[0][0] + partes[partes.length - 1][0] : partes[0].slice(0, 2);
}

/** Moldura em arco no lugar da foto, até a clínica mandar os retratos. */
function Arco({ nome, i }: { nome: string; i: number }) {
  return (
    <div className="arco relative aspect-[4/5] overflow-hidden bg-petroleo">
      <div className="arco-dentro absolute inset-0">
        <svg viewBox="0 0 200 250" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {Array.from({ length: 7 }, (_, k) => (
            <path
              key={k}
              d={`M-10 ${150 + k * 16} Q 100 ${210 + k * 12 - (i % 3) * 10} 210 ${140 + k * 18}`}
              fill="none"
              stroke="#c3a065"
              strokeOpacity={0.12 + k * 0.05}
            />
          ))}
        </svg>
        <span className="absolute inset-0 grid place-items-center pb-10 font-title text-7xl italic text-ouro/90">{iniciais(nome)}</span>
      </div>
      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap border border-ouro/40 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-ouro-claro">
        Foto em breve
      </span>
    </div>
  );
}

export default function Equipe() {
  return (
    <section id="equipe" className="bg-salvia py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Rotulo>Conheça nossos profissionais</Rotulo>
            <Titulo linhas={["Quem cuida", "de *você.*"]} className="text-[2.6rem] leading-[1.02] text-petroleo sm:text-6xl" />
          </div>
          <p className="reveal self-start text-[0.8rem] font-medium uppercase tracking-[0.18em] text-tinta-2 lg:self-end" data-reveal>
            Profissionais fictícios
          </p>
        </div>

        <ul className="trilho -mx-4 mt-14 flex scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14 lg:overflow-visible lg:px-0">
          {EQUIPE.map((p, i) => (
            <li key={p.nome} className="arco-card reveal w-[72%] shrink-0 sm:w-[44%] lg:w-auto" data-reveal style={{ "--i": i % 3 } as CSSProperties}>
              <Arco nome={p.nome} i={i} />
              <p className="mt-5 text-[0.75rem] uppercase tracking-[0.2em] text-ouro-e">{p.funcao}</p>
              <h3 className="mt-1 font-title text-[1.9rem] font-semibold leading-tight text-petroleo">{p.nome}</h3>
              <p className="mt-1 text-tinta-2">{p.detalhe}</p>
              <p className="mt-2 text-sm text-tinta-2/80">{p.registro ?? (p.area === "fisio" ? "Equipe fictícia" : "Profissional fictício")}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-tinta-2 lg:hidden" aria-hidden="true">Arraste para o lado →</p>
      </div>
    </section>
  );
}
