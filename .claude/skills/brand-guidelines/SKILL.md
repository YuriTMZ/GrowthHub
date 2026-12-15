---
name: brand-guidelines
description: Aplica a identidade visual "Bula do treino" do personal trainer (cores de tarja por público, tipografia, voz e regras de evidência) a posts de Instagram, carrosséis, páginas, PDFs ou qualquer peça. Use quando houver cores da marca, guia de estilo, formatação visual ou padrão de design da marca envolvidos.
license: Complete terms in LICENSE.txt. Adaptado de anthropics/skills (brand-guidelines @ c82f95b), reescrito com a marca do usuário.
---

# Bula do treino: identidade da marca

**Marca:** Yuri Tomaz · **Instagram:** @yuri.tomazz (fixo). Use exatamente essa grafia: Tomaz com z, e o @ com dois z.

## Ideia central

Cada post é a bula de uma intervenção de treino: diz para que serve, como usar, o que a evidência mostra e de onde vem a informação. Papel de bula, letra preta, perguntas numeradas, tarja colorida e referência no pé. Recusa o clichê de foto escura de academia.

Fonte de verdade do produto: `PRODUCT.md`. Contrato visual: `.impeccable/surfaces/gerador-index-html.md`. Implementação de referência: `gerador/index.html`.

## O app: Posologia

O gerador de carrosséis se chama **Posologia**: a dose certa de conteúdo, com a bula (a evidência) junto. O nome é do app. A marca dos posts continua sendo Yuri Tomaz e @yuri.tomazz.

- **Logo:** um "P" cujo bojo é um slide 4:5 com a tarja do público, com dois slides empilhados atrás, como num carrossel. Os arquivos estão em `gerador/marca/`: `logo.svg` (fundo claro), `logo-escuro.svg` (fundo escuro) e `icone.svg` (ícone da aba e do app).
- **Cores:** tinta `#1c1b19` e papel `#fbfaf8`. A tarja usa a cor do público, `#b3122e` por padrão.
- **Nome escrito:** Host Grotesk, peso 500, espaçamento -0.02em.
- **Cuidados:** a logo nunca aparece dentro dos slides, que levam só o nome e o @ do Yuri. Não use cápsula, comprimido ou cruz de farmácia.

## Cores

**Base**

- Papel: `#f6f7f3` (slides) e `#f7f8f5` (página clara), com dobras sutis da bula em 1/3, 2/3 e no meio
- Tinta: `#16181c`, para texto principal, regras e tabelas
- Texto secundário: `#4d525a`
- Linhas: `#c9ccc4`

**Tarjas (uma por público, nunca misture no mesmo carrossel)**

| Público | Cor |
|---|---|
| Hipertrofia | `#b3122e` |
| Emagrecimento e saúde | `#0d6e55` |
| Dor e reabilitação | `#1d4fb0` |
| Performance | `#b04f00` |

O texto sobre a tarja é sempre branco. A tarja aparece na faixa do topo dos slides internos, na faixa da capa, nos rótulos ("Mito", "Ref.") e no tom das fotos.

## Tipografia

- **Títulos**: Schibsted Grotesk 800, com espaçamento levemente negativo. Fallback: system-ui.
- **Texto, rótulos e perguntas**: Archivo Narrow 500/600/700. Fallback: "Arial Narrow", sans-serif.
- **Perguntas da bula**: caixa alta, numeradas ("1. PARA QUE SERVE A CARGA?"), com regra de 5px embaixo.
- O mesmo tamanho de título vale para todos os slides do mesmo tipo dentro de um carrossel.

## Estrutura do slide (1080×1350)

- **Capa**: nome e @ no topo, linha de público na cor da tarja, título grande, subtítulo, caixa "COMPOSIÇÃO" (N slides · M estudos citados) ou foto P&B tingida com a legenda "Imagem ilustrativa", faixa da tarja com "Arraste para ler", aviso educativo e código de barras decorativo.
- **Internos**: tarja no topo com o público e "i de n", depois nome e @, a pergunta numerada, o conteúdo e "Ref." com a citação curta no pé.
- **Tipos**: Seção, Mito × Verdade, Errado × Certo, Dado (barras), Ficha (tabela de exercícios), Final ("Dizeres legais") e Referências.

## Estilos de post

A marca tem seis estilos. Cada um imita um documento científico ou de saúde diferente e serve a um tipo de tema. No gerador, o modo "Automático" estuda o tema e escolhe o estilo e o público.

| Estilo | Serve para | Tipo de slide próprio |
|---|---|---|
| Bula do treino | explicar um tema amplo em perguntas e respostas | Seção, Mito × Verdade, Certo × Errado |
| Estudo da semana | explicar UM estudo real do PubMed (só com o que está no resumo) | Resumo do estudo |
| Laudo | números e doses: proteína, séries, sono, passos | Valores de referência |
| Rótulo nutricional | alimentação: prato, alimento, refeição, suplemento | Tabela do prato (valores aproximados, tabela TACO) |
| Caixinha de perguntas | dúvidas comuns de alunos | Pergunta e resposta (nunca invente nomes ou @) |
| Ficha de treino | treino pronto para salvar e executar | Ficha de treino |

O que muda entre estilos é o papel, o cabeçalho e a capa. O que nunca muda é o nome e o @ no topo, as duas fontes, a cor da tarja do público, a referência no pé, os "Dizeres legais" no slide final e o aviso educativo.

## Voz

- pt-BR, direto e educativo, em segunda pessoa ("você").
- Treino e alimentação tratados como um plano só.
- Sem promessas exageradas, prazos milagrosos ou antes e depois.
- Uma voz para os quatro públicos: muda a tarja, não o jeito de falar.

## Regras de evidência (obrigatórias)

- Toda afirmação científica precisa de um estudo real, com autor, revista, ano e DOI. Nunca invente citações, números, depoimentos ou resultados.
- O texto do slide diz só o que o resumo do estudo sustenta.
- Sempre inclua o aviso: "Conteúdo educativo baseado em evidência. Não substitui avaliação individual."
- Nada de marcas de medicamento ou regulatórias: nada de "G" da ANVISA, "venda sob prescrição" nem tarjas com texto de remédio. A bula é a metáfora, não um disfarce.

## Acessibilidade

- O texto do corpo precisa de contraste de pelo menos 4.5:1 com o fundo.
- Texto branco sobre todas as tarjas acima.
- As fotos ficam em preto e branco com multiplicação na cor da tarja, para o texto continuar legível.

## Ainda em aberto

- Logo: não existe, então não crie um.
