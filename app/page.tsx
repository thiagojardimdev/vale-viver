import type { CSSProperties, ReactNode } from "react";
import { CLINICA, DEMO, ENDERECO_LINHA, whats } from "@/lib/viver";
import Abertura from "./components/Abertura";
import BotaoZap from "./components/BotaoZap";
import Duvidas from "./components/Duvidas";
import Equipe from "./components/Equipe";
import Especialidades from "./components/Especialidades";
import Historia from "./components/Historia";
import Manifesto from "./components/Manifesto";
import Movimento from "./components/Movimento";
import RodaViver from "./components/Roda";
import Topo from "./components/Topo";
import { Botao, IconeZap, Logo, Monograma, Rotulo, Seta, Titulo } from "./components/ui";

function CartaoParceiro() {
  return (
    <section aria-labelledby="parceiro-titulo" className="bg-petroleo-2 text-linho">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-12">
        <div className="reveal flex h-20 w-32 flex-col justify-between rounded-[6px] border border-ouro/50 bg-[linear-gradient(135deg,rgb(195_160_101/0.25),transparent)] p-3" data-reveal aria-hidden="true">
          <Monograma className="h-5 w-5" />
          <span className="text-right text-[0.65rem] uppercase tracking-[0.2em] text-ouro-claro">Cartão parceiro</span>
        </div>
        <div className="reveal" data-reveal style={{ "--i": 1 } as CSSProperties}>
          <p className="text-[0.75rem] uppercase tracking-[0.22em] text-ouro">Parceria</p>
          <h2 id="parceiro-titulo" className="mt-2 font-title text-3xl font-medium sm:text-4xl">
            Vale Viver + Cartão Saúde Família
          </h2>
          <p className="mt-2 max-w-2xl text-linho/75">
            Com o Cartão Saúde Família, você tem desconto nos atendimentos dos profissionais participantes. Consulte quais são pelo WhatsApp. (Parceria de exemplo.)
          </p>
        </div>
        <div className="reveal" data-reveal style={{ "--i": 2 } as CSSProperties}>
          <Botao href={whats("Olá! Tenho o Cartão Saúde Família e gostaria de saber quais profissionais e descontos estão disponíveis.")} tipo="contorno" externo>
            Consultar descontos <Seta className="h-4 w-4" />
          </Botao>
        </div>
      </div>
    </section>
  );
}

function Icone({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Contato() {
  const itens: { rot: string; val: string; href?: string; icone: ReactNode }[] = [
    { rot: "WhatsApp", val: CLINICA.whatsappVisivel, href: whats(), icone: <IconeZap className="h-5 w-5" /> },
    { rot: "Endereço", val: ENDERECO_LINHA, icone: <Icone d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z M12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /> },
    { rot: "Horário", val: "Consulte pelo WhatsApp", icone: <Icone d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2" /> },
  ];
  return (
    <section id="contato" className="relative overflow-hidden bg-petroleo py-24 text-linho sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <Rotulo claro>Contato</Rotulo>
          <Titulo claro linhas={["As portas estão", "*abertas.*"]} className="text-[2.6rem] leading-[1.02] sm:text-6xl" />
          <p className="reveal mt-6 max-w-md text-linho/75" data-reveal>
            Clínica fictícia, criada para demonstração. Chame no WhatsApp, diga com quem quer falar ou o que está sentindo, e a recepção encontra o melhor horário.
          </p>
          <ul className="mt-10 border-t border-linho/10">
            {itens.map((it, i) => {
              const conteudo = (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-ouro/40 text-ouro">{it.icone}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.7rem] uppercase tracking-[0.2em] text-linho/55">{it.rot}</span>
                    <span className="block break-words">{it.val}</span>
                  </span>
                  {it.href && <Seta className="h-4 w-4 shrink-0 text-ouro transition group-hover:translate-x-1" />}
                </>
              );
              return (
                <li key={it.rot} className="reveal border-b border-linho/10" data-reveal style={{ "--i": i * 0.6 } as CSSProperties}>
                  {it.href ? (
                    <a href={it.href} target={it.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="group flex items-center gap-4 py-4 transition hover:text-ouro-claro">
                      {conteudo}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{conteudo}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="reveal mt-10" data-reveal>
            <Botao href={whats()} tipo="zap" externo className="w-full sm:w-auto">
              <IconeZap className="h-4 w-4" /> Agendar pelo WhatsApp
            </Botao>
          </div>
        </div>
        <div className="reveal reveal-fade relative min-h-[380px]" data-reveal>
          <div className="arco absolute inset-0 overflow-hidden border border-ouro/30 bg-petroleo-2 p-2">
            <div className="arco relative flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden bg-petroleo px-8 text-center">
              <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full text-ouro/15" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M-10 120 C120 160 260 80 410 130 M-10 250 C140 290 250 210 410 260 M-10 360 C130 390 270 330 410 370" stroke="currentColor" strokeWidth="2" fill="none" />
                <path d="M150 -10 V410 M300 -10 V410" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
              <Monograma className="relative h-10 w-10" />
              <p className="relative font-title text-2xl">Mapa ilustrativo</p>
              <p className="relative max-w-xs text-sm text-linho/75">A clínica é fictícia. Num site de verdade, aqui entra o mapa do Google com o endereço.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="border-t border-linho/10 bg-petroleo pb-28 pt-14 text-sm text-linho/70 sm:pb-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo claro />
          <p className="mt-5">{CLINICA.completo}.</p>
          <p>{ENDERECO_LINHA}.</p>
        </div>
        <div className="md:text-right">
          <p>
            {CLINICA.nome} é uma clínica fictícia, criada para demonstração. Nomes, profissionais e endereço são exemplos. Site por{" "}
            <a href={DEMO.site} className="underline decoration-linho/30 underline-offset-4 hover:text-ouro">
              {DEMO.autor}
            </a>
            .
          </p>
          <p className="mt-1">As informações deste site não substituem a avaliação de um profissional de saúde.</p>
          <p className="mt-5 text-linho/65">
            <a href="/privacidade" className="underline decoration-linho/30 underline-offset-4 hover:text-ouro">Privacidade</a> · Site de demonstração · 2026
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Topo />
      <main id="conteudo" className="overflow-x-clip">
        <Abertura />
        <Manifesto />
        <RodaViver />
        <Especialidades />
        <Equipe />
        <Historia />
        <CartaoParceiro />
        <Duvidas />
        <Contato />
      </main>
      <Rodape />
      <BotaoZap />
      <Movimento />
    </>
  );
}
