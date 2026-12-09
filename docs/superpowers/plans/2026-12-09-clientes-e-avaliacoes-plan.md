# Clientes e Avaliações do Google Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Nova seção "Clientes" na Home com fotos/vídeos de clientes e avaliações do Google cadastradas à mão.

**Architecture:** Os dados ficam em `src/data/content.js` (`clientMedia`, `googleReviews`). Funções puras em `src/components/Clients/clientsData.js` decidem o que aparece e formatam valores. Os componentes `ClientMediaGrid`, `GoogleReviews` e `Clients` renderizam a seção. A Home só inclui a seção e o item "Clientes" do menu quando há conteúdo.

**Tech Stack:** React 19, Vite, CSS puro com as variáveis de `src/index.css`, Vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-09-clientes-e-avaliacoes-design.md`
**Mockup aprovado:** `.superpowers/brainstorm/343-1796838076/content/clientes-secao.html` (referência de visual; copie classes/medidas à vontade)

## Global Constraints

- Sem API do Google, sem widget de terceiros, sem backend e sem dependências novas.
- `profileUrl`: `https://share.google/y5GVilCadsr4iO1fs`; `writeReviewUrl`: `https://g.page/r/CdRYSnNP5nGoEBM/review`. Os dois links abrem em nova aba (`target="_blank" rel="noopener noreferrer"`).
- O bloco de avaliações aparece só com **3 ou mais** itens (`MIN_REVIEWS = 3`); o bloco de mídia aparece só com 1 ou mais itens; se os dois estiverem vazios, a seção e o item do menu não aparecem.
- Vídeo: `preload="none"`, sem autoplay até o clique; depois do clique toca com som e `controls`.
- Textos da interface em português, como no mockup: rótulo "Clientes", título "Quem já trabalha comigo", frase "Negócios de verdade, com resultado de verdade. Veja quem já usa as placas, os sites e os sistemas.", botões "Ver no Google" e "Deixe sua avaliação".
- Comentário obrigatório acima de `googleReviews`: `// ATUALIZAR À MÃO: nota, total e avaliações não se atualizam sozinhos.`
- Títulos em `var(--font-heading)` (Alice, peso 400), cores das variáveis de `:root`. Use `.section-label` e `.section-title` globais.
- Arquivos de mídia de clientes ficam em `src/assets/clientes/`.

## Review Focus

- Data `'2026-11'` exibida como "novembro de 2026" em qualquer fuso (não usar `new Date('2026-11')`, que é UTC e vira outubro no Brasil). → teste em Task 1.
- Nota fracionada (ex.: 4,7): mostra "4,7" com vírgula e as estrelas arredondam (`★★★★★` para 4,7, `★★★★☆` para 4,2). → teste em Task 1.
- Vídeo sem `poster`: o cartão ainda mostra o botão de play sobre o fundo `--bg-alt`, sem imagem quebrada. → teste em Task 2.
- Item sem `person`: a legenda mostra só o negócio e o serviço, sem "undefined". → teste em Task 2.
- Avaliação com texto longo: o cartão cresce e não corta o texto. Fica para a revisão visual na Task 4 (sem teste automático).

---

### Task 1: Dados e funções puras

**Files:**
- Modify: `src/data/content.js` (adicionar exports ao final, antes de `socials` ou depois, tanto faz)
- Create: `src/components/Clients/clientsData.js`
- Test: `src/components/Clients/clientsData.test.js`, `src/data/content.test.js`

**Interfaces:**
- Produces, em `content.js`:
  - `clientMedia: Array<{ id: string, type: 'photo'|'video', src: string, poster?: string, duration?: string, business: string, person?: string, service: string }>` → começa `[]`
  - `googleReviews: { rating: number, total: number, profileUrl: string, writeReviewUrl: string, items: Array<{ id: string, author: string, rating: number, text: string, date: 'YYYY-MM' }> }` → `rating: 0, total: 0, items: []` e as duas URLs dos Global Constraints
