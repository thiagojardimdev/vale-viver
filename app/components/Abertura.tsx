import type { CSSProperties } from "react";
import { CLINICA, ESPECIALIDADES, whats } from "@/lib/viver";
import { Botao, IconeZap, Monograma, Seta, Titulo } from "./ui";

const LINHAS = 10;

/** Curva de nível em forma de vale: alta nas bordas, funda no centro, com uma ondulação leve. */
function curva(k: number) {
  const borda = 90 + k * 26;
  const fundo = 330 + k * 22;
  const pts: string[] = [];
  for (let x = -20; x <= 1220; x += 20) {
    const u = Math.max(0, 1 - Math.abs(x - 600) / 620);
    const f = Math.pow(Math.sin((u * Math.PI) / 2), 2.4);
    const y = borda + (fundo - borda) * f + 7 * Math.sin(x / 83 + k * 1.7) * (1 - f * 0.6);
    pts.push(`${x} ${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

const CURVAS = Array.from({ length: LINHAS }, (_, k) => curva(k));
const FRENTE = `${CURVAS[LINHAS - 1]} L1220 760 L-20 760 Z`;

function Relevo() {
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="halo" cx="600" cy="500" r="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c3a065" stopOpacity="0.28" />
          <stop offset="1" stopColor="#c3a065" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fio" x1="0" x2="1">
          <stop offset="0" stopColor="#c3a065" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#e2c992" stopOpacity="0.9" />
          <stop offset="1" stopColor="#c3a065" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <circle cx="600" cy="500" r="420" fill="url(#halo)" />
      <g stroke="#c3a065" strokeOpacity="0.14" strokeWidth="1">
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i / 36) * Math.PI * 2;
          return <line key={i} x1={600 + Math.cos(a) * 110} y1={500 + Math.sin(a) * 110} x2={600 + Math.cos(a) * 560} y2={500 + Math.sin(a) * 560} />;
        })}
      </g>
      <g className="sol">
        <circle cx="600" cy="500" r="80" fill="none" stroke="#e2c992" strokeWidth="1.4" />
        <circle cx="600" cy="500" r="64" fill="#c3a065" fillOpacity="0.16" />
      </g>
      <g fill="none" stroke="url(#fio)" strokeWidth="1.3">
        {CURVAS.map((d, k) => (
          <path key={k} d={d} pathLength={1} className="curva" style={{ "--c": k, strokeOpacity: 0.35 + (k / LINHAS) * 0.65 } as CSSProperties} />
        ))}
      </g>
      <path d={FRENTE} fill="#10302b" />
      <path d={CURVAS[LINHAS - 1]} fill="none" stroke="#e2c992" strokeWidth="1.8" pathLength={1} className="curva" style={{ "--c": LINHAS } as CSSProperties} />
    </svg>
  );
}

export default function Abertura() {
  return (
    <section id="inicio" className="ja relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-petroleo text-linho">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[58%] sm:h-[78%] lg:left-[22%] lg:h-full lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]">
        <Relevo />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgb(23_63_56/0.9),transparent_60%)]" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-10 pt-28 sm:px-6 sm:pt-36">
        <div className="max-w-3xl">
          <p className="rotulo reveal text-ouro" style={{ "--i": 0 } as CSSProperties}>
            Clínica fictícia · site de demonstração
          </p>
          <Titulo
            as="h1"
            claro
            linhas={["Saúde que olha", "para você por", "*inteiro.*"]}
            className="mt-6 text-[2.9rem] leading-[1.02] sm:text-7xl lg:text-[5.6rem]"
          />
          <p className="reveal desliza mt-7 max-w-xl text-lg text-linho/80" style={{ "--i": 2 } as CSSProperties}>
            {CLINICA.bio} Fisioterapia, medicina e bem-estar no mesmo endereço, conversando entre si.
          </p>
          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--i": 3 } as CSSProperties}>
            <Botao href="#roda">
              Fazer a Roda Viver <Seta className="h-4 w-4 transition group-hover:translate-x-1" />
            </Botao>
            <Botao href={whats()} tipo="contorno" externo>
              <IconeZap className="h-4 w-4 text-ouro" /> Agendar pelo WhatsApp
            </Botao>
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between gap-6 pt-16">
          <ul className="reveal hidden max-w-3xl flex-wrap items-center gap-x-4 gap-y-1 text-[0.78rem] uppercase tracking-[0.2em] text-linho/70 md:flex" style={{ "--i": 5 } as CSSProperties}>
            {ESPECIALIDADES.map((e, i) => (
              <li key={e.id} className="flex items-center gap-4">
                {i > 0 && <span className="h-1 w-1 rotate-45 bg-ouro" aria-hidden="true" />}
                {e.nome}
              </li>
            ))}
          </ul>
          <a href="#manifesto" className="reveal respira ml-auto flex flex-col items-center gap-2 text-[0.7rem] uppercase tracking-[0.24em] text-ouro" style={{ "--i": 6 } as CSSProperties}>
            <Monograma className="h-7 w-7" />
            Descer
          </a>
        </div>
      </div>
    </section>
  );
}
