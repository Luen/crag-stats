# Crowdin Setup, API Automation, and QA Baseline

> **Living guide for AI agents and human maintainers.** Consult this document before modifying Crowdin configurations, AI pre-translation pipelines, glossaries, character limits, or QA settings.

This document details the architecture, API quirks, quota rotation strategies, and quality assurance baselines powering internationalisation (i18n) for Crag Stats via [Crowdin](https://crowdin.com/).

---

## 1. High-Level Architecture

Use GitHub Actions as the only translation PR producer. The separate Crowdin GitHub integration was removed after it created a duplicate `main` source branch and PR. The retained duplicate catalogue has context and QA corrections, but is not an additional sync source. `export_languages` in `crowdin.yml` limits downloads to the registered German, French, Spanish, and Italian catalogues plus the languages being prepared: Japanese, Korean, Polish, Portuguese (`pt-PT`), and Simplified Chinese.

```
GitHub Repository (main)
  │
  ├── src/lib/i18n/locales/en.json   ──(Push on commit)──>   Crowdin Project 946179
  │                                                                 │
  │                                                           (AI / Community)
  │                                                                 │
  └── src/lib/i18n/locales/<lang>.json <──(Daily PR sync)──   Target Translations
```

- **Source of truth:** `src/lib/i18n/locales/en.json` is the sole source catalog.
- **Runtime engine:** Lightweight, reactive Svelte 5 context (`#lib/i18n`) with full ICU pluralisation support (`{count, plural, one {# ascent} other {# ascents}}`). Zero runtime third-party npm dependencies.
- **Automated Workflows:**
  - `.github/workflows/crowdin-sync.yml`: Path-filtered to `en.json` to avoid bot loops. Pushes source changes on `main` and opens a PR back with community translations.
  - `.github/workflows/crowdin-pretranslate.yml`: Daily automated top-up with Google Gemini AI (`scripts/crowdin-topup.mjs`).

---

## 2. Crowdin API & Gemini AI Configuration

### Access Token & Scopes

The personal access token stored in GitHub Secret `CROWDIN_PERSONAL_TOKEN` requires the following scopes:

- **Projects → Projects (List, Get, Create, Edit)** (read only)
- **Projects → Source files & strings** (File management and String management: read & write), plus **Projects → Translations** (read & write)
- **Projects → Translation status → Project progress** (read only — `project.status.progress:read`; required even when ordinary catalogue sync succeeds)
- **AI → AI prompts** (read & write — required for triggering AI pre-translation passes and rotating models via API)

### Google Gemini Provider Type (`google_gemini_ai_studio`)

> [!IMPORTANT]
> When adding a Google AI Studio API key via the Crowdin API (`POST /users/{userId}/ai/providers`), the provider type MUST be:
>
> ```json
> {
> 	"name": "Google Gemini",
> 	"type": "google_gemini_ai_studio",
> 	"credentials": {
> 		"apiKey": "..."
> 	}
> }
> ```
>
> Do **not** use `type: "google_gemini"`. In Crowdin's API v2, `google_gemini` is reserved for Google Cloud Vertex AI and will fail with `Either serviceAccountKey or workloadIdentityFederationAudience must be provided`.

### Quota-Aware Model Rotation

Google AI Studio's free tier meters requests **per day per model** (Requests Per Day / RPD):

- **Flash tier:** ~20 requests/day each, capped at ~5 requests/minute. Every model in the rotation is one of these, newest first: `gemini-4-hydrogen`, `gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3.5-flash`, and `gemini-3-flash-preview`.
- **Gemini 4 Hydrogen:** the strongest free-tier model available to the prompt, so the rotation starts there.
- **Flash Lite tier:** deliberately **excluded**, despite ~500 requests/day each. The catalogue is short UI strings carrying ICU plurals, `{placeholders}`, glossary terms, and hard `maxLength` caps, which is where a small model drifts; a cheap translation that has to be re-reviewed costs more than a second day of quota.

`scripts/crowdin-topup.mjs` leverages this by rotating through models sequentially. When a pass adds 0 strings after waiting out the 65-second rate window, it patches the prompt to the next model via `PATCH /users/{userId}/ai/prompts/{promptId}` with `[{"op": "replace", "path": "/aiModelId", "value": model}]`.

`.github/workflows/crowdin-pretranslate.yml` pre-translates one target per run and schedules Korean maintenance. Belgian Dutch, Hungarian, and Swedish are queued in that order. Starting a queued language requires confirming available Google AI Studio usage and completing the primary UI catalogue and guides for all existing and earlier queued languages. The rollout check uses file-level progress for those sources. Register the finished locale in `ENABLED_LOCALES` after review. Remove retired model IDs promptly to avoid a failed pass and a 65-second retry.

### Pre-Translation Prompt (`Crag Stats pre-translate`)

- Prompt ID: `769183`
- Action: `pre_translate`
- Mode: `advanced`
- Key requirement: Advanced mode in Crowdin requires the `%strings%` placeholder in the prompt template.
- Content: Injects authentic climbing terminology (_Rotpunkt_, _À vue_, _A vista_, and _Chiusura_) and strict rules prohibiting the translation or conversion of numerical climbing grades (`6b+`, `V5`, `21`).

---

## 3. Context Advisor & Context Coverage

Crowdin's automated project inspector (Context Advisor) checks six context areas. Maintain 100% compliance:

### 1. File-Level Context

Set on `src/lib/i18n/locales/en.json` (File ID `10`) via `PATCH /projects/946179/files/10` with path `/context`:

- Describes product audience (rock climbers and boulderers at home or at the crag).
- Maps all key prefixes to UI screens (`common.*`, `nav.*`, `theme.*`, `language.*`, `grades.*`, `styles.*`, `ticks.*`, `footer.*`, `cards.*` (per dashboard component), and `pages.*` (per route)).
- Notes mobile viewport constraints (≤860px).

### 2. Terminology & Glossary

- Repository copy: [`docs/dev/i18n-glossary.csv`](i18n-glossary.csv).
- Crowdin Glossary: **Crag Stats's Glossary** (`id: 745241`).
- Contains 104 concepts mapped across Australian English, German, French, Spanish, and Italian, including climbing styles, geology, weather, training, and analytics vocabulary.
- When new features introduce specialized terminology, add entries in both git and Crowdin (`POST /glossaries/{glossaryId}/terms`).

### 3. Style Guide

- Repository copy: [`docs/dev/i18n-style-guide.md`](i18n-style-guide.md).
- Crowdin Style Guide: **Crag Stats Climbing Style Guide** (`id: 3089`).
- Enforces register: German informal _du_, French formal _vous_, Spanish informal _tú_, and Italian friendly _tu_.
- Re-upload after editing: `POST /storages` with the file, then `PATCH /style-guides/3089` pointing to the new `storageId`.

### 4. Character Limits (`maxLength`)

Crowdin flags projects where fewer than 20% of short strings have character limits.

- **Rule for tight UI slots:** Buttons, table headers, stat cards, navigation items, and badge chips receive:
  $$\text{limit} = \max(\text{len} + 10,\, 2 \times \text{len})$$
- Generous limits prevent compact mobile layouts from overflowing while ensuring translators are never blocked by an overly tight limit.
- **API updates:** `maxLength` lives on the Crowdin string asset, not in `en.json`. Set over the API: `PATCH /projects/946179/strings/{stringId}` with `[{"op": "replace", "path": "/maxLength", "value": n}]`.
- Re-check coverage after catalogue changes, because new keys start without a limit. The 18 November 2026 maintenance pass copied existing limits to the duplicate catalogue and added limits to short control labels, headings, and badge titles while leaving explanatory prose unlimited.

---

## 4. Crowdin QA Checks Baseline

### The Linter Behaviour

The Crowdin QA panel lists unresolved translation findings. Correct genuine errors in Crowdin. For a false positive, compare the translation to the source and approve the reviewed suggestion. For example, `4월` is the correct Korean label for April even when the number check flags it. Keep QA checks enabled.

### Avoid Common False-Positive Traps

1. **Generic Dictionary Spellcheck:**
   - Crowdin's default Aspell/Hunspell engine lacks a climbing lexicon. It flags valid German compound climbing words (_Tourenbuch_, _Begehungsnotizen_, _Trad-Routen_, _Boulderprobleme_, _Toprope_, _Eddington-Zahl_, and _Routenbeliebtheit_).
   - In `qaCheckCategories`, `spellcheck` is set to `false`. Translators are instead guided by the Climbing Glossary.
2. **Case Sensitivity (`symbol_register`):**
   - Brand name `theCrag` intentionally begins with a lowercase `t`.
   - Source strings like `theCrag logbook sync` trigger case warnings if Romance translations begin with a capital letter (`Sincronización...`).
   - Fix: Ensure translations lead with the brand lockup: `theCrag: sincronización del libro de vías`, `theCrag : synchronisation du carnet de croix`, and `theCrag: sincronizzazione del logbook`.
3. **Rigid Terminology Checking:**
   - Rigid 1-to-1 string matching flags legitimate grammatical declensions, plurals, or compound words. In `qaCheckCategories`, `terms` is set to `false` (remains active as suggestions in the editor).

### Mandatory Enforced QA Checks

The following structural and syntax safety checks **must always remain active** (`true` in `qaCheckCategories`):

- `empty` (no empty strings)
- `size` (enforces `maxLength`)
- `tags` (HTML/XML tags match)
- `spaces` (leading/trailing spacing matches)
- `variables` (placeholder `{count}` preservation)
- `punctuation` (punctuation integrity)
- `symbolRegister` (case consistency)
- `specialSymbols` (special characters)
- `icu` (ICU plural formatting)
- `duplicate` (duplicate detection)
- `numbers` (numerical integrity)
- `unifiedPlaceholders` (placeholder consistency)

With this configuration, the project maintains a clean **0-issue QA baseline**.

### Context and QA maintenance — 18 November 2026

- Replaced key-path-only context on all 3,699 strings across the two source files with screen, control-purpose, source-reference, and placeholder guidance. Added usable file-level context to both files.
- Corrected the 24 QA warnings across German, French, and Spanish, including their duplicate-file copies. Wording preserves numerical meanings and placeholders: spelled-out achievement thresholds, German Christmas Day labels, Eddington wording without added parentheses, and the French `theCrag : CPR` label. No QA category was disabled.
- Expanded the glossary from 56 to 104 concepts, with equivalents in all four target languages. The CSV in this repository mirrors those additions.
- Uploaded 15 screenshots of the real application seeded only from `samples/thecrag-logbook-sample.csv`, with external imports disabled. Positioned tags link 1,288 source strings to matching visible text. This is partial coverage: variable-dependent messages, hidden controls, error states, and screens requiring more specialised fixtures still need additional captures. Never tag a string to an unrelated screen just to improve the percentage.
- This is AI-assisted terminology and context review, not native-speaker sign-off. Context Advisor is advisory and may take time to recompute; verify its percentages separately from the QA API result.

---

### German completion and embeds — 19 November 2026

- German now covers all 5,345 source strings and 38,911 source words in Crowdin, including the user guides and retained integration catalogue. Exported German guides preserve component markers, links, grade notation, and executable examples.
- Corrected the 12 guide QA findings in Crowdin, including unnecessary parenthetical expansions and inconsistent badge terminology. The QA API returned zero findings; no checks were disabled.
- The share cards use the resolved interface language, and copied URLs pin it explicitly. New SVG labels have German translations, translator context, and character limits where appropriate.
- Completion and review are AI-assisted, not native-speaker approval. The Crowdin approval percentage remains separate from translation coverage.

### French completion and Italian continuation — 23 November 2026

- French covers all 5,345 source strings and 38,911 source words across both UI catalogues and all 30 guides. Crowdin QA returned zero findings, and the exported guides retain component markers and executable examples.
- Italian covers 4,952 of 5,345 source strings and 33,743 of 38,911 source words. Both UI catalogues are complete. The remaining 393 strings are in sessions per week (15), solo climbing (34), tick types (26), training load (76), weather (205), weekday (18), and yearly statistics (19).
- Corrected terminology, singular/plural agreement, grade-band labels, ascent/send distinctions, thresholds, CSV field names, and badge references in Crowdin. No QA checks were disabled. The approved Hydrogen, 3.8 Flash, 3.6 Flash, 3.5 Flash, and 3 Flash Preview models reached daily quotas; resume Italian with fresh quota and untranslated-only scope.
- Review is AI-assisted, without native-speaker approval. This pass does not enable either locale in the app or merge translation PRs.

## 5. Typographic & String Conventions

- **Ellipses:** Always use the single-character ellipsis glyph **`…`** (`U+2026`), never three full stops `...`. All catalogs maintain 100% adherence.
- **French Colons:** Place a space before colons in French (`theCrag : synchronisation`).
- **Climbing Grades (Immutable):** Climbing grade scores and letters (`21`, `6b+`, `5.10a`, `V5`, `7A`) must remain untouched in all languages.
- **English Source Style:** Title Case for labels and headings; target languages follow native capitalisation rules (sentence case for French/Spanish, noun capitalisation for German).
