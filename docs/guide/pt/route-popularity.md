# Popularidade da via

O cartão de **Popularidade da via** utiliza estatísticas da comunidade que o theCrag armazena em cache para cada via: **contagem de ascensões**, **popularidade** e **popularidade relativa** (0–100). O Crag Stats armazena estes dados quando a importação de dados de vias é executada (`ROUTE_DATA_IMPORT=true` no servidor, seguido de reinicialização e sincronização).

## Caminhos conhecidos vs. fora do circuito habitual

Para cada ascensão onde existam dados de popularidade, comparamos a **popularidade relativa** quando presente, caso contrário, a **popularidade global**:

| Categoria                     | Regra             |
| ----------------------------- | ----------------- |
| **Caminhos conhecidos**       | Pontuação ≥ 50    |
| **Fora do circuito habitual** | Pontuação &lt; 50 |

O cartão mostra que **proporção desses registos** pertence a cada categoria. Ascensões em vias sem estatísticas em cache são excluídas das percentagens.

## Pérolas escondidas

**Pérolas escondidas** são **encadeamentos** em vias que são simultaneamente bem avaliadas (`qualityScore` ≥ 70, ou pelo menos ★★★, ou uma etiqueta de qualidade forte no teu tick) e pouco frequentadas (contagem de **ascensões** da comunidade ≤ 100 e pontuação de popularidade &lt; 50). São listadas até três vias distintas, classificadas por qualidade.

## Logbook

Ordene por **Pop.** para organizar os registos por popularidade da via (maior popularidade primeiro por predefinição). Linhas sem estatísticas em cache são movidas para o fim.

## Fonte

Os números provêm da API de vias do theCrag (`show=info`). Refletem toda a comunidade, não apenas o teu logbook.

A popularidade utiliza a popularidade relativa quando disponível, e depois a popularidade global. As contagens de ascensões da comunidade são apresentadas separadamente e nunca são comparadas numericamente com as pontuações de popularidade.

Para manter os totais de ascensões da comunidade, popularidade e classificações atualizados, o proprietário do servidor pode definir `ROUTE_DATA_REFRESH_DAYS` para um número inteiro de dias entre 30 e 3650 (ex: `90` recomendado, ou `180` para cerca de meio ano), com `ROUTE_DATA_IMPORT=true`. Estes são intervalos de dias móveis. Após sincronizações bem-sucedidas do logbook, as novas vias têm prioridade, seguindo-se a atualização das obtenções de dados mais antigas, dentro do mesmo limite de 100 vias e cadência. Um backlog pode demorar várias sincronizações. Se não definido, `0`, abaixo de 30 ou acima de 3650, mantém-se a cache predefinida de obtenção única; **Atualizar tudo** permanece disponível nas Definições.
