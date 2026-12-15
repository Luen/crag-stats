# Bloknote provider (#529)

[Bloknote](https://ecstrema.github.io/bloknote) stores each climber's ticks as public AT Protocol records (`org.bloknote.logbook.tick`) on their own PDS and references routes by OpenStreetMap element. `BLOKNOTE_HANDLE` makes Bloknote the install's logbook source: a **read-only** pull where Bloknote stays the source of truth, and Crag Stats upserts additions and edits and prunes deletions, like the theCrag API sync.

Lexicons are pinned at `ecstrema/bloknote@017890c` (13 December 2026). The schema is still moving, so re-check `lexicons/org/bloknote/logbook/tick.json` before changing the mapper.

## Flow

1. `BLOKNOTE_HANDLE` (a handle such as `alice.example.com`, or a DID) → DID through DNS TXT `_atproto.<handle>`, then `https://<handle>/.well-known/atproto-did`.
2. DID → DID document (`plc.directory` for `did:plc`, `/.well-known/did.json` for `did:web`). The `#atproto_pds` service must be HTTPS. A handle must round-trip through `alsoKnownAs`.
3. `com.atproto.repo.listRecords` for the tick collection, 100 per page, every page. No sign-in.
4. Ticks with a `subject` look up their OSM element with batched Overpass requests (`out tags center`, 1,000 ids per request, 60 s apart, as the Bloknote author suggested). Name, `climbing:grade:*`, discipline, length, bolts, and coordinates come from the tags.
5. `upsertAscents`, then `reconcileProviderAscents('bloknote', …)`.

Code: `src/lib/server/providers/bloknote/` (client, OSM lookup, mapper), `src/lib/server/bloknoteSync.ts` (`runBloknoteSync`), and `src/lib/server/logbookSync.ts`, which the scheduler, Settings, `/api/sync`, and the dashboard use to run and report whichever logbook source is active.

## Logbook source

`logbookMode()` returns `bloknote` whenever `BLOKNOTE_HANDLE` is set, ahead of `csv` and `api`. In that mode `getTheCragSyncConfiguration().configured` is false, so the theCrag API sync (and its prune) never runs, while `THECRAG_API_KEY` still backs route data for cached theCrag routes. This is deliberate: Bloknote users import theCrag and other logbooks into their AT Protocol account once and keep logging there, and the Bloknote author does not want imported ticks to keep a link to their source (#529). Running both syncs would count every imported climb twice, with no reliable way to match them.

## OSM lookup cache

`osm_element_cache` (migration 0024) stores each Overpass answer by element type and ID, including "not returned" (`info_json` null). The policy lives in `providers/bloknote/osmCache.ts` (pure, unit-tested) and the SQLite store in `src/lib/server/osmElementCache.ts`.

- An answer with route info is fresh for 7 days, as the Bloknote author suggested; "not returned" is retried after a day, because mirrors can lag a new element.
- Elements never looked up are always fetched. Stale ones refresh oldest first, capped so a sync sends at most one request (1,000 elements) unless it has more than that many unseen elements. A daily sync therefore usually sends no request and never waits out the 60 s gap; only a first sync of a large logbook does.
- A failed or partial refresh keeps the cached answer. A failed lookup of an unseen element throws before reconcile.
- Records don't pin an OSM version, so freshness is age-based only.
- Wipe clears the table. It holds public OSM tags only, never logbook data.

The Bloknote author also offered the `download.json` their build pipeline produces, a dump of every OSM climbing feature (a few MB, under 1 MB gzipped). Using it would avoid Overpass entirely but would tie this provider to Bloknote's build output, format, and hosting, so it's not used yet.

## Rules the mapper keeps

- **IDs:** ascent `externalId` is the record's `at://` URI. OSM routes are `osm:<type>/<id>`. Unmapped routes are `name:<hash>` of the normalised name, grade, and location path, so FA marks and project overrides survive re-syncs.
- **Grade honesty:** a grade is scored only when its scale is known and the parser agrees (French, YDS, Ewbank, Font, and Hueco from OSM tags). UIAA, Saxon, British, Norwegian, and Polish stay as raw text. A free-text grade from an unmapped tick is scored as Ewbank from bare digits only when the location path starts in Australia, New Zealand, or South Africa.
- **Ticks:** `send` → onsight, flash, pink point, or red point (the default); `toprope` → top rope; `solo` → solo; `attempt` → attempt, hang dog when `to top`, or retreat when `bailed`. Bloknote's "hangdog" only means it isn't known whether the climber topped out (ecstrema/bloknote#543), so it stays a plain attempt. A tick with no outcome is stored but counts as neither a send nor an attempt. Unknown values are tolerated.
- **Dates:** the written calendar day of `climbedAt`, never shifted through the server time zone.
- **Notes:** `comment` is public upstream but is stored in `ascents.comment`, so the owner-only notes gate still applies.
- **Pruning:** any failed request throws before reconcile. Ticks whose OSM element Overpass did not return are skipped but their existing local rows are kept. An empty listing prunes only when the PDS really lists no tick records.
- **Profile:** none is written. `analytics.ts` reads the first `profiles` row as the climber, so a Bloknote profile must not appear next to a theCrag one until that is provider-aware.

## Not done yet

- A grade scale for unmapped ticks, once Bloknote records one (ecstrema/bloknote#542).
- Ticks moving into non-public AT Protocol spaces would need OAuth sign-in; the Bloknote author has no plans for that.
