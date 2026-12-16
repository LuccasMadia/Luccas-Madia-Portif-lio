---
name: Madia Consultoria
description: Sinalização sob medida em acrílico, montada numa parede escura; a placa principal chama no WhatsApp.
colors:
  wall: "#202020"
  wall-deep: "#1a1a1a"
  wall-raised: "#2a2a2a"
  acrylic-black: "#050606"
  acrylic-clear: "rgba(234, 255, 251, 0.045)"
  acrylic-edge: "rgba(234, 255, 251, 0.14)"
  acrylic-edge-strong: "rgba(234, 255, 251, 0.26)"
  hairline: "rgba(234, 255, 251, 0.12)"
  ice-white: "#eafffb"
  sandblast-gray: "#9aaba8"
  print-teal: "#2dd4bf"
  print-teal-deep: "#14b8a6"
  print-teal-lit: "#5ee6d3"
  teal-ink: "#04211c"
  steel: "#9aa2a3"
  steel-rim: "#c9cfd0"
  google-amber: "#fbbf24"
typography:
  display:
    fontFamily: "Familjen Grotesk, Hanken Grotesk, sans-serif"
    fontSize: "clamp(2.6rem, min(6.4vw, 9.2vh), 5.6rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Familjen Grotesk, Hanken Grotesk, sans-serif"
    fontSize: "clamp(2.25rem, 5.5vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Familjen Grotesk, Hanken Grotesk, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 2.9rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title-sm:
    fontFamily: "Familjen Grotesk, Hanken Grotesk, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 550
    lineHeight: 1.6
  button:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 650
    lineHeight: 1.6
rounded:
  media: "12px"
  plaque-sm: "16px"
  plaque-mobile: "18px"
  frame: "20px"
  plaque: "22px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(5rem, 11vw, 9rem)"
  standoff-inset: "16px"
  touch: "48px"
  max-width: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.print-teal}"
    textColor: "{colors.teal-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.4rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.print-teal-lit}"
    textColor: "{colors.teal-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ice-white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.4rem"
    height: "48px"
  button-outline-hover:
    textColor: "{colors.print-teal}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.sandblast-gray}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.4rem"
  button-ghost-hover:
    textColor: "{colors.ice-white}"
  directory-ask:
    backgroundColor: "transparent"
    textColor: "{colors.ice-white}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "48px"
  directory-ask-hover:
    backgroundColor: "{colors.print-teal}"
    textColor: "{colors.teal-ink}"
  header-whatsapp:
    backgroundColor: "{colors.print-teal}"
    textColor: "{colors.teal-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "42px"
  nfc-tap:
    backgroundColor: "{colors.print-teal}"
    textColor: "{colors.teal-ink}"
    rounded: "{rounded.circle}"
    size: "84px"
  plaque-black:
    backgroundColor: "{colors.acrylic-black}"
    textColor: "{colors.ice-white}"
    rounded: "{rounded.plaque}"
    padding: "clamp(2.25rem, 6vh, 4.25rem) clamp(2rem, 5vw, 4.5rem)"
  plaque-clear:
    backgroundColor: "{colors.acrylic-clear}"
    textColor: "{colors.ice-white}"
    rounded: "{rounded.plaque}"
    padding: "2.4rem 2rem 1.75rem"
  standoff:
    backgroundColor: "{colors.steel}"
    rounded: "{rounded.circle}"
    size: "18px"
  nav-link:
    textColor: "{colors.sandblast-gray}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.ice-white}"
---

# Design System: Madia Consultoria

## Overview

**Creative North Star: "A Placa na Parede da Loja"**

O site é um conjunto de placas de acrílico parafusadas numa parede escura, do tipo que um negócio local pendura atrás do balcão. A placa principal, preta e brilhante, apresenta a Madia e funciona de verdade: o círculo NFC verde-água é o link do WhatsApp. Placas incolores menores, foscas, carregam o diretório de serviços. O resto da página (processo, projetos, clientes, avaliações) fica direto na parede, sem cartão.

A densidade é baixa e o tipo é grande: títulos gravados em Familjen Grotesk, texto corrido em Hanken Grotesk, tudo em branco-gelo sobre grafite. A profundidade é física e curta: a espessura da chapa aparece por baixo dela e os afastadores de inox fazem uma sombra pequena. Uma faixa de reflexo atravessa o acrílico acompanhando o ponteiro no computador e a rolagem no celular; é o único movimento contínuo depois da abertura.

O verde-água é tinta de ação. Ele aparece onde o visitante pode tocar para chamar ou onde a página mostra o estado atual, e em nenhum outro lugar.

