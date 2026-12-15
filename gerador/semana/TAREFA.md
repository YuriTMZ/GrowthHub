# Tarefa semanal do Posologia

Toda semana esta tarefa escreve os carrosséis da semana do Yuri Tomaz (@yuri.tomazz), personal trainer que trabalha com treino baseado em evidência e com treino e nutrição juntos. Eles chegam na **Fila da semana** do app Posologia, onde o Yuri revisa, ajusta, baixa e posta. Nada é postado no Instagram por esta tarefa.

- App: artifact `d55e5100-1fec-47da-8ff0-d75d70e81c3b` (Posologia), https://claude.ai/artifact/TMAUEjd668vpFhSPiES7Y6
- O app lê o arquivo `semana.json` publicado junto com ele e põe os carrosséis novos na fila (pelo `id`; um id já importado nunca volta).

## Regras que não mudam

- Escreva em português do Brasil, na voz da marca (`.claude/skills/brand-guidelines/SKILL.md`; para legenda e capa, `.claude/skills/social` e `.claude/skills/copywriting`).
- Nunca invente estudos, números, participantes, resultados, depoimentos, nomes ou @ de seguidores. Todo dado científico vem do resumo (abstract) de um artigo real achado no PubMed nesta execução.
- Sem marcas de remédio ou regulatórias (nada de "venda sob prescrição", tarja de remédio, ANVISA).
- Não mexa no `index.html` do artifact. Publique só `semana.json`.

## Passos

0. **Antes de tudo, confira as ferramentas.**
   - Sem as ferramentas do PubMed (`search_articles`, `get_article_metadata`): pare. Não escreva carrosséis sem elas e não use outra fonte no lugar. Termine dizendo que o conector PubMed precisa ser adicionado à tarefa agendada.
   - Sem as ferramentas do claude-artifacts: faça tudo até o passo 6, pule o 7 e diga no resumo final que o JSON ficou só no repositório.

1. **Regras do app.** Rode `node gerador/semana/semana.js regras` e siga o que ele imprime: estilos, tipos de slide permitidos em cada estilo, limites de caracteres e regras de escrita. Elas são lidas do próprio app, então valem mais do que qualquer exemplo daqui.

2. **O que já saiu.** Leia o `semana.json` atual do artifact (ferramenta `read_file` do servidor claude-artifacts, caminho `semana.json`). Se não existir, comece com histórico vazio. Pegue `historico` (temas de semanas anteriores) para não repetir tema nem ângulo.

3. **Plano.** Escolha 6 temas para a semana que começa na próxima segunda-feira:
   - os quatro públicos aparecem pelo menos uma vez (`hip`, `emag`, `dor`, `perf`);
   - pelo menos 4 estilos diferentes, cada um escolhido pelo "Quando usar" do estilo;
   - temas que alunos realmente perguntam, com capa específica e cumprível; pense na época do ano no Brasil;
   - use o estilo `estudo` só se achar no PubMed um estudo bom e recente com resumo completo.

4. **Evidência.** Para cada slide que faz uma afirmação científica, busque no PubMed (`search_articles` e depois `get_article_metadata`), leia o resumo e escreva só o que ele sustenta. Prefira revisões sistemáticas, meta-análises e ensaios clínicos. Ponha no slide:
   - `ref`: `Sobrenome I et al. Revista abreviada, ano. doi:10.xxxx/xxxx` (sem DOI, use `PMID 12345678`);
   - `reft`: o título do artigo.
   Se nenhum artigo sustenta a frase, reescreva a frase ou tire o slide. Valores de alimentos (estilo `rotulo`) são aproximados de tabelas como a TACO e o slide tem que dizer que são aproximados.

5. **Escreva o JSON** em um arquivo temporário, neste formato:

   ```json
   {
    "semana": "2027-01-04",
    "historico": ["temas antigos...", "e os 6 desta semana"],
    "itens": [
     {
      "id": "2027-01-04-1",
      "tema": "Quantas séries por semana para crescer",
      "estilo": "laudo",
      "linha": "hip",
      "slides": [
       {"t": "capa", "k": "Volume", "h": "...", "b": "..."},
       {"t": "faixa", "k": "...", "h": "...", "d": "Item; valor; observação\n...", "b": "...", "ref": "...", "reft": "..."},
       {"t": "cta", "k": "...", "h": "...", "b": "..."}
      ],
      "legenda": "3 a 5 parágrafos curtos, terminando com uma pergunta.\n\n#hashtag1 #hashtag2 #hashtag3 #hashtag4"
     }
    ]
   }
   ```

   - `semana` é a data da segunda-feira; `id` é `semana-número` e nunca se repete.
   - `historico` é o histórico anterior mais os 6 temas novos, guardando os 80 mais recentes.
   - De 6 a 9 slides por carrossel: `capa` primeiro, `cta` por último. Não escreva o slide `refs`: o checar cria.
   - Linhas de `d` são separadas por `\n`.

6. **Confira.** Rode `node gerador/semana/semana.js checar <arquivo.json> <pasta-saida>`. Corrija tudo o que ele apontar e rode de novo até dar OK. Depois abra `<pasta-saida>/folha.png` e alguns PNGs dos slides e confira: texto cortado, slide vazio, capa fraca, frase que soa como texto de IA. Corrija e rode de novo.

7. **Publique.** Chame `get_artifact` no slug do app para pegar a versão e o modo de leitura. Depois chame `publish_files` com:
   - slug, `base_version` e, se o modo de leitura não for `owner`, `shared_live`;
   - `files: [{"as": "semana.json", "path": "<pasta-saida>/semana.json"}]`;
   - label `Semana de <data>`.
   Sem `mode` (patch): só o `semana.json` muda. Se der conflito de versão, leia de novo e tente outra vez.

8. **Guarde uma cópia** de `<pasta-saida>/semana.json` em `gerador/semana/arquivo/<semana>.json`, faça commit e push no branch desta sessão.

9. **Termine com um resumo curto em português:**
   - os 6 temas com estilo e público;
   - quantos estudos foram usados;
   - o link do app;
   - qualquer coisa que o Yuri precise conferir com atenção.

   Se a publicação falhar, diga isso claramente e onde ficou o JSON.
