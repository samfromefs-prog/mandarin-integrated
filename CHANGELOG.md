## v2.7 — 11 December 2026 (feature-complete candidate)
- Optional fresh-combination tasks inside Achievements: oral production from English or open response to audio questions. Select only existing core, default-eligible master sentence models whose day and pattern prerequisite fall within the completed core sequence (teacher review days skipped). Exclude exact sentence forms in daily lesson records; prefer not previously rated or attempted; may be familiar from other app activities. No arbitrary recombination or guaranteed unseen content.
- Separate prepared-combination self-assessment counts from existing familiar-question speaking checks. Existing transfer26 array reused with prepared:<stable ID> identifiers, existing 500-record cap. Pinyin support caps audio-first self-rating at With support. No automatic mastery or constituent-word credits, no character literacy requirement.
- Optional personalised practice: up to five existing Sentence Lab models matched to Hard/Again productive sentence ratings or conservative exact Traditional Chinese + Pinyin token matches for weak words/chunks, core and completed sequence only. Pattern-only and receptive weaknesses remain in existing targeted review. No extra required daily work.
- No changes to lesson data, master sentence bank, permanent ID registry, analytics schema (v2.6), storage key, teacher materials or review scheduling. Visible version and service worker cache bumped. No teacher interface, cloud sync, major dashboard redesign, or fully adaptive curriculum.
- QA: syntax; simulated DOM regression and new task/selection/backup tests passed; all 91 lessons and master bank identical to v2.3 and complete D/master/registry identical to v2.6.1. Chromium local file navigation blocked by administrator. Real browser, iPhone audio, offline cache and deployment still require live tests. Feature-complete candidate, not production-certified.

## v2.6.1 — 11 December 2026 (stabilisation candidate)
- Restore Day 36 translation: I study Mandarin first, then rest. Update its registry signature while preserving L01582.
- Preserve storage keys, analytics schema version 2.6, and curriculum. Bump visible version and service worker cache.

## v2.6 — 11 December 2026 (release candidate)
- Frozen stable IDs for 4466 inventory groups; conservative exact representation/gloss matching, not a full linguistic ontology. Legacy ratings remain in storage; unambiguous keys are read as fallback. Ambiguous legacy ratings remain unassigned.
- Review event tracking by recall direction; delayed recall rule: three successes after latest difficult review, spanning 14 days with a 7-day gap. New evidence only.
- Independent speaking checks from completed lesson prompts, audio first, optional Pinyin support, self-rated. Existing prompts may be familiar; novel generated transfer and teacher verification remain outstanding.
- Pinyin recognition explicitly separated from character literacy.
- v2.6 comparable inventory history begins anew; earlier snapshots preserved except same-day replacement.

# Changelog

## 2.5 — 11 December 2026 (candidate)
- Consolidates proposed 2.4.1 documentation maintenance: correct Achievements release date (10 Dec), reconcile navigation label, clarify 20/30 minute study pathway, add four assessment references and complete Hamada title.
- Can-do coverage uses a manually curated map of individual lesson outcomes; explicit self-assessment overrides coverage. Coverage is not proof of performance.
- Inventory separates Hard/Again from introduced but unrated. Introduced or rated = available minus future. Productive, Pinyin and audio remain independent.
- New flashcard ratings carry ratedAt. Latest timestamped duplicate evidence wins; untimestamped legacy ties use weaker rating. Existing review keys unchanged. Exact-form pattern IDs remain; semantic aliases are not implemented.
- Daily snapshots use Asia/Taipei date, version 2.5, 730-day retention, all recall directions and core/all scope, per-category counts and competency counts. Latest observation per date replaces earlier. Charts display last 90 observations, with dated records for retained history. No fabricated pre-release history.
- Existing JSON backup includes history25 and ratedAt; validation accepts backups without these fields. Restore is replacement, not merging. Same-day snapshot recomputes on save.
- Targeted review queues weak or untested eligible items based on selected scope/direction, with existing review size and SRS rating logic.
- Weekly teacher summary, text export and latest weekly quiz diagnostic by category; no automated speaking evaluation or exam prediction.
- Service worker cache bumped. Course data, icons, storage key and review key generation unchanged.
- Testing: JS syntax and simulated DOM tests passed (baseline, mapping, review queue, ratings, backup validation, modes, all tab renderers). Chromium navigation blocked by administrator; real browser layout, service worker, device audio, export download and live deployment not verified.
- Outstanding: semantic pattern IDs/aliases, retention/transfer evidence, deeper adaptive practice and TOCFL diagnostics, cloud sync (requires backend, privacy and conflict design).

## Earlier releases (recorded development dates)
- 2.4 — 10 Dec: Achievements; 39 can-dos, current recall inventory, filters and charts.
- 2.3.2 — 8 Dec: flashcard direction DOM collision fix.
- 2.3.1 — 8 Dec: icons and Apple touch icon.
- 2.3 — by 7 Dec: Extension and Later Review separation, recommended listening.
- 2.2 — by 7 Dec: daily listening and shadowing.
- 2.1 — by 7 Dec: corpus-informed vocabulary and spiral practice.
- 2.0.1 — 7 Dec: version visibility and cache management.
- 2.0 — 7 Dec: template filters, practice and extension rendering.
- 1.x — 6–7 Dec: initial curriculum and interactive app. Exact individual release dates not recovered.

## 2.7.1 — 11 December 2026 — Interface correction
- Restored the Mandarin-first label; Pinyin is a reading aid, not a substitute for Traditional Chinese exposure.
- Mandarin-first flashcards now show annotated Pinyin and Traditional Chinese before reveal. English-first and audio-first show both after reveal. Abstract formula cards use existing coloured pattern tokens rather than synthetic Chinese text. Matching and multiple-choice Mandarin text use the same presentation. Existing visibility and grammar-colour preferences are respected.
- Simplified Achievements to known/working on/untested totals for words, chunks, patterns and sentences; tap a number to browse. Includes core and optional studied/rated language by default. Short can-do summary and one words/chunks growth chart. Detailed inventory, weekly can-dos, completed lessons and advanced analytics/practice are collapsed by default; existing data and functionality retained.
- Footer now reads Version 2.7.1; removed confusing “Optional application” wording. Cache version incremented.
- No lesson content, master database, progress key, rating logic, ID registry, retention rules or backup schema changes. No new compulsory learning tasks.
- Test status: interactive Chromium DOM checks using injected HTML and simulated storage; live hosted navigation blocked by browser policy. Real GitHub deployment, service worker and iPhone checks remain outstanding.


## v2.7.2 — 12 December 2026
- SRS only: Again returns after up to four intervening cards (two extra attempts per card per session); if unsuccessful, due in 10 minutes. Good/Easy after Again schedules one day. Hard halves prior interval (12 hours–3 days); Good ×1.8 (minimum 1 day); Easy ×2.2 (minimum 2 days); newly assigned intervals capped at 30 days.
- Due and lesson-launch reviews prioritise Again, Hard, other due cards, then new cards. Rating buttons show next interval.
- Existing review records, keys, retention history, course data, flashcard presentation and Achievements preserved. Short queues may repeat immediately. Existing schedules not recalculated.
- Footer/cache and current Guide version updated; historical release notes retained.
