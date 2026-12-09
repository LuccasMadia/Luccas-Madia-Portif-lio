# Clientes e avaliações do Google: design

## Intenção

Mostrar prova social real no portfólio: quem chega no site vê que negócios de verdade usam e aprovam o trabalho da Madia Consultoria. Três fontes de conteúdo, todas de clientes reais:

1. Fotos de donos e funcionários com a placa NFC
2. Depoimentos gravados em vídeo
3. Avaliações do Google da Madia Consultoria (o usuário começou a pedir agora; a quantidade vai crescer)

## Metas, não-metas e anti-metas

- **Metas:** uma seção "Clientes" na Home com fotos, vídeos e avaliações; conteúdo fácil de cadastrar em `content.js`.
- **Não-metas:** buscar avaliações automaticamente (API do Google Places), widget de terceiros, backend.
- **Anti-metas:** seção com cara de vazia (poucas avaliações no começo); vídeos pesando o carregamento da página; vídeo tocando com som sem o visitante pedir.

## Abordagens consideradas

- **A. API do Google Places + função na Vercel:** atualiza sozinha, mas só traz 5 avaliações escolhidas pelo Google e exige conta Google Cloud com cartão. *Não escolhida.*
- **B. Avaliações copiadas à mão para `content.js`:** sem conta nem chave e controle total sobre o que aparece, mas exige atualização manual. **Escolhida pelo usuário.** A atualização vai virar uma rotina no futuro.
- **C. Widget pronto (Elfsight, Trustindex):** visual destoa, página mais lenta, marca do fornecedor no plano grátis. *Descartada.*

## Design

**Lugar:** nova seção `#clientes` na Home, entre Projetos e Skills. Novo item "Clientes" no menu do Header.

**Dados (`src/data/content.js`):**
- `clientMedia`: lista de `{ type: 'photo' | 'video', src, poster?, business, person?, service, caption? }`. Os arquivos ficam em `src/assets/clientes/`.
- `googleReviews`: `{ rating, total, profileUrl, writeReviewUrl, items: [{ author, rating, text, date }] }`. Um comentário bem visível avisa: "ATUALIZAR À MÃO: nota, total e avaliações não se atualizam sozinhos".

**Componentes:**
- `Clients`: a seção, com título e os dois blocos abaixo.
- Bloco de mídia: grade de cartões. Na foto vai a legenda "Negócio · Serviço". O vídeo mostra o poster com um botão de play e só carrega ao ser clicado (`preload="none"`); toca com som e controles depois do clique.
- Bloco de avaliações: resumo com nota média, estrelas, total e os links "Ver no Google" e "Deixe sua avaliação", seguido dos cartões (autor, estrelas, texto, mês/ano).

**Regras para não parecer vazio:**
- O bloco de avaliações só aparece com **3 ou mais** avaliações.
- O bloco de mídia só aparece se houver pelo menos 1 item.
- Se os dois estiverem vazios, a seção e o item do menu não aparecem.

**Testes:** Vitest + Testing Library, no padrão dos componentes atuais: renderização, as regras de esconder e o play do vídeo.

## Fica a cargo de quem construir

O visual exato (seguir a identidade atual: tipografia Alice, cores e animações do site), o layout responsivo da grade e o formato dos vídeos (webm/mp4 comprimido).

## Links e referência visual (aprovados)

- `profileUrl`: https://share.google/y5GVilCadsr4iO1fs
- `writeReviewUrl`: https://g.page/r/CdRYSnNP5nGoEBM/review
- Mockup aprovado: rótulo "Clientes", título "Quem já trabalha comigo" e frase de apoio; grade de cartões 4:5 (selo "Foto" ou "Depoimento · duração", legenda com negócio e serviço); faixa de resumo com "G", nota grande, estrelas, total e os dois botões ("Deixe sua avaliação" preenchido); cartões de avaliação em `--bg-alt-2` com estrelas, texto, avatar com a inicial, nome e mês/ano.

## Pendente do usuário

- Fotos, vídeos e as avaliações atuais (até chegarem, o código fica pronto com as listas vazias, então a seção não aparece)
