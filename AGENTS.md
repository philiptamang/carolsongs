# AGENTS.md

Guidance for coding agents working in the **Shalom Carol Song Book** repository.

## Project Overview

A zero-build, mobile-first static web application for browsing and reading Christmas carol lyrics in **Hindi**, **Nepali**, **English**, and **Wishes**.

- **Tech stack:** HTML5, CSS3, Vanilla JavaScript (no bundler, framework, package manager, or test runner).
- **Entry point:** `index.html` (loads `styles.css`, `app.js`, and Google Fonts `Merriweather` and `Outfit`).
- **Offline note:** All song data is bundled locally in `app.js`, while UI/lyric fonts are fetched from `fonts.googleapis.com` when online (with system sans-serif/serif fallbacks).

## Repository Structure

```text
.
├── index.html            # App shell: fixed header, language pills, search bar, song grid, reader overlay
├── styles.css            # Theme variables, responsive grid, slide-in reader, mobile breakpoint (<=480px)
├── app.js                # Embedded `songs` dataset, UI state/rendering logic, and SW registration
├── manifest.webmanifest  # PWA web app manifest (standalone display, theme/bg colors, icons)
├── sw.js                 # Service worker (`shalom-carol-v5`) precaching shell + caching Google Fonts
├── icons/                # App icons (icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png)
├── README.md             # Project summary and run instructions
├── LICENSE               # License file
└── .gitignore            # OS/editor/node_modules ignores
```

## Architecture & Data Model

### Categories & Coupling
The four categories are coupled between `index.html` (`.pill[data-lang]`) and `app.js` (`song.category`):

| Pill Label (`index.html`) | `data-lang` / `song.category` | `id` Prefix | Current Song Count |
| --- | --- | --- | --- |
| `HIN` (default `.active`) | `Hindi` | `hin_` | 20 |
| `NEP` | `Nepali` | `nep_` | 18 |
| `ENG` | `English` | `eng_` | 4 |
| `Wishes` | `Wishes` | `wish_` | 2 |

Changing or adding a category requires updating both the `.language-selector` buttons in `index.html` and the `category` values in `app.js`.

### Song Schema (`app.js`)
Each entry in `const songs = [...]` has:
- `id` (`string`, required): Unique ID following `<prefix>_<number>` (e.g., `'hin_1'`, `'nep_1'`, `'eng_1'`, `'wish_1'`).
- `category` (`string`, required): One of `'Hindi'`, `'Nepali'`, `'English'`, `'Wishes'`.
- `number` (`number`, required): Per-category 1-based display number (rendered as `#<number>`).
- `title` (`string`, required): Latin-script / transliterated title used for display and search.
- `chord` (`string`, optional): Musical scale/chord note (e.g., `'Scale: D'`), rendered in `#reader-chord` as ` | <chord>`.
- `lyrics` (`string`, required): Multiline template literal preserving stanza breaks (Devanagari for Hindi/Nepali; Latin script for English/Wishes).

### State & UI Behavior (`app.js`)
- `state.currentCategory`: Initialized from `document.querySelector('.pill.active')?.dataset.lang || 'English'` (`Hindi` by default).
- `state.searchQuery`: Lowercased search string; filters songs **within the active category** by `title` (case-insensitive substring) or `number` (substring match). Switching language pills resets `searchQuery` and clears `#search-bar`.
- `state.fontSize`: Starts at `1.2` (`rem`), adjusted in `0.1` steps via `#increase-font` (`A+`) and `#decrease-font` (`A-`), clamped to `[0.8, 2.5]` rem.
- **Reader transitions:** `openReader` removes `.hidden` and adds `.active` inside `requestAnimationFrame`. `closeReader` removes `.active` and re-adds `.hidden` after a `300ms` timeout — keep this synchronized with the `0.3s` CSS transition on `.reader-view` in `styles.css`.
- **DOM escaping:** `openReader` uses `textContent` for lyrics and metadata, whereas `renderList` uses `innerHTML` for `#${song.number}` and `${song.title}`. Avoid HTML characters in song titles or switch card rendering to `textContent` if untrusted titles are ever introduced.

## Coding Guidelines for Agents

1. **Preserve zero-build simplicity:** Keep the app plain HTML/CSS/JS unless the user explicitly requests tooling, a framework, or a build step.
2. **Maintain CSS tokens:** Reuse `:root` variables (`--bg-color`, `--text-color`, `--primary-color`, `--secondary-color`, `--card-bg`, `--font-ui`, `--font-lyrics`, `--header-height`, `--radius`) in `styles.css`. `.top-chrome` uses `position: sticky; top: 0` so `#install-banner`, `.app-header`, and `.search-container` stay pinned without manual `body` top padding.
3. **Careful with `app.js` edits:** `app.js` is ~1,210 lines with lyrics in the top ~1,072 lines. Search for section comments (`// Song Data`, `// State`, `// Rendering`, `// Reader Logic`, `// Register Service Worker`) rather than loading the entire lyrics dataset into context when modifying logic.
4. **Adding/updating songs:** Keep per-category `number` values sequential, `id` values unique, and `lyrics` formatted with plain newlines (`.lyrics-content` relies on `white-space: pre-wrap`).
5. **PWA cache versioning (`sw.js`):** Bump `CACHE_NAME` in `sw.js` whenever updating cached shell assets (`index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `icons/*`) so returning PWA users receive updates cleanly. Service worker registration in `app.js` skips `file://` origins.

## Running & Verification

There are no automated tests or build commands. To run and verify changes:
1. Open `index.html` directly in a browser (SW registration is skipped on `file://`), or serve the workspace root with any static HTTP server (e.g., `python -m http.server`) — **HTTP/HTTPS is required to test PWA installability and `sw.js` offline caching**.
2. Manually verify in both desktop and mobile (`<= 480px`) viewports:
   - Default category (`HIN` / `Hindi`) loads its song grid on startup.
   - All four category pills (`HIN`, `NEP`, `ENG`, `Wishes`) switch songs and clear the search input.
   - Search matches both song title and song number, and shows `"No songs found."` on empty results.
   - Clicking a card opens `#reader-view` with title, `#number`, category, optional `| Scale: ...` chord, and formatted lyrics; `A-`/`A+` resize lyrics within `0.8rem`–`2.5rem`; `Back` closes the reader smoothly.
