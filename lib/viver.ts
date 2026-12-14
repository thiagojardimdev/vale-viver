export const CLINICA = {
  nome: "Vale Viver",
  completo: "Vale Viver – Saúde Integrativa e Fisioterapia",
  assinatura: "Saúde integrativa e fisioterapia",
  cidade: "Vale do Jequitinhonha/MG",
  lema: "Saúde que olha para você por inteiro.",
  bio: "Uma equipe de várias áreas, no mesmo endereço, cuidando de você com tempo e atenção.",
  whatsapp: "5531983202569",
  whatsappVisivel: "(31) 98320-2569",
  endereco: {
    rua: "Rua do Ipê, 45 (endereço fictício)",
    bairro: "Centro",
    cidade: "Vale do Jequitinhonha",
    uf: "MG",
  },
} as const;

/** Clínica fictícia: as mensagens do site vão para o WhatsApp do estúdio que fez o site. */
export const DEMO = {
  autor: "Thiago Jardim",
  site: "https://www.thiagojardim.dev",
};

export const ENDERECO_LINHA = `${CLINICA.endereco.rua}, ${CLINICA.endereco.bairro}, ${CLINICA.endereco.cidade}/${CLINICA.endereco.uf}`;

export function whats(texto = `Olá! Vim pelo site da ${CLINICA.nome} e gostaria de agendar um atendimento.`) {
  return `https://wa.me/${CLINICA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export type Area = "fisio" | "reumato" | "nutri" | "derma" | "estetica" | "fono";

export type Especialidade = {
  id: Area;
  nome: string;
  resumo: string;
  texto: string;
  itens: string[];
  quem: string;
};

/** Clínica fictícia: especialidades e textos são exemplos. */
export const ESPECIALIDADES: Especialidade[] = [
  {
    id: "fisio",
    nome: "Fisioterapia",
    resumo: "Movimento, dor e recuperação",
    texto: "O coração da clínica. Avaliação individual para entender onde está a dor, a fraqueza ou a sobrecarga, e um plano para devolver movimento e autonomia.",
    itens: ["Dores na coluna, ombro e joelho", "Artrose e desgaste articular", "Recuperação depois de cirurgia ou lesão", "Fortalecimento e mobilidade"],
    quem: "Equipe de fisioterapia",
  },
  {
    id: "reumato",
    nome: "Reumatologia",
    resumo: "Articulações e doenças autoimunes",
    texto: "Investigação e acompanhamento médico de dores articulares persistentes, inflamação e doenças autoimunes, em conversa com a fisioterapia.",
    itens: ["Dor e rigidez nas articulações", "Artrite, artrose e gota", "Lúpus e outras doenças autoimunes", "Interpretação de exames como o FAN"],
    quem: "Dra. Beatriz Lacerda",
  },
  {
    id: "nutri",
    nome: "Nutrição",
    resumo: "Alimentação possível, sem terrorismo",
    texto: "Acompanhamento para construir uma alimentação mais equilibrada e adequada à sua realidade, para que a comida seja aliada do bem-estar.",
    itens: ["Reeducação alimentar", "Emagrecimento com saúde", "Ganho de massa e desempenho", "Alimentação em condições de saúde"],
    quem: "Tiago Rezende e equipe de nutrição",
  },
  {
    id: "derma",
    nome: "Dermatologia",
    resumo: "Saúde da pele, do cabelo e das unhas",
    texto: "Atendimento médico especializado e olhar individualizado para a pele, o couro cabeludo e as unhas, do cuidado de rotina às queixas que incomodam.",
    itens: ["Acne, manchas e melasma", "Queda de cabelo", "Avaliação de pintas", "Cuidados de rotina com a pele"],
    quem: "Dra. Helena Duarte",
  },
  {
    id: "estetica",
    nome: "Estética e terapia capilar",
    resumo: "Autoestima com cuidado",
    texto: "Procedimentos voltados à autoestima e à saúde da pele e do couro cabeludo, sempre com atendimento cuidadoso e individualizado.",
    itens: ["Limpeza de pele e peelings", "Tratamento de melanose solar", "Cauterização de verrugas e pintas", "Remoção de micropigmentação", "Tratamentos capilares"],
    quem: "Sônia Pacheco",
  },
  {
    id: "fono",
    nome: "Fonoaudiologia",
    resumo: "Comunicação, voz e audição",
    texto: "Prevenção, avaliação e reabilitação da comunicação, da fala, da linguagem, da voz e da audição, para crianças e adultos.",
    itens: ["Avaliação fonoaudiológica", "Adaptação e ajuste de aparelhos auditivos", "Consertos e acompanhamento", "Fala e linguagem"],
    quem: "Marina Coelho",
  },
];

export type Profissional = {
  nome: string;
  funcao: string;
  detalhe: string;
  registro?: string;
  area: Area;
  confirmar?: boolean;
};

/** Profissionais fictícios, criados para a demonstração. */
export const EQUIPE: Profissional[] = [
  { nome: "Marina Coelho", funcao: "Fonoaudióloga", detalhe: "Audição, voz e adaptação de aparelhos auditivos", area: "fono" },
  { nome: "Tiago Rezende", funcao: "Nutricionista", detalhe: "Alimentação equilibrada e adequada à sua realidade", area: "nutri" },
  { nome: "Dra. Helena Duarte", funcao: "Dermatologista", detalhe: "Atendimento especializado e olhar individualizado", area: "derma" },
  { nome: "Sônia Pacheco", funcao: "Estética e terapia capilar", detalhe: "Cuidado com a pele, o cabelo e a autoestima", area: "estetica" },
  { nome: "Dra. Beatriz Lacerda", funcao: "Reumatologista", detalhe: "Articulações e doenças autoimunes", area: "reumato" },
  { nome: "Equipe de fisioterapia", funcao: "Fisioterapeutas", detalhe: "Reabilitação, dor e movimento", area: "fisio" },
];

export type Dimensao = {
  id: string;
  nome: string;
  pergunta: string;
  areas: Area[];
};

/** As seis dimensões da Roda Viver e quais áreas cuidam de cada uma. */
export const DIMENSOES: Dimensao[] = [
  { id: "movimento", nome: "Movimento", pergunta: "Como você se movimenta no dia a dia, sem dor?", areas: ["fisio"] },
  { id: "articulacoes", nome: "Articulações", pergunta: "Suas articulações andam livres, sem rigidez ou inchaço?", areas: ["reumato", "fisio"] },
  { id: "alimentacao", nome: "Alimentação", pergunta: "Você está satisfeito com a forma como se alimenta?", areas: ["nutri"] },
  { id: "pele", nome: "Pele", pergunta: "Como está a saúde da sua pele?", areas: ["derma", "estetica"] },
  { id: "autoestima", nome: "Autoestima", pergunta: "Você se sente bem com sua aparência e seus cabelos?", areas: ["estetica", "derma"] },
  { id: "escuta", nome: "Escuta e voz", pergunta: "Você escuta e se comunica sem dificuldade?", areas: ["fono"] },
];

export const NIVEIS = ["Precisa de atenção", "Não vai bem", "Mais ou menos", "Vai bem", "Muito bem"];

export const LINHA_DO_TEMPO = [
  { quando: "Ano 1", titulo: "As portas se abrem", texto: "A clínica começa com a fisioterapia, numa casa reformada perto da praça." },
  { quando: "Ano 2", titulo: "Fonoaudiologia", texto: "Marina Coelho chega com avaliação fonoaudiológica e adaptação de aparelhos auditivos." },
  { quando: "Ano 3", titulo: "Nutrição e dermatologia", texto: "Tiago Rezende reforça o time de nutrição, e a Dra. Helena Duarte passa a atender a pele." },
  { quando: "Ano 4", titulo: "Cartão parceiro e estética", texto: "Uma parceria com um cartão de descontos amplia o acesso, e Sônia Pacheco traz estética e terapia capilar." },
  { quando: "Hoje", titulo: "Seis áreas, um só cuidado", texto: "Profissionais que conversam entre si para cuidar de você por inteiro." },
];

/** Respostas são propostas para a clínica aprovar. */
export const DUVIDAS = [
  {
    p: "Como faço para agendar?",
    r: `Pelo WhatsApp ${CLINICA.whatsappVisivel}. Diga com qual profissional quer falar ou conte o que está sentindo, e a recepção indica o melhor horário.`,
  },
  {
    p: "A clínica aceita convênio?",
    r: "A Vale Viver tem parceria com o Cartão Saúde Família (exemplo), com descontos nos atendimentos participantes. Para outros convênios, consulte a recepção.",
  },
  {
    p: "Preciso de pedido médico para a fisioterapia?",
    r: "Depende do caso e da forma de pagamento. A fisioterapeuta faz uma avaliação própria; se você tiver exames ou laudos, leve no primeiro atendimento.",
  },
  {
    p: "Posso ser atendido por mais de um profissional?",
    r: "Sim, e essa é a ideia da clínica. Quando faz sentido, os profissionais conversam entre si para que o cuidado de um complete o do outro.",
  },
  {
    p: "Vocês atendem crianças?",
    r: "Algumas áreas, como a fonoaudiologia, atendem crianças. Pergunte pelo WhatsApp com a idade e o motivo, que a recepção orienta.",
  },
  {
    p: "A Roda Viver é um diagnóstico?",
    r: "Não. Ela só ajuda você a perceber o que anda pedindo atenção e com quem conversar. Nada do que você marca é gravado ou enviado sem você apertar o botão.",
  },
];

export const NAV = [
  { href: "#roda", rot: "Roda Viver" },
  { href: "#especialidades", rot: "Especialidades" },
  { href: "#equipe", rot: "Profissionais" },
  { href: "#historia", rot: "A clínica" },
  { href: "#contato", rot: "Contato" },
];
