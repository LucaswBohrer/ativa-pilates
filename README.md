# ATIVA Pilates — site conceito vivo

Projeto de prospecção criado para apresentar uma experiência digital completa para a
ATIVA | Pilates, Funcional & Corrida, de São Leopoldo/RS. Não é um HTML estático:
é uma aplicação React com estado, explorador de modalidades e agendamento
interativo da primeira aula que monta a mensagem pronta para o direct do Instagram.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Motion (Framer Motion)
- Lucide React

## Experiência (v3 — ficha de treino impressa)

Direção visual: revista esportiva de bairro / ficha de treino em papel —
pauta, grão, cantos duros, sombra offset, mono pra dado real, anotações à
mão e o logo real do studio como carimbo. Paleta derivada pelo método da
proporção áurea a partir do vermelho #D92323 (destaque #2762F2, claro
#CF4F4F, escuro #530D0D), usada em blocos chapados.

- Capa com manchete condensada + ficha do studio com fita adesiva e carimbo
- Triagem "como o seu corpo está hoje?" com checkboxes que pré-selecionam
  a modalidade no agendamento
- Modalidades como índice de revista (acordeão numerado com ficha de cada
  frente e CTA que pré-seleciona no agendamento)
- Fichas de aluno furadas demonstrando o treino individualizado
- Diário da semana em grade de treino, quinta de corrida em destaque
- Bloco azul de corrida com linhas de pista + ficha de quem comanda
- Agendamento como ficha destacável em 4 passos, mensagem pronta pra
  copiar e botão para o direct do Instagram
- Ficha técnica do endereço + FAQ numerado
- Menu mobile em índice numerado e `prefers-reduced-motion`

Nota: as fotos dos posts do Instagram não são acessíveis pelas ferramentas
disponíveis (sem URLs de mídia); o único asset real usado é o logo do
perfil. Nenhuma foto de banco de imagens foi usada como se fosse do studio.

## Conteúdo e limites do conceito

Os dados públicos usados foram verificados em 14/12/2026 (ver
`../pesquisa.md`): modalidades integradas, turmas reduzidas com treino
individualizado, corrida presencial às quintas com o prof. Adriano, Wellhub,
endereço na R. Lindolfo Collor, 439, Centro de São Leopoldo.

Decisões por dados não confirmados:

- **WhatsApp não verificado** (4 números divergentes nas fontes) → o CTA de
  agendamento aponta para o direct do Instagram, sem `wa.me` chutado.
- **Horários divergentes** entre Google e Wellhub → sem status "aberto agora";
  a grade do Google aparece como referência a confirmar no agendamento.
- **Avaliação 5,00/32** pode estar desatualizada → omitida do site.
- **Preços não publicados** → nenhum valor exibido (R$ 319,99 é da Wellhub,
  não do studio). Sala do endereço (404/407/408) também não é afirmada.

## Rodar localmente

```bash
npm install
npm run dev
```

## Validar

```bash
npm run lint
npm run typecheck
npm run build
```

## Autoria e remoção (nota do autor)

Projeto de autoria de **Lucas Bohrer** — esboço conceito de prospecção.
Uso comercial somente mediante contrato (ver `LICENSE`).

Camadas de identificação de autoria, para remover quando o cliente fechar:

1. **Canvas diagonal + selo fixo** — `components/SurfaceFinish.tsx`
   (importado em `app/layout.tsx`). Remover o componente e o import.
2. **Meta tags de autor/copyright** — campo `authors`/`creator`/`other`
   em `app/layout.tsx`.
3. **Assinatura no console** — `console.log` dentro de
   `components/SurfaceFinish.tsx` (some junto com o item 1).
4. **Atributo discreto** — `data-conceito="lucas-bohrer"` no `<body>`
   em `app/layout.tsx`.
5. **Comentários de autoria** — topo de `app/layout.tsx`, `app/page.tsx`,
   `components/Experience.tsx`, `components/Hero.tsx`, `components/Header.tsx`,
   `components/Modalidades.tsx`, `components/Agendamento.tsx`,
   `components/Secoes.tsx`, `components/Reveal.tsx` e `data/site.ts`.
6. **LICENSE** — arquivo na raiz do repo; substituir pela licença do
   contrato fechado.

## Redesign v2 — identidade própria + paleta áurea (14/12/2026)

Direção "jornada do corpo": respiração guiada, curvas orgânicas, trilho
lateral, modalidades em trilha horizontal, semana do aluno e agendamento
conversacional em passos. Estrutura deliberadamente distinta de outros
conceitos do autor.

Paleta pelo método da proporção áurea a partir do vermelho principal
`#D92323` (HSB 0° · 83,9% · 85,1%):
- destaque: matiz −137,5° = 222,5°, brilho 95% → `#2762F2`
- claro: saturação 61,8%, brilho 81% → `#CF4F4F`
- escuro: brilho 85,1% × 0,382 = 32,5% → `#530D0D`
Neutros = misturas dessas derivações com branco (papel `#FDF8F8`,
areia `#F6DFDF`, céu `#EEF2FE`).
