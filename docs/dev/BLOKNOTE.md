# Bloknote provider (draft, #529)

[Bloknote](https://ecstrema.github.io/bloknote) stores each climber's ticks as public AT Protocol records (`org.bloknote.logbook.tick`) on their own PDS and references routes by OpenStreetMap element. This draft adds a **read-only** pull: Bloknote stays the source of truth, and Crag Stats upserts additions and edits and prunes deletions, like the theCrag API sync.

Lexicons are pinned at `ecstrema/bloknote@017890c` (13 December 2026). The schema is still moving, so re-check `lexicons/org/bloknote/logbook/tick.json` before changing the mapper.

## Flow

1. `BLOKNOTE_HANDLE` (a handle such as `alice.example.com`, or a DID) → DID through DNS TXT `_atproto.<handle>`, then `https://<handle>/.well-known/atproto-did`.
2. DID → DID document (`plc.directory` for `did:plc`, `/.well-known/did.json` for `did:web`). The `#atproto_pds` service must be HTTPS. A handle must round-trip through `alsoKnownAs`.
3. `com.atproto.repo.listRecords` for the tick collection, 100 per page, every page. No sign-in.
4. Ticks with a `subject` look up their OSM element with batched Overpass requests (`out tags center`, 200 ids per request, ≥1.1 s apart). Name, `climbing:grade:*`, discipline, length, bolts, and coordinates come from the tags.
5. `upsertAscents`, then `reconcileProviderAscents('bloknote', …)`.

Code: `src/lib/server/providers/bloknote/` (client, OSM lookup, mapper) and `src/lib/server/bloknoteSync.ts` (`runBloknoteSync`).

## Rules the mapper keeps

- **IDs:** ascent `externalId` is the record's `at://` URI. OSM routes are `osm:<type>/<id>`. Unmapped routes are `name:<hash>` of the normalised name, grade, and location path, so FA marks and project overrides survive re-syncs.
- **Grade honesty:** a grade is scored only when its scale is known and the parser agrees (French, YDS, Ewbank, Font, and Hueco from OSM tags). UIAA, Saxon, British, Norwegian, and Polish stay as raw text. A free-text grade from an unmapped tick is scored as Ewbank from bare digits only when the location path starts in Australia, New Zealand, or South Africa.
- **Ticks:** `send` → onsight, flash, pink point, or red point (the default); `toprope` → top rope; `solo` → solo; `attempt` → hang dog, or retreat when bailed. A tick with no outcome is stored but counts as neither a send nor an attempt. Unknown values are tolerated.
- **Dates:** the written calendar day of `climbedAt`, never shifted through the server time zone.
- **Notes:** `comment` is public upstream but is stored in `ascents.comment`, so the owner-only notes gate still applies.
- **Pruning:** any failed request throws before reconcile. Ticks whose OSM element Overpass did not return are skipped but their existing local rows are kept. An empty listing prunes only when the PDS really lists no tick records.
- **Profile:** none is written. `analytics.ts` reads the first `profiles` row as the climber, so a Bloknote profile must not appear next to a theCrag one until that is provider-aware.

## Not done yet

- Scheduler, Settings status, and a manual sync action. `runBloknoteSync` is only reachable from tests.
- A cache for OSM lookups (a migration). Every sync currently re-queries every referenced element.
- Double counting with theCrag. Bloknote's theCrag CSV import keeps route name, grade, crag, date, and notes, but not theCrag's ascent ID, so duplicates can only be matched heuristically (route name + crag + date).
- Ticks moving into non-public AT Protocol spaces, which will need OAuth sign-in.
