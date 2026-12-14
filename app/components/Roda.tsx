"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { DIMENSOES, EQUIPE, ESPECIALIDADES, NIVEIS, whats, type Area } from "@/lib/viver";
import { IconeZap, Seta, Titulo } from "./ui";

const C = 200;
const R = 150;
const N = DIMENSOES.length;
const angulo = (i: number) => ((-90 + (360 / N) * i) * Math.PI) / 180;
const ponto = (i: number, r: number) => [C + Math.cos(angulo(i)) * r, C + Math.sin(angulo(i)) * r] as const;
const raio = (nivel: number | null) => (nivel ? (nivel / 5) * R : R * 0.08);
const forma = (raios: number[]) => raios.map((r, i) => ponto(i, r).map((v) => v.toFixed(1)).join(",")).join(" ");

/** Polígono que desliza de uma forma para a outra (o `d` animado por CSS não funciona no Safari). */
function useRaiosAnimados(alvo: number[]) {
  const [raios, setRaios] = useState(alvo);
  const atual = useRef(alvo);
  useEffect(() => {
    const de = atual.current;
    const duracao = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 650;
    const inicio = performance.now();
    let quadro = 0;
    const passo = (t: number) => {
      const k = Math.min(1, (t - inicio) / duracao);
      const e = 1 - Math.pow(1 - k, 4);
      const novo = de.map((r, i) => r + (alvo[i] - r) * e);
      atual.current = novo;
      setRaios(novo);
      if (k < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [alvo]);
  return raios;
}

function Roda({ niveis, ativa, escolher }: { niveis: (number | null)[]; ativa: number; escolher: (d: number, n: number) => void }) {
  const chave = niveis.map(raio).join("|");
  const alvo = useMemo(() => chave.split("|").map(Number), [chave]);
  const raios = useRaiosAnimados(alvo);

  return (
    <svg viewBox="-125 -38 650 476" className="mx-auto w-full max-w-[560px]" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <polygon key={n} points={forma(Array(N).fill((n / 5) * R))} fill="none" stroke="#c3a065" strokeOpacity={n === 5 ? 0.55 : 0.2} strokeWidth="1" />
      ))}
      {DIMENSOES.map((_, i) => {
        const [x, y] = ponto(i, R);
        return <line key={i} x1={C} y1={C} x2={x} y2={y} stroke="#c3a065" strokeOpacity={i === ativa ? 0.8 : 0.2} strokeWidth="1" />;
      })}
      <polygon points={forma(raios)} fill="#c3a065" fillOpacity="0.2" stroke="#e2c992" strokeWidth="1.6" strokeLinejoin="round" />
      {raios.map((r, i) => {
        const [x, y] = ponto(i, r);
        return <circle key={i} cx={x} cy={y} r={i === ativa ? 6 : 4} fill={niveis[i] ? "#e2c992" : "#10302b"} stroke="#e2c992" strokeWidth="1.4" />;
      })}
      {DIMENSOES.map((d, i) =>
        [1, 2, 3, 4, 5].map((n) => {
          const [x, y] = ponto(i, (n / 5) * R);
          return <circle key={`${d.id}-${n}`} cx={x} cy={y} r="13" fill="transparent" className="cursor-pointer" onClick={() => escolher(i, n)} />;
        }),
      )}
      {DIMENSOES.map((d, i) => {
        const [x, y] = ponto(i, R + 30);
        const ancora = Math.abs(x - C) < 5 ? "middle" : x > C ? "start" : "end";
        return (
          <text key={d.id} x={x} y={y + 6} textAnchor={ancora} className="font-sans uppercase" fontSize="18" letterSpacing="2" fill={i === ativa ? "#e2c992" : "#f5f0e6"} fillOpacity={i === ativa ? 1 : 0.7}>
            {d.nome}
          </text>
        );
      })}
    </svg>
  );
}

function nomeArea(a: Area) {
  return ESPECIALIDADES.find((e) => e.id === a)?.nome ?? a;
}

