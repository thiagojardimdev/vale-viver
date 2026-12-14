import type { Metadata } from "next";
import Link from "next/link";
import { CLINICA, DEMO } from "@/lib/viver";
import { Logo } from "../components/ui";

export const metadata: Metadata = {
  title: "Privacidade | Vale Viver",
  description: "Como o site da Vale Viver trata os seus dados.",
  alternates: { canonical: "/privacidade" },
};

const BLOCOS = [
  {
    t: "Clínica fictícia",
    d: `A ${CLINICA.nome} não existe: foi criada por ${DEMO.autor} para demonstrar este site. As mensagens do WhatsApp chegam a quem fez o site. O texto abaixo mostra como seria a política de uma clínica de verdade.`,
  },
  {
    t: "O que este site guarda",
    d: "Nada. O site não tem cadastro, formulário, login nem cookies de rastreamento. As respostas da Roda Viver ficam só no seu aparelho enquanto a página está aberta e somem quando você sai.",
  },
  {
    t: "Quando você chama no WhatsApp",
    d: "Os botões abrem o WhatsApp com uma mensagem pronta, que você pode editar ou apagar antes de enviar. Na mensagem da Roda Viver vão só os nomes das áreas de atendimento, nunca as suas notas. A conversa segue as regras do WhatsApp e é atendida pela recepção da clínica.",
  },
  {
    t: "Dados de saúde",
    d: "Informações sobre a sua saúde são dados sensíveis pela Lei Geral de Proteção de Dados (LGPD). Elas são tratadas apenas no atendimento, pelos profissionais da clínica, com sigilo profissional.",
  },
  {
    t: "Fale com a clínica",
    d: `Para dúvidas sobre os seus dados, chame no WhatsApp ${CLINICA.whatsappVisivel}.`,
  },
];

export default function Privacidade() {
  return (
    <main className="min-h-screen bg-linho px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Link href="/">
          <Logo />
          <span className="sr-only">, voltar ao início</span>
        </Link>
        <h1 className="mt-16 font-title text-5xl font-medium text-petroleo">Privacidade</h1>
        <p className="mt-4 text-tinta-2">Texto de exemplo para a clínica revisar. Atualizado em dezembro de 2026.</p>
        <div className="mt-10 divide-y divide-petroleo/15 border-y border-petroleo/15">
          {BLOCOS.map((b) => (
            <section key={b.t} className="py-7">
              <h2 className="font-title text-2xl font-semibold text-petroleo">{b.t}</h2>
              <p className="mt-2 text-tinta-2">{b.d}</p>
            </section>
          ))}
        </div>
        <Link href="/" className="mt-10 inline-flex min-h-12 items-center rounded-[2px] bg-petroleo px-6 text-[0.82rem] font-medium uppercase tracking-[0.18em] text-linho">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