- Produces, em `clientsData.js`:
  - `MIN_REVIEWS = 3`
  - `shouldShowReviews(reviews) => boolean` → `reviews.items.length >= MIN_REVIEWS`
  - `shouldShowMedia(media) => boolean` → `media.length > 0`
  - `hasClientsContent(media, reviews) => boolean`
  - `formatRating(n) => string` → `'5,0'`, `'4,7'`
  - `renderStars(n) => string` → 5 caracteres, `Math.round(n)` de `★` e o resto `☆`
  - `formatMonthYear('YYYY-MM') => string` → `'novembro de 2026'` (montar com `new Date(ano, mes - 1, 1)` + `Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })`)

- [ ] **Step 1: Write the failing tests**

`clientsData.test.js`:
- `shouldShowReviews` → false com 2 itens, true com 3
- `shouldShowMedia([])` → false; com 1 item → true
- `hasClientsContent([], {items: []})` → false; com 1 mídia → true; com 3 avaliações → true
- `formatRating(5)` → `'5,0'`; `formatRating(4.7)` → `'4,7'`
- `renderStars(5)` → `'★★★★★'`; `renderStars(4.7)` → `'★★★★★'`; `renderStars(4.2)` → `'★★★★☆'`
- `formatMonthYear('2026-11')` → `'novembro de 2026'`; `formatMonthYear('2026-01')` → `'janeiro de 2026'`

`content.test.js` (novo `it`): `googleReviews.profileUrl` e `writeReviewUrl` iguais às URLs dos Global Constraints; `Array.isArray(clientMedia)`; cada item de `googleReviews.items` tem `date` que casa com `/^\d{4}-\d{2}$/`.

- [ ] **Step 2: Run** `npx vitest run src/components/Clients src/data` → FAIL (módulo não existe / exports ausentes)
- [ ] **Step 3: Implementar** os exports acima, com o comentário "ATUALIZAR À MÃO" acima de `googleReviews`
- [ ] **Step 4: Run** `npx vitest run src/components/Clients src/data` → PASS
- [ ] **Step 5: Commit** `feat: dados de clientes e avaliacoes do Google`

### Task 2: `ClientMediaGrid`

**Files:**
- Create: `src/components/Clients/ClientMediaGrid.jsx`, `src/components/Clients/Clients.css` (estilos da seção inteira; esta task cobre a grade)
- Test: `src/components/Clients/ClientMediaGrid.test.jsx`

**Interfaces:**
- Consumes: formato de `clientMedia` (Task 1)
- Produces: `ClientMediaGrid({ media })`

Comportamento: grade `auto-fill, minmax(240px, 1fr)`, cartões 4:5 com cantos de 18px. Selo no canto: "Foto" ou "Depoimento" (+ ` · ${duration}` se houver). Legenda: negócio em destaque e abaixo `[person, service]` filtrado e unido com " · ". Foto: `<img alt="{person ou business} · {business}" loading="lazy">`. Vídeo: antes do clique mostra o poster (se houver) e um `<button aria-label="Assistir depoimento de {business}">`; o clique troca por `<video src controls autoPlay preload="none" poster>`. Cada vídeo tem estado próprio.

- [ ] **Step 1: Write the failing tests**
  - renderiza uma foto com `getByRole('img')` e a legenda "Rango do Bicho"
  - item sem `person` → legenda contém o serviço e `queryByText(/undefined/)` é null
  - vídeo: antes do clique, `container.querySelector('video')` é null e o botão "Assistir depoimento de Canecas da Dri" existe; depois do `fireEvent.click`, o `video` existe com `controls`
  - vídeo sem `poster`: botão presente, nenhum `img` renderizado
  - selo "Depoimento · 0:42" aparece quando `duration: '0:42'`
- [ ] **Step 2: Run** `npx vitest run src/components/Clients/ClientMediaGrid.test.jsx` → FAIL
- [ ] **Step 3: Implementar** o componente e os estilos da grade seguindo o mockup
- [ ] **Step 4: Run** o mesmo comando → PASS
- [ ] **Step 5: Commit** `feat: grade de fotos e depoimentos de clientes`

### Task 3: `GoogleReviews`

