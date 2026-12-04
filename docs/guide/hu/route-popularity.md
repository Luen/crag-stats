# Útnépszerűség

Az **Útnépszerűség** kártya azokat a közösségi statisztikákat használja, amelyeket a theCrag gyorsítótáraz az egyes utakhoz: **megmászásszám**, **népszerűség** és **relatív népszerűség** (0–100). A Crag Stats akkor tárolja ezeket, amikor az útadat-importálás fut (`ROUTE_DATA_IMPORT=true` a szerveren, majd újraindítás és szinkronizálás).

## Járt utak vs. járatlan utak

Minden olyan megmászásnál, amelyhez van népszerűségi adat, a **relatív népszerűséget** hasonlítjuk össze (ha elérhető), egyébként a **globális népszerűséget**:

| Kategória       | Szabály          |
| --------------- | ---------------- |
| **Járt út**     | Pontszám ≥ 50    |
| **Járatlan út** | Pontszám &lt; 50 |

A kártya megmutatja, hogy **ezen tickek mekkora része** esik az egyes kategóriákba. A gyorsítótárazott statisztikával nem rendelkező utak megmászásai kimaradnak a százalékos értékekből.

## Rejtett gyöngyszemek

A **Rejtett gyöngyszemek** olyan utak **sikeres megmászásai**, amelyek egyszerre elismertek (`qualityScore` ≥ 70, vagy legalább ★★★, vagy kiváló minőségi jelölés a tickeden) és kevésbé látogatottak (közösségi **megmászásszám** ≤ 100 és népszerűségi pontszám &lt; 50). Legfeljebb három különböző út jelenik meg, minőség szerint rangsorolva.

## Mászónapló

Rendezz a **Pop.** szerint a tickek útnépszerűség szerinti sorba állításához (alapértelmezés szerint a legnépszerűbbel kezdve). A gyorsítótárazott statisztika nélküli sorok a lista legaljára kerülnek.

## Forrás

A számok a theCrag út-API-jából (`show=info`) származnak. A teljes közösséget tükrözik, nem csupán a saját mászónaplódat.

A népszerűség meghatározásakor a rendszer a relatív népszerűséget használja, ha elérhető, egyébként a globális népszerűséget. A közösségi megmászásszámok külön jelennek meg, és soha nem kerülnek számszerű összehasonlításra a népszerűségi pontszámokkal.

A közösségi összesített megmászásszámok, a népszerűség és az értékelések frissen tartásához a szerver üzemeltetője beállíthatja a `ROUTE_DATA_REFRESH_DAYS` értékét 30 és 3650 közötti egész napra (pl. `90` ajánlott, vagy `180` körülbelül fél évhez), a `ROUTE_DATA_IMPORT=true` beállítás mellett. Ezek gördülő napintervallumok. A sikeres mászónapló-szinkronizálások után az új utak élveznek prioritást, majd a legrégebbi elavult lekérések frissülnek ugyanazon a 100 utas korláton és ütemezésen belül. A felgyülemlett adatok feldolgozása több szinkronizálást is igénybe vehet. Ha nincs beállítva, értéke `0`, 30 alatti vagy 3650 feletti, az alapértelmezett egyszeri lekéréses gyorsítótár marad érvényben; az **Összes frissítése** továbbra is elérhető a Beállításokban.
