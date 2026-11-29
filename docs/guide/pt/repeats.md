# Repetições vs novas vias

O cartão **Repetições vs novas vias** mostra quanto da tua escalada é dedicada a vias que já registaste anteriormente, em comparação com vias que são novas para ti. Por predefinição, situa-se após a **Popularidade das vias** (meia largura), e a opção Personalizar painel pode movê-lo.

## O que conta

Cada ascensão registada conta, tanto encadeamentos como tentativas, desde que tenha uma data de calendário válida e um ID de via do fornecedor.

- Uma **primeira visita** é qualquer ascensão no primeiro dia em que registaste essa via. Uma tentativa e um encadeamento nesse mesmo primeiro dia são ambos considerados primeiras visitas.
- Uma **repetição** é qualquer ascensão num dia posterior na mesma via.

As vias são correspondidas pelo seu ID de via do theCrag, nunca pelo nome, pelo que duas vias diferentes chamadas "Arete" permanecem separadas. Os dias são as datas de escalada inscritas no teu livro de registos, sem qualquer ajuste de fuso horário.

## Filtros

- **Todo o tempo** ou **Últimos 12 meses**. O intervalo curto são os 365 dias que terminam hoje. O facto de uma ascensão ser uma repetição depende sempre de todo o teu histórico, pelo que uma via que escalaste pela primeira vez há três anos conta como uma repetição este ano.
- **Tudo**, **Desportiva**, **Tradicional** ou **Boulder**. Estes correspondem aos filtros de estilo do livro de registos (estilo escalado **ou** estilo da via). Top-rope e outros estilos aparecem apenas em **Tudo**.

As tuas escolhas são guardadas neste navegador (`cs_repeats_range`, `cs_repeats_style`).

## Rótulos

Assim que a visualização atual tiver pelo menos 20 ascensões, o cartão adiciona um rótulo curto e descritivo:

| Rótulo                      | Regra                                              |
| --------------------------- | -------------------------------------------------- |
| **Explorador**              | Pelo menos 75% das ascensões são primeiras visitas |
| **Escalador de repetições** | Pelo menos 50% das ascensões são repetições        |
| **Um pouco de ambos**       | Qualquer valor intermédio                          |

Os limiares utilizam quotas exatas; as percentagens no cartão são arredondadas. Nenhum estilo é melhor do que o outro: projetos, voltas de treino e circuitos favoritos aparecem todos como repetições.

## Mais repetidas

Até cinco vias às quais voltaste mais na visualização atual, classificadas pelo número de dias diferentes em que as escalaste, depois por ascensões e, por fim, pelo dia mais recente. Cada uma liga às suas entradas no livro de registos.

## Quando aparece

O cartão permanece oculto até teres pelo menos 20 ascensões datadas com um ID de via.

## Distintivos relacionados

**Explorer**, **Wanderer**, **Route Collector**, **Guidebook Explorer**, **Old Faithful** e **Home Turf** utilizam as mesmas regras de primeira visita e repetição. Consulta [Distintivos](/docs/badges).
