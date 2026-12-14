/**
 * ATIVA | Pilates, Funcional & Corrida — dados públicos verificados em
 * 14/12/2026 (pesquisa em ~/workspace/prospeccao/ativa/pesquisa.md).
 * Conceito por Lucas Bohrer. Nada aqui é preço, horário fechado ou
 * contato não confirmado: WhatsApp e horários divergem nas fontes.
 */

export const INSTAGRAM_URL = "https://www.instagram.com/ativa.treinopersonalizado/";
export const INSTAGRAM_DIRECT = "https://ig.me/m/ativa.treinopersonalizado";

export type Modalidade = {
  id: string;
  numero: string;
  nome: string;
  chamada: string;
  descricao: string;
  pontos: string[];
  cta: string;
};

export const MODALIDADES: Modalidade[] = [
  {
    id: "pilates",
    numero: "01",
    nome: "Pilates",
    cta: "Começar pelo pilates",
    chamada: "Força e controle, no seu ritmo",
    descricao:
      "Pilates com equipamentos e reformer, adaptado ao seu nível e aos seus objetivos. Você não precisa chegar forte nem flexível: a progressão é gradual, exercício a exercício, com o professor observando cada movimento.",
    pontos: ["Equipamentos e reformer", "Progressões graduais", "Mobilidade e estabilidade"],
  },
  {
    id: "forca",
    numero: "02",
    nome: "Força & Funcional",
    cta: "Começar pela força",
    chamada: "Muito além do circuito",
    descricao:
      "Treino de força com equipamentos de verdade, variando exercícios, cargas e estímulos conforme o seu objetivo. A meta é capacidade física pra vida real: autonomia, longevidade e performance.",
    pontos: ["Equipamentos de força", "Carga ajustada pra você", "Autonomia e longevidade"],
  },
  {
    id: "corrida",
    numero: "03",
    nome: "Corrida",
    cta: "Começar pela corrida",
    chamada: "Planilha + presença toda quinta",
    descricao:
      "Assessoria que combina planejamento com treino presencial semanal às quintas, comandado pelo prof. Adriano: observação da mecânica, ajuste de esforço e resposta às suas dúvidas. Do primeiro quilômetro à prova.",
    pontos: ["Planilha personalizada", "Presencial às quintas", "Comunidade de corredores"],
  },
  {
    id: "fisioterapia",
    numero: "04",
    nome: "Fisioterapia",
    cta: "Começar pela fisioterapia",
    chamada: "Cuidado que olha o todo",
    descricao:
      "Avaliação individualizada que considera histórico, sintomas, capacidade funcional e objetivos — sem reduzir o cuidado ao local da dor. A fisioterapia caminha junto com o treino, ajustando a estratégia em cada fase.",
    pontos: ["Avaliação individual", "Dor e limitações", "Integrada ao treino"],
  },
  {
    id: "nutricao",
    numero: "05",
    nome: "Nutrição",
    cta: "Começar pela nutrição",
    chamada: "Alimentação pra vida real",
    descricao:
      "Acompanhamento individualizado conforme sua rotina, seus objetivos e o seu nível de atividade — conectado a força, corrida, recuperação e sono. Sem dieta milagrosa: constância que cabe na sua vida.",
    pontos: ["Plano individualizado", "Recuperação e sono", "Sem promessa milagrosa"],
  },
];

export const OBJETIVOS = [
  "Sair da dor / limitação",
  "Ganhar força",
  "Mobilidade e autonomia",
  "Começar a correr",
  "Performance na corrida",
  "Qualidade de vida 40+",
] as const;

export const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"] as const;
export const PERIODOS = ["Manhã", "Tarde", "Noite"] as const;
