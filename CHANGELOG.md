<!--
🔗 https://LimeDOM.eu
🔗 https://github.com/adomm420/LimeDOM
-->
# 📜 Changelog

All notable changes to **LimeDOM.js** will be documented here. Visit https://LimeDOM.eu for a live DEMO.

---

## v0.6.8.8 - 2026-12-29

### Audio
- `LimeDOM.add.audio()` takes an optional `serverTime` function that returns a Promise of the server's time in milliseconds. The radio (`live: true`) then follows the server's clock, so listeners hear nearly the same moment in the track even when their own clock is wrong. Without it nothing changes.
- While the radio plays on a visible page it asks every 2 seconds, one request at a time, and stops asking when paused, hidden or removed. A failed or malformed answer, or one that takes longer than 700 ms, is ignored, so a connection that is always slower stays on the device clock.

## v0.6.8.7 - 2026-12-28

- Internal clean-up: one helper now does the work that was written out eleven times, the two chart builders became one, and the theme button lost dead branches.
- Site code shares its repeated search, stylesheet, link-click and changelog-table routines.
- Stylesheet no longer restates declarations it already sets or keeps selectors for classes nothing creates.

## v0.6.8.6 - 2026-12-28

Columns of cards line up in Safari.

### Layout
- Safari carried the gap below the last card into the next column, so a column could start 12 px lower than the one before it. Cards placed directly in a column now keep their own gap, so those columns start at the same height.
- A section of columns now has one gap after it in every browser. Some browsers used to leave no gap and others left one.

## v0.6.8.5 - 2026-12-28

### Link cards
- Link cards use one line height for the title, description and address, so letters are whole and hidden lines do not show through. Hidden text with tall or low marks, such as emoji, Thai, Vietnamese or Arabic with vowel marks, can still leave small traces in some fonts. A site's own line-height and line-clamp work normally.

### Layout
- `LimeDOM.nav.begin()` works when the page starts with a form, whatever its fields are called.
- With `columns:auto`, a page that opens at a card, is reloaded or is reached with Back stays on that card.
- `columns:auto` also works in the pages of `LimeDOM.router()`, and in a part of the page that is shown later.

## v0.6.8.4 - 2026-12-27

### Layout
- The skip link is the first Tab stop, before the navbar. When the page starts with a skip link (`a.ld-skip` as the first element in the body), `LimeDOM.nav.begin()` puts the navbar right after it; otherwise the navbar goes to the top as before.

### Link cards
- Link card titles and descriptions show the whole of letters such as g and y.

## v0.6.8.3 - 2026-12-27

### Audio
- A player made inside a dialog stops and is cleaned up when the dialog closes.
- `pause()` on a removed player does nothing.
- The option `tab` takes page addresses only.
- The check for a repeated `id` also catches unusual characters.
- When a function that builds a dialog, region, form or component fails, what it had built so far is cleaned up.
- A radio that is not on the page no longer starts by itself.
- `player.html` now shows the `LimeDOM.add.audio()` radio and its code. It needs `LimeDOM.js` and `LimeDOM.css`.
- The package has 6 files now. `player.js`, `player.css` and `PLAYER.md` are no longer in it, because `LimeDOM.add.audio()` replaces that player.

## v0.6.8.2 - 2026-12-27

### Audio
- The ordinary `LimeDOM.add.audio()` player repeats the file while the stop timer is set, until the timer runs out. Without a timer it plays once.
- Setting the timer does not start the sound. If the timer is turned off while the file plays, the file plays to its end and stops.
- With `loop: true` the player still repeats always. The radio is unchanged.


## v0.6.8.1 - 2026-12-27

### Audio
- `LimeDOM.add.audio()` has one look now. The ordinary player and the radio have the same artwork and round play button, and are dark in both themes. The ordinary player no longer follows the theme.
- The stop timer is on every player. It counts while sound plays, and Pause holds it. Time the computer sleeps while playing counts too. At zero it pauses the player.
- The stop timer starts at 00:00 hours and minutes. The ∞ inside its panel turns it off.
- The radio shows its time, mute button and volume in the same place as the ordinary player. It keeps a progress bar in place of the position slider.
- The translation key `ld.audio.timerClear` replaces `ld.audio.endless`, and `ld.audio.timerOff` now reads Stop timer: off.

## v0.6.8.0 - 2026-12-27

### Radio
- `LimeDOM.add.audio()` has a radio mode. With `live: true` the file repeats without end and every listener hears nearly the same moment. Pause stops the sound, and Play joins the current moment again.
- The radio has a stop timer with hours and minutes. It counts only while the radio plays.
- With an `id` the radio remembers in this browser tab whether it was playing or muted. After a reload it goes on where the browser allows sound, otherwise it asks for a click on the page.
- The option `tab` takes the address of a page with the same radio and adds the link Open radio in new tab.
- The radio looks like LimeDOM Radio and uses the same saved volume when its `id` is `radio`. LimeDOM Radio itself, `player.js`, is unchanged.

