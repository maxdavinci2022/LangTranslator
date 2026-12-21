# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning: [SemVer](https://semver.org/).

## [1.1.0] - 2026-12-21

Progressive page translation and translation-engine health checks.

### Added
- Engine health checks: all providers are tested at startup, every 20 minutes and on demand; Auto ranks healthy engines by measured latency, while a pinned engine falls back if it is cooling down.
- Bing web translator as a fourth endpoint, with automatic token refresh, alongside Google, Google (alt) and MyMemory.
- Progressive whole-page translation: ready batches are applied immediately, visible text first; batches that lose line alignment are split and retried recursively.
- Bounded LRU translation cache, in-flight request deduplication, failure cooldowns and persisted engine health under `langtranslator.engineHealth.v1`.
- Manual "Check engines" action and engine status with latency in Settings and Diagnostics.

### Changed
- Page translation uses 700-character / 12-node batches and no longer waits for the whole page before showing translated text.
- All six interface locales gained engine labels, test results, status strings and help text.
- Metadata targets both GitHub raw updates and the Greasy Fork listing; Bing is declared in `@connect`.

### Fixed
- Stale selection/menu responses can no longer overwrite a newer request.
- Restoring the page during an active translation stops the remaining batches.
- Reverse translation when the page is already in the target language, including target `en`.
- The selection window respects the Result window setting, and removed dynamic nodes no longer keep stale state.
- MyMemory HTML entities are decoded before display.

[1.1.0]: https://github.com/maxdavinci2022/langtranslator/releases/tag/v1.1.0
## [1.0.0] - 2026-11-13

First public release.

### Added
- Round button: tap translates the page, hold (~0.5 s) opens the menu, the `⋯` badge and right-click open it too, drag moves the button.
- Auto-translate on selection with a resizable result window: drag the bottom-right corner, double-click to reset. Limits 240x120 up to the viewport minus margins, capped at 900x760; the size is remembered.
- Read aloud: voice / engine selector fed by the system voice list, speed 0.5x-2x, pitch 0-2, volume 0-100 %, Test, Stop and Reset. Settings apply live and restart current playback. Long texts are chunked; a stop control appears in the menu header while speaking.
- Automatic removal of the speech buttons when the browser has no speech engine, with a notice in the menu.
- In-place replacement of selected text in inputs, textareas and contenteditable, undo preserved.
- Whole-page translation with one-click restore, attributes and tab title, dynamic content observer.
- Interface follows the browser language, including the Firefox UI locale via `Intl`, with English fallback. Six locales: en, ru, zh, de, fr, es.
- Target `Auto` resolves to the browser language, source auto-detected, 82 target languages.
- Opacity affects the round button only; menu, dialogs, result window and toasts stay fully opaque.
- Menu theme switch: Dark / Light, neutral graphite and white.
- Settings persistence with JSON export and import, validation on import.
- Adjacent hotkeys Alt+Z / Alt+X / Alt+C, all rebindable.
- Per-domain auto-translate and disable lists.
- Three translation endpoints with fallback, batching, caching and retry; diagnostics reporting locales, voice, speech parameters and endpoint latency.
- Adaptive layout: bottom sheets on phones, safe-area and on-screen keyboard aware.

### Changed
- Every icon is inline SVG instead of emoji glyphs, so nothing depends on an emoji font and no missing-glyph boxes appear.
- Margins halved: viewport gaps 5 px, card paddings 5/6 px, button offset 8/48 px.

[1.0.0]: https://github.com/maxdavinci2022/langtranslator/releases/tag/v1.0.0