**Files:**
- Create: `src/components/Clients/GoogleReviews.jsx`
- Modify: `src/components/Clients/Clients.css`
- Test: `src/components/Clients/GoogleReviews.test.jsx`

**Interfaces:**
- Consumes: `googleReviews` (Task 1); `formatRating`, `renderStars`, `formatMonthYear` (Task 1)
- Produces: `GoogleReviews({ reviews })`

Comportamento: faixa de resumo com o "G" em círculo branco, nota grande (`formatRating`), estrelas com `aria-label="Nota {rating} de 5"`, texto `"{total} avaliações no Google"`, link "Ver no Google" (`btn btn--outline`) para `profileUrl` e link "Deixe sua avaliação" (`btn btn--primary`) para `writeReviewUrl`. Abaixo vêm os cartões em grade `minmax(300px, 1fr)` com fundo `--bg-alt-2`: estrelas, texto entre aspas curvas, avatar com a inicial do autor, nome e `formatMonthYear(date)`.

- [ ] **Step 1: Write the failing tests**
  - com fixture `rating 4.7, total 12` e 3 itens: aparece "4,7" e "12 avaliações no Google"
  - link "Deixe sua avaliação" tem `href` = `https://g.page/r/CdRYSnNP5nGoEBM/review` e `target="_blank"`; o link "Ver no Google" tem `href` = `https://share.google/y5GVilCadsr4iO1fs`
  - renderiza os 3 autores e "novembro de 2026" para `date: '2026-11'`
- [ ] **Step 2: Run** `npx vitest run src/components/Clients/GoogleReviews.test.jsx` → FAIL
- [ ] **Step 3: Implementar** o componente e os estilos
- [ ] **Step 4: Run** o mesmo comando → PASS
- [ ] **Step 5: Commit** `feat: bloco de avaliacoes do Google`

### Task 4: Seção `Clients`, Home e menu

**Files:**
- Create: `src/components/Clients/Clients.jsx`
- Modify: `src/pages/Home.jsx`, `src/components/Header/Header.jsx`
- Test: `src/components/Clients/Clients.test.jsx`, `src/components/Header/Header.test.jsx`

**Interfaces:**
- Consumes: `ClientMediaGrid`, `GoogleReviews`, `shouldShowMedia`, `shouldShowReviews`, `hasClientsContent`, `clientMedia`, `googleReviews`
- Produces: `Clients({ media, reviews })` → `<section id="clientes" className="clients">`, ou `null` se `!hasClientsContent`; `Header({ name, showClients = false })` → quando `true`, insere `{ id: 'clientes', label: 'Clientes' }` logo depois de "Projetos" (também na lista passada a `useActiveSection`)

Home: `<Clients media={clientMedia} reviews={googleReviews} />` entre `<Projects>` e `<Skills>`; `<Header name={about.name} showClients={hasClientsContent(clientMedia, googleReviews)} />`.

- [ ] **Step 1: Write the failing tests**
  - `Clients` com listas vazias → `container` vazio
  - com 1 mídia e 2 avaliações → mostra "Quem já trabalha comigo" e a grade, sem "Deixe sua avaliação"
  - com 0 mídia e 3 avaliações → mostra o bloco de avaliações, sem o botão "Assistir depoimento"
  - `Header` com `showClients` → link "Clientes" existe; sem a prop → `queryByRole('link', { name: 'Clientes' })` é null (o teste atual dos 4 links continua passando)
- [ ] **Step 2: Run** `npx vitest run src/components/Clients src/components/Header` → FAIL
- [ ] **Step 3: Implementar** `Clients`, a prop do Header e a ligação na Home
- [ ] **Step 4: Run** `npx vitest run` (todos) e `npm run lint` → tudo PASS, sem erros de lint
- [ ] **Step 5: Revisão visual:** cadastre temporariamente 2 mídias e 3 avaliações de exemplo, rode `npm run dev`, compare com o mockup em desktop e em 375px de largura (inclusive uma avaliação com texto longo). **Remova os exemplos** antes de commitar.
- [ ] **Step 6: Commit** `feat: secao Clientes na Home com menu condicional`