## v0.6.7.0 - 2026-12-27

### Audio
- `LimeDOM.add.audio(address, options)` plays one audio file, with a play button, a position slider, the time, mute and volume. It follows the light and dark theme and never starts by itself.
- The options are `title`, `artist`, `label`, `loop`, `volume`, `id` and `crossOrigin`. With an `id` the visitor's volume is remembered in this browser.
- Only one of these players sounds at a time. A file that cannot be loaded shows a message, and Play tries it again.
- It returns `el`, `audio`, `play()`, `pause()`, `playing` and `remove()`. A player built inside a router page stops when that page is left.
- The word `audio` is an `add` name now, so a component of your own cannot use it. LimeDOM Radio is unchanged.

## v0.6.6.0 - 2026-12-27

### Video
- `LimeDOM.add.video(url)` turns a video address into a player. YouTube, Vimeo, Twitch, TikTok, Facebook, Instagram, Bilibili, Dailymotion, Rumble, Odysee, Streamable, Loom, Wistia and Kick are recognised, in the shapes each site uses: a watch page, a short link to the same video, an embed address already copied from the site, and for the live sites a channel or a clip. An address it cannot play becomes the usual link card.
- The options are `title`, the player's name, and `start`, the second to begin at. A start time already in the address is kept, such as YouTube's `t`, Vimeo's `#t=` or the time in a Twitch video address, and `start` wins over it.
- A player fills the width of its card in the card's 16:9 shape. A tall video keeps its own shape and is held to a sensible width, at most 420px for a TikTok and 540px for an Instagram reel, so it does not tower over the cards beside it.
- Some addresses stay link cards, by the platform's own rule. Dailymotion refuses its plain player without a Player ID from the site owner, so only a player address carrying that ID plays. A Rumble page address holds a different number from the one its player needs, so only a Rumble player address plays, and a short share link that hides the number, such as `fb.watch` or `vm.tiktok.com`, stays a link.
- Twitch needs the address of the site the page is on, so it does not play from a file on your computer, and it asks for a player at least 300px tall. Twitch and Kick are told not to start by themselves, while Bilibili starts anyway, muted.
## v0.6.5.13 - 2026-12-26

### Layout
- `LimeDOM.layout.mode = "columns:auto"` shows one column fewer than a 363px card would fit and stretches the cards across the page, instead of a fixed count. The count follows the window as it is resized. `LimeDOM.layout.columns` still sets a fixed count, and the grid and column modes work as before.

## v0.6.5.11 - 2026-12-26

### Performance
- Charts, link previews, the combobox, tooltips, the countdown, select option groups and the image viewer do their work with far fewer steps. A 10,000-value bar chart reads the theme's colours once per draw instead of about 20,000 times, saved preview titles are read once however many cards are shown, a combobox no longer forces the page to lay out while typing, tooltips keep no listeners while idle, a select option group is added in one step, and the countdown and image viewer touch only what changed.
- Nothing in the public API changed: no option, default or piece of stored data was added, removed or changed.

### Link cards
- The preview service, api.microlink.io, is asked at most two requests at a time, so with many new cards at once the titles arrive a little later. GitHub is not capped.
- After GitHub or the preview service reports its limit, it is not asked again until the time it gives, at most 24 hours, or one hour when it gives none. The block now ends by itself; a page reload is no longer needed.

## v0.6.5.10 - 2026-12-25

### Pages
- Every version title in the Log, the changelog and the README is written the same way.

## v0.6.5.9 - 2026-12-25

### Pages
- Home, About and Log no longer load the function reference. Its records moved from `content.js` to `docs.html`, the only page that shows them. `content.js` is about a third of its former size.
- A search in the Log also finds guides by their title. "Translations" finds the guide "Translations".

## v0.6.5.8 - 2026-12-25

### Link cards
- `LimeDOM.add.webpage()` starts with the path of the address, so `github.com/adomm420/Ping-Monitor` shows "adomm420/Ping-Monitor" instead of "github.com". A bare domain still shows the domain.
- New options: `LimeDOM.add.webpage(url, {title, description})` shows your own text. With a title, the title and description are not looked up.
- GitHub users and repositories are read from GitHub's own public API (`api.github.com`), without a key or cookies, so their cards show the live name and description. Other sites still go through `api.microlink.io`.
- Titles that were looked up stay in the browser for 7 days, for at most 50 addresses, in `localStorage` under `ld-previews`. Failed lookups are not kept, and cards with the same address share one request.
- After GitHub or the preview service reports its limit, it is not asked again until the page is loaded again, or until the time it gives, at most 24 hours.
- The accessible name of a card holds its title and its domain, not only the domain.

