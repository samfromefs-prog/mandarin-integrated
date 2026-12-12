# Version 2.0.1 — 7 December 2026
Visible version in footer and Guide; cache version updated. Course data and progress keys unchanged.

# Mandarin · 13-week speaking course
Stage 13 reliability review candidate. Upload all seven files to the existing GitHub Pages repository root. Export progress first. The storage key is unchanged. No course content has been altered.

A first online load is required for offline caching. Mandarin audio depends on the device's speech synthesis voices, which may need internet access. Actual iOS audio, installation, reload and offline operation still need a live-device check.


Spiral enhancement review candidate. Existing progress storage key unchanged. Core print tasks unchanged; additional practice is optional.

Version 2.0 verification build: corrected template filters, expanded controlled practice and optimized extension rendering. Existing storage key unchanged.

Version 2.1 corpus-informed review build. Optional vocabulary, listening and spiral practice; original progress format unchanged.

Version 2.2 Daily Listening & Shadowing. 204 passages; existing progress keys unchanged.

Guide updated for 2.0-2.2, including research-informed pedagogy and daily listening instructions.

Version 2.3: separate lesson areas, one recommended listening passage on core listening screens. Existing data and progress keys unchanged.

Version 2.3.1: replaced the app icons, added explicit Apple touch and browser icon links, and updated the visible version and service worker cache. No learning content, activity logic or progress keys changed. Existing home-screen installations may need to be removed and added again to show the new icon. Export progress before reinstalling.

Version 2.3.2 (8 December 2026): fixed flashcard direction selection by moving the inline assignment to a dedicated state handler, avoiding the DOM dir property collision. English, Mandarin (pinyin), and audio-first review keep their selected direction when started. Changing direction clears the current review and practice game. Existing progress keys, review-key generation, course content and icons are unchanged. The cache version is updated.

Version 2.4: Achievements tab with 39 weekly can-dos, completed daily outcomes, direction-specific recall inventory, status filters and charts. Existing progress schema and review keys unchanged. Exact formula text grouped; optional language toggle. Self-assessment, not certified mastery.

Version 2.5 (11 December 2026): consolidated documentation maintenance, lesson-specific can-do coverage, separate untested language, timestamped recall evidence, daily historical snapshots, targeted review, weekly teacher summary/export and formative quiz summary. Existing course content and review keys retained. See CHANGELOG.md. Historical snapshots begin on first successful load; no reconstructed past data. New backup fields are optional for older backups. Browser and iPhone validation pending; simulated DOM logic tests passed.


## v2.6 release candidate
See CHANGELOG.md. Export progress before updating. No cloud sync. Keep the frozen registry; when correcting language, explicitly retain the existing ID for its new signature. Do not regenerate IDs.

## v2.6.1
Maintenance release; same progress and analytics schema as v2.6. See CHANGELOG.md.

## v2.7 — 11 December 2026
Optional fresh combinations and personalised Sentence Lab sets; no syllabus changes. Achievements remains central to motivation and progress; 30-minute core plus optional extension. Pinyin-first, teacher sessions outside the app, local storage. Export existing progress first; upload extracted files to same repository and verify footer v2.7. Existing backup format unchanged. Real browser/iPhone checks pending; see CHANGELOG.md.

## v2.7.1 — 11 December 2026
Interface correction, not a new learning release. Mandarin-first cards show both Pinyin and Traditional Chinese, grammar colours where available, and audio-first reveals the Mandarin transcript and meaning after attempting recall. Achievements opens with a simple inventory and can-do summary. Advanced analytics, completed lesson lists and optional practice are expandable. All prior progress records remain compatible. No curriculum changes. Footer: Version 2.7.1. Export progress before uploading the extracted files to the same repository. If either display option was previously disabled, enable Pinyin and Traditional Chinese (and Grammar colours) in Settings. See CHANGELOG.md for testing limitations.


## v2.7.2 — 12 December 2026
- SRS only: Again returns after up to four intervening cards (two extra attempts per card per session); if unsuccessful, due in 10 minutes. Good/Easy after Again schedules one day. Hard halves prior interval (12 hours–3 days); Good ×1.8 (minimum 1 day); Easy ×2.2 (minimum 2 days); newly assigned intervals capped at 30 days.
- Due and lesson-launch reviews prioritise Again, Hard, other due cards, then new cards. Rating buttons show next interval.
- Existing review records, keys, retention history, course data, flashcard presentation and Achievements preserved. Short queues may repeat immediately. Existing schedules not recalculated.
- Footer/cache and current Guide version updated; historical release notes retained.
