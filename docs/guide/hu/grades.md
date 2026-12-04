# Nehézségi fokozatok és sávok

A Crag Stats úgy jeleníti meg a nehézségi szinteket, ahogy azt a [theCrag](https://www.thecrag.com/en/article/grades) teszi. Minden nehézségi skála egyetlen belső skálára lesz átváltva, és ez a skála öt színkódolt **sávra** oszlik.

## Az öt sáv

<!-- component:grade-bands -->

Ezek a színek jelennek meg minden piramisban, fokozat-címkén, CPR grafikonon és sávos lebontásban. Megegyeznek a theCrag színeivel, így egy nehézségi fokozat itt is ugyanúgy néz ki, mint ott.

## A nehézségi fokozatok összehasonlítása

- **Mászásnemenként egy belső skála.** Az utak (sport, trad, felső biztosításos, alpesi…) az **Ewbank** skálán kerülnek pontozásra (ezek az ausztrál számok). A boulderek pontszáma a **V-skálán** alapul. Soha nem keverednek egy listában: egy V5 boulder és egy 21-es nehézségű út külön piramisokban szerepel.
- **A nehézségi fokozat dönti el a skálát, nem a stílus.** A deep water solo és highball utak gyakran V-fokozatokat kapnak, még ha nem is klasszikus boulderek. Ezek a V-skálán maradnak: a boulderekkel együtt számoljuk őket a legnehezebb mászásoknál és nehézségi indexeknél, és saját piramist kapnak (például **DWS · V**), soha nem Ewbank alapút.
- **A megjelenített skálákat** a **Beállítások → Megjelenítés és láthatóság** menüpontban választhatod ki, külön minden mászásnemhez. Az **Utak nehézsége** (Ewbank, francia vagy YDS; alapértelmezett az Ewbank) a sport, trad, felső biztosításos és egyéb köteles mászásokra vonatkozik. A **Boulder nehézségek** (V-skála (Hueco) vagy Fontainebleau; alapértelmezett a V-skála) a boulderekre és a V-fokozatú highballokra vonatkozik. A kettő független egymástól, így megjeleníthetsz francia skálás utakat Font skálás boulderekkel. Egy megosztott hivatkozás egyszeri jelleggel felülírhatja ezeket a `?system=` (út vagy boulder skála) és `?boulderSystem=` paraméterekkel.
- **Hivatalos vs. saját nehézség.** A theCrag tárolja az út konszenzusos nehézségét és az általad megadott nehézséget is. A Crag Stats a mászáshoz rögzített fokozatot preferálja, ha az a megfelelő skálában van, egyébként az út általános nehézségéhez nyúl vissza.
- **Egyedi mászások megtekintése.** A projektek, a projekttörténet és a Napló (Logbook) az általad választott skálát mutatja először. Ha az eredeti theCrag nehézség eltér, az zárójelben követi, például: `6b (20)`. Részteljesítés esetén az első fokozat a ténylegesen megmászott kötélhosszakra vonatkozik. Zárójelben az út eredeti fokozata szerepel. A pontozás nélküli fokozatok megtartják eredeti szövegüket ahelyett, hogy megpróbálnánk kitalálni egy átváltást.
- **Többköteles utak:** egy mászás effektív nehézsége az általad mászott legnehezebb hosszt jelenti, nem az út legnehezebb hosszát. Olyan skálák esetében, amelyeket a szövegfeldolgozó nem tud értelmezni (például UIAA), a teljesített út vagy a megfelelő hossznak a nehézsége a mászás univerzális pontszámát használja. A többi hossz a nehézségi sávjának középértékét használja, ha az elérhető.
- **Kétértelmű boulderes számok:** a forrás nehézségi skálájának kontextusa dönti el, hogy egy önálló szám a V-skálát vagy az Ewbankot jelenti-e. Az ország önmagában soha nem változtatja meg a nehézségi fokozatot az API sorokban. A javítások megőrzik az eredeti API adatokat. A CSV exportok nem tartalmaznak nehézségi skála oszlopot, így az ausztrál boulderes sorok önálló számjegyekkel (`9`, `1`) AU jelzést kapnak az Ország / Crag elérési út / australia URL-részletek alapján; az egyértelmű `V5` / `VB` jelölések a V-skálán maradnak. Az API importokhoz hasonlóan, a kikövetkeztetett AU mászási fokozat nem írja felül a kifejezetten megadott V-skálás útvonal-nehézséget.
- A **tartományok**, mint például a `V1/2`, a középértéknek (V1.5) számítanak.
- **A theCrag univerzális pontszáma.** A theCrag minden nehézségi fokozatot minden skálában egyetlen nehézségi skálán pontoz. A szinkronizált mászások hordozzák ezt a pontszámot, így a Crag Stats bármely, a theCrag által támogatott skálában (UIAA, szász, skandináv, lengyel, brazil stb.) képes rangsorolni a fokozatokat, még azokat is, amelyeket szövegként nem tud értelmezni. Az ezen skálákban lévő önálló számok (például egy UIAA `7`) soha nem téveszthetők össze az Ewbank fokozatokkal.
- **Köztes fokozatok.** A francia, YDS és Fontainebleau átváltások is a theCrag pontszámait használják, így az egész Ewbank vagy V megfelelővel nem rendelkező fokozatok (francia `5c+`, `6a` és `7a+`, Font `6A+` and `7C+`) is szigorúan a szomszédaik között maradnak a rangsorban (`7a` < `7a+` < `7b`). A francia, YDS és Font piramisok a megjelenített skála legközelebbi fokozata szerint csoportosítanak, a középérték esetén pedig a nehezebb fokozat felé kerekítenek. Minden sor a saját nehézségi tartományára hivatkozik a naplóban. Az Ewbank és V-skálás piramisok megtartják az egész fokozatú sorokat. A sávjuk szintén a theCrag pontszámából származik, így egy francia `6a` marad 'Közepes' (Intermediate), egy `7a+` pedig 'Tapasztalt' (Experienced).
- A **CSV feltöltéseknek** nincs pontszám oszlopa, így nehézségeiket a szövegből olvassa ki a rendszer. A francia, YDS, Ewbank, V és Font fokozatok a fentiek szerint konvertálódnak; más skálák fokozatai átváltatlanul jelenhetnek meg.

## Átváltási táblázatok

A skálák közötti átváltások közelítőlegesek: a nehézségi fokozatok kulturális függőek, egy „6c” az egyik sziklán nem feltétlenül felel meg egy „23”-asnak egy másikon. Az alábbi táblázatok ugyanabból a kódból generálódnak, amelyet az irányítópult is használ.

### Utak (Ewbank ↔ Francia ↔ YDS)

<!-- component:route-conversions -->

### Boulderek (V-skála ↔ Fontainebleau)

<!-- component:boulder-conversions -->

## Források

- theCrag: [Fokozatok és átváltások](https://www.thecrag.com/en/article/grades)
- theCrag: [Fokozatok a theCrag-en](https://www.thecrag.com/en/article/gradesonthecrag)

## Irányítópult fokozat-rekordok

Az irányítópult a **Legnehezebb átmászás** (Hardest send) és a **Legnehezebb onsight / flash** adatokkal kezdődik. Ezek a valaha volt legnehezebb sikeres mászásodat és a legnehezebb első próbálkozásra sikerült mászásodat mutatják a kiválasztott skálákban. A kísérletek és a pontszám nélküli mászások nem számítanak. Az utak és boulderek külön eredménnyel bírnak; a V-fokozatú DWS és highball utak a boulderek közé számítanak. Részleges többköteles mászásoknál az általad mászott legnehezebb hosszt vesszük figyelembe. Minden eredmény megnevezi a bekönyvelt mászást (tick) és hivatkozik az adott teljesítésre. Döntetlen onsight és flash rekord esetén az onsight kerül kijelzésre. Hiányzó rekord esetén egy kötőjel és egy magyarázat látható.