### Fixes
- LimeDOM starts when the browser blocks storage. Before, it stopped while reading the saved theme.

## v0.6.5.7 - 2026-12-25

### Docs
- Every card in Docs is one column wide. In three columns the search, the description of a function and its demo start side by side; in two columns the description is below the search and the demo beside them. Guides and properties follow the same rule. The title and the category links keep the full width, and phones are unchanged.
- A guide found by a search in the Log is one column wide too.
- Long card titles in guides wrap instead of being cut off on wide screens.

## v0.6.5.6 - 2026-12-25

### Docs
- The Docs page no longer shows the radio player and no longer loads its files. Home, About, Demo and Log keep the player, and the LimeDOM Radio guide now says where it is.

## v0.6.5.5 - 2026-12-25

### Docs
- The search on the Docs index is one column wide again, like the function groups. It is the first card of the left column, below the category links, and the groups fill the space beside and under it. On narrow screens nothing changes.
- The search field stays in place when a search finds nothing. Before, the page could get shorter and the field shifted down.

## v0.6.5.4 - 2026-12-25

### Fixed
- File import on a file field: while a file is still being read, choosing a newer one drops the older result and its error note — also when the newer file is refused, for example for its size. `onFile` is still called for each file that passes the field's checks. Two files chosen one after the other, each fully read, still give two results.
- Import inside a dialog shows its results and error notes inside that dialog, directly after the form, oldest first, and they go when the dialog closes. Fields on the page are unchanged.
- Bar charts no longer fail on very long lists of values (tried with 200,000 and 1,000,000 values; line and pie charts already drew them).
- `import:{mode:"table"}`: an empty or blank file shows "Empty file" and a header-only CSV shows "No data rows", instead of a blank card.

### Changed
- Importing more than 10,000 values as a chart shows a short note with the count instead of an unreadable chart ("10001 values are too many for a readable chart. The limit is 10000."). Repeated words count as one value per different word. `LimeDOM.add.chart` and `LimeDOM.add.chartfile` called directly have no limit and keep drawing.

### Docs
- The Docs index shows the category links first, then the search box, then the list; with the player on a wide screen the links sit beside it. The links stay during a search; pressing one clears the search and goes to that group, and Back returns to the search.

## v0.6.5.3 - 2026-12-25

### Docs
- Every public function in the searchable docs has its own container: the signature, parameters with types, defaults and required state, callback shapes, return values, errors and the function's own changelog. The demo follows in its own card directly below the reference card, so the reference and the running example sit together.
- The Docs index starts with a row of links to the groups, and the search card counts functions and properties separately: 148 functions and 30 properties.
- Guides keep their walkthroughs and link to the function containers instead of repeating option tables.
- Removed the Common field options, Field builders and Cheat Sheet guides after a fact check; their facts were merged into the function containers. The old Common field options address opens the `form.add.input` container.
- Docs search opens whole guides and no longer hides table rows inside a guide.
- In the Log, the My links and Image album search demos wait behind their Show demo button instead of opening on their own.

### Demo
- The router example gained a "Go to Vesper" button, which calls `LimeDOM.router.go("/tracks/:id", { params: { id: 2 } })` and opens the second track's page.

## v0.6.5.2 - 2026-12-25

### Removed
- Breaking: `LimeDOM.add.filepicker()` is removed, with no alias or wrapper, together with its private helpers and text keys. Its work moved into the file field. Migration: `LimeDOM.add.filepicker({title:"Drop a file", hint:"CSV or JSON", accept:".csv,.json", mode:"table"})` becomes `LimeDOM.add.form().add.file({label:"Data file", dragDrop:true, dropTitle:"Drop a file", dropHint:"CSV or JSON", accept:".csv,.json", import:{mode:"table"}})`. An `onfile(file, url)` callback becomes `import:{onFile}`, `title2` becomes `import:{title}` and `limit` becomes `import:{limit}`. The old picker read 30 ping lines by default; `import` now reads 20 (`import:{limit}` changes it). The old picker headed results with `title2` or `title`, else "Chart" or "Ping averages"; import now titles charts with the file's name and ping logs "Ping Averages", and `import:{title}` chooses your own. The picker's `.ld-drop` styles are gone from `LimeDOM.css` with it.

### Added
- `form.add.file({..., import})`: `import:true` or `import:{mode, title, limit, onFile}` reads the first dropped or chosen file at once. By the file's name, a `.txt` with ping-style lines draws ping averages, another `.txt` shows its first 10 lines, and everything else draws a chart from CSV, TSV or JSON; `mode` (`"chart"`, `"table"`, `"raw"`, `"pinglog"`) fixes the kind. Table mode reads CSV with `data.parseCSV`. The rest of the object goes to the chart. The file stays selected for validation, `values()` and FormData. A chosen file now stays selected, so browsing for the same file again may do nothing, because the browser does not report it; dropping it again, or clearing the field first, imports it again. The result is a new card on the page, and nothing is uploaded.

