"use client";

/**
 * ATIVA — redesign v3 (conceito por Lucas Bohrer, 14/12/2026).
 * Direção: ficha de treino impressa / revista esportiva de bairro.
 * Papel pautado, grão, cantos duros, sombra offset, mono pra dado real,
 * logo real do studio como carimbo. Zero blob, zero pílula, zero wellness
 * genérico. Estrutura distinta de qualquer outro conceito do autor.
 * Uso comercial só mediante contrato.
 */

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronLeft,
  Copy,
  MapPin,
  Menu,
  Plus,
  Scissors,
  X,
} from "lucide-react";
import { DIAS, INSTAGRAM_DIRECT, INSTAGRAM_URL, MODALIDADES, OBJETIVOS, PERIODOS } from "@/data/site";
import InstagramIcon from "@/components/InstagramIcon";
import { LOGO_ATIVA } from "@/data/logo";

const SENTIMENTOS = [
  {
    id: "dor",
    rotulo: "Estou com dor ou rigidez",
    modalidade: "fisioterapia",
    resposta:
      "Então o primeiro passo não é “treinar mais forte”: é entender o que o seu corpo está pedindo. A fisioterapia da ATIVA avalia histórico, sintomas e capacidade — e caminha junto com o treino.",
  },
  {
    id: "forca",
    rotulo: "Quero ficar mais forte",
    modalidade: "forca",
    resposta:
      "Força aqui é capacidade pra vida real: subir escada, carregar peso, proteger articulações. Equipamentos de verdade, carga ajustada pra você e progressão acompanhada de perto.",
  },
  {
    id: "correr",
    rotulo: "Quero começar a correr",
    modalidade: "corrida",
    resposta:
      "Você não recebe só uma planilha e um “boa sorte”. Tem planejamento, treino presencial toda quinta com o prof. Adriano e uma comunidade que corre junto — do primeiro quilômetro à prova.",
  },
  {
    id: "voltar",
    rotulo: "Quero voltar a me movimentar",
    modalidade: "pilates",
    resposta:
      "Perfeito: pilates não exige força nem flexibilidade prévias. Você começa do seu ponto, com equipamentos e progressões graduais, numa turma reduzida onde o professor enxerga você.",
  },
] as const;

const PESSOAS = [
  {
    id: "ana",
    nome: "Ana, 62",
    contexto: "busca autonomia e equilíbrio",
    treino: "Pilates no reformer, molas leves",
    foco: "Mobilidade de quadril e estabilidade",
    ajuste: "Amplitude menor, mais tempo de execução",
    giro: "-rotate-1",
  },
  {
    id: "rafael",
    nome: "Rafael, 38",
    contexto: "preparando a primeira prova de rua",
    treino: "Força de membros inferiores + corrida",
    foco: "Potência e mecânica de corrida",
    ajuste: "Carga maior, quinta no treino presencial",
    giro: "rotate-[0.6deg]",
  },
  {
    id: "julia",
    nome: "Júlia, 45",
    contexto: "voltando depois de uma lesão",
    treino: "Fisio integrada ao treino de força",
    foco: "Recuperar confiança no movimento",
    ajuste: "Progressão guiada pela resposta do corpo",
    giro: "-rotate-[0.5deg]",
  },
] as const;

const SEMANA: { dia: string; abrev: string; texto: string; destaque?: boolean }[] = [
  { dia: "Segunda", abrev: "SEG", texto: "Pilates pra acordar o corpo e organizar a postura da semana." },
  { dia: "Terça", abrev: "TER", texto: "Força com carga sob medida — o seu treino, não o da turma." },
  { dia: "Quarta", abrev: "QUA", texto: "Dia de recuperar: nutrição, sono e constância também são treino." },
  { dia: "Quinta", abrev: "QUI", texto: "Corrida presencial com o prof. Adriano e a comunidade ATIVA.", destaque: true },
  { dia: "Sexta", abrev: "SEX", texto: "Revisão da semana: o que evoluiu, o que ajusta na próxima." },
  { dia: "Sábado", abrev: "SÁB", texto: "Movimento leve e vida real — autonomia é o objetivo final." },
];

const NAV = [
  { href: "#modalidades", rotulo: "Modalidades" },
  { href: "#semana", rotulo: "Sua semana" },
  { href: "#corrida", rotulo: "Corrida" },
  { href: "#local", rotulo: "Onde fica" },
];

