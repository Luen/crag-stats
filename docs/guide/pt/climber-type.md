# Tipo de escalador

O painel classifica-te com um **tipo de escalador**, como _Escalador desportivo_ ou _Escalador de rocha_. Fica no topo do painel e no cartão "Tipo de escalador".

## Como é decidido

1. **Primeiro o theCrag, enquanto todos os tipos de registo são contabilizados.** Se a tua conta do theCrag tiver um tipo de escalador definido (sincronizado através da API), o Crag Stats utiliza-o tal como está. Assim que definires qualquer tipo de registo como _Apenas projetos e objetivos_ ou _Ocultar_ nas Definições, o rótulo é recalculado a partir das tuas ascensões contabilizadas, para que as tentativas de projeto não te mantenham na modalidade errada.
2. **Caso contrário, a partir do teu livro de registos.** Cada ascensão contabilizada conta para a sua modalidade (estilo de equipamento): Desportiva, Tradicional, Boulder, Top rope, Alpina, Artificial, Deep-water solo, e assim por diante. Por predefinição, as tentativas também contam, mas podes configurar os [tipos de registo contabilizados](/docs/tick-types) nas Definições para evitar que as tentativas de projeto (como trabalhar problemas de boulder) distorçam o teu tipo de escalador.
3. **A regra dos 40%.** Se uma única modalidade representar **pelo menos 40%** de todas as tuas ascensões contabilizadas, _e_ essa modalidade for **Desportiva, Tradicional ou Boulder**, és um "Escalador desportivo", "Escalador tradicional" ou "Escalador de boulder".
4. **Tudo o resto** é um **Escalador de rocha**. Isto abrange os casos em que nenhuma modalidade atinge os 40%, ou quando a maior parte é algo como Top rope.

A barra colorida no cartão mostra a percentagem de cada modalidade, utilizando as mesmas cores que em todos os outros locais: Azul para Desportiva, Laranja para Tradicional e Vermelho para Boulder.

## Porquê 40%?

A maioria dos escaladores mistura modalidades. Um limiar bem abaixo dos 50% ainda capta uma preferência clara (por exemplo, 47% desportiva, 24% boulder e 24% tradicional) sem forçar um escalador polivalente a uma única categoria. Os escaladores cujo tempo é distribuído de forma equilibrada permanecem como "Escalador de rocha".

## Alterar o tipo

- Define um tipo de escalador no teu perfil do theCrag e sincroniza,
- ajusta os teus tipos de registo contabilizados nas Definições se as tentativas de projeto estiverem a distorcer a tua percentagem de modalidades, ou
- regista mais ascensões no estilo com que te identificas. O rótulo é atualizado no próximo carregamento da página.