### Unchanged
- `form.add.file` without `import` and all its other options, the stand-alone `LimeDOM.add.file` (a plain native input), `LimeDOM.upload`, `add.chartfile`, `add.chartfilePingLog`, `data.parseCSV`, `data.toCSV` and `data.download`.

### Docs
- The searchable docs gained a php.net-style parameter reference for every public function: a signature line, a table of options with types, defaults and required state, callback shapes, returns and limits, beside the live demos. Shared option groups (common field options, form-only keys, field builders) are written once and linked, not duplicated.

## v0.6.5.1 - 2026-12-25

### Changed
- Building a release package now reports the raw, gzip and Brotli sizes of each exported file automatically. The report is part of the private build process only: it is not a browser tool, it adds no API, and no sizes are published. Nothing changes for pages that use LimeDOM.

## v0.6.5.0 - 2026-12-25

### Changed
- The public LimeDOM.js file is minified automatically when the release package is built. The readable source is kept privately and is not part of the package; only the exported public file changes. Pages that use LimeDOM need no build step and no new tool: the API, the examples, LimeDOM.css and the player are unchanged. No file sizes are promised; they can change from version to version.

## v0.6.4.1 - 2026-12-24

### Changed
- Landscape: a landscape window at least 521px wide and at most 480px tall — usually a phone held sideways, but also a desktop window that short — gets a slimmer navbar and page header: the bar goes from 53px to about 39px, the gap to the page header from 40px to 10px, and content starts about 80px higher. Buttons keep 32px, the safe-area padding is honoured, the bar still sticks to the top, and links stop just below it. Other sizes keep the usual look, and turning the phone applies the right one. CSS only; no code, text or behaviour changed.

## v0.6.4.0 - 2026-12-23

### Added
- `LimeDOM.language.set(tag, dictionary, {fallback})` translates LimeDOM's own words and the page's into another language. Built-in keys start with `ld.`; own keys can be anything else. Plural forms `{one, few, many, other...}` are chosen by `count` (`other` required) and `{name}` placeholders are replaced once, as text only.
- `LimeDOM.language.text(key, values)`, `LimeDOM.language.number(value, opts)`, `LimeDOM.language.date(value, opts)`, `LimeDOM.language.locale`, `LimeDOM.language.defaults` (every built-in key with its English text) and `LimeDOM.language.reset()`.
- `set()` also sets `<html lang>`; `reset()` puts the earlier value back.
- With a language set, numbers and dates in messages, percentages, dates in data tables and data table sorting follow it; a data table sorts in the language it was built with. Numbers in table cells and charts are not reformatted; use `format: v => LimeDOM.language.number(v)`. Data tables built from plain values keep the `Value` and `Col 1` column names, because those are sortable data keys; simple tables translate them.
- `text()`, `number()`, `date()` and `form.add.actions()` use the language set at the moment they are called. Toasts, dialogs and the image viewer use the language current when they open; everything else keeps the language it was built with.
- Errors from `data.fetch()` and `upload()` can have a translated `message`; `name`, `status` and `data` never are.
- Docs: new Translations topic, and the offline Another language example scoped to its own card with `lang="lt"`.
- Docs, Log, Demo and Home: the Show demo control is a green button named after its demo that moves keyboard focus to its Result label; Open in Demo matches it as a real link; the first topic result keeps the page gap to the card above; Result labels sit half a gap above their demos; Home's Try the Demo card shows an Open the Demo button.

### Fixed
- Topic search on Docs and Log: clearing the search, Escape, or moving from a no-match query back to empty left a plain card's table rows hidden at the last query's filter (for example the Cheat Sheet showing 3/32 rows after searching "chart" and clearing). Rows are restored whenever the search clears, and a whole-table or title hit still shows every row.
- Topic search on Docs and Log: searching again after demos had already waited behind Show demo buttons left the new results with no live demos (for example searching "a" then "filter" ended with three buttons and no demos). Demos waiting behind a button are promoted as live slots free up. Search results show up to three live demos; when the search changes, waiting demos take any free places and the rest keep their Show demo button.

### Unchanged
- A page that never calls `set()` works as before.

