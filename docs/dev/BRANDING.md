# Branding & UI style — Crag Stats

Developer reference for the look and feel. **Keep it current:** if you change a colour, token, icon or shell behaviour, update this file (and the short summary in `AGENTS.md`).

Logbook weather options include Windy day (50 km/h+) and Calm / still day (under 25 km/h), labelled with their daily maximum wind thresholds; both use the existing native select.

Visual direction: a clean, card-based analytics dashboard in the style of [Dreeve](https://dreeve.app/) (Stats for Strava). It uses neutral surfaces, one warm accent, and dense but readable data. Data colours (grade bands, disciplines) follow [theCrag](https://www.thecrag.com/) so climbers recognise them right away.

The app footer and social preview identify the project license as AGPL-3.0.

The First ascents card labels community totals as cached estimates and displays cached/eligible route coverage. Known zero totals stay visible; missing data uses an unavailable message rather than a zero tile.

The Karma card separates the approximate ascent total, the number of locally logged routes, and unavailable edit points. Its footer identifies whether the estimate came from the account counter or local logbook.

Logbook Project and Route setter selects use the standard filter controls. Project yes/no excludes unknown flags; label the setter complement "No setter credit found" and explain that it includes unimported history. Keep both filters in sort and pagination links.

---

Offline copy (#348) is a read-only summary and searchable table using existing theme tokens, native buttons and a live status paragraph. Always show saved-time/stale-data wording. Shell layout has no account counts or authenticated controls. The footer link forces a document load so it remains usable after a failed client navigation.

Offline copy explains automatic installation downloads, hourly foreground refreshes and best-effort daily background updates. Clear pauses automatic downloads until the user chooses Download or refresh copy again.

## Logo

File: `src/lib/assets/favicon.svg`. It is both the favicon and the header mark.

- A solid **rope-orange (`#ea580c`) two-peaked crag**. Three **rising bars** (a grade pyramid / bar chart) are cut out of the rock face and are **transparent**: they're done with an SVG `<mask>`, not painted white, so the page background shows through in light and dark mode.
- The bars run **through the base** of the mountain (the mask rects extend past y=56), so there's no orange sliver under them and they merge into the background. Their tops sit a little below the slopes (y = 43 / 35 / 27) to give them room to breathe.
- No circle, no gradient, no outline. Keep it flat and single-colour.
- Wordmark: **"Crag Stats"** in Plus Jakarta Sans 800, tight tracking. "Crag" is in `--ink` and "Stats" in `--brand` (the smaller mobile header uses `--accent` to meet normal-text contrast). Use this same lockup everywhere the name appears as a logo (header, login card). Never write the whole name in orange.
- Minimum size: about 16px (favicon). Below about 20px the bars blur, which is acceptable.

## Typography

- **Plus Jakarta Sans** (variable), bundled through `@fontsource-variable/plus-jakarta-sans` and imported in `app.css`. Don't load fonts from a CDN: the app is self-hosted and privacy-first.
- Tokens: `--font-sans`, and `--font-display` (currently the same family). Headings are 650–700 weight with slight negative tracking. Big numbers use `font-variant-numeric: tabular-nums`.
- The old Fraunces serif and Source Sans fonts are retired.

## Colour tokens (`src/app.css`)

Always use tokens. **Don't** hard-code `white`, `#fff` surfaces or ink-tinted `rgba(...)`: they break dark mode. For tints use `color-mix(in srgb, var(--ink) 8%, transparent)` or `color-mix(in srgb, var(--accent) 12%, var(--paper))`. Text on a solid `--accent` fill uses `var(--on-accent)` (white in light mode, near-black in dark); `#fff` is fine on band/discipline fills.

| Token                 | Light              | Dark      | Use                                                                   |
| --------------------- | ------------------ | --------- | --------------------------------------------------------------------- |
| `--bg`                | `#f5f6f8`          | `#0f1218` | Page background                                                       |
| `--paper` / `--panel` | `#ffffff`          | `#171b23` | Cards, header, sidebar                                                |
| `--surface-2`         | `#f8f9fb`          | `#1d222c` | Table header, hover rows, inset blocks                                |
| `--surface-3`         | `#eceef2`          | `#262c38` | Icon-button hover, version pill, empty heatmap cells                  |
| `--ink`               | `#161a23`          | `#e8eaf0` | Text                                                                  |
| `--ink-muted`         | `#576071`          | `#98a1b3` | Secondary text, icons                                                 |
| `--line`              | `#e6e8ec`          | `#2a303c` | Borders, dividers                                                     |
| `--brand`             | `#ea580c`          | `#fb7a3c` | Logo + wordmark orange only                                           |
| `--accent`            | `#c2410c`          | `#fb7a3c` | UI orange: active nav, badges, primary buttons, highlight metric (AA) |
| `--on-accent`         | `#ffffff`          | `#1c0f06` | Text on solid `--accent` fills                                        |
| `--accent-strong`     | `#9a3412`          | `#fdba74` | Button hover                                                          |
| `--accent-soft`       | 8% accent on paper | 14%       | Active nav background, highlight card                                 |
| `--accent-2`          | `#0f766e`          | `#2dd4bf` | Secondary accent (sparingly)                                          |
| `--shadow`            | very soft          | subtle    | `.panel` elevation                                                    |

More tokens: `--style-*` (discipline colours, kept equal to `STYLE_BADGE_COLORS` by a unit test), `--danger`, `--gold` / `--gold-soft` (stars), `--series-1/2` (chart series), `--heat-1..4` (ascent calendar intensity: green → yellow → orange → red, dark-aware; not grade-band colours), `--weather-heat/freeze/rain/snow/fair/mild` (ascent calendar Weather mode; mild is amber/yellow so it stays distinct from muted "no weather data" grey; every cell also has a tooltip and a values table, so colour is never the only signal), `--shadow-lg`, `--scrim`.

The ascent calendar stretches to the full card width (fluid week columns). Empty days stay `--surface-3`.

**Contrast (WCAG AA) is tested** by the axe e2e suite in both themes. Text drawn in a data colour should be mixed toward ink, e.g. `color-mix(in srgb, var(--badge) 55%, var(--ink))`: this darkens it in light mode and lightens it in dark mode.

Gotcha: SVG presentation attributes (`fill="var(--x)"`) don't reliably take `var()`. Use `style="fill: var(--ink)"` instead.

### Dark mode

- The OS preference is the default (`@media (prefers-color-scheme: dark)` on `:root:not([data-theme='light'])`).
- The header button cycles **System → Light → Dark**. Light/Dark set `html[data-theme]` and `localStorage.cs_theme`; System removes both and follows the OS again.
- A nonce'd inline script in `src/app.html` applies the saved theme **before first paint**, so there's no flash. If you add tokens, define them in **both** dark blocks in `app.css`.

## Data colours (theCrag-aligned) — don't rebrand these

These are data semantics, not brand colours. They stay the same in both themes and match theCrag so pyramids and badges read the same as on thecrag.com.

### Grade bands (`src/lib/grades/bands.ts`, CSS `--band-*`)

| Band         | Colour | Value               |
| ------------ | ------ | ------------------- |
| Beginner     | Green  | `rgb(84, 180, 26)`  |
| Intermediate | Yellow | `rgb(254, 225, 0)`  |
| Experienced  | Orange | `rgb(229, 131, 41)` |
| Expert       | Red    | `rgb(201, 9, 9)`    |
| Elite        | Purple | `rgb(178, 24, 130)` |

Boulder V-scale banding (`bandFromVScale`): VB± green, **V0± yellow**, V1–V4 orange, V5–V10 red, V11+ purple.

### Disciplines (`STYLE_COLORS` in `src/lib/ticks.ts`)

| Style    | Colour        | Value     |
| -------- | ------------- | --------- |
| Sport    | Blue          | `#1d6fa5` |
| Trad     | Orange        | `#e07a2f` |
| Boulder  | Red (crimson) | `#a12b4a` |
| Top rope | Purple        | `#7b5ea7` |
| Alpine   | Teal          | `#2a9d8f` |
| Aid      | Grey          | `#6c757d` |
| Unknown  | Light grey    | `#9aa0a6` |

Use `STYLE_COLORS` / `styleBadgeColor()` everywhere: pyramids, style mix, climber-type bar, `StyleBadge`. Never invent a per-component palette.

### Tick icons (`TickTypeIcon.svelte`)

Onsight = blue eye · Flash = yellow bolt with red outline · Red point = red dot · Pink point = pink dot · Tick = check in `--ink` · Clean/Send = green check · Top rope = "Top" plus a check. All inline SVG, so they theme and print cleanly.

Because the brand accent is orange, it sits close to _Trad_ and _Experienced_. That's acceptable: the accent marks UI chrome (navigation, buttons, highlights) and data colours mark data. Don't use `--accent` to encode data.

## App shell (`src/routes/+layout.svelte`)

- **Top bar** (fixed, `--header-h` 3.75rem): sidebar toggle · logo plus wordmark · then share, GitHub, theme toggle, settings and (when signed in with `APP_PASSWORD` set) a log-out icon on the right. Log out is also in Settings → Admin session.
- **Sidebar** (`--side-w` 15rem): Dreeve-style groups separated by `<hr>`:
  Dashboard | Logbook, Projects, Sectors, Map, Partners | Goals, Activity, Badges, Eddington, Training load, Weather, Milestones, Rewind, Share | Docs.
  - Icons come from `src/lib/components/NavIcon.svelte` (Lucide-style outline, 24px grid, 1.8 stroke). Projects uses a quickdraw.
  - Count badges (orange pill) come from `navCounts` in `+layout.server.ts`: total ascents and active projects (the same "working on" rule as `/projects`). They're hidden for logged-out visitors when `AUTH_SCOPE=all`.
  - The active item gets an `--accent-soft` background with accent text and icon.
  - A version pill sits at the bottom and links to GitHub releases.
- **Mini sidebar** (desktop): the toggle collapses the sidebar to an icon rail (`--side-mini-w` 4.5rem) with hover/focus tooltips. It's stored in `localStorage.cs_sidebar = 'mini'` and applied pre-paint as `html[data-sidebar='mini']`.
- **Mobile (≤ 860px)**: the same toggle opens an off-canvas drawer with a backdrop. Esc, tapping the backdrop or navigating closes it. Mini mode doesn't apply on mobile. The top bar tightens its spacing and buttons, and the GitHub icon moves to the drawer footer beside the version pill, so the bar fits at 375px. Below 340px only the logo mark shows (the wordmark stays as the link's accessible name).
- **Breadcrumb** (home icon plus page label) above content. `<title>` is `Page · Crag Stats`.
- **Dashboard hero** shows only the profile (avatar, name, climber type). Sync status and grade system live in **Settings**. Admins see a red "Last sync failed" pill on the hero only when a sync errors.
- **Dashboard layout** lives in Settings (`/settings#dashboard`, `DashboardLayoutEditor`). The dashboard only shows a small "Customize dashboard" link, and only to admins (`showSettings`). The layout actions (`saveDashboardLayout` / `resetDashboardLayout`) also return 403 for logged-out visitors.

## Components & patterns

- Cards: `.panel` (paper, 1px `--line`, `--shadow`) with a radius of about 0.9–1rem. Card titles are `h2` at about 1.1rem, weight 650.
- Primary button: accent background, `--on-accent` text, 700 weight, `--accent-strong` on hover. Secondary button: paper background with a `--line` border. Links that act as actions (for example the CSV backup download) use `.btn` / `.btn.secondary` with an icon, not a plain text link.
- Tables: a `--surface-2` header row, with header text in small uppercase `--ink-muted` (0.72rem, letter-spacing 0.05em). Rows highlight on hover with `--surface-2`.
- Pills and filters: the active state is solid accent with white text.
- Highlight metric (for example, onsights): `--accent-soft` background with the number in accent.
- Focus: a 2px accent `:focus-visible` outline globally.
- Settings CSV import: stack a file picker (at most 32rem, shrinking to fit mobile) above the left-aligned primary action. Use the shared primary button style and theme tokens for the native file-selector button.
- Route-history import shows a live countdown on its disabled action during the one-minute cooldown or a longer upstream back-off, then restores the normal action automatically. Use surface and muted-ink tokens for disabled buttons.

## Settings-driven site preferences

Stored in the `app_settings` key/value table (migration `0008`) through `src/lib/server/appSettings.ts`:

- `grade_system`: the site-wide display grade system, used for every visitor. Settings value, or Ewbank when unset. `?system=` on `/` is a one-off override for a shared link. The old per-browser `cs_grade_system` cookie is no longer read.
- `search_indexing`: **Show in search engines** (default on). When off, `/robots.txt` disallows everything and every response carries `X-Robots-Tag: noindex, nofollow` plus a `<meta name="robots">` tag. It's forced off when `APP_PASSWORD` is set with `AUTH_SCOPE=all`. `/settings`, `/login`, `/logout` and `/api/` are always noindex. The pure rules live in `src/lib/server/seo.ts` (unit-tested). `robots.txt` is a dynamic route (`src/routes/robots.txt/+server.ts`) and is public even behind the password gate.

## README screenshots

The README showcase images live in `docs/screenshots/`. Regenerate them when the UI changes noticeably, with `pnpm dev` running and a synced database. They use headless Chrome:

- `--blink-settings=preferredColorScheme=1` for light mode, `=0` for dark.
- Pass a normal desktop `--user-agent`: theCrag's image CDN refuses the `HeadlessChrome` UA, so avatars break without it.
- Headless Chrome won't lay out narrower than about 500px. Use `--window-size=500,1000 --force-device-scale-factor=2` for the mobile shot.
- `charts.png` is a crop (PIL) of a tall `--window-size=1440,6000` capture. Avoid sections with other people's names (the Partners card).
- Use a throwaway `--user-data-dir` so your own browser storage (theme or sidebar) doesn't leak into the shots.

```bash
chrome --headless=new --hide-scrollbars --user-data-dir=/tmp/cs-shots \
  --user-agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36" \
  --window-size=1440,1300 --virtual-time-budget=20000 --blink-settings=preferredColorScheme=1 \
  --screenshot=docs/screenshots/dashboard-light.png http://localhost:5173/
```

## GitHub social preview

`docs/social-preview.png` (1280×640) is the repo's social preview image (GitHub → Settings → General → Social preview). Its source is `docs/dev/social-preview.html`. It uses made-up numbers and loads the bundled Plus Jakarta Sans from `node_modules`, so run `pnpm install` first. Regenerate from the repo root:

```bash
chrome --headless=new --hide-scrollbars --user-data-dir=/tmp/cs-shots --window-size=1280,640 \
  --virtual-time-budget=5000 --allow-file-access-from-files \
  --screenshot=docs/social-preview.png "file://$PWD/docs/dev/social-preview.html"
```

Seasonality strips provide an expandable monthly values table so touch, keyboard and screen-reader users can read both series without hover.
Chart values must be readable without hover: the Eddington timeline exposes point titles and an expandable values table. Metric toggle buttons expose aria-pressed.

The First ascents community list retains FA versus FFA credit, shows missing counts separately from known zero estimates, and displays count-specific freshness in the configured locale.

Setter-only First ascents cards omit the empty style chart and Latest section; keep setter and community totals visible. Validate this state with axe in light and dark themes.

The notes checkbox stays editable; keep the password warning visible whenever notes can be shown without `APP_PASSWORD`.

Settings explains that API sync removes ascents deleted on theCrag, and that manual CSV upload never prunes.

First Moves is dated automatically on the first successful non-empty import; Settings no longer has a First Moves date panel.

The First ascents footer credits theCrag route history when displayed FA/FFA or setter credits were imported. Manual marks have no attribution label. Keep community coverage and the How it works link.

Card / panel docs links use the shared `a.how` class from `src/app.css` (accent colour, underline, hover to `--accent-strong`). Every “How it works” (and similar docs) link on a card or detail head should use that class so they always read as links; do not restyle them per component.

### Small tinted pills and interactive maps

Sidebar count badges and Training load status pills use `--ink` for their small text, retaining their semantic tinted backgrounds. Test multi-digit counts and the Spike state in both themes. Interactive crag maps expose a named group of named links, rather than an image role containing focusable descendants.

World map (#313). `/map` uses bundled public-domain Natural Earth outlines, server-side ascent/place aggregation, native marker controls, and a values table. Glowing markers are the default. The keyboard-accessible Heatmap toggle keeps the same viewport and uses soft teal-to-orange gradients scaled by ascent counts in the visible area. Stable `place` identity and `mapVenue` filters must survive logbook sort, page, and form navigation. The shortest longitude arc keeps date-line locations together. Both displays use local data and the bundled outline.

Weather drill-downs (#307, #389): the Weather conditions detail view links each condition row and entire daily-high bar to the logbook. Temperature ranges use `weatherHighMin` (inclusive) and `weatherHighMax` (exclusive), in Celsius, and persist through filtering, sorting and pagination. Card counts are outdoor location-days; the logbook shows every matching ascent, so counts can differ. The logbook Weather column shows cached daily high/low and precipitation plus notable condition chips on screens at least 1280px wide; smaller screens hide its header and cells and show the condition chips in the route cell instead. Indoor or uncached rows show a dash. No weather requests are made while viewing pages.

Weather & performance (#365, #389): compact half-card summary beside Weather conditions, with linked titles to `/weather#conditions` and `/weather#performance`. The full charts, controls and values live on `/weather`; the analytics sidebar uses the sun icon without a count. Coverage stays beside dashboard summaries and has its own detail section. Pressed-state toggle groups (Daily high | Conditions, Send rate | Near-limit | Onsight/flash) reuse the partner toggle styling. Bars use `--accent-2`, faded when a band does not stand out, with a 2px `--ink` line at the overall rate. Higher/Lower pills keep `--ink` text on `--weather-fair` / `--weather-heat` tints and always carry an arrow plus a word, so colour is never the only signal. A focusable scroll region holds the values table.

Weather source labels (#309): logbook desktop Weather cells and recent activity name approximate crag/sector, area polygon or owner-confirmed nearby-place locations. The owner-only Weather locations settings page uses native details/forms for qualified search, explicit selection and removal; no map or route-coordinate edit is implied. Conditions cards disclose that aggregate weather can include approximate locations.
Card display preferences (#296) use whitelisted cookies for SSR; legacy localStorage choices migrate on mount. The pre-paint script in `app.html` sets `html[data-card-prefs-migrating]` only when a whitelisted key exists in localStorage without its cookie, and only then do cookie-less cards reserve their layout (hidden) until migration completes. New visitors and no-JS clients see default cards immediately. Keep the key list in `app.html` in sync with `CARD_PREFERENCE_KEYS`. Cookie and storage failures remain nonfatal.

Dashboard Partners (#298) shares the Ascents/Sessions/Areas preference with the Partners page. Rank the full partner set by the chosen metric before applying the dashboard seven-row limit; keep the title link to the full leaderboard. Compact toggle buttons wrap within quarter-width cards.

First rope-solo badges (#319) reuse the existing blue carabiner for First Lead Rope Solo and purple knot for First Top-Rope Solo. Each has a distinct text title and first-completion detail; meaning never depends on colour alone.

Solo climbing cards use a full-card link to the matching logbook solo type with theme-token hover and visible keyboard focus. Hardest-send links remain separate and sit above the card link.

Project status pills use `--ink` text over their semantic tinted backgrounds so the small Open label meets contrast requirements in both themes. Projects browser coverage includes desktop/mobile cards in light and dark.

Settings sync completion (#335) uses the existing success-banner tokens with a text heading and a short count list in a status region. Skipped runs use the neutral hint banner. Counts use the configured number locale and include explicit new/refreshed/removed labels; do not rely on colour alone.

Seasonality search (#331): responsive result cards with orange annual month strips, selected-month underline and expandable numeric tables. Native labelled month/search/view/sort controls submit shareable URLs. Display data coverage and seasonal score in text; no colour-only meaning. Best months links to the search page.

Streaks (#339 / #387): four metric tiles in a 2×2 grid (current days / weeks / months / longest). Show the all-time record's formatted start/end dates on a wrapping text line below the tiles, then last ascent, days-since-last when the day streak is 0, and lifetime active days. Use one date for a single-day record and no dates for an empty record. Title links to `/docs/activity`. Streak badges reuse the calendar icon with green/blue/purple tones for 7/10/30 days.

Partner attribution (#349) uses wrapping text in the existing muted detail style, labelled “Partners on this ascent”. Display every name without hover-only truncation; break long unspaced names within narrow cards.

Rock & performance (#388): half-width dashboard card with wrapping measure controls, linked rock bands, ink-coloured signal pills and an expandable values table. Keep the geology card quarter-width and link both cards to /docs/rock-types.

Climbing story: the most-popular put-up route name is an underlined --accent link that wraps within the paragraph and opens its theCrag page in a new tab. Keep the surrounding story text and localized ascent count inline.

Weather performance fallback: when the dashboard has no daily-high/send-rate signal, show the existing detailed bands, controls and values table rather than a mostly empty summary. Keep the heading and Explore link to /weather; dashboard controls stay local.

Settings navigation is header-only: use the Settings & sync gear at top right on desktop and mobile; the sidebar utility group contains Docs. Settings pages retain their Settings breadcrumb/title.

Recent activities show existing StyleBadge chips in a wrapping Climb styles group below the date/tick metadata. Preserve discipline colours and explicit solo labels; keep partner and weather lines readable on mobile.

Project names on cards/dashboard open an internal detail page; theCrag remains a separate external link. Project cards show a token-coloured native readiness progress bar with its approximate label. Detail panels pair readiness/pyramid evidence and historical remaining-work ranges, stacking on mobile; session history uses a focusable horizontal table region, followed by wrapped try rows, an expandable method and an exact-route logbook link. Never present readiness as a send probability or reveal private comments.

Owner-only project selection uses compact rounded pill buttons beside FA/FFA in logbook rows and directly on project cards/details: Mark project, Not a project / Unmark project, and Use automatic for manual choices. A text Project / Not a project tag shows the saved choice. Each pill submits directly; no dropdown, expanded panel or Save button. Included cards show Selected by you. Earlier selected sends have a separate shelf so Recently sent retains its six-month meaning. Controls use paper/ink/line/accent tokens and work without JavaScript.

Logbook comments longer than 140 characters show a 120-character preview with an ellipsis. Expanding the native disclosure replaces that preview with the full comment in place; the same summary remains the collapse control. Preserve line breaks and the muted note tokens in both states.

- Map & sectors uses a single sidebar entry at `/map`, pairing the existing bundled-outline, clustered world map with the expandable all-time crag/sector hierarchy below it. Map filters apply to markers and the values table; the hierarchy states its independent all-time scope.

- French, YDS, and Font style-pyramid rows use their own grade labels and link to that grade's score range; Ewbank and V keep whole-grade rows. Logbook identifies a selected pyramid row and preserves its range through its existing controls.

- Individual Projects and Logbook grades show the selected-system grade first, followed by the original theCrag route grade in parentheses when different. Keep the existing grade chip and project text styling. Charts and aggregate rows use only the selected display system; source grades do not appear in chart axes.

- The first two top dashboard summary boxes are Hardest send and Hardest onsight / flash. Use existing accent-soft metric styling with separate route/boulder rows, clear tick attribution, links to qualifying ascents, and explicit empty states. Keep the existing count/distance boxes after them.

- Goals offer a Routes/Boulders selector and per-goal native disclosure for grade preferences. Unknown scales show an explicit unavailable-progress message. Automatic titles follow display Settings; preserve custom title text.
- Eddington share SVGs keep four numeric index tiles. Name grade tiles route/boulder grade index, then show four pairs of current-threshold and next-milestone explanations below them; grade text follows Settings without changing index values.

### Logbook filters

Logbook suggestions use labeled comboboxes with a themed popup, an outlined active option,
keyboard arrows/Enter/Escape, and touch selection. Crag/sector/route options include cached
area/provider context when names repeat. Rock type uses a native select with a cached-tag
empty state. From/To use labeled native date inputs; the preset select fills those fields
without creating a separate active filter. Controls wrap on narrow screens and use theme tokens.

Logbook name filters use a four-column grid on wide screens (Search spans two columns),
a two-column grid on tablets, and a single column on phones. Every name field has a label
and the same control height; helper text sits outside the grid. Dates have a dedicated row,
with Solo type and Grade band grouped beside the other select filters.

### Mobile logbook layout

On screens up to 860px wide (#478), the Logbook replaces horizontal table scrolling with stacked, responsive cards matching the visual hierarchy of the Recent activities card. Each card features the route name and grade chip in the header, a subline with date, tick icon, and crag (filter plus external link) and sector links, followed by style badges, partner credits, tags, weather chips, expandable comments, and owner management actions. The table header transforms into a compact row of interactive sort pills.

Wider viewports keep the full 11-column table, still inside a horizontally scrollable `.table-wrap`. The expanded sidebar leaves roughly 600–1000px for it on common laptop screens, so removing that overflow fallback clips the trailing columns instead of making them reachable.

### Share cards

SVG embeds retain their 480 px canvas and light/dark token colours. Labels and numbers follow the resolved interface language; copied URLs pin that language. Long metric labels fit within their tiles using SVG text-length adjustment. German Eddington cards are checked for text overflow in both themes.
