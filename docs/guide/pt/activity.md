# Atividade

Os cartões de **Estatísticas mensais** e **Estatísticas anuais** do painel resumem o volume num relance. **Atividade** (`/activity`) é a página de detalhes quando queres mais do que os gráficos: uma tabela completa por mês (ascensões, encadeamentos, altura, mix de estilos) e a decomposição anual comparativa.

## O que conta

- **Ascensões** — cada registo inserido naquele dia/mês/ano (incluindo tentativas).
- **Encadeamentos** — registos classificados como encadeamentos (vê [Tipos de registo](/docs/tick-types)).
- **Altura** — metros da ascensão ou altura da via, quando presente.
- **Estilos** — Desportiva / Tradicional / Boulder a partir do estilo de equipamento; tudo o resto é agrupado em **Outro** na tabela.

Os links dos meses abrem o logbook para esse mês civil. Os links dos anos (no cartão/tabela anual) abrem `/logbook?year=`.

## Porquê uma página separada

Repetir apenas os mesmos dois gráficos seria excesso de informação na barra lateral. A página Atividade reúne a **tabela de detalhe mensal** e facilita a comparação com o ano anterior, com mais detalhe do que os cartões do painel.

## Sequências

O cartão de Sequências mostra as sequências atuais de dias, semanas e meses ao lado da tua **maior** sequência de dias de sempre (quatro blocos de métricas). As datas de início e fim da maior sequência aparecem por baixo dos blocos. Quando existem recordes de igual duração, é mostrado o intervalo mais antigo.
Um único dia de escalada mostra uma data; um histórico vazio não tem datas de recorde.

O rodapé também mostra o teu último dia de escalada, quantos dias completos passaram desde então quando a sequência atual é interrompida, e os **dias ativos** totais (dias de escalada distintos). Os dias provêm de datas de ascensão válidas; tentativas e encadeamentos, em ginásio ou na rocha, contam igualmente, e várias escaladas num só dia contam apenas uma vez. Vê [Badges](/docs/badges) para os marcos de 7, 10 e 30 dias.

A sequência de dias atual termina hoje, ou ontem se ainda não tiveres escalado hoje.
As comparações de dias do calendário usam UTC, pelo que o fuso horário do servidor e as mudanças de horário de verão não podem deslocar um dia registado. Entradas com datas futuras não prolongam a sequência atual.

As sequências atuais de semanas e meses seguem a mesma regra de tolerância: contam períodos consecutivos que terminam no período atual, ou no imediatamente anterior se ainda não houve escalada neste período. Após uma semana ou mês inteiro vazio, esse contador fica a zero. As semanas começam na segunda-feira e os limites do calendário usam UTC, inclusive na semana ISO 53 e no ano novo. Entradas com datas futuras não contam para estes contadores.

## Atividades recentes

O painel lista primeiro o **dia de escalada** mais recente. Dentro de cada dia, a ascensão mais recentemente **registada** aparece primeiro, usando o carimbo de data/hora de criação do log do fornecedor.
A data exibida continua a ser a data da escalada: registar uma escalada mais antiga hoje não a move para cima de escaladas de um dia posterior. A ordem de registo serve como uma aproximação da ordem de escalada quando inseres as vias em sequência, não sendo um horário de ascensão gravado.

Entradas com horários de log ausentes ou inválidos seguem as entradas com horário no mesmo dia.
Horários de log iguais ou indisponíveis usam o ID da ascensão armazenado, do mais recente para o mais antigo, para manter a ordem estável. Carimbos de data/hora de edição/sincronização não são usados como horários de criação de log.

As atividades recentes também mostram os mesmos badges de estilo de escalada que o logbook: disciplina da via, um estilo de proteção diferente quando aplicável, e variantes explícitas de solo como Solo guiado ou Solo em top-rope. A ausência de parceiros nunca implica uma escalada em solo.