export default function RodaViver() {
  const [niveis, setNiveis] = useState<(number | null)[]>(() => Array(N).fill(null));
  const [ativa, setAtiva] = useState(0);
  const avanco = useRef(0);
  const completa = niveis.every((n) => n !== null);
  const respondidas = niveis.filter((n) => n !== null).length;

  useEffect(() => () => window.clearTimeout(avanco.current), []);

  function escolher(d: number, n: number) {
    const novo = niveis.map((x, i) => (i === d ? n : x));
    setNiveis(novo);
    setAtiva(d);
    window.clearTimeout(avanco.current);
    const prox = novo.findIndex((x, i) => x === null && i > d);
    const seguinte = prox >= 0 ? prox : novo.findIndex((x) => x === null);
    avanco.current = window.setTimeout(() => {
      const teclado = document.activeElement?.matches("#roda [role=radio]:focus-visible") ?? false;
      if (seguinte >= 0) setAtiva(seguinte);
      if (teclado) requestAnimationFrame(() => document.querySelector<HTMLElement>(seguinte >= 0 ? "#roda [role=radio]" : "#roda a[href*='wa.me']")?.focus({ preventScroll: true }));
    }, 450);
  }

  function refazer() {
    setNiveis(Array(N).fill(null));
    setAtiva(0);
  }

  const atencao = DIMENSOES.map((d, i) => ({ d, n: niveis[i] ?? 5 }))
    .filter((x) => x.n <= 3)
    .sort((a, b) => a.n - b.n);
  const areas = [...new Set(atencao.flatMap((x) => x.d.areas))];
  const mensagem = areas.length
    ? `Olá! Fiz a Roda Viver no site e gostaria de saber mais sobre: ${areas.map(nomeArea).join(", ")}.`
    : "Olá! Fiz a Roda Viver no site e gostaria de agendar uma consulta de rotina.";

  const dim = DIMENSOES[ativa];

  return (
    <section id="roda" className="relative overflow-hidden bg-petroleo py-24 text-linho sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full border border-ouro/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 top-32 h-[360px] w-[360px] rounded-full border border-ouro/10" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="rotulo reveal text-ouro" data-reveal>Roda Viver</p>
          <Titulo claro linhas={["Como estão as suas", "*dimensões* hoje?"]} className="text-[2.6rem] leading-[1.02] sm:text-6xl" />
          <p className="reveal mt-6 text-linho/75" data-reveal>
            Seis perguntas rápidas, de 1 a 5. A roda muda de forma com as suas respostas e mostra quem, aqui na Vale Viver, cuida do que está pedindo atenção.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="reveal reveal-fade" data-reveal>
            <Roda niveis={niveis} ativa={completa ? -1 : ativa} escolher={escolher} />
          </div>

          <div className="lg:min-h-[440px]">
            {!completa ? (
              <div key={ativa} className="entra">
                <div className="flex items-center justify-between text-[0.75rem] uppercase tracking-[0.22em] text-ouro">
                  <span>
                    Dimensão {ativa + 1} de {N} · {dim.nome}
                  </span>
                  <span className="text-linho/65">{respondidas}/{N}</span>
                </div>
                <h3 className="mt-5 min-h-[3.75em] font-title text-[1.75rem] font-medium leading-[1.25] sm:min-h-[2.5em] sm:text-[2.4rem] lg:min-h-[3.75em]">{dim.pergunta}</h3>
                <div role="radiogroup" aria-label={dim.pergunta} className="mt-8 grid grid-cols-5 gap-2">
                  {NIVEIS.map((rot, j) => {
                    const n = j + 1;
                    const on = niveis[ativa] === n;
                    return (
                      <button
                        key={rot}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        aria-label={`${n}: ${rot}`}
                        onClick={() => escolher(ativa, n)}
                        className={`nivel flex h-16 flex-col items-center justify-center rounded-[2px] border font-title text-2xl ${on ? "border-ouro bg-ouro text-petroleo" : "border-linho/20 hover:border-ouro hover:text-ouro"}`}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex justify-between text-xs uppercase tracking-[0.14em] text-linho/55">
                  <span>1 · precisa de atenção</span>
                  <span>5 · muito bem</span>
                </div>
                <p className="mt-2 h-6 text-sm text-ouro-claro" aria-live="polite">
                  {niveis[ativa] ? NIVEIS[niveis[ativa]! - 1] : ""}
                </p>
                <nav aria-label="Escolher dimensão" className="mt-6 flex flex-wrap gap-2">
                  {DIMENSOES.map((d, i) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setAtiva(i)}
                      aria-current={i === ativa ? "step" : undefined}
                      className={`h-9 rounded-[2px] border px-3 text-[0.7rem] uppercase tracking-[0.16em] transition ${i === ativa ? "border-ouro text-ouro" : niveis[i] ? "border-ouro/30 bg-ouro/10 text-linho/80" : "border-linho/15 text-linho/55 hover:text-linho"}`}
                    >
                      {d.nome}
                    </button>
                  ))}
                </nav>
              </div>
            ) : (
              <div className="entra" aria-live="polite">
                <p className="text-[0.75rem] uppercase tracking-[0.22em] text-ouro">Sua roda</p>
                {atencao.length ? (
                  <>
                    <h3 className="mt-4 font-title text-3xl font-medium leading-tight sm:text-[2.5rem]">
                      {atencao.length === 1 ? "Uma dimensão pede" : `${atencao.length} dimensões pedem`} um pouco mais de cuidado.
                    </h3>
                    <ul className="mt-7 divide-y divide-linho/10 border-y border-linho/10">
                      {areas.map((a, i) => {
                        const quem = EQUIPE.filter((p) => p.area === a).map((p) => p.nome);
                        const de = atencao.filter((x) => x.d.areas.includes(a)).map((x) => x.d.nome.toLowerCase());
                        return (
                          <li key={a} className="entra flex items-baseline justify-between gap-4 py-4" style={{ "--i": i } as CSSProperties}>
                            <span>
                              <span className="block font-title text-2xl">{nomeArea(a)}</span>
                              <span className="block text-sm text-linho/60">para {de.join(" e ")}</span>
                            </span>
                            <span className="text-right text-sm text-ouro-claro">{quem.join(", ")}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : (
                  <h3 className="mt-4 font-title text-3xl font-medium leading-tight sm:text-[2.5rem]">
                    Sua roda está equilibrada. <em className="folha-ouro">Prevenção</em> também é cuidado.
                  </h3>
                )}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href={whats(mensagem)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap rounded-[2px] bg-zap px-6 text-[0.82rem] font-medium uppercase tracking-[0.18em] text-white transition hover:brightness-110">
                    <IconeZap className="h-4 w-4" /> Conversar com a clínica
                  </a>
                  <button type="button" onClick={refazer} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-linho/25 px-6 text-[0.82rem] uppercase tracking-[0.18em] transition hover:border-ouro hover:text-ouro">
                    Refazer <Seta className="h-4 w-4" dir="esq" />
                  </button>
                </div>
                <p className="mt-4 text-xs text-linho/55">A mensagem leva só o nome das áreas, sem as suas notas.</p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-14 border-t border-linho/10 pt-6 text-sm text-linho/55">
          A Roda Viver não é diagnóstico e não substitui a avaliação de um profissional. Nada do que você marca é gravado.
        </p>
      </div>
    </section>
  );
}
