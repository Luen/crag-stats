# Karma

theCrag atribui **Karma** a quem contribui para o índice de escalada ao registar ascensões ou editar dados do guia. Vê o [Karma no theCrag](https://www.thecrag.com/article/cragkarma).

## O que o Crag Stats pode mostrar

O objeto de conta da API do **logbook** de apoiante **não** inclui o teu total de karma pessoal ou uma divisão entre ascensões/edições. Os endpoints de `/karma` de área são tabelas de classificação de contribuidores para uma falésia, não um substituto para a pontuação da tua conta.

Até que o theCrag exponha o karma pessoal (ou acesso negociado), o cartão do painel é apenas uma **aproximação apenas da parte da ascensão**:

| Fonte                                              | Pontos                                                                                            |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Registar Ascensão                                  | **1** uma vez por via (nó), correspondendo à regra do theCrag de uma vez por tipo de contribuição |
| Edições do guia (descrições, croquis, história, …) | **Indisponível** — não é possível reconstruir a partir da cache do logbook                        |

Quando a tua conta sincronizada inclui `routesTicked` e esse valor é pelo menos tão grande quanto a cache de vias local, o cartão utiliza-o para o total de ascensões (corresponde a “vias que registaste” no theCrag). Caso contrário, conta as vias distintas na tua cache SQLite local.

O mosaico de **vias registadas localmente** mostra sempre o número de vias distintas ligadas às tuas ascensões em cache, mesmo quando a estimativa de ascensão utiliza o contador de conta maior. As repetições contam uma única vez; os metadados da via sem uma ascensão não contam.

## O que não é

- Não é uma cópia exata da pontuação no teu perfil do theCrag.
- O karma real fica numa **fila de revisão** durante cerca de uma semana antes de chegar à tua conta.
- Apagar ou editar ascensões, contas privadas e importações de histórico podem deixar as contagens locais e o theCrag dessincronizados.
- Nós **não** inventamos pontos de edição a partir de marcas de FA ou créditos de equipador — essas atividades podem ganhar karma no theCrag, mas as regras de pontuação são uma-por-nó por tipo de contribuição e não temos o teu histórico de edições.

## Quando isto pode melhorar

Se o theCrag adicionar o karma (ou totais de ascensão/edição) ao payload da conta do logbook ou a um endpoint de escalador documentado que possamos sincronizar em segurança, o Crag Stats poderá substituir a estimativa pelos números reais e preencher o mosaico de edições.
