# Carga de treino

O cartão **Carga de treino** (e a página dedicada [`/training-load`](/training-load)) estima o quão forte tens escalado recentemente em comparação com aquilo a que o teu corpo está habituado. Um aumento rápido é quando as lesões nos dedos e ombros ocorrem com maior frequência. O cartão do painel resume as últimas 12 semanas; a página mostra 26 semanas, além de uma faixa de carga diária de 28 dias.

## 1. Carga por ascensão

Cada ascensão recebe uma pontuação de carga:

> **carga = 10 × intensidade × fator de estilo**

A **Intensidade** compara o grau da ascensão com o teu **encadeamento mais difícil dos últimos 12 meses** na mesma disciplina. As vias são comparadas em Ewbank e os blocos na escala-V.

| Grau comparado com o teu máximo de 12 meses                  | Intensidade |
| ------------------------------------------------------------ | ----------- |
| No teu máximo                                                | 1.0         |
| 2 graus Ewbank (1 grau V) abaixo                             | 0.5         |
| 4 graus Ewbank (2 graus V) abaixo                            | 0.25        |
| Acima do teu máximo (um novo recorde)                        | até 1.5     |
| Trabalhar uma via sem grau ou um Projeto theCrag (vê abaixo) | 1.0         |
| Encadeamento sem grau, ou sem encadeamentos em 12 meses      | 0.3         |

Escalar perto do teu limite conta muito mais do que acumular metros bem abaixo dele. Um dia de dez vias fáceis e um dia passado num único projeto podem resultar em cargas semelhantes.

**Projetos sem grau ou marcados:** uma tentativa, hang-dog ou outro registo sem encadear numa via **sem grau**, ou numa via que o theCrag marca com a bandeira de **Projeto** (da importação opcional de informações da via), é tratado como escalar **no teu máximo**. Vias sem grau que continuas a trabalhar são geralmente linhas novas perto do teu limite; a bandeira é o caso definitivo quando a temos. As mesmas tentativas também contam para a percentagem perto do limite. Se tu próprio deste um grau ao registo no theCrag, esse grau será usado em vez disso. Um _encadenamento_ sem grau ainda conta como leve (0.3), pois uma via fácil sem nome não deve parecer um dia no limite.

**Fator de estilo:** um encadeamento a guiar é 1.0. Tentativas e hang-dogs são 0.8, porque trabalhar uma via continua a ser um esforço real. Fazer em top-rope ou em segundo é 0.8× acumulado a isso.

## 2. Fadiga e fitness

As cargas diárias são calculadas de duas formas, ambas ponderadas para os dias recentes:

- **Fadiga (aguda):** uma média ponderada exponencialmente de 7 dias.
- **Fitness (crónica):** uma média ponderada exponencialmente de 28 dias.

## 3. Rácio Agudo : Crónico

**rácio = fadiga ÷ fitness**

| Rácio     | Estado             | Significado                                                            |
| --------- | ------------------ | ---------------------------------------------------------------------- |
| —         | Em repouso         | Nada registado recentemente                                            |
| < 0.8     | Abaixo do habitual | Mais leve que o normal: fresco, em 'tapering' ou a perder forma física |
| 0.8 – 1.3 | Ponto ideal        | De acordo com o que estás habituado                                    |
| 1.3 – 1.5 | A intensificar     | A escalar mais do que o habitual; fica atento à recuperação            |
| > 1.5     | Pico               | Um grande salto; a zona mais associada a lesões por esforço excessivo  |

Estes intervalos provêm do rácio de carga de trabalho agudo:crónico utilizado na ciência do desporto e no treino de escalada. Encare-os como um aviso, não como um diagnóstico.

## Também no cartão / página

- **Carga semanal:** a carga total para cada semana (12 no cartão, 26 na página). A semana atual é a barra destacada.
- **Carga diária (página):** os últimos 28 dias de carga ponderada pela intensidade, incluindo dias de descanso.
- **Encadeamentos perto do limite · 28d:** encadeamentos nos últimos 28 dias dentro de 2 graus Ewbank (1 grau V) do teu máximo de 12 meses.
- **Percentagem perto do limite:** a percentagem de ascensões graduadas nos últimos 28 dias que foram perto do teu limite. Uma percentagem elevada ao longo de várias semanas significa muita escalada no limite; considera semanas de 'deload'.
- **Últimos 7 / 28 dias:** ascensões, encadeamentos, dias ativos e de descanso, altura escalada e taxa de encadeamento.

## Ressalvas

- **Apenas o que registas conta.** Sessões de ginásio, hangboard e outros treinos que não registas são invisíveis.
- **Os graus são variáveis**, e uma via 'soft' ou sandbagged distorce a intensidade.
- **O rácio precisa de histórico.** Com menos de algumas semanas de registos, o "fitness" é baixo e o rácio varia muito.

Para vias de Projeto, o grau pessoal deve vir da ascensão ou de uma enfiada escalada (ou do campo CSV Ascent Grade). Um grau efetivo copiado da via é apenas uma alternativa, por isso não anula o pressuposto de Projeto no máximo.
