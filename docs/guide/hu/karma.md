# Karma

A theCrag **Karma** pontokkal jutalmazza a mászóadatbázishoz való hozzájárulást — a mászások rögzítését és a kalauz adatok szerkesztését. Lásd: [Karma a theCrag-en](https://www.thecrag.com/article/cragkarma).

## Amit a Crag Stats mutatni tud

A támogatói **mászónapló** API fiók-objektuma **nem** tartalmazza a személyes karma-összesítésedet vagy a mászások/szerkesztések szerinti megoszlást. A területi `/karma` végpontok az adott sziklafal szerkesztői ranglistái, nem helyettesítik a saját fiókod pontszámát.

Amíg a theCrag nem teszi elérhetővé a személyes karmát (vagy nem biztosít hozzáférést), az irányítópulton látható kártya **csak a mászások részének a közelítése**:

| Forrás                                                 | Pontok                                                                                                       |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Mászás rögzítése                                       | **1** utanként (node) egyszer, illeszkedve a theCrag hozzájárulástípusonkénti egyszeri pontozási szabályához |
| Kalauz szerkesztések (leírások, toposzok, történet, …) | **Nem érhető el** — a mászónapló gyorsítótárából nem állítható helyre                                        |

Amikor a szinkronizált fiókod tartalmazza a `routesTicked` értéket, és ez az összeg legalább akkora, mint a helyi út-gyorsítótár, a kártya ezt használja a mászások számaként (ez megegyezik a theCrag-en a „rögzített utak” számával). Ellenkező esetben a helyi SQLite gyorsítótárban található különböző utakat számolja össze.

A **helyi rögzített utak** csempe mindig a gyorsítótárazott mászásaidhoz kapcsolódó különböző utak számát mutatja, még akkor is, ha a becsült mászásszám a nagyobb fiókszámlálót használja. Az ismételt megmászások egyszer számítanak; a mászás nélküli út-metaadatok nem számítanak.

## Aminek nem tekinthető

- Nem a theCrag profilodon lévő pontszám pontos másolata.
- A tényleges karmaérték körülbelül egy hetet tölt az **ellenőrzésre váró tételek sorában**, mielőtt megjelenik a fiókodban.
- A mászások törlése vagy szerkesztése, a privát fiókok és a korábbi importálások eltérést okozhatnak a helyi adatok és a theCrag között.
- **Nem** generálunk szerkesztési pontokat FA (első megmászás) jelölésekből vagy útépítői adatokból — bár ezekért járhat karma a theCrag-en, a pontozási szabály csomópontonként és hozzájárulástípusonként egyszeri, és mi nem rendelkezünk a szerkesztési előzményeiddel.

## Mikor javulhat ez

Ha a theCrag hozzáadja a karmát (vagy a mászások/szerkesztések összesítését) a mászónapló API válaszához vagy egy dokumentált mászói végponthoz, amelyet biztonságosan szinkronizálhatunk, a Crag Stats le tudja cserélni a becslést a valódi számokkal, és kitöltheti a szerkesztések csempét.
