# Calendário de ascensões

O **Calendário de ascensões** é um mapa de calor anual dos dias em que registaste escaladas. As células ligam para `/logbook?day=` para essa data.

## Intensidade

As cores variam de acordo com o número de ascensões que registaste nesse dia (vazio → poucas → muitas), utilizando o mesmo degradê verde. As tentativas contam para a intensidade; a tooltip continua a separar a contagem de encadeamentos.

## Grau

Cada dia é colorido pelo **encadeamento mais difícil** desse dia, utilizando a mesma paleta de faixas de Iniciante → Elite que as etiquetas de grau noutros locais. Os dias apenas com tentativas (sem encadeamento) utilizam um preenchimento de “tentativa” suave. Se o mesmo dia incluir graus de boulder e de via, o calendário escolhe a faixa com o identificador mais alto. As faixas de sistemas diferentes não são diretamente comparáveis.

A tua preferência de Intensidade / Grau é guardada no navegador (`cs_heatmap_mode`).

## Clima

Quando o [cache meteorológico](/docs/weather) opcional tem algum dos teus dias de escalada, aparece um terceiro modo de **Clima**. Cada dia escalado é colorido pelas condições da sua primeira ascensão outdoor com meteorologia em cache: neve, chuva, calor (35°C+), congelante, bom tempo (15–25°C e seco) ou ameno, utilizando as mesmas regras que os emblemas. Os dias sem meteorologia em cache (ginásio, sem coordenadas, ainda não obtidos) permanecem num cinzento suave. As tooltips listam as temperaturas máxima, mínima e a chuva, e uma tabela **Ver valores meteorológicos** por baixo do calendário apresenta os mesmos números em formato de texto para o ano selecionado.

As células do calendário mantêm a data de calendário registada em todos os fusos horários do navegador, incluindo em mudanças de horário de verão. Os dias de escalada não são convertidos em marcas temporais locais.
