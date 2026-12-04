# Route history import (developer notes)

User-facing explanations: [`docs/guide/first-ascents.md`](../guide/first-ascents.md) (FA/FFA) and [`docs/guide/logbook-sync.md`](../guide/logbook-sync.md) (API vs CSV logbook sync, also `/docs/logbook-sync` in the app). This page covers route-history import mechanics and why. Tracking issue: #68.

## Turning it on

`ROUTE_DATA_IMPORT=true` in `.env` (default **off**). This was `ROUTE_HISTORY_IMPORT` before #353; the old name is no longer read, so existing deployments must rename it and restart. When it's off, nothing below runs, `impers` is never imported, and its native library is never downloaded.

Runs are triggered after each successful logbook sync, from Settings, and on `IMPORT_CRON` (node-cron, default `0 6 * * *`; `off` disables). The schedule is independent of `SYNC_CRON`, so a weekly or monthly logbook pull still drains the route queue daily; the engine's own run gap and back-off make a tick with nothing pending request-free.

Set `ROUTE_DATA_REFRESH_DAYS` to a whole number of days from 30 through 3650 (~10 years) for rolling refreshes (fixed days, not calendar months) — e.g. `90` (recommended), `30`, or `180` (~half a year). Unset, `0`, under 30, over 3650, or non-digit values keep the default fetch-once behavior. This still requires `ROUTE_DATA_IMPORT=true` and an API key. No separate timer runs: successful logbook syncs and manual runs process eligible routes within the same 100-route budget, so a large backlog may take several syncs to refresh.

## Household / shared supporter key

