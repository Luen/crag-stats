# Parceiros

A página **Parceiros** (e o cartão do painel) classifica as pessoas marcadas no campo `with` / parceiros do seu livro de ascensões. Clique num nome para abrir o livro de ascensões com uma correspondência exata de parceiro.

## Métricas (`/partners`)

Utilize o seletor no canto superior direito:

- **Ascensões** (predefinição) — cada ascensão registada que mencione esse parceiro
- **Sessões** — dias de calendário únicos com pelo menos uma ascensão partilhada (a mesma ideia de “sessão = dia” de [Sessões por semana](/docs/sessions-per-week); marcadores de posição inválidos como `2018-00-00` são ignorados, tal como em Dia da semana)
- **Áreas** — falésias distintas escaladas com esse parceiro, utilizando IDs de área do fornecedor em cache quando disponíveis. As mudanças de nome mantêm uma identidade e as falésias com nomes iguais mas IDs diferentes permanecem separadas. Sem um ID, os nomes são comparados sem diferenciar maiúsculas de minúsculas; nomes em branco e “Unknown” são ignorados. Uma linha apenas com nome associa-se a um ID conhecido apenas quando esse nome corresponde a exatamente um ID

A sua escolha é armazenada no navegador (`cs_partners_metric`).

## Notas

- Os handles são normalizados (o `@` inicial é removido); a mesma pessoa com diferentes grafias de maiúsculas partilha uma única barra.
- Dias de vias de vários largos com muitos registos inflam mais as **Ascensões** do que as **Sessões**.
- Alguém com quem apenas escala numa falésia terá uma classificação inferior em **Áreas** do que um parceiro de viagem com menos registos.

A pré-visualização do painel e a página completa utilizam as mesmas ascensões registadas, incluindo ascensões antigas cujo registo da via não está disponível. A falta de detalhes da via não apaga as ascensões com parceiros ou dias de sessão válidos; não contribuem para nenhuma área sem um local conhecido. Outras análises do painel baseadas em vias ainda requerem um registo de via.

O cartão do painel partilha a sua métrica selecionada com esta página e mostra os sete principais parceiros para essa métrica. Clique no título Parceiros para ver a lista completa.

Badges, encadeamentos mais difíceis, ascensões notáveis, atividades recentes e marcos de grau/FA específicos da escalada também mostram os companheiros registados. A atribuição segue a ascensão selecionada, não cada repetição da via. Cartões de desenvolvimento/comunidade ao nível da via e marcos agregados não inferem companheiros. Os nomes são desduplicados ignorando as maiúsculas e minúsculas; nomes em falta são omitidos, nunca tratados como prova de escalada a solo.