## v0.6.3.0 - 2026-12-23
- Added `LimeDOM.add.load(source, build, opts)`: one wrapper for loading, empty and error states with Retry, for cards, tables and charts alike. `source` is a URL read as JSON, or a function `({signal}) => data` or a promise, which covers text, POST and several requests at once. `reload()` asks the same question again, `update(data)` runs instead of a rebuild while content is showing, and each request has its own signal, aborted by `reload()`, `remove()`, `LimeDOM.ui.dispose`, leaving a router view or a live rebuild. Late answers from an older request are never shown.
- Loading shows the existing placeholder lines, an empty answer shows "Nothing to show yet.", and a failed load shows "Could not load this." with a Retry button. While content is showing, a reload keeps it visible and marks the region `aria-busy`; a failed reload keeps the old content below the error line, and after a 401 or 403 the old content is disposed. Status changes are announced to screen readers after one second.
- Added `LimeDOM.data.fetch(url, {as, timeout, signal, ...fetchOptions})`: the browser's fetch with `as` ("json", the default, or "text") and a `timeout` in milliseconds that covers reading the body. Every failure rejects: `HttpError` carries `status` and `data` ("The server answered 404."), with messages for unreadable JSON, an unreachable server, a timeout and cancellation; if cancellation and the timeout both happen, the one that came first is reported. `error.data` is for code and is never shown automatically. `LimeDOM.upload` is unchanged.
- A combobox can now search a server: `options` may be a function `(text, {signal}) => array` or promise of an array, with `searchDelay` (250 ms), `searchMin` (1 character), `known` and `searchText`. Results appear in the server's order with no second filter, so the server may match on other names or spellings, and should return at most about 50. Searching never fires `change` or makes the form dirty.
- A failed search says "Could not load options. Tap the field or press the down arrow to try again." and never locks the form: the down arrow, Enter, a tap on the field or more typing tries again, Escape goes back to the earlier choice, and the field can be cleared. While a search is unfinished, submitting shows "Choose an option from the list."; the choice itself has not changed.
- Disabling or hiding a server-search field through LimeDOM, or setting its value — including the saved value again — ends an active search. A page that disables an ancestor of the field directly, without LimeDOM, can leave the request running: its result is ignored while the field is disabled, the list closes and the label goes back.
- The navbar sticks to the top of the window, so in-page anchors and focused controls stop just below the menu. Sticking needs `:has()` support in the browser, and a site rule that sets a fixed height on the body can stop it, because a sticky navbar cannot leave the body.
- `load` is an `add` name of its own now, so `LimeDOM.component("load", ...)` throws, as with every add name. Rename a component that already uses the word.
- Search results on Docs and Log group each topic into one card: title, summary, how to call it, the rules, the example code with the live result under it, the topic's changelog notes and see-also links. At most three live demos run at once; the rest wait behind a Show demo button, examples that take over the page run in Demo, and a version search shows the log entry first. Two new demos run on simulated data, so the package needs no server.

---
## v0.6.2.0 - 2026-12-23
- Added `LimeDOM.router(routes, {title})`: pages without reloading. Each route function receives `{params, query, path, onRemove}`. `LimeDOM.router.go(path, {params, query, replace})` moves the visitor, `LimeDOM.router.link(path, {params, query})` builds an address, `LimeDOM.router.path` is the current page and `LimeDOM.router.stop()` ends the router. A second router on the same page is refused.
- Addresses look like `#/tracks/42?sort=plays` and work on any static host. Only addresses starting with `#/` belong to the router; other hashes stay ordinary links. The page sits below content added before `router()`, and content added after it goes with the current page.
- Fixed words win over `:names` in any order. A final slash is ignored, capitals matter, the first value of a repeated query name wins, and `*` only works alone. Without `*` a "Page not found" card appears. `params` and `query` are decoded text from the visitor; the server decides what someone may see.
- Views build without waiting; a failing one shows a short card, logs the error and is tried again next visit. Leaving a page cleans up everything in it, closes open dialogs and the image viewer, and runs `onRemove(fn)`. Toasts stay. What you put in a page, or build inside a dialog, ends with that page. Everything else stays until you dispose it, including your own element that a dialog only shows.
- Browser tab title: "Heading - Site title", unless `title()` or the page sets one; `LimeDOM.page.title` inside a page also changes the visible header for later pages. Focus goes to the page's first heading, new pages start at the top, and if a page would begin below the screen it scrolls to the page's start; Back and Forward restore scrolling. `document.querySelector()` finds the page's own content while it is being built, also on first load, unless the script is in `<head>` without `defer`.
- `go()` to the current address does nothing. During a build it replaces the entry, so Back is not trapped, and after 10 redirects in a row a short error appears. Inside a live region, dialog or component builder `go()` waits for the build, and the last call wins. There is no unsaved-changes warning: use `form.connect(state)` to keep a draft. `history.state` gets one extra `ldPage` entry, so keep your own state a plain object.
- Added `LimeDOM.add.link(label, address, {newTab})`. The label is text; an unsafe or missing address shows plain text with a console warning. The current page's link gets `aria-current="page"` and a thicker underline; in the nav, the nearest parent page is marked with `aria-current="true"`, and `/` is never a parent. Nav items accept `href`, and `onClick` does not run for clicks that open a new tab or window. The word `link` cannot be used as a component name.
- Link card icons that failed are retried when the browser is back online.
- A double slash address no longer marks Home, and the theme button in a navbar keeps following the theme.