Route history uses `THECRAG_API_KEY` against `/api/route/ids`. theCrag documents supporter personal keys for [logbook read access](https://www.thecrag.com/en/article/logbookreadapi). Route and area API access can depend on the credential. If the importer reports `insufficient-api-permissions`, check route and area access with theCrag. Browsing public route pages or completing a logbook sync only verifies access to those separate surfaces.

Set `CSV_INGEST_TOKEN` to accept CSV uploads from a companion sender. That token is also what makes CSV the logbook source: `getTheCragSyncConfiguration().configured` is then false, so no scheduled, boot-time, worker, or `/api/sync` pull runs — the CSV rows are never pruned — and `upsertProfile` never replaces the climber with the key holder. `THECRAG_API_KEY` is still used by `routeHistoryApi` / area lookups.

CSV exports carry no `@login`, so a CSV-only logbook has no `profiles.login`. `runRouteHistoryImportOnce` reports `no-login` and imports nothing until `THECRAG_USERNAME` supplies the identity (or the logbook is API-synced). The wiring (`routeHistoryImport.ts`) reads it only in CSV mode: an API install uses the login its sync saved, so a leftover value from the removed website-login sync cannot become a mismatched identity and stop matching. When a saved profile login exists it must still match, so an env change cannot retarget an existing logbook; `applyCachedHistoryMarks` reuses the same rule. Never use `THECRAG_USERNAME` as the logbook switch: installs that predate the removed website-login sync still have it set in `.env`, and honouring it would silently stop their API sync. Never use a shared key to sync another person's logbook, and remember that a key can read its owner's private notes.

## Why it needs `impers`

theCrag's logbook API (`/api/logbook/ascents`) works with plain `fetch` and doesn't include route history. `/api/route/ids?show=info,ancestors` does include it (plus route-level fields used by #77–#82), but Cloudflare blocks non-browser clients there (a 403 "Sorry, you have been blocked" page, even with a valid key). [`impers`](https://github.com/lexiforest/impers) presents a browser-like TLS/HTTP2 fingerprint, so those requests get through.

That works around theCrag's bot protection. theCrag says broader API access is negotiated with them, so this is opt-in and at the owner's own risk. Prefer asking theCrag for route API access, which would let us drop `impers` and use plain `fetch`. Never use impersonation for the logbook sync.

`impers` loads a pinned **libcurl-impersonate (v2.2.2)** through `koffi`. It downloads it from GitHub on first use, without checksum verification, into `IMPER_CACHE_DIR`. The Docker image points that at `/data/.cache/impers` (with `IMPERSONATE_CONFIG_DIR=/data/.cache/impersonate`), so the download happens once per volume. If `impers` or the library can't load (unsupported platform, offline), the run fails with `RouteHistoryUnavailableError`, backs off for 24 h, and manual marks keep working.

## Pacing and caching (`src/lib/server/routeHistoryEngine.ts`)

### Weather area locations (#352)

When `WEATHER_IMPORT=true` as well as `ROUTE_DATA_IMPORT=true`, the same session may request `/api/area/ids?id=<ids>&show=info,location` for identified crag/sector ancestors without usable inline geometry. This uses the same header credential, request pacing, ten-request budget, cancellation and stop-on-error/backoff as route history; route requests consume the budget first. It never reads the key owner's logbook. Area access is not guaranteed by successful route access.

`weather_area_cache` (0019) stores area responses and negative answers by provider/area ID, separately from authoritative route coordinates. It uses the configured route refresh age; Refresh all invalidates fetch timestamps, and Wipe deletes the cache and cancels in-flight writes. Existing complete route caches queue area checks automatically without refetching history. Weather resolution signatures include the relevant cached area responses.

The observed route API `ancestors` shape is an array: `isTLC: 1` identifies the top-level crag and the route's `parentID` matches its immediate parent (IDs may be strings or numbers). This differs from keyed logbook `ancestors.TLC` / `.parent`. `areaAncestors.ts` handles both, rejecting region/country ancestors using `subType`, `type`, `areaType` and `isCountry`. Never select an arbitrary array position or globally match crag names. `fixtures/area-ancestors.synthetic.json` reproduces the reported structure using synthetic identities.

A read-only live verification confirmed area endpoint access and an area geometry envelope with scalar `geometry.lat` / `geometry.long` alongside boundary/bbox metadata. The resolver uses those supplied coordinates without calculating a centre or guessing from untyped arrays. `fixtures/area-location.sanitized.json` preserves the observed structure with synthetic identities/coordinates; its README records provenance. Automated tests remain offline; endpoint access can still vary by credential.

API request reference: [theCrag API](https://www.thecrag.com/en/article/api) documents area/node ID access and `show=location`. No authenticated upstream calls are made in automated tests.

| Rule                                                                          | Constant / table                                                                          |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Fetch once by default; optional 30/90-day refresh                             | `route_history_fetches` (`ok` or `missing`)                                               |
| At most 100 routes per run                                                    | `ROUTES_PER_RUN`, sent as 10 requests of 10 (`BATCH_SIZE`)                                |
| ≥ 1.1 s between any two requests, across runs                                 | `MIN_REQUEST_GAP_MS` (in-process `lastRequestAt`)                                         |
| ≥ 1 minute between runs                                                       | `MIN_RUN_INTERVAL_MS`                                                                     |
| One `impers` session per run                                                  | `openRouteHistoryClient()`, closed in `finally`                                           |
| Stop at the first error, no retries                                           | the run ends; nothing is retried in a loop                                                |
| Block: 403, 429, 503, HTML/CF error body, or JSON permission or quota refusal | `RouteHistoryBlockedError`: back off 24 h, doubling to 7 days, and at least `Retry-After` |
| Other errors / `impers` unavailable                                           | back off 1 h (unavailable: flat 24 h), doubling to 24 h                                   |

Pacing (`running`, `lastRequestAt`) is **process-local**. The usual Docker deploy is one `app` container; don't run multiple Node processes against the same DB without a DB-backed lease.

- **When runs happen:** `triggerRouteHistoryImport()` runs in the background after each successful `runTheCragSync()` (daily cron, the worker, or Settings → Sync), and once at server boot when a sync has already succeeded (`resumePendingImports()` in `scheduler.ts`), so upgrades that queue new work — like #352's area lookups — don't wait for the next sync. With nothing pending the engine returns `done` without a request; the persisted run gap and back-off still apply across restarts. Settings → _Check next 100 routes now_ **awaits** `runRouteHistoryImport()` and shows the real outcome (`ran` / `waiting` / `busy` / `done` / error), so it won't claim a check started when the engine refused.
- **Order:** never-fetched routes first (ungraded, then most recently climbed), followed by stale fetches oldest first. Eligibility uses `route_history_fetches.fetched_at`, including `missing` results. Settings pending counts include stale routes; checked counts still include all previously fetched routes.
- **Missing routes:** a route the response leaves out is recorded as `missing` and not asked for again until its refresh age is reached (when enabled). _Refresh all_ (`resetRouteHistoryFetches()`) makes routes eligible again, and that's still 100 per run. Each successful fetch **replaces** that route's cached `route_history` rows (including clearing them when the API returns none), so upstream deletions are not sticky. Use _Re-apply from saved history_ (with _Replace existing_ if needed) to push corrections into `first_ascents`.
- **Wipe vs in-flight run:** `wipeAllData()` calls `invalidateRouteHistoryRuns()` so a request that was already in flight abandons after its next await and does not write history/marks back into the empty DB.

## Marks

`ownerKindsFromHistory()` (`providers/thecrag/routeHistoryParse.ts`) only matches an `@login` mention equal to `profiles.login`. FFA wins over FA on the same route. Imported marks get `first_ascents.source = 'import'`.

- An existing mark is never overwritten, and a route in `first_ascent_import_skips` (the owner unmarked it) is never re-marked.
- `applyCachedHistoryMarks({ replaceExisting, reapplyUnmarked })` re-applies from successfully fetched routes (`route_history_fetches.status='ok'`) without any network — including empty history. With `replaceExisting`, imported marks are cleared when history no longer credits `@login`; manual marks stay. That's Settings → _Re-apply from saved history_.

## Tables (migration `0010_route_history.sql`, upgrade `0011_route_history_fetch_once.sql`)

`route_history` (public history rows, including types other than FA/FFA, kept for #76), `route_history_fetches`, `first_ascent_import_skips`, `route_history_import_state`. All are cleared by `wipeAllData()`.

`0011` rebuilds `route_history_import_state` and adds `route_history_fetches` for databases that already applied the first draft of `0010` (offset/total progress). `schema_migrations` never re-runs an edited file, so that upgrade has to be a new migration.

## Tests

Everything is tested offline with a fake client and clock: `routeHistoryEngine.test.ts`, `providers/thecrag/routeHistoryApi.test.ts` (response classification), `routeHistoryParse.test.ts`. No test talks to theCrag.

## Route info cache on `routes` (migration `0012_route_info.sql`, #77–#82)

Each successful fetch also upserts nullable columns on the matching `routes` row (when the API sends them):

| Column                                              | Source field                                                 | Issues                                                                                                                                                                                                                                                             |
| --------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `is_project`                                        | `flags` contains Project                                     | #77                                                                                                                                                                                                                                                                |
| `seasonality_json`                                  | `seasonality` (12 months)                                    | #78                                                                                                                                                                                                                                                                |
| `ascent_count`, `popularity`, `relative_popularity` | same names                                                   | #79                                                                                                                                                                                                                                                                |
| `quality_score`                                     | `qualityScore`                                               | #80                                                                                                                                                                                                                                                                |
| `beta_json`                                         | public `beta` excerpts + route page URL (never ascent notes) | #81                                                                                                                                                                                                                                                                |
| `ancestors_json`, `pitches_json`, `flags_json`      | same names                                                   | #82 — `/sectors` drill-down, multipitch/style hints; parser-recognised flag strings (only `Project` confirmed) and blocked logbook facets: [`LOGBOOK_FACETS.md`](LOGBOOK_FACETS.md#route-flags-routesflags_json--recognised-strings-and-their-evidence-173) (#173) |
| `route_info_updated_at`                             | import timestamp                                             | —                                                                                                                                                                                                                                                                  |
| `route_api_json`                                    | **entire** route object from the response                    | #197 — future fields without a paced re-fetch                                                                                                                                                                                                                      |

Parsing lives in `parseRouteInfoFields()` / `parseRoutePayload()` (`routeHistoryApi.ts`); `storeBatch()` writes them in `routeHistoryEngine.ts`. No extra requests — same pacing as history. Omitted fields preserve cached values in partial payloads; explicit null clears them. Successful empty beta/arrays replace the old content.

`route_api_json` (migration `0015`) is the last successful full route object. UI code should keep using the column cache / `beta_json` excerpts; dig into `route_api_json` only when adding a new analytic. `route_history.raw_json` stores each history item’s **original** API object (not only `{id,type,climbers,date}`).

### Logbook API retention (private key)

`/api/logbook/ascents` already persists every ascent as `ascents.raw_json` and the account summary as `profiles.raw_json`. Column mapping extracts what the app uses today; undocumented or newly documented fields (`historical`, `cprStyle`, ascent-level `tags`, `route.gradeAtom`, …) remain recoverable from those blobs without another full logbook sync.

Upgrades that add or extend route-info cache columns must **invalidate** affected routes in the same release so fetch-once DBs do not stick with incomplete caches until someone runs Refresh all. Prefer deleting matching `route_history_fetches` rows with `status='ok'` (routes become `history=pending` again) while leaving `missing` ledger rows, `route_history`, marks, and import pacing untouched. Example one-shot repair (`data:0004_invalidate_incomplete_route_cache` in `dataMigrations.ts`; after `data:0003_csv_au_boulder_grades`):

```sql
DELETE FROM route_history_fetches
WHERE rowid IN (
  SELECT f.rowid
  FROM route_history_fetches f
  INNER JOIN routes r ON r.provider = f.provider AND r.external_id = f.route_external_id
  WHERE f.status = 'ok'
    AND (r.route_info_updated_at IS NULL OR r.route_api_json IS NULL)
);
```

Installs that imported routes before migration `0015` may re-queue nearly every successful fetch (still 100 routes per run).

New SQL migrations can inline the same pattern (scoped to the new columns) or call an appended `data:` migration when the invalidation needs joins or app logic. Settings **Refresh all** stays a manual escape hatch; user guides must not tell owners to run it after every schema upgrade.

Periodic refreshes reuse the normal payload/cache path: totals, owner-count snapshots and counter freshness update together only when `ascentCount` is present. Omitted fields preserve values, explicit null clears them, and manual FA/FFA marks and unmarks remain protected.

**`quality_score` (#80):** when cached, the dashboard stars scatter uses a 0–100 quality axis (stars map to the same scale as fallback). Logbook **Quality** sort prefers `quality_score`, then ascent quality labels, then stars.

**`beta_json` (#81):** project cards show short public description excerpts, access warnings, and CC BY-SA attribution linking to the route page (never private ascent notes).

## Follow-ups that reuse the same fetch

Setter credits (#76) can join the same payload when we extend the parser. Project flag, seasonality, popularity, quality, beta, ancestors, pitches and flags are cached as above.

Logbook popularity sorting uses relative popularity, falling back to global popularity; routes with only an ascent count remain last in either order. Counts are not popularity scores. Quality sorting shares the label/score fallback helper with the dashboard.

The full `route_api_json` and history `raw_json` payloads are server-only caches. They may contain fields excluded from the public column cache; never return them from page loads, embeds, OG text, or visitor APIs. Public views use explicit column whitelists and sanitized beta excerpts.
