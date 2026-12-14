import type { CSSProperties, ReactNode } from "react";

/** Logo provisório: monograma de dois "V" (um traço cheio e um fino), como o da placa da clínica. */
export function Monograma({ className = "h-10 w-10", cor = "#c3a065" }: { className?: string; cor?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M8 10h11l13 34 3.2-8.4" fill="none" stroke={cor} strokeWidth="5.5" strokeLinejoin="miter" />
      <path d="M26 10h3.5L42 42.5 54 10h3L42 52 26 10Z" fill={cor} />
      <path d="M5 10h17M38 10h22" stroke={cor} strokeWidth="1.6" />
    </svg>
  );
}

export function Logo({ claro = false, topo = false }: { claro?: boolean; topo?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <Monograma className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" cor={claro ? "#c3a065" : "#8a6a35"} />
      <span className="leading-none">
        <span className={`block font-title text-[1.3rem] font-semibold uppercase tracking-[0.08em] sm:text-[1.55rem] sm:tracking-[0.14em] ${claro ? "text-linho" : "text-petroleo"}`}>Vale Viver</span>
        <span className={`mt-1 whitespace-nowrap text-[0.58rem] font-medium uppercase tracking-[0.22em] ${topo ? "hidden sm:block" : "block"} ${claro ? "text-ouro-claro/80" : "text-ouro-e"}`}>
          Saúde integrativa e fisioterapia
        </span>
      </span>
    </span>
  );
}

/**
 * Título de seção em linhas que saem de trás de uma máscara.
 * Cada item de `linhas` é uma linha; trechos entre *asteriscos* ficam em itálico dourado.
 */
export function Titulo({ linhas, as: Tag = "h2", className = "", claro = false }: { linhas: string[]; as?: "h1" | "h2"; className?: string; claro?: boolean }) {
  return (
    <Tag className={`linhas font-title font-medium text-balance ${className}`} data-reveal>
      {linhas.map((l, i) => (
        <span key={i} className="l">
          <span style={{ "--w": i } as CSSProperties}>
            {l.split(/(\*[^*]+\*)/).map((parte, j) =>
              parte.startsWith("*") ? (
                <em key={j} className={`italic ${claro ? "folha-ouro pr-[0.08em]" : "text-ouro-e"}`}>
                  {parte.slice(1, -1)}
                </em>
              ) : (
                <span key={j}>{parte}</span>
              ),
            )}
          </span>
        </span>
      ))}
    </Tag>
  );
}

export function Rotulo({ children, claro = false }: { children: ReactNode; claro?: boolean }) {
  return (
    <p className={`rotulo reveal mb-5 ${claro ? "text-ouro" : "text-ouro-e"}`} data-reveal>
      {children}
    </p>
  );
}

export function IconeZap({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function Seta({ className = "h-4 w-4", dir = "dir" }: { className?: string; dir?: "dir" | "esq" | "baixo" | "diag" }) {
  const rot = { dir: 0, esq: 180, baixo: 90, diag: -45 }[dir];
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true" style={{ rotate: `${rot}deg` }}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

/** Botão-link retangular: "ouro" (fundo dourado), "contorno" (fio dourado) ou "zap". */
export function Botao({ href, children, tipo = "ouro", externo = false, className = "" }: { href: string; children: ReactNode; tipo?: "ouro" | "contorno" | "contorno-escuro" | "zap"; externo?: boolean; className?: string }) {
  const estilos = {
    ouro: "bg-ouro text-petroleo hover:bg-ouro-claro",
    contorno: "border border-ouro/60 text-linho hover:border-ouro hover:bg-ouro/10",
    "contorno-escuro": "border border-petroleo/30 text-petroleo hover:border-petroleo hover:bg-petroleo/5",
    zap: "bg-zap text-white hover:brightness-110",
  }[tipo];
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-[2px] px-6 py-3 text-[0.82rem] font-medium uppercase tracking-[0.18em] transition duration-300 ${estilos} ${className}`}
    >
      {children}
    </a>
  );
}