**Key Characteristics:**
- Parede grafite (#202020) com placas de acrílico preto e incolor presas por quatro afastadores redondos de inox.
- Profundidade pela espessura da chapa (deslocamento de 5px por baixo), nunca por sombra longa e difusa.
- Verde-água (#2dd4bf) só na camada de ação: WhatsApp, NFC, botões principais, estado ativo.
- Tipografia gravada em escala grande, alinhada à esquerda, com tracking negativo.
- Reflexo especular guiado por `--sheen-x`, desligado para quem reduz animações.
- Alvos de toque de 48px e contraste alto, pensando no dono de negócio com o celular numa mão.

## Colors

Grafite neutro com tinta branco-gelo levemente esverdeada e um único acento verde-água impresso.

### Primary
- **Verde-Água de Impressão** (print-teal): a camada impressa de ação. Fundo dos botões principais, do botão do WhatsApp no cabeçalho, do círculo NFC e do botão flutuante; contorno das ondas de aproximação; hover de links que levam a algum lugar; sublinhado do item de menu ativo; o primeiro pino do trilho do processo (a parada que é do visitante).
- **Verde-Água Aceso** (print-teal-lit): só o hover das superfícies verde-água cheias.
- **Verde-Água Fundo** (print-teal-deep): tom de apoio do acento, usado em gradientes de placeholder de imagem.
- **Tinta sobre Verde** (teal-ink): texto e ícone sobre qualquer superfície verde-água; também a cor do texto selecionado.

### Neutral
- **Parede Grafite** (wall): fundo da página e da abertura.
- **Parede Funda** (wall-deep): trilho da barra de rolagem, menu móvel, cabeçalho translúcido, base das miniaturas.
- **Parede Clara** (wall-raised): superfície do modal de estudo de caso e dos cartões de projeto em /projetos.
- **Acrílico Preto** (acrylic-black): a chapa da placa principal e da placa de contato, em gradiente de #0d0f0f a #000.
- **Acrílico Incolor** (acrylic-clear): a chapa fosca das placas secundárias, um véu de branco-gelo entre 2,5% e 7,5%.
- **Aresta do Acrílico** (acrylic-edge, acrylic-edge-strong): a borda polida das placas incolores e o contorno dos botões delineados.
- **Fio** (hairline): divisórias entre linhas de diretório, contatos, rodapé e cabeçalho.
- **Branco-Gelo** (ice-white): todo texto principal. Títulos gravados usam esse tom a 92% de opacidade.
- **Cinza Jateado** (sandblast-gray): texto de apoio, legendas, links de navegação em repouso.
- **Inox** (steel, steel-rim): afastadores e pinos do trilho do processo; o trilho em si é um gradiente de inox (#d9dddd a #3d4243).

### Data
- **Âmbar do Google** (google-amber): só as estrelas da nota do Google, desenhadas como ícones SVG. É a convenção do dado, não um acento.

### Named Rules
**The Printed Layer Rule.** O verde-água é a tinta de ação e de estado: se o elemento não chama, não leva a algum lugar e não indica onde o visitante está, ele não é verde-água.

**The One Wall Rule.** O fundo é sempre a parede grafite. Variações de parede (luz de cima no hero, degradê de entrada no diretório) ficam entre #1c1c1c e #2c2f2e; nunca uma seção clara.

## Typography

**Display Font:** Familjen Grotesk (com Hanken Grotesk, sans-serif), auto-hospedada, pesos 400 a 700
**Body Font:** Hanken Grotesk (com sans-serif), auto-hospedada, variável 100 a 900

**Character:** Uma grotesca condensada e firme para as letras gravadas na chapa, sobre uma grotesca humanista e aberta para leitura rápida. As duas são do mesmo gênero, então o contraste vem de peso e escala, não de estilo.

### Hierarchy
- **Display** (600, clamp até 5.6rem, line-height 0.96, -0.035em): só o título da placa principal, limitado a 11ch.
- **Headline** (600, clamp(2.25rem, 5.5vw, 4.25rem), 1.04, -0.025em): título de cada seção, limitado a 13-20ch, alinhado à esquerda.
- **Title** (600, clamp(1.75rem, 3.6vw, 2.9rem), -0.03em): nomes de serviço no diretório; títulos de projeto na pilha usam a mesma família em clamp(1.9rem, 3.2vw, 2.75rem).
- **Title-sm** (600, 1.3rem, -0.02em): paradas do processo, rótulo do toque NFC.
- **Body** (400, 1.0625rem, 1.6): texto corrido; parágrafos de apoio limitados entre 38ch e 46ch.
- **Body-lead** (400, 1.1rem a 1.2rem, 1.6): frase de apoio abaixo de títulos, em Cinza Jateado.
- **Label** (550, 0.95rem): links de navegação, contatos, linhas do diretório da placa.
- **Button** (650, 0.98rem): rótulos de botão. O botão do cabeçalho sobe para 700.

### Named Rules
**The Engraved Scale Rule.** Títulos são grandes, em peso 600, com tracking negativo e `text-wrap: balance`. Nunca em caixa alta, nunca com espaçamento aberto.

**The Number Rule.** Notas e contadores ("5,0", "1 de 4") usam algarismos tabulares (`font-variant-numeric: tabular-nums`) na fonte de display.

## Layout

Coluna de conteúdo com largura máxima de 1180px e margem lateral fluida (clamp(1.25rem, 4vw, 3rem)). Seções separadas por um ritmo vertical fluido de clamp(5rem, 11vw, 9rem). O alinhamento é à esquerda em toda a página.

O hero é uma grade assimétrica (1.55fr / 1fr) com perspectiva de 1600px: a placa preta gira levemente (rotateY 5deg) e a placa incolor do diretório se sobrepõe a ela pela direita (margem negativa de 14%, girada -4deg). Abaixo de 900px as placas perdem a rotação, empilham numa coluna e a incolor sobe 1.25rem sobre a preta, recuada nas laterais.

O diretório de serviços é uma lista de linhas (nome, texto, botão) dentro de uma placa incolor, separadas por fios; vira duas colunas a 900px e uma a 480px. O processo é um trilho horizontal de cinco paradas que vira vertical a 900px. Projetos ficam em duas colunas (informação 0.9fr, pilha 1.1fr), com a pilha antes da informação no celular. Fotos de clientes ficam numa grade auto-fill de 240px e, abaixo de 640px, viram uma fileira com scroll-snap (74% de largura por item) que sangra até a borda da tela.

Breakpoints observados: 480px, 640px, 760px, 860px (menu), 900px (grades).

## Elevation & Depth

A profundidade é física: placas afastadas da parede por um espaço curto. Cada chapa de acrílico carrega um pseudo-elemento por baixo, deslocado 5px para baixo no mesmo raio, que mostra a espessura da borda (gradiente de #3a3f3e a #0e1010 no preto; branco-gelo de 16% a 4% no incolor). Por cima, uma luz interna de 1px na aresta superior e um contorno interno de 1px. A sombra projetada é curta e com spread negativo. Não há sombras longas e difusas em superfícies montadas na parede.

### Shadow Vocabulary
- **Chapa preta** (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), inset 0 0 0 1px rgba(255,255,255,0.06), 0 14px 18px -8px rgba(0,0,0,0.75)`): placa principal e placa de contato.
- **Chapa incolor** (`box-shadow: inset 0 0 0 1px rgba(234,255,251,0.24), inset 1px 1px 0 rgba(255,255,255,0.28), 0 14px 18px -10px rgba(0,0,0,0.7)`): placas secundárias.
- **Afastador** (`box-shadow: inset 0 0 0 1px #c9cfd0, 2px 3px 3px rgba(0,0,0,0.5)`): afastadores e pinos do trilho.
- **Flutuante** (`box-shadow: 0 14px 24px -10px rgba(0,0,0,0.8), 0 4px 8px rgba(0,0,0,0.4)`): só o botão de WhatsApp fixo, que flutua sobre a página e não está preso na parede.

### Named Rules
**The Edge Thickness Rule.** Uma placa mostra que está afastada da parede pela espessura da chapa (5px por baixo) e por uma sombra curta. Se a profundidade precisa de mais de 18px de desfoque, não é acrílico.

**The Honest Standoff Rule.** Afastadores são discos planos de inox (#9aa2a3 com aro #c9cfd0), 18px, a 16px dos cantos, com sombra curta. Sem gradiente radial, sem brilho fingindo volume.

**The Sheen Rule.** O reflexo é uma única faixa diagonal (112deg) em `mix-blend-mode: screen`, até 13% de branco, posicionada por `--sheen-x`. Ele se move com o ponteiro e a rolagem, nunca sozinho, e fica parado com `prefers-reduced-motion`.

## Shapes

Cantos de chapa cortada a laser: 22px nas placas grandes, 18px e 16px nas mesmas placas no celular, 20px em molduras de foto e no resumo de avaliações, 12px em mídia dentro de molduras. Toda ação é pílula (999px) ou círculo: botões, contatos do cabeçalho, botão de perguntar do diretório, círculo NFC, botão flutuante, play de vídeo. Afastadores e pinos são círculos perfeitos. Não há cantos retos em superfície nem cantos assimétricos.

## Components

### Buttons
Pílulas táteis com altura mínima de 48px.
- **Shape:** pílula (999px).
- **Primary:** fundo Verde-Água de Impressão, texto Tinta sobre Verde, padding 0.8rem 1.4rem, peso 650.
- **Hover / Focus:** fundo vai para Verde-Água Aceso em 0.25s com `cubic-bezier(0.16, 1, 0.3, 1)`; `:active` desce 1px. Foco global: contorno verde-água de 2px com 3px de afastamento.
- **Outline:** contorno de 1px na Aresta do Acrílico forte, texto branco-gelo; no hover contorno e texto ficam verde-água.
- **Ghost:** texto Cinza Jateado que vira branco-gelo no hover.
- **Perguntar (diretório):** pílula delineada que enche de verde-água no hover e no foco; a seta desliza 2px para cima e para a direita.

### Placa de Acrílico (signature)
- **Preta:** gradiente 160deg de #0d0f0f ao Acrílico Preto ao #000, sombra de chapa preta, espessura por baixo, reflexo por cima, quatro afastadores. Leva a mensagem principal e o toque NFC (hero e contato).
- **Incolor:** véu de branco-gelo em gradiente, aresta interna de 1px, espessura clara por baixo. Leva listas (diretório de serviços).
- **Internal Padding:** generoso e fluido, de 2rem a 5rem conforme a largura.

### Toque NFC (signature)
Círculo verde-água cheio (84px no hero, 72px no celular; 120px a 168px na placa de contato) com o símbolo de aproximação desenhado em SVG na Tinta sobre Verde. No hero, duas ondas de contorno de 1.5px se abrem em 2.8s, defasadas 1.4s; na placa de contato, dois anéis planos de verde-água a 10% e 5% marcam a área. Hover: escala 1.04 a 1.06 e Verde-Água Aceso. Sempre é um link real para o WhatsApp, com rótulo em texto ao lado.

### Botão Flutuante de WhatsApp
Disco verde-água de 58px (54px no celular) fixo no canto inferior direito. Faz uma única onda ao aparecer e se esconde (opacidade 0, escala 0.85) enquanto a placa principal (#sobre) ou a placa de contato (#contato) estão visíveis, para nunca existirem dois toques ao mesmo tempo.

### Navigation
Cabeçalho fixo e fino em grafite translúcido (96% a 88%) com desfoque de 10px e fio inferior. Links em Label, Cinza Jateado, ficam branco-gelo no hover; o item ativo ganha um sublinhado verde-água de 2px que cresce da esquerda. À direita, a pílula verde-água de WhatsApp. Abaixo de 860px os links viram um menu que desce da barra, em parede funda, com itens de 1.05rem.

### Trilho do Processo
Barra de inox de 3px com sombra curta, ligando cinco pinos de inox de 19px. Só o primeiro pino, a parada do visitante, é verde-água. Horizontal no computador, vertical no celular.

### Molduras de Cliente e Avaliações
Fotos e vídeos em moldura de acrílico incolor (20px de raio, 10px de margem, mídia 4:5 com 12px de raio) com legenda abaixo. A nota do Google fica numa faixa de acrílico preto com o número em display de 3rem e estrelas desenhadas; os depoimentos giram numa faixa contínua de cartões incolores de 320px.

### Pilha de Projetos
Um projeto de frente por vez, numa pilha inclinada (skew 4deg) à direita; à esquerda, o contador "1 de N" em algarismos tabulares, o título, a descrição, a categoria em Cinza Jateado peso 600 e as ações (primário, delineado, link de código circular).

## Do's and Don'ts

### Do:
- **Do** prender toda placa de acrílico com os quatro afastadores de inox a 16px dos cantos.
- **Do** mostrar profundidade pela espessura da chapa (pseudo-elemento deslocado 5px) e por sombra curta de até 18px de desfoque.
- **Do** reservar o verde-água (#2dd4bf) para o que chama, leva a algum lugar ou indica o estado atual; texto sobre ele sempre em #04211c.
- **Do** manter alvos de toque de pelo menos 48px (44px para links de texto em linha).
- **Do** desenhar ícones em SVG (símbolo NFC, estrelas, setas); estrelas de nota em #fbbf24.
- **Do** desligar ondas, entrada das placas e reflexo com `prefers-reduced-motion: reduce`.
- **Do** usar uma única curva de movimento, `cubic-bezier(0.16, 1, 0.3, 1)`, para transições de estado.

### Don't:
- **Don't** usar cartão com sombra longa e difusa (desfoque de 30px ou mais) em superfície presa na parede; o botão flutuante é a única peça que flutua.
- **Don't** pintar de verde-água elementos decorativos: avatares, etiquetas de tecnologia, bordas animadas, fundos de seção.
- **Don't** gravar texto com `text-shadow` em relevo; a gravação é só cor (branco-gelo a 92%).
- **Don't** dar gradiente radial ou brilho de volume aos afastadores.
- **Don't** usar caracteres de texto (★) no lugar de ícones desenhados.
- **Don't** criar uma seção de fundo claro; a parede é sempre grafite.
- **Don't** deixar dois toques de WhatsApp visíveis ao mesmo tempo.