---
## v0.6.1.0 - 2026-12-23
- Added `LimeDOM.component(name, build)`: define a reusable piece once, then place it with `LimeDOM.add[name](props)`. The handle has `el`, `update(props)` and `remove()`, plus the methods the build returns.
- Component names start with a letter, use letters, numbers, `_` and `$`, must be new, and `then` is refused. `update(props)` replaces the props without merging, `update()` reuses the last ones, and text typed inside is lost on update while focus returns to a matching button or link.
- A first build that fails throws. A failed update is logged, leaves the component empty, and a later update can recover. Builders cannot be async: load data first, then call `update()`.
- `onRemove(fn)` runs before each rebuild, and once when the component is removed, disposed with `LimeDOM.ui.dispose()`, or its dialog closes. It does not run after a plain `el.remove()`, nor when a dialog closes around an element you made yourself and passed in as content. Use it for timers, listeners and `state.watch()`. A component's own methods are gone in its own `onRemove`, but an outer component's `onRemove` can still call the methods of components inside it, for example to save a draft; their `update()` does nothing at that point. After a dialog closes, `update()` does nothing; the content and `form.values()` stay readable.
- Returned methods last only as long as their build: they go at the start of `update()`, after a failed update, and on removal. Only an object's own enumerable properties become methods; arrays, elements and text are ignored, and returning `el`, `update` or `remove` is refused.
- Components are not available on `form.add`, rows or fieldsets, and `begin()`/`end()` cannot be used inside. Style them with `.ld-component[data-component="name"]`.
- Plain tables keep words and numbers whole and scroll sideways when too wide.
- Link cards drop a site icon that fails to load.
- `LimeDOM.ui.dispose()` logs a failing cleanup and continues with the rest.

---
## v0.6.0.0 - 2026-12-23
- Added `LimeDOM.state(initial?)`: one shared object for a page. `get(key?)` reads one value or a shallow copy of all, `set(patch)` or `set(key, value)` merges, `reset()` restores the start, and `watch(fn)` or `watch(key, fn)` notice changes once per task. A watcher that keeps changing its own state is stopped after 100 rounds with an error.
- Added `LimeDOM.add.live(state, build)`: a region that rebuilds only when a value it read changes, and several changes at once cause one rebuild. Only the `values` argument is tracked, and it is a read-only snapshot. A focused button or link keeps focus across a rebuild, matched by id, then by the same label or text in the same position. `stop()` keeps the content on the page, and `begin()`/`end()` inside a builder is an error.
- Added `form.connect(state, names?)`: a two-way link between a form and a state that returns a stop function. When both have a value the state wins; other fields join the state, and a field edited by a user gives the form's type, usually text. Password and hidden fields stay out in both directions unless the page names them, including a password shown as text and inside `repeatGroup` rows; outputs and files never join. `form.markSaved()` after `connect()` makes the connected values the reset point.
- Added a search box to the docs and log pages. The text lives in one file, `content.js`, and the page templates in `pages.js`, so the public package now has 18 files.
- Closing a dialog stops its live regions and form links; its values can still be read afterwards. `state.reset()` removes keys added later, a value the form cannot show is reported once in the console, and a submit or validation delivers waiting state changes first.
- Shared data is optional; existing pages work as before.
- Fixed two lines of code showing as text at the bottom of the About page. The About cards now come from `content.js` and `pages.js`, shared by `about.html` and the PHP page.

## v0.5.9.0 - 2026-12-23
- Added `form.add.combobox()`, a searchable dropdown for one choice. It supports groups, disabled options, the keyboard and screen reader announcements. A native select holds the value, so validation, reset and FormData work as usual, and text that matches no option is never submitted. `searchable:true` selects are unchanged.
- Added `LimeDOM.ui.dispose(element)` to clean up a section, form or dialog you are discarding.
- `LimeDOM.theme.onChange(fn)` now returns a function that removes the listener.
- **Changed:** navbar buttons accept `icon`, a ready-made element, and no longer accept the undocumented `html` option. The icon is hidden from screen readers, so give icon-only buttons an `aria` name. A button that still uses `html` shows its `label`, `aria` or `title` as text and logs a console warning.
- Fixed charts and countdowns that kept running after they were removed from the page.
- Fixed `form.enable(name)` leaving a select disabled when it was created disabled and its first option was disabled.
- Fixed a crash when a data table shows more than about 125,000 rows on one page, or a select receives that many options.
- Documented that a filepicker `onfile(file, url)` callback must release its URL with `URL.revokeObjectURL(url)`.

