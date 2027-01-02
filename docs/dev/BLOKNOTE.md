# Bloknote provider (#529)

[Bloknote](https://ecstrema.github.io/bloknote) stores each climber's ticks as public AT Protocol records (`org.bloknote.logbook.tick`) on their own PDS and references routes by OpenStreetMap element. `BLOKNOTE_HANDLE` makes Bloknote the install's logbook source: a **read-only** pull where Bloknote stays the source of truth, and Crag Stats upserts additions and edits and prunes deletions, like the theCrag API sync.

Lexicons are pinned at `ecstrema/bloknote@017890c` (13 December 2026). The schema is still moving, so re-check `lexicons/org/bloknote/logbook/tick.json` before changing the mapper.

## Flow

1. `BLOKNOTE_HANDLE` (a handle such as `alice.example.com`, or a DID) → DID through DNS TXT `_atproto.<handle>`, then `https://<handle>/.well-known/atproto-did`.
2. DID → DID document (`plc.directory` for `did:plc`, `/.well-known/did.json` for `did:web`). The `#atproto_pds` service must be HTTPS. A handle must round-trip through `alsoKnownAs`.
3. `com.atproto.repo.listRecords` for the tick collection, 100 per page, every page. No sign-in.
4. Ticks with a `subject` look up their OSM element with batched Overpass requests (`out tags center`, 1,000 ids per request, 60 s apart, as the Bloknote author suggested). Name, `climbing:grade:*`, discipline, length, bolts, and coordinates come from the tags.
5. Country, crag, and sector for those routes come from Bloknote's place files (see below).
6. `upsertAscents`, then `reconcileProviderAscents('bloknote', …)`.

Code: `src/lib/server/providers/bloknote/` (client, OSM lookup, place lookup, mapper), `src/lib/server/bloknoteSync.ts` (`runBloknoteSync`), and `src/lib/server/logbookSync.ts`, which the scheduler, Settings, `/api/sync`, and the dashboard use to run and report whichever logbook source is active.

## Logbook source

`logbookMode()` returns `bloknote` whenever `BLOKNOTE_HANDLE` is set, ahead of `csv` and `api`. In that mode `getTheCragSyncConfiguration().configured` is false, so the theCrag API sync (and its prune) never runs, while `THECRAG_API_KEY` still backs route data for cached theCrag routes. This is deliberate: Bloknote users import theCrag and other logbooks into their AT Protocol account once and keep logging there, and the Bloknote author does not want imported ticks to keep a link to their source (#529). Running both syncs would count every imported climb twice, with no reliable way to match them. CSV uploads are refused in this mode for the same reason (`409` from `/api/logbook/csv`). Rows from an earlier source are never deleted automatically; Settings counts them (`countOtherSourceAscents`) and explains how to clear them.

## OSM lookup cache

`osm_element_cache` (migration 0024) stores each Overpass answer by element type and ID, including "not returned" (`info_json` null). The policy lives in `providers/bloknote/osmCache.ts` (pure, unit-tested) and the SQLite store in `src/lib/server/osmElementCache.ts`.

- An answer with route info is fresh for 7 days, as the Bloknote author suggested; "not returned" is retried after a day, because mirrors can lag a new element.
- Elements never looked up are always fetched. Stale ones refresh oldest first, capped so a sync sends at most one request (1,000 elements) unless it has more than that many unseen elements. A daily sync therefore usually sends no request and never waits out the 60 s gap; only a first sync of a large logbook does.
- Overpass reports a timeout as HTTP 200 with a `remark`. Any `remark`, or a body without `elements`, is a failed lookup, never "not returned".
- A failed or partial refresh keeps the cached answer. A failed lookup of an unseen element throws before reconcile.
- Records don't pin an OSM version, so freshness is age-based only.
- Wipe clears the table. It holds public OSM tags only, never logbook data.

## Country, crag, and sector

OSM route tags don't say where a route is, so `providers/bloknote/location.ts` reads it from the static place files Bloknote publishes under `https://bloknote.org/api/`:

1. `osm-index/<type>-<id % 1024>.json` (a few KB each) maps an OSM ID to a slug such as `europe/france/auvergne-rhone-alpes/ain/neuville-sur-ain/beru/a-toute-vapeur`.
2. The country is the second segment, or the third under `americas`, which has a subregion first.
3. The slug doesn't show where regions end and climbing areas begin, so the ancestors are read from `world/<slug>/data.json` (down to four segments) and the `subtree.json` beside the fourth (everything deeper).

The crag is the **outermost** named climbing area and the sector (`parent_name`) is the nearest one, when they differ. OSM's `climbing=crag` tag isn't used to choose, because it is often a sector or a single boulder. A large area can therefore be one crag (Frankenjura, for example). Routes outside any named area get a country only. OSM area IDs aren't stored in `area_external_id`.

- **Optional detail:** a failure never fails a sync or affects pruning. The first outage, 429, or malformed file stops lookups for that sync, answered routes are kept, and the rest are retried next sync. A 404 is an answer ("not listed").
- **Caching:** `location_json` and `location_fetched_at` sit on the same `osm_element_cache` row, apart from `info_json`, so an Overpass refresh can't erase them. Known locations are fresh for 30 days, with at most 200 rechecked per sync; "not listed" is retried after 7 days. A known location is never replaced by "not listed". If the index names an ancestor the place files don't have, the two are out of step: the known location stays, nothing is cached, and the next sync retries.
- **Load:** each file is read once per sync, four at a time. A live check on 27 December 2026 resolved 68 routes in 147 requests and 6 seconds.
- **Unmapped ticks:** the first `locationHint` segment is a country only when it names one (`countryFromName`), because Bloknote's importer can store a lone crag name. Both kinds of tick use the same country spelling.

The Bloknote author also offered `download.json`, a dump of every OSM climbing feature. It isn't used: on 23 December 2026 it was 48 MB, 6.7 MB gzipped, and it is only as fresh as Bloknote's last deploy.

## Rules the mapper keeps

- **IDs:** ascent `externalId` is the record's `at://` URI. OSM routes are `osm:<type>/<id>`. Unmapped routes are `name:<hash>` of the normalised name, grade, and location path, so FA marks and project overrides survive re-syncs.
- **Grade honesty:** a grade is scored only when its scale is known and the parser agrees (French, YDS, Ewbank, Font, and Hueco from OSM tags, including the `fb`, `fontainebleau`, `vscale`, `yds`, and `french_british` spellings; Bloknote writes Font as `fb`). A boulder's Font or Hueco tag wins over its French one. French bare numbers follow Bloknote (`5` is 5b, `5+` is 5c, and a bare `6` or above stays unscored), and split grades such as `6a/6a+` score at the midpoint. A plain `climbing:grade` is kept as text. UIAA, Saxon, British, Norwegian, and Polish stay as raw text. A free-text grade from an unmapped tick is scored as Ewbank from bare digits only when the location path starts in Australia, New Zealand, or South Africa, and capital-letter text such as `6A` stays unscored because it may be a Font boulder.
- **Ticks:** `send` → onsight, flash, pink point, or red point (the default); `toprope` → top rope; `second` → second; `aid` → aid (logged, but not a free send); `solo` → solo; `attempt` → attempt, hang dog when `to top`, or retreat when `bailed`. Bloknote's "hangdog" only means it isn't known whether the climber topped out (ecstrema/bloknote#543), so it stays a plain attempt. A tick with no outcome is stored but counts as neither a send nor an attempt. Unknown values are tolerated.
- **Dates:** the app writes `climbedAt` as a UTC instant, so it is converted to the display `TZ`. Values at exactly midnight or noon UTC are dates without a time (importer and date picker), and they and timestamps with their own offset keep the written day.
- **Lengths:** `climbing:length` is metres unless it says feet. Ranges and other text are ignored.
- **Links:** only theCrag IDs build theCrag URLs (`ascentLink` in `thecragUrls.ts`). Bloknote ascents link to the OSM element, or to nothing.
- **Notes:** `comment` is public upstream but is stored in `ascents.comment`, so the owner-only notes gate still applies.
- **Pruning:** any failed request throws before reconcile. Ticks whose OSM element Overpass did not return are skipped but their existing local rows are kept. An empty listing prunes only when the PDS really lists no tick records.
- **Profile:** none is written. `analytics.ts` reads the first `profiles` row as the climber, so a Bloknote profile must not appear next to a theCrag one until that is provider-aware.

## Not done yet

- A grade scale for unmapped ticks, once Bloknote records one (ecstrema/bloknote#542).
- Ticks moving into non-public AT Protocol spaces would need OAuth sign-in; the Bloknote author has no plans for that.
