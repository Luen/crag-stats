# Kőzettípusok

A theCrag számos út geológiai adatait strukturált **Kőzettípus** címkeként tárolja (például Gránit vagy Homokkő). A Crag Stats a szinkronizált mászónaplóból / út-gyorsítótárból olvassa ki ezt a címkét — soha nem gyűjt adatokat weboldalakról, és nem találgatja a kőzetet a mászóhely neve alapján.

## Kőzettípusok kártya

Az irányítópult **Kőzettípusok** kártyája azokat a mászásokat számolja, amelyeknél az út rendelkezik kőzettípus címkével, és megmutatja az egyes típusok arányát. A meghatározó kőzettípushoz egy rövid geológiai leírás is megjelenhet. Minden név a mászónapló `?rock=` paraméterrel szűrt változatára mutat.

A kőzettípus címke nélküli utak kimaradnak a grafikonból, így a százalékok csak a címkézett mászásokra vonatkoznak.

## Kőzet és teljesítmény kártya

Amint legalább **20** olyan mászónapod van, amely tartalmaz legalább egy sikeres mászást (send) vagy kísérletet kőzettípus-címkével ellátott úton, a **Kőzet és teljesítmény** kártya összehasonlítja a mászások eredményességét kőzetenként. Ezt megelőzően azt mutatja, hány címkézett napod van eddig. A kártya rejtve marad, amíg nincs címkézett sikeres mászás vagy kísérlet, és áthelyezhető vagy elrejthető a Beállítások → Irányítópult menüpontban.

**Mi kerül beszámításra.** Sikeres mászások és kísérletek (ugyanaz a besorolás, mint mindenhol máshol) kőzettípus-címkével rendelkező utakon. A címkézetlen mászások csak lefedettségként jelennek meg („N további … nem rendelkezik kőzettípus címkével”).

**Mutatók** (hasonló elven, mint az [Időjárás és teljesítmény](/docs/weather) esetében):

- **Sikerességi arány:** a sikeres mászások aránya az adott kőzeten történt összes megmászáshoz és kísérlethez képest.
- **Határközeli:** a nehézségi fokozattal ellátott sikeres mászások aránya, amelyek legfeljebb 2 fokozattal (V-skálán 1 V-fokozattal) maradnak el az adott napot megelőző 365 nap **azonos stílusú és skálájú** legnehezebb mászásától. A V-skála és az utak nehézségi fokozatai soha nem keverednek.
- **Onsight/flash:** az onsight és flash mászások aránya az adott kőzeten végrehajtott sikeres mászásokon belül.

**Hiteles értelmezés.**

- Egy kőzettípushoz legalább **10** mászás (az adott mutató nevezőjeként) és legalább **3** különböző nap szükséges, mielőtt megjelenne egy arányszám.
- A **Magasabb** / **Alacsonyabb** értékek ugyanazt a klaszter-robusztus tesztet használják, mint az időjárás-teljesítmény: minden kőzet-nap csoport egy egységnek számít, így egyetlen intenzív mászás önmagában nem hozhat létre hamis mintázatot.
- A mászóhely kiválasztása, az utazás és a projektek befolyásolhatják a kőzettípus statisztikáit. A különbségeket összefüggésként kezeld, ne ok-okozati kapcsolatként.
- Ha sok különböző kőzetnév szerepel, a legritkábbak az **Egyéb** kategóriába kerülnek (mászónapló hivatkozás nélkül). A nevesített sávok a `/logbook?rock=…` oldalra mutatnak, ugyanazzal a kis- és nagybetűre nem érzékeny egyezéssel, mint a Kőzettípusok kártya.

A kártya megtekintése soha nem indít kérést a szolgáltató felé, és a privát jegyzetek soha nem kerülnek felhasználásra.

A határközeli viszonyítási alap tartalmazza az azonos stílusú és skálájú sikeres mászásaidat akkor is, ha azok a viszonyítási alapként használt utak nem rendelkeznek kőzetcímkével. Ha elérhető, a megmászott kötélhosszak közül a legnehezebb fokozatát használja. A 365 nappal korábbi napot beleszámítja, az összehasonlítás napján történt sikeres megmászásokat pedig kihagyja. A kőzet- és időjárás-teljesítmény közös viszonyítási kalkulációt használ; az időjárás ezen felül a viszonyítási alapul szolgáló mászásokat a kültéri utakra korlátozza.