## v0.5.8.0 - 2026-12-23
Completes the planned frontend roadmap. The milestone numbers below were not released separately. All additions are opt-in and need no dependencies.

- 0.5.6.1: Added `progress(fraction, label)` to the form `onSubmit` context, and `LimeDOM.upload()` with progress, cancellation and timeout for any backend.
- 0.5.7.0: Added `LimeDOM.ui.dialog()`, `confirm()`, `toast()` and `tooltip()`, plus `add.tabs()`, `add.accordion()`, `add.progress()` and `add.placeholder()`.
- 0.5.8.0: Added `add.dataTable()` with sorting, filtering, pages, CSV export and a stacked view for narrow cards, `add.line()` charts and `LimeDOM.data` CSV helpers.
- Fixed bar charts that showed negative values as 0. They now extend below the axis.
- Security: `add.webpage()` shows `javascript:`, `data:` and other unsafe addresses as plain text instead of a link. `//host` addresses open as external links, and `mailto:` or `tel:` addresses are no longer sent to the preview service.
- Tables, category charts and ping logs handle data named like built-in properties, such as `constructor`.
- Charts in hidden panels no longer redraw on every animation frame. Charts now describe their values to screen readers.

## v0.5.6.0 - 2026-12-23
- Added `dragDrop`, `dropTitle` and `dropHint` to `form.add.file()`. Use `multiple:true` to accept a batch and `append:true` to keep previous selections.
- Set `duplicates:false` to keep the first match by name, byte size and last-modified timestamp. Set `sortable:true` to enable keyboard-accessible Move up and Move down buttons.
- The native input, previews, validation, values() and FormData share the same file order. Existing fields and the standalone chart importer keep their defaults.
- The Multiple files demo previews up to 8 files locally (5 MiB each, 20 MiB combined). It does not upload files.

## v0.5.5.0 - 2026-12-23
- Added form.removeField(name) and form.destroy() for dynamic forms.
- Fixed required radio groups after enable(), dependent values after show() or enable(), and disabled repeat actions and new rows.
- Named row and clear actions for assistive technology, exposed password visibility state and kept repeat inputs usable beside long labels.

## v0.5.4.2 - 2026-12-22
- The local playlist preview trims playlist and credit names. Blank or whitespace-only credits show a correction beside the affected row.
- Added examples of indexed field errors and explained the boundary between browser feedback and server validation.
- No change to the public JavaScript API. The public package includes no server implementation and does not save playlist data.

## v0.5.4.0 - 2026-12-22
Consolidated forms roadmap. The numbers below identify development milestones, not separate releases.

- 0.5.3.29: Corrected disabled selections, cancelled resets, repeat visibility, blur summaries and repeated value shape.
- 0.5.3.30: Added checkbox groups, optgroups and replaceable select options.
- 0.5.3.31: Added conditional fieldsets and dynamic required, disabled and read-only states.
- 0.5.3.32: Added field lookup, per-field reset and validation, errors, observers and baseline updates.
- 0.5.3.33: Added file constraints, validation timing, matching, cancellable callbacks and awaitable submission.
- 0.5.3.34: Added responsive rows, input adornments, counters, filtering, tags and file previews.
- 0.5.3.35: Added optional empty lists and indexed repeat groups with movable and duplicable rows.
- 0.5.4.0: Updated the playlist demo and API reference. No new runtime dependencies.

## v0.5.3.28 - 2026-12-22
- Added conditional fields and repeatable inputs with native form data, keyboard focus and reset support.
- Added form-wide rules, async validation, cancellation on edit and form.focus(name).
- Extended the playlist preview with repeat settings and an editable artist list.

## v0.5.3.27 - 2026-12-22
- Added independent forms and standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs.
- Added inline validation, form snapshots, reset defaults and pending submission handling.
- Added field-level server errors, change and interaction tracking, and protection against stale submission results.
- Added the local playlist preview and browser regression checks. The chart importer and music player are unchanged.

## v0.5.3.26 - 2026-12-17
- The radio stop timer is now an alarm-style panel with separate plus and minus controls for hours and minutes.
- Infinity keeps play endless and the countdown still follows playback.

## v0.5.3.25 - 2026-12-17
- The radio has a stop timer button that starts at infinity for endless listening.
- Clicks cycle through whole-hour countdowns in HH:MM:SS and back to zero; the music stops when time runs out.

## v0.5.3.24 - 2026-12-17
- Radio docs, examples and release notes are synced across the pages.

## v0.5.3.23 - 2026-12-17
- LimeDOM Radio now fits in one card alongside the other page content. The standalone player keeps its original layout.

## v0.5.3.22 - 2026-12-17
- Radio saves Play before loading and stops the timer while paused. Open the radio in a new tab to keep listening through page refreshes.

