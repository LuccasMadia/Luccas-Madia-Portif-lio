# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Principal:** dono ou gerente de pequeno negócio local (lanchonete, sorveteria, assessoria, casa de ração, barbearia), que geralmente abre o site no celular, no meio do expediente. O trabalho dele é entender rápido se a Madia resolve o problema e chamar no WhatsApp.
- **Também:** empresas maiores que precisam de sistemas internos sob medida (controle de agendamentos, controle de férias e afins). Esses sistemas lidam com dados sensíveis e não podem ser mostrados publicamente.

## Product Purpose

Portfólio e página de vendas da Madia Consultoria. Mostra o que a Madia faz, prova com trabalho e clientes reais e leva o visitante a uma conversa no WhatsApp. Sucesso é o visitante chamar já sabendo o que quer pedir.

## Positioning

Software sob medida para negócios locais, feito com visão de gestão: o mesmo responsável entende a rotina do negócio, desenha a solução e entrega. O trabalho segue um processo claro: proposta de escopo por escrito, aprovação do cliente, implementação e entrega em fases (a Fase 1 fecha o escopo; as seguintes são orçadas depois). O site mostra o processo, sem enfatizar que é uma pessoa só.

## Operating Context

- Contato principal: WhatsApp (https://wa.me/5567998746300). Também Instagram, LinkedIn e GitHub.
- A Madia mantém um CRM próprio e o "Cérebro Madia" (regras e relatórios); dados de clientes e valores ficam lá e não vão para o site.
- O site é publicado na Vercel a partir do branch `master`.

## Capabilities and Constraints

- Quatro serviços: **Sites e Sistemas**, **Automação**, **Google Meu Negócio** e **Placas NFC** (levam o cliente final à avaliação no Google ou ao Instagram com um toque).
- Rotas: `/` (página principal) e `/projetos` (lista completa de projetos).
- Avaliações do Google são copiadas à mão para `src/data/content.js`; não há API. O bloco aparece com 2 avaliações ou mais.
- Todo conteúdo editável fica em `src/data/content.js`.

## Brand Commitments

- Nome: Madia Consultoria. Responsável: Luccas Madia.
- Marca: `src/assets/brand/logo-mark.png`.
- Cores (definido pelo usuário em 10/12/2026, vinculante): manter o visual atual de fundo escuro com destaque verde-água.
- Voz: português direto, sem jargão técnico, próximo do dono do negócio.

## Evidence on Hand

- Projetos reais em `src/data/content.js`: Canecas da Dri (sistema de estoque, com vídeo), Rango do Bicho (site e catálogo), Popy (landing page), Sorveteria Pingou (cardápio digital fictício, declarado como vitrine), Divinity (catálogo de loja de roupas fictícia, declarado como vitrine).
- Fotos e depoimentos em vídeo de clientes com placa NFC em `src/assets/clientes/`: House Hamburgueria (vídeo), Real Assessoria (2 fotos), Leo Espetos (vídeo).
- 2 avaliações do Google, nota 5,0 (Janaina Souza e Janaina Vilela, novembro de 2026).
- Não existem: números de resultado, métricas de clientes, preços públicos, outros depoimentos. Nada disso pode ser inventado.

## Product Principles

1. Prova antes de promessa: trabalho e clientes reais valem mais que adjetivos.
2. Tudo leva ao WhatsApp, e o visitante chega lá sabendo o que pedir.
3. Falar a língua do balcão, não a de TI: tecnologia só aparece quando ajuda a entender.
4. Processo claro: o visitante sabe o que acontece depois que chama.

## Accessibility & Inclusion

Uso majoritário no celular, muitas vezes com uma mão e em ambiente claro: alvos de toque confortáveis, contraste alto e leitura rápida.
