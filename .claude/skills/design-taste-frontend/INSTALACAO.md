# Instalação parcial

Origem: Leonxlnx/taste-skill @ 952435f (licença MIT, em LICENSE.txt), skill `design-taste-frontend` 2.5.1.

Instalada só com `SKILL.md`, `references/` e `library/`, que são as regras e as tabelas de tipografia e paleta.

Ficaram de fora:
- `assets/` (38 MB de efeitos, cenas 3D e componentes para sites de empresa);
- `scripts/` (o checker e o finish gate em Node).

Também foi removido o gatilho `Stop` do cabeçalho, que rodava `scripts/gate.mjs`.

Os comandos `node <skill>/scripts/...` citados no SKILL.md não existem nesta cópia. Para usá-los, instale a skill completa com:

```
npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend
```