## v0.5.3.21 - 2026-12-17
- LimeDOM Radio remembers listening and mute in this tab. Reloading rejoins the live loop when allowed. Pause keeps it silent.

## v0.5.3.20 - 2026-12-17
- LimeDOM Radio now loops one track in the standalone player and on all five static pages.
- Playback starts at 10% volume. Pause stops listening and Play rejoins the current point in the loop.

## v0.5.3.19 - 2026-12-17
- CSV, TSV and JSON imports check file names and types and report invalid chart values.
- Expired countdowns finish immediately. The navigation wraps on small screens.
- Use Enter or Space for images and file selection. Arrow keys browse the album and Escape closes it.

## v0.5.3.18 - 2025-09-18 (website)
- Added local link cards, rendering in the main landmark and a shared version indicator.

## v0.5.3.10 - 2025-09-12 (Stable)
- Images: Album mode is now the default.
- Shows a single preview image.
  - Clicking opens the full overlay with ← / → navigation.
  - { grid: true } can be passed to force the classic thumbnail grid.
- Charts: Fully theme-aware.
  - Background, axis, and text colors now follow CSS variables (--chart-bg, --chart-axis, --chart-text).
  - Charts automatically blend into both light and dark themes.
- All files (LimeDOM.js, LimeDOM.css, demo.html) synced and confirmed stable.

## v0.5.3.9 - 2025-09-10 (Stable)
- Improved Light Scheme palette (softer backgrounds, better text contrast).
- Theme-aware charts (`drawBarChart`, `drawPieChart` use `--chart-*` CSS vars).
- Scheme toggle button fixed:
  - Uses `.btn-invert` with theme-appropriate base.
  - Hover states: Dark = accent pill, Light = soft lime tint.
- Navbar hover + theme switch visuals tuned.
- Marked v0.5.3.9 as new stable base.

## v0.5.3.8 - 2025-09-09 (Stable)
- Introduced **navbar function** (`LimeDOM.nav.begin`) with title, left/right groups, and scheme button.
- Added **theme toggle system** (Dark <-> Light).
- Extended Light Scheme palette (cards, borders, notes, tables).
- Charts partially updated but still dark background.

## v0.5.2.7 - 2025-09-09
- Introduced **theme-aware charts** (bar + pie use `chartColors()`).
- Charts now redraw on theme change events.
- Initial chart CSS variables (`--chart-bg`, `--chart-axis`, `--chart-text`) referenced.
- Bug: variables not yet present in CSS, fallback kept them dark.

## v0.5.2.6 - 2025-09-09
- Fixed Light Scheme palette (better contrast for `add.copy`, buttons, tables, notes).
- Explicit background/text colors for all components.
- Navbar section added in CSS (generic `.btn` styling).
- First time scheme button hover rules introduced.

## v0.5.2.5 - 2025-09-09 (Stable base at the time)
- Reset baseline: full working demo, charts, copy, notes, filepicker.
- First clean Light/Dark palette separation.
- Stable reference point after experimental builds.

## v0.5.2.1 - 2025-09-09 (Stable)
- First build-numbered stable release.
- Adopted monotonic build numbering (never resets, acts as regression tracker).

## v0.5.2 - 2025-09-08 (Stable)
- Added `LimeDOM.add.pie()` pie charts (labels outside + values inside).
- Overlay navigation restricted to image bounds, with smart cursor (`w-resize` / `e-resize`).
- Simplified webpage cards (favicon + title + description).
- Restored filepicker styling (dashed border, centered text, hover highlight).
- Removed duplicate chart titles (canvas handles titles only).
- Cleaned CSS (removed old nav rules).
- Unified global chart palette (`LimeDOM.palette`).

## v0.5.0 - 2025-09-06
- Added support for tables (`LimeDOM.add.table`).
- Added support for bar charts (`LimeDOM.add.chart`).
- Filepicker introduced with auto-detect for CSV/TSV/JSON and Ping-Check logs.
- Inline CSV/JSON supported via `add.chartfile`.

## v0.4.9 - 2025-09-01
- Improved `webpage()` fallback: clean hostname used if metadata fails.

## v0.4.8 - 2025-08-28
- Added `add.images()` gallery with fullscreen overlay + ←/→ navigation.
- Alt text defaults to filename if omitted.
- Navigation clamped (no wrap-around).

## v0.4.7 - 2025-08-25
- Restored rich webpage cards.
- Added `add.image()` single image overlay with Esc/backdrop close.

## v0.4.5 - 2025-08-20
- Renamed `tab.*` → `add.title` / `add.subtitle`.
- Removed duplicate `clicktocopy`.

## v0.4.4 - 2025-08-18
- Added API reference section in banner.

## v0.4.3 - 2025-08-17
- Introduced `"columns"` masonry layout mode.