function irPara(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function CabecalhoSecao({
  numero,
  titulo,
  nota,
}: {
  numero: string;
  titulo: React.ReactNode;
  nota?: string;
}) {
  return (
    <div className="border-t-[3px] border-escuro pt-4">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-principal">
        {numero} — ATIVA
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-escuro sm:text-6xl">
          {titulo}
        </h2>
        {nota && <p className="max-w-xs font-hand text-2xl leading-tight text-destaque">{nota}</p>}
      </div>
    </div>
  );
}

export default function Jornada() {
  const reduzir = useReducedMotion();
  const [menu, setMenu] = useState(false);
  const [sentimento, setSentimento] = useState<(typeof SENTIMENTOS)[number]>(SENTIMENTOS[3]);
  const [aberta, setAberta] = useState<string>("pilates");
  const [faq, setFaq] = useState(0);

  // Agendamento conversacional
  const [passo, setPasso] = useState(0);
  const [modalidade, setModalidade] = useState("pilates");
  const [objetivo, setObjetivo] = useState<string>(OBJETIVOS[2]);
  const [dia, setDia] = useState<string>("Quinta");
  const [periodo, setPeriodo] = useState<string>("Noite");
  const [nome, setNome] = useState("");
  const [copiado, setCopiado] = useState(false);

  const modalidadeAtual = MODALIDADES.find((m) => m.id === modalidade) ?? MODALIDADES[0];

  const mensagem = useMemo(() => {
    const linhas = [
      "Oi, pessoal da ATIVA! Vim pelo site e quero agendar minha primeira aula.",
      `Modalidade: ${modalidadeAtual.nome}`,
      `Objetivo: ${objetivo}`,
      `Preferência: ${dia} · ${periodo.toLowerCase()}`,
    ];
    if (nome.trim()) linhas.push(`Nome: ${nome.trim()}`);
    linhas.push("Podem me confirmar os horários disponíveis?");
    return linhas.join("\n");
  }, [modalidadeAtual, objetivo, dia, periodo, nome]);

  function escolherModalidade(id: string) {
    setModalidade(id);
    setPasso(1);
    irPara("#agendar");
  }

  async function copiarMensagem() {
    try {
      await navigator.clipboard.writeText(mensagem);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2400);
    } catch {
      setCopiado(false);
    }
  }

  const perguntas = [
    "O que você quer experimentar?",
    "Qual é o seu objetivo?",
    "Quando fica melhor pra você?",
    "Confira e envie",
  ];

  return (
    <div className="min-h-screen">
      {/* ---------- Masthead de revista ---------- */}
      <div className="h-2 bg-principal" aria-hidden />
      <header className="sticky top-0 z-50 border-b-[3px] border-escuro bg-papel/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a href="#inicio" className="flex items-center gap-3" aria-label="ATIVA — início">
            <Image
              src={LOGO_ATIVA}
              alt="Logo da ATIVA — círculo vermelho com seta branca"
              width={42}
              height={42}
              className="rounded-full border-2 border-escuro"
              priority
            />
            <span className="leading-none">
              <span className="block font-display text-[34px] font-bold uppercase leading-[0.85] tracking-tight text-escuro">
                Ativa
              </span>
              <span className="block whitespace-nowrap font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-corpo">
                Pilates · Funcional · Corrida
              </span>
            </span>
          </a>
          <p className="hidden whitespace-nowrap font-mono text-[11px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-corpo xl:block">
            Centro — São Leopoldo/RS
            <br />
            Turmas reduzidas · pré-agendamento
          </p>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Seções">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap font-display text-lg font-semibold uppercase tracking-wide text-escuro underline-offset-4 hover:text-principal hover:underline hover:decoration-[3px]"
              >
                {item.rotulo}
              </a>
            ))}
            <a
              href="#agendar"
              className="hard-sm whitespace-nowrap border-2 border-escuro bg-principal px-4 py-2 font-display text-lg font-bold uppercase tracking-wide text-white transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              1ª aula
            </a>
          </nav>
          <button
            type="button"
            onClick={() => setMenu((v) => !v)}
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            className="grid size-11 place-items-center border-2 border-escuro bg-white text-escuro md:hidden"
          >
            {menu ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t-2 border-escuro bg-escuro text-papel md:hidden"
              aria-label="Menu"
            >
              {[...NAV, { href: "#agendar", rotulo: "Primeira aula" }].map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenu(false)}
                  className="flex items-baseline gap-3 border-b border-white/15 px-5 py-3.5 last:border-0"
                >
                  <span className="font-mono text-xs font-bold text-claro">0{i + 1}</span>
                  <span className="font-display text-2xl font-semibold uppercase">{item.rotulo}</span>
                </a>
              ))}
              <p className="px-5 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-papel/70">
                Rua Lindolfo Collor, 439 · Centro · aceita Wellhub
              </p>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ---------- HERO: capa de revista + ficha ---------- */}
        <section id="inicio" className="ruled relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-14 pt-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pt-16">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-destaque">
                Studio de treinamento personalizado
              </p>
              <h1 className="mt-4 font-display text-[64px] font-bold uppercase leading-[0.88] tracking-tight text-escuro sm:text-[92px] lg:text-[108px]">
                Turma
                <br />
                pequena.
                <br />
                <span className="relative inline-block text-principal">
                  Treino só seu.
                  <svg aria-hidden viewBox="0 0 320 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                    <path d="M3 10 C 80 3, 200 12, 317 5" fill="none" stroke="#2762f2" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-corpo">
                Pilates, força, corrida, fisioterapia e nutrição no mesmo endereço, no Centro de
                São Leopoldo. A turma é reduzida de propósito: cada aluno segue o próprio treino,
                com o professor observando, corrigindo e ajustando. Sem academia cheia, sem ficha
                genérica, sem precisar chegar “pronto”.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#agendar"
                  className="hard inline-flex items-center gap-2 border-2 border-escuro bg-principal px-6 py-3.5 font-display text-xl font-bold uppercase tracking-wide text-white transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
                >
                  Agendar a primeira aula <ArrowRight className="size-5" />
                </a>
                <a
                  href="#modalidades"
                  className="font-display text-xl font-semibold uppercase tracking-wide text-escuro underline decoration-destaque decoration-[3px] underline-offset-4 hover:text-destaque"
                >
                  Ver modalidades
                </a>
              </div>
              <p className="mt-6 font-hand text-[26px] leading-tight text-destaque">
                começa do seu ponto — força e flexibilidade vêm depois ↑
              </p>
            </div>

            {/* Ficha do studio */}
            <div className="relative mx-auto w-full max-w-[440px] self-start lg:mt-4">
              <div aria-hidden className="tape absolute -top-3 left-10 z-10 h-7 w-28 -rotate-6" />
              <div aria-hidden className="tape absolute -top-3 right-10 z-10 h-7 w-28 rotate-3" />
              <article className="hard rotate-[1.2deg] border-2 border-escuro bg-white p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 border-b-2 border-escuro pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-claro">
                      Ficha do studio
                    </p>
                    <p className="mt-1 font-display text-3xl font-bold uppercase leading-none text-escuro">
                      Ativa
                    </p>
                    <p className="mt-1 text-sm font-semibold text-corpo">
                      Pilates, Funcional &amp; Corrida
                    </p>
                  </div>
                  <Image
                    src={LOGO_ATIVA}
                    alt=""
                    width={64}
                    height={64}
                    className="rotate-6 rounded-full border-2 border-escuro"
                  />
                </div>
                <dl className="font-mono text-[13px] leading-relaxed">
                  {[
                    ["Endereço", "R. Lindolfo Collor, 439 — Centro"],
                    ["Cidade", "São Leopoldo/RS · CEP 93010-080"],
                    ["Frentes", "Pilates · Força · Corrida · Fisio · Nutrição"],
                    ["Formato", "Turmas reduzidas, treino individual"],
                    ["Corrida", "Presencial toda quinta, com Adriano"],
                    ["Benefício", "Aceita Wellhub (GymPass)"],
                    ["Acesso", "Prédio com elevador · estacionamento perto"],
                    ["Instagram", "@ativa.treinopersonalizado"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-3 border-b border-dashed border-areia py-2 last:border-0">
                      <dt className="w-24 shrink-0 font-bold uppercase tracking-wide text-claro">{k}</dt>
                      <dd className="font-semibold text-tinta">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="stamp mt-5 inline-block -rotate-3 px-3 py-1.5 font-display text-lg font-bold uppercase text-principal">
                  1ª aula — agende
                </p>
              </article>
            </div>
          </div>

          {/* Faixa de fatos */}
          <div className="border-y-[3px] border-escuro bg-escuro text-papel">
            <ul className="mx-auto grid max-w-6xl grid-cols-2 font-mono text-[12px] font-bold uppercase tracking-[0.14em] lg:grid-cols-4">
              {[
                "5 frentes, um cuidado",
                "Qui — corrida presencial",
                "Aceita Wellhub",
                "Aulas pré-agendadas",
              ].map((fato, i) => (
                <li
                  key={fato}
                  className={`px-5 py-3.5 sm:px-8 ${i > 0 ? "border-l border-white/15" : ""} ${i >= 2 ? "border-t border-white/15 lg:border-t-0" : ""}`}
                >
                  {fato}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 01 Triagem ---------- */}
        <section id="triagem" className="scroll-mt-24 px-5 py-16 sm:px-8" aria-label="Como o seu corpo está hoje">
          <div className="mx-auto max-w-6xl">
            <CabecalhoSecao
              numero="01"
              titulo={
                <>
                  Como o seu corpo
                  <br />
                  está <span className="text-destaque">hoje?</span>
                </>
              }
              nota="marca uma opção, sem vergonha →"
            />
            <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-3" role="tablist" aria-label="Como seu corpo está hoje">
                {SENTIMENTOS.map((s) => {
                  const ativo = sentimento.id === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={ativo}
                      onClick={() => setSentimento(s)}
                      className={`flex w-full items-center gap-4 border-2 px-5 py-4 text-left transition ${
                        ativo
                          ? "hard-sm border-escuro bg-white"
                          : "border-escuro/25 bg-transparent hover:border-escuro hover:bg-white/60"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`grid size-6 shrink-0 place-items-center border-2 border-escuro ${ativo ? "bg-principal text-white" : "bg-white text-transparent"}`}
                      >
                        <Check className="size-4" strokeWidth={3.5} />
                      </span>
                      <span className="font-display text-2xl font-semibold uppercase tracking-wide text-escuro">
                        {s.rotulo}
                      </span>
                    </button>
                  );
                })}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={sentimento.id}
                  initial={{ opacity: 0, y: reduzir ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduzir ? 0 : -8 }}
                  transition={{ duration: reduzir ? 0 : 0.3 }}
                  className="relative border-l-[6px] border-destaque bg-white p-7 sm:p-8"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-destaque">
                    Anotação da equipe
                  </p>
                  <p className="mt-3 text-lg leading-relaxed text-tinta">{sentimento.resposta}</p>
                  <button
                    type="button"
                    onClick={() => escolherModalidade(sentimento.modalidade)}
                    className="hard-sm mt-6 inline-flex items-center gap-2 border-2 border-escuro bg-destaque px-5 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                  >
                    Começar por aqui <ArrowRight className="size-5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ---------- 02 Modalidades: índice de revista ---------- */}
        <section id="modalidades" className="scroll-mt-24 px-5 py-16 sm:px-8" aria-labelledby="modalidades-titulo">
          <div className="mx-auto max-w-6xl">
            <CabecalhoSecao
              numero="02"
              titulo={
                <>
                  Cinco frentes,
                  <br />
                  <span className="text-principal">um só cuidado</span>
                </>
              }
              nota="abre uma por uma ↓"
            />
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-corpo">
              As modalidades se combinam conforme a sua fase — não são produtos isolados. Toque
              numa frente pra abrir a ficha dela.
            </p>

            <div className="mt-10 border-t-[3px] border-escuro">
              {MODALIDADES.map((m) => {
                const abertaAqui = aberta === m.id;
                return (
                  <article key={m.id} className="border-b-2 border-escuro">
                    <button
                      type="button"
                      onClick={() => setAberta(abertaAqui ? "" : m.id)}
                      aria-expanded={abertaAqui}
                      className={`grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-4 px-2 py-5 text-left transition sm:gap-8 sm:px-4 ${
                        abertaAqui ? "bg-white" : "hover:bg-white/70"
                      }`}
                    >
                      <span className="font-mono text-sm font-bold text-claro">{m.numero}</span>
                      <span>
                        <span className="font-display text-4xl font-bold uppercase leading-none tracking-tight text-escuro sm:text-5xl">
                          {m.nome}
                        </span>
                        <span className="mt-1 block font-hand text-2xl leading-tight text-destaque">
                          {m.chamada.toLowerCase()}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className={`grid size-10 shrink-0 translate-y-1 place-items-center border-2 border-escuro transition ${
                          abertaAqui ? "rotate-45 bg-principal text-white" : "bg-white text-escuro"
                        }`}
                      >
                        <Plus className="size-5" strokeWidth={3} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {abertaAqui && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduzir ? 0 : 0.32 }}
                          className="overflow-hidden bg-white"
                        >
                          <div className="grid gap-6 px-4 pb-8 pt-1 sm:px-16 lg:grid-cols-[1.2fr_0.8fr]">
                            <p className="max-w-xl text-lg leading-relaxed text-corpo">{m.descricao}</p>
                            <div>
                              <ul className="space-y-2 font-mono text-[13px] font-semibold uppercase tracking-wide text-tinta">
                                {m.pontos.map((p) => (
                                  <li key={p} className="flex items-center gap-2.5">
                                    <span aria-hidden className="grid size-4 shrink-0 place-items-center border-2 border-escuro bg-principal text-white">
                                      <Check className="size-3" strokeWidth={4} />
                                    </span>
                                    {p}
                                  </li>
                                ))}
                              </ul>
                              <button
                                type="button"
                                onClick={() => escolherModalidade(m.id)}
                                className="hard-sm mt-6 inline-flex items-center gap-2 border-2 border-escuro bg-escuro px-5 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-principal hover:shadow-none"
                              >
                                {m.cta} <ArrowRight className="size-4" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-corpo">
              <span className="font-hand text-2xl text-destaque">não sabe por onde começar?</span>
              <span className="font-semibold">
                Normal. Na primeira aula a equipe indica a combinação certa.
              </span>
              <a href="#agendar" className="font-display text-lg font-bold uppercase tracking-wide text-principal underline decoration-[3px] underline-offset-4">
                Conversar com a equipe
              </a>
            </p>
          </div>
        </section>

        {/* ---------- 03 Mesma hora: fichas de aluno ---------- */}
        <section id="mesma-hora" className="scroll-mt-24 px-5 py-16 sm:px-8" aria-label="Mesma hora, treinos diferentes">
          <div className="mx-auto max-w-6xl">
            <CabecalhoSecao
              numero="03"
              titulo={
                <>
                  Mesma hora.
                  <br />
                  <span className="text-principal">Treinos diferentes.</span>
                </>
              }
              nota="é esse o ponto da turma reduzida"
            />
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-corpo">
              Ninguém faz “o treino da turma”. Exercícios, cargas e progressões são de cada aluno
              — três fichas da mesma aula, pra você ver como funciona:
            </p>
            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
              {PESSOAS.map((p, i) => (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: reduzir ? 0 : 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: reduzir ? 0 : i * 0.1, duration: 0.45 }}
                  className={`hard relative border-2 border-escuro bg-white py-6 pl-12 pr-6 ${p.giro}`}
                >
                  <div aria-hidden className="punch absolute inset-y-0 left-0 w-9 border-r border-dashed border-areia" />
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-claro">
                    Ficha do aluno
                  </p>
                  <h3 className="mt-1 font-display text-4xl font-bold uppercase leading-none text-escuro">
                    {p.nome}
                  </h3>
                  <p className="mt-1 font-hand text-[22px] leading-tight text-destaque">{p.contexto}</p>
                  <dl className="mt-5 space-y-4">
                    {[
                      ["Treino do dia", p.treino],
                      ["Foco", p.foco],
                      ["Ajuste do professor", p.ajuste],
                    ].map(([rotulo, valor]) => (
                      <div key={rotulo} className="border-t border-dashed border-areia pt-3">
                        <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-corpo">
                          {rotulo}
                        </dt>
                        <dd className="mt-0.5 font-semibold leading-snug text-tinta">{valor}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.article>
              ))}
            </div>
            <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-corpo">
              * Exemplos ilustrativos de como a individualização funciona
            </p>
          </div>
        </section>

        {/* ---------- 04 Semana: diário de treino ---------- */}
        <section id="semana" className="scroll-mt-24 px-5 py-16 sm:px-8" aria-labelledby="semana-titulo">
          <div className="mx-auto max-w-6xl">
            <CabecalhoSecao
              numero="04"
              titulo={
                <>
                  Diário de <span className="text-destaque">uma semana</span>
                </>
              }
              nota="quinta é o dia de correr junto"
            />
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-corpo">
              Exemplo de como as frentes se encaixam na rotina. Sua grade real é montada no
              agendamento, conforme objetivo e disponibilidade.
            </p>
            <ol className="mt-10 grid border-[3px] border-escuro bg-white sm:grid-cols-2 lg:grid-cols-3">
              {SEMANA.map((d, i) => (
                <li
                  key={d.dia}
                  className={`relative p-6 ${d.destaque ? "bg-principal text-white" : ""} ${
                    i % 3 !== 2 ? "lg:border-r-2 lg:border-escuro/15" : ""
                  } ${i < 3 ? "lg:border-b-2 lg:border-escuro/15" : ""} border-b-2 border-escuro/15 last:border-b-0 sm:[&:nth-child(odd)]:border-r-2 sm:[&:nth-child(odd)]:border-escuro/15 lg:[&:nth-child(odd)]:border-r-2`}
                >
                  <p className="flex items-baseline justify-between">
                    <span className={`font-display text-3xl font-bold uppercase leading-none ${d.destaque ? "text-white" : "text-escuro"}`}>
                      {d.dia}
                    </span>
                    <span className={`font-mono text-xs font-bold tracking-[0.2em] ${d.destaque ? "text-white/80" : "text-claro"}`}>
                      {d.abrev}
                    </span>
                  </p>
                  <p className={`mt-3 leading-relaxed ${d.destaque ? "text-white/95" : "text-corpo"}`}>{d.texto}</p>
                  {d.destaque && (
                    <p className="stamp mt-4 inline-block -rotate-2 px-2.5 py-1 font-display text-base font-bold uppercase text-white">
                      Presencial
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- 05 Corrida + quem comanda ---------- */}
        <section id="corrida" className="scroll-mt-24 px-5 py-16 sm:px-8" aria-labelledby="corrida-titulo">
          <div className="mx-auto max-w-6xl">
            <div className="hard-blue relative overflow-hidden border-[3px] border-escuro bg-destaque text-white">
              {/* Linhas de pista */}
              <svg aria-hidden viewBox="0 0 1200 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-32 w-full opacity-35">
                {[18, 58, 98, 138].map((y) => (
                  <line key={y} x1="0" y1={y} x2="1200" y2={y - 26} stroke="#fff" strokeWidth="3" />
                ))}
                {[240, 520, 800, 1040].map((x) => (
                  <line key={x} x1={x} y1="160" x2={x + 90} y2="0" stroke="#fff" strokeWidth="2" strokeDasharray="10 12" />
                ))}
              </svg>
              <div className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-ceu-2">
                    05 — Assessoria de corrida
                  </p>
                  <h2 id="corrida-titulo" className="mt-3 font-display text-6xl font-bold uppercase leading-[0.9] tracking-tight sm:text-7xl">
                    Quinta é dia
                    <br />
                    de correr junto.
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/95">
                    Não sozinho com uma planilha: planejamento individual, encontro presencial toda
                    semana pra observar sua mecânica, ajustar esforço e tirar dúvidas. E uma
                    comunidade que comemora cada conquista, do primeiro quilômetro à linha de
                    chegada.
                  </p>
                  <ul className="mt-6 space-y-2 font-mono text-[13px] font-semibold uppercase tracking-wide">
                    {["Planilha personalizada", "Presencial às quintas", "Mecânica observada de perto", "Comunidade de corredores"].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span aria-hidden className="grid size-4 shrink-0 place-items-center border-2 border-white bg-principal">
                          <Check className="size-3" strokeWidth={4} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => escolherModalidade("corrida")}
                    className="mt-8 inline-flex items-center gap-2 border-2 border-escuro bg-white px-6 py-3.5 font-display text-xl font-bold uppercase tracking-wide text-destaque shadow-[7px_7px_0_0_#530d0d] transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
                  >
                    Quero correr com a ATIVA <ArrowRight className="size-5" />
                  </button>
                </div>
                <aside className="hard h-fit -rotate-1 border-2 border-escuro bg-papel p-6 text-tinta sm:p-7">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-claro">
                    Quem comanda
                  </p>
                  <p className="mt-2 font-display text-4xl font-bold uppercase leading-[0.95] text-escuro">
                    Adriano
                    <br />
                    Bitencourt
                  </p>
                  <dl className="mt-4 space-y-2.5 font-mono text-[13px] leading-relaxed">
                    {[
                      ["Formação", "Ed. Física — UFRGS"],
                      ["Pós", "Treinamento de Força (em curso)"],
                      ["Papel", "Proprietário da ATIVA"],
                      ["Quinta", "Comanda o treino de corrida"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex gap-3 border-b border-dashed border-areia pb-2">
                        <dt className="w-20 shrink-0 font-bold uppercase text-claro">{k}</dt>
                        <dd className="font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 leading-relaxed text-corpo">
                    Ao redor dele, equipe multidisciplinar: <strong className="text-tinta">Marcus</strong>{" "}
                    na fisioterapia e no pilates, <strong className="text-tinta">Paula</strong> na
                    nutrição. Cuidado integral, sem reduzir você a um sintoma ou a um número.
                  </p>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 06 Agendamento: ficha destacável ---------- */}
        <section id="agendar" className="scroll-mt-24 px-5 py-16 sm:px-8" aria-labelledby="agendar-titulo">
          <div className="mx-auto max-w-3xl">
            <CabecalhoSecao
              numero="06"
              titulo={
                <>
                  Ficha da <span className="text-principal">primeira aula</span>
                </>
              }
              nota="preenche aqui, cola no direct"
            />
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-corpo">
              Quatro perguntas rápidas. No fim, a mensagem já vai pronta pro direct da ATIVA — é
              só copiar e enviar.
            </p>

            <div className="relative mt-10">
              <div aria-hidden className="flex items-center gap-2 px-1 text-claro">
                <Scissors className="size-4 -scale-x-100" />
                <span className="cutline flex-1" />
              </div>
              <div className="hard border-2 border-escuro bg-white p-6 sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-corpo">
                    Passo {passo + 1} de 4
                  </p>
                  <div className="flex gap-1.5" aria-hidden>
                    {[0, 1, 2, 3].map((i) => (
                      <span key={i} className={`h-3 w-9 border-2 border-escuro ${i <= passo ? "bg-principal" : "bg-papel"}`} />
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={passo}
                    initial={{ opacity: 0, x: reduzir ? 0 : 26 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: reduzir ? 0 : -26 }}
                    transition={{ duration: reduzir ? 0 : 0.3 }}
                  >
                    <h3 className="mt-5 font-display text-4xl font-bold uppercase leading-none text-escuro">
                      {perguntas[passo]}
                    </h3>

                    {passo === 0 && (
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {MODALIDADES.map((m) => {
                          const ativo = modalidade === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              aria-pressed={ativo}
                              onClick={() => setModalidade(m.id)}
                              className={`flex items-center gap-3 border-2 px-4 py-3.5 text-left transition ${
                                ativo
                                  ? "hard-sm border-escuro bg-papel"
                                  : "border-escuro/25 hover:border-escuro"
                              }`}
                            >
                              <span aria-hidden className={`grid size-6 shrink-0 place-items-center border-2 border-escuro ${ativo ? "bg-principal text-white" : "bg-white text-transparent"}`}>
                                <Check className="size-4" strokeWidth={3.5} />
                              </span>
                              <span>
                                <span className="block font-display text-2xl font-semibold uppercase leading-none text-escuro">{m.nome}</span>
                                <span className="mt-0.5 block font-mono text-[11px] font-semibold uppercase tracking-wide text-corpo">{m.chamada}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {passo === 1 && (
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {OBJETIVOS.map((o) => {
                          const ativo = objetivo === o;
                          return (
                            <button
                              key={o}
                              type="button"
                              aria-pressed={ativo}
                              onClick={() => setObjetivo(o)}
                              className={`flex items-center gap-3 border-2 px-4 py-3.5 text-left font-semibold transition ${
                                ativo ? "hard-sm border-escuro bg-ceu text-tinta" : "border-escuro/25 text-corpo hover:border-escuro"
                              }`}
                            >
                              <span aria-hidden className={`grid size-6 shrink-0 place-items-center border-2 border-escuro ${ativo ? "bg-destaque text-white" : "bg-white text-transparent"}`}>
                                <Check className="size-4" strokeWidth={3.5} />
                              </span>
                              {o}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {passo === 2 && (
                      <div className="mt-6 space-y-7">
                        <div>
                          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-claro">Dia preferido</p>
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            {DIAS.map((d) => (
                              <button
                                key={d}
                                type="button"
                                aria-pressed={dia === d}
                                onClick={() => setDia(d)}
                                className={`border-2 px-4 py-2.5 font-display text-xl font-semibold uppercase tracking-wide transition ${
                                  dia === d ? "hard-sm border-escuro bg-escuro text-white" : "border-escuro/25 text-corpo hover:border-escuro"
                                }`}
                              >
                                {d}
                                {d === "Quinta" && modalidade === "corrida" ? " · corrida" : ""}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-claro">Período</p>
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            {PERIODOS.map((p) => (
                              <button
                                key={p}
                                type="button"
                                aria-pressed={periodo === p}
                                onClick={() => setPeriodo(p)}
                                className={`border-2 px-4 py-2.5 font-display text-xl font-semibold uppercase tracking-wide transition ${
                                  periodo === p ? "hard-sm border-escuro bg-principal text-white" : "border-escuro/25 text-corpo hover:border-escuro"
                                }`}
                              >
                                {p}
                              </button>
                            ))}
                          </div>
                        </div>
                        <p className="font-hand text-2xl leading-tight text-destaque">
                          é só preferência — a equipe confirma os horários na resposta
                        </p>
                      </div>
                    )}

                    {passo === 3 && (
                      <div className="mt-6 space-y-6">
                        <label className="block">
                          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-claro">
                            Seu nome (opcional)
                          </span>
                          <input
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Como a equipe pode te chamar?"
                            className="mt-2 w-full border-2 border-escuro bg-papel px-4 py-3.5 text-lg font-semibold text-tinta outline-none placeholder:font-normal placeholder:text-corpo/60 focus:bg-white focus:shadow-[4px_4px_0_0_#2762f2]"
                          />
                        </label>
                        <div className="border-2 border-dashed border-escuro/50 bg-papel p-5">
                          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-destaque">
                            Sua mensagem pronta
                          </p>
                          <pre className="mt-3 whitespace-pre-wrap font-mono text-[14px] font-medium leading-relaxed text-tinta">
                            {mensagem}
                          </pre>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={copiarMensagem}
                            className="hard-sm inline-flex items-center gap-2 border-2 border-escuro bg-white px-5 py-3 font-display text-lg font-bold uppercase tracking-wide text-destaque transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                          >
                            {copiado ? <Check className="size-5" /> : <Copy className="size-5" />}
                            {copiado ? "Copiada!" : "Copiar mensagem"}
                          </button>
                          <a
                            href={INSTAGRAM_DIRECT}
                            target="_blank"
                            rel="noreferrer"
                            className="hard-sm inline-flex items-center gap-2 border-2 border-escuro bg-principal px-5 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                          >
                            <InstagramIcon className="size-5" /> Abrir o direct
                          </a>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-9 flex items-center justify-between border-t-2 border-escuro pt-5">
                  <button
                    type="button"
                    onClick={() => setPasso((p) => Math.max(0, p - 1))}
                    disabled={passo === 0}
                    className="inline-flex items-center gap-1 px-3 py-2 font-display text-lg font-semibold uppercase tracking-wide text-corpo transition enabled:hover:text-escuro disabled:opacity-35"
                  >
                    <ChevronLeft className="size-5" /> Voltar
                  </button>
                  {passo < 3 ? (
                    <button
                      type="button"
                      onClick={() => setPasso((p) => Math.min(3, p + 1))}
                      className="hard-sm inline-flex items-center gap-2 border-2 border-escuro bg-escuro px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-principal hover:shadow-none"
                    >
                      Continuar <ArrowRight className="size-5" />
                    </button>
                  ) : (
                    <p className="flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide text-destaque">
                      <CalendarCheck className="size-5" /> Pronto pra enviar
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 07 Local: ficha técnica + FAQ ---------- */}
        <section id="local" className="scroll-mt-24 px-5 py-16 sm:px-8" aria-labelledby="local-titulo">
          <div className="mx-auto max-w-6xl">
            <CabecalhoSecao
              numero="07"
              titulo={
                <>
                  Ficha técnica
                  <br />
                  <span className="text-principal">do endereço</span>
                </>
              }
              nota="centro, com elevador"
            />
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="hard border-2 border-escuro bg-white">
                <dl className="font-mono text-[14px] leading-relaxed">
                  {[
                    ["Endereço", "Rua Lindolfo Collor, 439 — Centro"],
                    ["Cidade", "São Leopoldo/RS · CEP 93010-080"],
                    ["Horários*", "Seg–sex 6h–22h · Sáb 6h–12h30"],
                    ["Formato", "Aulas pré-agendadas, turmas reduzidas"],
                    ["Benefício", "Wellhub (GymPass) aceito"],
                    ["Prédio", "Elevador · estacionamentos próximos"],
                    ["Instagram", "@ativa.treinopersonalizado"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-0.5 border-b border-dashed border-areia px-6 py-3.5 last:border-0 sm:flex-row sm:gap-4">
                      <dt className="w-32 shrink-0 font-bold uppercase tracking-wide text-claro">{k}</dt>
                      <dd className="font-semibold text-tinta">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-escuro px-6 py-5">
                  <p className="max-w-xs text-sm font-semibold text-corpo">
                    * Horários de referência — confirme o seu no agendamento; a grade pode variar
                    por modalidade.
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Rua+Lindolfo+Collor+439+Centro+S%C3%A3o+Leopoldo+RS"
                    target="_blank"
                    rel="noreferrer"
                    className="hard-sm inline-flex items-center gap-2 border-2 border-escuro bg-principal px-5 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                  >
                    <MapPin className="size-5" /> Traçar rota
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-display text-4xl font-bold uppercase leading-none text-escuro">
                  Antes de você perguntar
                </h3>
                <div className="mt-6 border-t-[3px] border-escuro">
                  {[
                    [
                      "Preciso já ser forte ou flexível pra começar?",
                      "Não. Pilates e treino na ATIVA partem do seu ponto atual, com progressões graduais. Força e mobilidade são resultado do processo, não pré-requisito.",
                    ],
                    [
                      "A turma é reduzida, mas o treino é igual pra todos?",
                      "Não — esse é justamente o diferencial. Na mesma aula, cada aluno segue exercícios, cargas e progressões próprios, com o professor observando e ajustando.",
                    ],
                    [
                      "Como funciona a primeira aula?",
                      "Você escolhe modalidade, objetivo e preferência de dia aqui na página, copia a mensagem pronta e envia no direct. A equipe confirma os horários disponíveis e te recebe pra conhecer o espaço e o método.",
                    ],
                    [
                      "Posso usar meu Wellhub?",
                      "A ATIVA aceita Wellhub. Pergunte no direct quais modalidades estão incluídas no seu plano e como funciona o pré-agendamento pelo benefício.",
                    ],
                  ].map(([pergunta, resposta], i) => (
                    <div key={pergunta} className="border-b-2 border-escuro">
                      <button
                        type="button"
                        onClick={() => setFaq(faq === i ? -1 : i)}
                        aria-expanded={faq === i}
                        className="flex w-full items-baseline gap-4 px-1 py-4 text-left"
                      >
                        <span className="font-mono text-xs font-bold text-claro">P{i + 1}</span>
                        <span className="flex-1 font-display text-2xl font-semibold uppercase leading-tight tracking-wide text-escuro">
                          {pergunta}
                        </span>
                        <Plus className={`size-5 shrink-0 translate-y-0.5 text-principal transition-transform ${faq === i ? "rotate-45" : ""}`} strokeWidth={3} />
                      </button>
                      <AnimatePresence initial={false}>
                        {faq === i && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduzir ? 0 : 0.3 }}
                            className="overflow-hidden"
                          >
                            <span className="block pb-5 pl-10 pr-2 leading-relaxed text-corpo">{resposta}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Footer ---------- */}
        <footer className="border-t-[3px] border-escuro bg-escuro text-papel">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <div>
                <p className="flex items-center gap-3">
                  <Image
                    src={LOGO_ATIVA}
                    alt=""
                    width={52}
                    height={52}
                    className="rounded-full border-2 border-papel"
                  />
                  <span className="font-display text-6xl font-bold uppercase leading-none tracking-tight">
                    Ativa
                  </span>
                </p>
                <p className="mt-3 max-w-md leading-relaxed text-papel/85">
                  Pilates, força, corrida, fisioterapia e nutrição — turma pequena, treino só seu,
                  no Centro de São Leopoldo.
                </p>
              </div>
              <a
                href="#agendar"
                className="inline-flex items-center gap-2 border-2 border-papel bg-principal px-6 py-3.5 font-display text-xl font-bold uppercase tracking-wide text-white shadow-[7px_7px_0_0_#2762f2] transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
              >
                Agendar a primeira aula <ArrowRight className="size-5" />
              </a>
            </div>
            <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/20 pt-6 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-papel/70 sm:flex-row">
              <p>Rua Lindolfo Collor, 439 · Centro · São Leopoldo/RS</p>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-papel hover:text-white">
                <InstagramIcon className="size-4" /> @ativa.treinopersonalizado
              </a>
              <p>Seg–sex 6h–22h* · Sáb 6h–12h30*</p>
            </div>
          </div>
          <div className="h-2 bg-principal" aria-hidden />
        </footer>
      </main>
    </div>
  );
}
