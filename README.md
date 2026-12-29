# 🌿 LimeDOM.js v0.6.8.8

![LimeDOM.js demo page in night mode](https://raw.githubusercontent.com/adomm420/LimeDOM/main/demo1.png)

Updated: 2026-12-29

> **Git maintenance:** the repository now carries only the six release files. The site pages, Docs, Demo page, `content.js`, `pages.js`, `favicon.svg` and `scoreboard.csv` stay in the development folder, and the screenshots stay in Git only, never in a ZIP.

**LimeDOM.js** is a small JavaScript framework for neat pages that fit any screen: dashboards, config boards and simple tools. It is plain JavaScript and CSS, with no dependencies.

Open the [live demo](https://limedom.eu/demo).

For chart imports, use CSV or TSV with a label and a numeric value per row. A header of `label,value` (or tab-separated equivalents) allows either column order. JSON accepts a map of labels to numbers, an array of numbers, an array of category names or an array of `{label, value}` objects. Missing and invalid numeric fields produce an error message.

### Single-track player

Open [player.html](player.html) for the radio on its own page. It shows the nav bar, the `LimeDOM.add.audio()` radio and example code for it. It needs only LimeDOM.js, LimeDOM.css and your audio file. The radio remembers Play, Pause and mute in the same tab. Refresh tries to resume if you were listening. If the browser blocks playback, click the page background or press Play.

The **∞** button opens a small stop-timer panel. Use the plus and minus controls to set hours and minutes separately, like an alarm clock. Without a timer the radio plays on without end. The countdown runs while the sound plays and stops it at 00:00:00.

The page player.html sets its track in its own script. It plays I am Abundance by adomm420, which is not in the package: serve it as music/adomm420-i-am-abundance.flac, or set `source`, `title` and `artist` in player.html to your own. Serve the file on the same site as the page, with byte-range requests on, because listeners join in the middle of the song. Visitors can download a track served this way.

### Browser checks

Open the [live demo](https://limedom.eu/demo) in a current browser. In Build a playlist, try submitting an empty name, fill in the name, preview the playlist and reset it. Repeat at phone width in light and dark themes. Use Tab and Enter to open the album, then arrow keys and Escape. Press Space on the file picker and cancel the dialog. No build tools are needed.

In Multiple files, drop two files and browse for a third. Use Tab and Enter to move one, remove another, then choose Preview files. Verify the displayed order and reset the list. No files leave the browser in this example.

🔗 https://github.com/adomm420/LimeDOM

---
## ✨ Features

- 🖼 **Cards & Layouts**
  - Masonry (`columns`) and grid modes
  - Responsive design that adapts to screen size

- 📋 **Copy to Clipboard**
  - Copy buttons with hex swatch previews
  - Visual feedback with “Copied!” status

- 🌐 **Webpage Cards**
  - Auto-fetch title + description + favicon
  - Graceful fallback if metadata fails (uses the path of the address, or the domain)

- 📝 **Notes & Quotes**
  - Simple styled blocks for text or citations

- 🖼 **Images**
  - Single image → full-bleed card with fullscreen overlay
  - Multi-image sets default to **album mode**: one preview, overlay navigation with ← / →
  - `{ grid: true }` option forces thumbnail grid layout
  - Navigation restricted inside image bounds
  - Cursor changes only on sides where navigation is possible

- 📊 **Tables & Charts**
  - Render arrays, objects, or CSV into tables
  - Bar charts with values + labels
  - Pie charts with labels outside + values inside
  - **Theme-aware charts** (Dark/Light colors via CSS vars)
  - Line charts with one or more series
  - Data tables with sorting, filtering, pages and CSV export
  - Global or custom palettes

- **Dialogs & Panels**
  - Dialogs, confirmations, toasts and tooltips
  - Tabs, accordions, progress bars and loading placeholders

- ⏳ **Countdown Timers**
  - Countdown to a target `Date` or timestamp
  - Centered card layout with tiles (days/hours/mins/secs)
  - Progress bar indicator (when `start` is provided)
  - Optional pulse effect when under 10s

- **Form attachments**
  - Use `form.add.file()` to keep files with a form. Preview, reorder and remove them before submitting.
  - See [Multiple files](#drag-and-drop-with-formaddfile) for a working example and defaults.

- 📂 **File import**
  - Drop or browse for one file to import immediately.
  - Auto-detects CSV/TSV/JSON → charts
  - Detects Ping-Check logs → average ping chart

- 🔗 **Shared data**
  - `LimeDOM.state()` holds one shared object for a page
  - `add.live()` regions rebuild when a value they read changes
  - `form.connect()` links a form and a state both ways

- 🎛️ **Navbar**
  - `LimeDOM.nav.begin({ title, left, right, showTheme })`
  - Sticky top bar with custom buttons
  - Built-in Dark/Light scheme toggle

- 🌐 **Translations**
  - `LimeDOM.language.set()` translates LimeDOM's words and the page's own
  - Plural forms, `{name}` placeholders, `number()` and `date()`
  - Optional: a page that never calls it works as before

- ⚡ **Zero dependencies**
  - Pure JS + CSS, just include the script


---

## 📦 Installation

Copy **`LimeDOM.js`** and **`LimeDOM.css`** into your project and include them in your HTML:

```html
<link rel="stylesheet" href="LimeDOM.css">
<script src="LimeDOM.js"></script>
```

> **Caution:** Keep file names exactly as supplied, including capital letters, and match them in every path in your code. On a case-sensitive server, LimeDOM.js and limedom.js are different names. A page can work locally but fail online. If scripts or styles are missing, check the browser's Network panel for a 404 and compare the requested path with the actual file name. The same rule covers your images and any file your own page loads.

---

## 🚀 Quick Start

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Dashboard</title>
  <link rel="stylesheet" href="LimeDOM.css">
  <script src="LimeDOM.js"></script>
</head>
<body>
<script>
  LimeDOM.page.title = "My Dashboard";

  // Navbar with theme toggle
  LimeDOM.nav.begin({
    title: "Demo",
    left: [{ label: "Home", onClick: () => location.reload() }],
    right: [{ label: "GitHub", onClick: () => open("https://github.com/adomm420/LimeDOM") }],
    showTheme: true
  });

  LimeDOM.begin("Colors");
    LimeDOM.add.copy("#00F593");
    LimeDOM.add.note("Original Twitch accent color");
  LimeDOM.end();

  LimeDOM.begin("Links");
    LimeDOM.add.webpage("https://htmlcolorcodes.com/");
  LimeDOM.end();

  LimeDOM.begin("Charts");
    LimeDOM.add.chart({ Apples: 5, Oranges: 3 }, { title: "Fruit" });
    LimeDOM.add.pie({ Cats: 4, Dogs: 6 }, { title: "Pets" });
  LimeDOM.end();
</script>
</body>
</html>
```

---

## 📚 API Reference

### Page & Layout
```js
LimeDOM.page.title = "My Dashboard";
LimeDOM.page.icon  = "favicon.svg";   // set <link rel="icon">

LimeDOM.layout.mode = "columns";      // "columns", "grid" or "columns:auto"
LimeDOM.layout.columns = 3;           // 1..6 columns

LimeDOM.begin("Section title");
// ... content ...
LimeDOM.end();
```

### Content

A webpage card drops its site icon when the icon fails to load. For a GitHub user or repository it reads the title and description from api.github.com, which receives the name and allows 60 requests an hour. For any other site's page it asks api.microlink.io, which receives the full address and has a daily limit. Give a `title` to show your own text without that request. Titles that were found stay in the browser for 7 days, for at most 50 addresses (`localStorage`, key `ld-previews`).

A video address becomes a player. YouTube, Vimeo, Twitch, TikTok, Facebook, Instagram, Bilibili, Dailymotion, Rumble, Odysee, Streamable, Loom, Wistia and Kick are recognised, in the shapes each site uses. A Rumble page needs its player address, and a Dailymotion page needs a player address carrying the site owner's Player ID; anything else it cannot play becomes the usual link card. Twitch needs the address of the site the page is on, so it does not play from a file on your computer.

An audio file becomes a player with `LimeDOM.add.audio()`. It has artwork, a position slider, mute, volume and a stop timer, and never starts by itself. It is dark in both themes. The stop timer starts at 00:00 hours and minutes. It counts while sound plays, and Pause holds it. Time the computer sleeps while playing counts too. At zero it pauses the player. The file plays once, and repeats while the stop timer is set. With `loop: true` it always repeats. Only one of these players sounds at a time. The options are `title`, `artist`, `label`, `loop`, `volume`, `id` (remembers the visitor's volume) and `crossOrigin`. It returns `{el, audio, play(), pause(), playing, remove()}`.

With `live: true` the player is a radio: the file repeats and every listener hears nearly the same moment, taken from their device's clock. It has the same look, with a progress bar in place of the position slider. With an `id` it also remembers in the tab whether it was playing, and goes on after a reload or asks for a click. `tab` takes the address of a page with the same radio and adds a link that opens it in a new tab. With `serverTime`, a function that returns a Promise of the server's time in milliseconds, the radio follows that clock instead and asks for it every 2 seconds while playing in a visible page. An answer that takes over 700 milliseconds is ignored, so a slow connection may leave the clock as it was.

```js
// Copy buttons
LimeDOM.add.copy(value);
LimeDOM.add.copy(label, value);

// Webpage preview cards
LimeDOM.add.webpage("urlLike");
LimeDOM.add.webpage("example.com/page", {title: "My page", description: "Shown below the title"});

// Video players
LimeDOM.add.video("https://www.youtube.com/watch?v=dW7up7yRhkU");
LimeDOM.add.video("https://vimeo.com/76979871", {title: "My film", start: 30});

// Audio player
LimeDOM.add.audio("song.mp3", {title: "My song", artist: "Me"});
LimeDOM.add.audio("song.mp3", {title: "My radio", live: true, id: "radio", volume: 0.1});

// Notes & Quotes
LimeDOM.add.note("Some text here...");
LimeDOM.add.quote("Quote text","Author");

// Images
LimeDOM.add.images("a.png");                       // single image → overlay
LimeDOM.add.images(["a.png","b.png","c.png"]);     // album default → single preview, overlay nav
LimeDOM.add.images(["a.png","b.png"], { grid:true }); // force thumbnail grid

// Tables
LimeDOM.add.table(values);

// Charts (theme-aware)
LimeDOM.add.chart(values, { title, height, max, showValues, palette });
LimeDOM.add.pie(values,   { title, height, showLabels, showValues, palette });

// Countdown
LimeDOM.add.countdown(Date.now() + 60000, { title: "One minute timer" });

// File import
LimeDOM.add.form().add.file({ label: "Data file", dragDrop: true, accept: ".csv,.tsv,.json,.txt", import: true });
```

### Forms

Open **Build a playlist** in the [live demo](https://limedom.eu/demo) to try validation, keyboard controls and a local cover preview. Enter a playlist name, add a credit and select Preview without entering the artist. Follow the error summary to the row, enter a name and preview again. No playlist or cover data is uploaded.

```js
LimeDOM.begin("Preferences");
const form = LimeDOM.add.form({
  ariaLabel: "Preferences",
  onSubmit(values, { form, formData }) {
    form.setStatus("Preview for " + values.email, "success");
    return false; // Keep the app's status message.
  }
});
form.add.input({name:"email", type:"email", label:"Email", required:true, autocomplete:"email"});
const alerts = form.add.fieldset({legend:"Alerts"});
alerts.add.switch({name:"weekly", label:"Weekly summary", checked:true});
alerts.add.select({name:"day", label:"Day", options:["Monday","Friday"], when:v=>v.weekly});
form.add.actions({submit:"Preview", reset:true});
LimeDOM.end();
```

Each form owns its fields. You can call `form.add` after `LimeDOM.end()`. At the root, a form creates one card. Inside a section, it uses that section's body.

| Builder on `form.add` | Options and return value |
| --- | --- |
| `input`, `textarea` | Native control. Use `type` for email, number, date, time, color, hidden and other native inputs. Use `list` for input suggestions and `rows` for textarea height. |
| `select`, `radioGroup` | Supply `options` as strings or objects with `label`, `value`, `disabled` and `selected`. Returns the select or the element with role radiogroup. |
| `checkbox`, `switch` | Returns a checkbox. Use `checked` for state and `value` for the native submission token. |
| `range` | Returns a slider. Set `min`, `max`, `step` and `showValue`. |
| `file` | Native file control. Use `multiple:true` and `dragDrop:true` for a drop zone, and `import:true` to read the first file at once. See [file options](#drag-and-drop-with-formaddfile). |
| `combobox` | Searchable dropdown for one choice. Takes the same options as `select`. See [searchable choice](#searchable-choice). |
| `output` | Returns a display-only output. Use `for` to link one or more control IDs. |
| `fieldset` | Returns `{el, add}`. Add children with the group's own builders. Use `legend` and `disabled`. |
| `actions` | Returns the button row. Supply `submit` and `reset` labels, or extra `buttons` with `label` and `onClick`. |

Use these builders on `form.add` inside a form. The same field builders (`input`, `textarea`, `select`, `checkbox`, `switch`, `radioGroup`, `range`, `file`, `output`) and `actions` are also available on `LimeDOM.add` for standalone fields (mounted in the current section or card). `fieldset` and `repeat` are available on `form.add` / fieldset containers. Supply a visible `label` or `ariaLabel` and optional `help`. Give each submitted field a `name`. For value edits, `onInput` and `onChange` receive the current value and control context.

- **Read** with `form.values()`. Text, typed inputs, single selects and radio choices use strings. A lone checkbox uses a boolean. Repeated text names, checkbox groups and multiple selects give arrays. A file gives a File or null and multiple files give an array. Disabled and unnamed controls and outputs are omitted.
- **Update** with `form.setValues({day:"Friday"})`. Only supplied names change. No synthetic input events fire. For file fields, `setValues()` can clear a selection but cannot populate it. Use `form.reset()` to restore `defaultValue` and `defaultChecked`, falling back to initial values.
- **Validate** with `form.validate()` or submit. Native constraints run first. A synchronous field `validate(value, values)` returns an error string or null. Errors appear on blur or submit. An invalid submit focuses the first invalid field.
- **Submit** with the button, Enter or `form.submit(submitter?)`. The callback receives `(values, {form, event, submitter, formData, signal})`. With no callback, a valid form uses native submission and keeps the clicked submit button's name/value. For a local preview, supply a callback. Submit controls lock while a returned promise is pending. Return false to suppress the default success message.
- **Track changes** with `form.isDirty()` or `form.isDirty("email")` to compare current values with their reset defaults. Use `form.isTouched("email")` to check whether a field has lost focus or been validated. Reset clears interaction state.
- **Show field errors** with `form.setErrors({email:"Choose another address"})`. Pass `{focus:false}` as the second argument to keep focus in place. Editing a field clears its server error. Use `form.setErrors({})` to clear all server errors. For repeatable names, pass an array by row index (for example `{"guests[]":[null,"Already listed"]}`); `errorSummary:true` shows clickable links to invalid fields.
- **Handle server responses** by returning `{errors:{email:"Already in use"}, message:"Please check your address"}` from `onSubmit`. After an edit or reset, LimeDOM ignores the older callback result. This does not cancel a request already sent by your application.
- **Native access** is available through `form.el` and `form.formData(submitter?)`. Use `new FormData(form.el)` or `form.formData()` for browser submission rules, including repeated entries and omitted unchecked checkboxes. `LimeDOM.add.form({action, method, enctype, target, name})` sets native form attributes. Validate submitted data on the receiving server too.

### Conditional fields and repeated entries

```js
form.add.switch({name:"deliver", label:"Send a copy"});
form.add.input({name:"recipient", type:"email", label:"Recipient", required:true,
  when: values => values.deliver});
form.add.repeat({name:"guests", label:"Guest", value:["Sam"], maxItems:4});
form.setValues({guests:["Sam","Alex"]});
```

- Use `when(values)` on a form control. The predicate sees enabled, unconditional inputs. Hidden controls keep their values, skip validation and stay out of both `values()` and native form data. Use `setValues()` or dispatch an input event after changing values in code.
- Use `form.add.repeat()` for one unique name. Choose text, email, tel, url, search, number, date, time or textarea. Give it an array in `value`, optional `minItems` (default 1, allow 0), `maxItems`, `addLabel` and `removeLabel`. The returned fieldset supports `addRow(value)`, `removeRow(i)`, `updateRow(i,value)`, `moveRow(i,j)` and `duplicateRow(i)`. A single active entry still produces an array. Use `form.formData().getAll("guests")` for native entries.
- Update the entire list by passing an array to `setValues`. Short lists are padded to the minimum. Exceeding the maximum throws a RangeError. Reset restores the original list. Use `form.focus("guests")` to focus the first available entry.

### Searchable choice

```js
form.add.combobox({name:"city", label:"City", placeholder:"Search cities", required:true,
  options:[{label:"Scotland", options:["Elgin","Inverness"]}, "London"]});
```

- Type to filter. Up and Down move through the list, Enter chooses and Escape closes it.
- It holds one value from the list. Text that matches nothing is never submitted. `values()`, `setValues()`, `setOptions()`, reset and validation work as they do for `select`.
- Submitting or validating settles a half-typed search first, as if the user had left the field, which may fire `input` and `change`. `values()` and `formData()` do not, so an autosave cannot interrupt typing. Call `form.validate()` first if a shortcut reads values directly.
- A disabled option cannot be the value. If a script disables the chosen option, the field is cleared without a `change` event.
- Every match is drawn, so keep lists to a few thousand options. A server combobox draws everything it is given, so let the server return at most about 50.
- Set `resultText: n => n + " cities"` to change the announced count. A `select` with `searchable:true` is unchanged.
- `options` may also be a function `(text, {signal}) => [...]` or a promise of an array, so the list can come from a server as the visitor types. `searchDelay` (250 ms) waits after the last key, `searchMin` (1 character) is needed to search, `known` lists labels that are already known, and `searchText` replaces the search words. Results arrive in the server's order with no second filter, so the server may match on other names or spellings. A failed search never locks the form: it shows "Could not load options. Tap the field or press the down arrow to try again.", and the down arrow, Enter, a click on the field or more typing tries again. While a search is unfinished, submitting shows "Choose an option from the list."; the choice itself has not changed. Disabling the field, hiding it or setting its value — even to the saved value again — ends an active search.

### Shared data

```js
const s = LimeDOM.state({ count: 0, city: "Elgin" });
s.get("count"); s.get();                   // one value; shallow copy of all
s.set({ count: 1 }); s.set("count", 1);   // merges
const stop = s.watch((values, changedKeys) => {});
const stop2 = s.watch("count", (value, previous) => {});
s.reset();

const region = LimeDOM.add.live(s, values => {
  LimeDOM.add.note("Count: " + values.count);
});
region.el; region.update(); region.stop();

const unlink = form.connect(s);   // or form.connect(s, ["city"])
```

- `add.live()` rebuilds only when a value it read changes; several changes at once cause one rebuild. Only the `values` argument is tracked, not `s.get()`. `values` is a read-only snapshot, so use `s.get()` in click handlers. Builders are synchronous. `begin()`/`end()` inside `live()` is an error.
- Copies are shallow: set a new array or object; editing one in place notifies nobody.
- After a rebuild a focused button or link keeps focus, matched by id, then by the same label or text in the same position. If a button's text changes ("Likes 3"), give it an id. Text fields lose focus and typed text, so keep forms outside live regions.
- `stop()` keeps the content on the page. Watchers last until stopped; do not call `s.watch()` inside a `live()` builder.
- `connect()`: when both have a value the state wins; other fields join the state. A field edited by a user gives the form's type, usually text ("7").
- Password and hidden fields stay out of the state in both directions unless the page names them, for example `form.connect(s, ["city", "token"])`. A password shown as text stays out too, and inside `repeatGroup` rows they always stay out. Outputs and files never join.
- Closing a dialog stops its live regions and form links. Its form values can still be read after closing.
- If the state holds a value the form cannot show (such as too many rows), it is reported once in the console and the form keeps working.
- `s.reset()` removes keys added later. A connected field keeps its text, and editing it adds the key again.
- Setting a connected value inside `onSubmit` clears the "Saved." message, as `setValues()` does.
- Submitting or validating delivers waiting state changes first, so fields filled in by a watcher are included.
- In a `repeatGroup`, password, hidden and file values stay with a row only when it is certain which row that is: its other values are unchanged and no other row looks the same. New, changed or identical-looking rows start with empty or default private values, so put a record id you need after an update in the state itself.
- `form.reset()` returns to the form's own defaults. Call `form.markSaved()` after `connect()` to make the connected values the reset point.
- A watcher that keeps changing its own state is stopped after 100 rounds with an error.
- Everything is optional; existing pages do not change.

### Custom components

```js
LimeDOM.component("playCount", (props, { onRemove }) => {
  let plays = props.start || 0;
  const view = LimeDOM.add.note(props.title + ": " + plays + " plays");
  const timer = setInterval(() => {
    plays += 1;
    view.textContent = props.title + ": " + plays + " plays";
  }, 1000);
  onRemove(() => clearInterval(timer));
  return { total: () => plays };
});

const song = LimeDOM.add.playCount({ title: "Night Drive", start: 3 });
song.total();                        // 3
song.update({ title: "Low Tide" });  // a new build; the old timer is cleared
```

- Names start with a letter, use letters, numbers, `_` and `$`, and must be new. `then` is refused. `LimeDOM.add[name](props)` returns `{el, update(props?), remove()}` plus the methods the build returns.
- `update(props)` replaces the props, it does not merge them; `update()` reuses the last ones. Text typed inside is lost on update; focus returns to a matching button or link.
- A first build that fails throws. A failed update is logged, leaves the component empty, and a later update can recover.
- `onRemove(fn)` runs before each rebuild, and once when the component is removed, disposed with `LimeDOM.ui.dispose()`, or its dialog closes. It does not run after a plain `el.remove()`, nor when a dialog closes around an element you made yourself and passed in as content. Use it for timers, listeners and `state.watch()`.
- After a dialog closes, `update()` does nothing; the content and `form.values()` stay readable.
- Returned methods last only as long as their build: they go at the start of `update()`, after a failed update, and on removal. `el`, `update` and `remove` stay. A component's own methods are gone in its own `onRemove`, but an outer component's `onRemove` can still call the methods of components inside it, for example to save a draft. Their `update()` does nothing at that point.
- Only an object's own enumerable properties become methods; arrays, elements and text are ignored. Returning `el`, `update` or `remove` is refused. Builders cannot be async: load data first, then call `update()`.
- Not available on `form.add`, rows or fieldsets, and `begin()`/`end()` cannot be used inside. Style with `.ld-component[data-component="name"]`.

### Pages without reloading

```js
LimeDOM.router({
  "/": () => LimeDOM.router.go("/tracks", { replace: true }),
  "/tracks": () => {
    LimeDOM.begin("Tracks");
    LimeDOM.add.link("Aurora — Borderland", LimeDOM.router.link("/tracks/:id", { params: { id: 1 } }));
    LimeDOM.add.link("Vesper — Night Swim", LimeDOM.router.link("/tracks/:id", { params: { id: 2 } }));
    LimeDOM.end();
  },
  "/tracks/:id": ({ params, query, onRemove }) => {
    const names = { 1: "Aurora — Borderland", 2: "Vesper — Night Swim" };
    LimeDOM.begin(names[params.id] || "Track " + params.id);
    LimeDOM.add.note(names[params.id]
      ? "Track " + params.id + " of 2." + (query.sort ? " Sorted by " + query.sort + "." : "")
      : "There is no track " + params.id + " on this list.");
    LimeDOM.add.link("Back to the list", LimeDOM.router.link("/tracks"));
    LimeDOM.end();
    onRemove(() => console.log("Left /tracks/" + params.id + "."));
  },
  "*": ({ path }) => {
    LimeDOM.begin("Page not found");
    LimeDOM.add.note("Nothing lives at " + path + ".");
    LimeDOM.end();
  }
}, { title: route => route.path === "/tracks" ? "Tracks" : route.params.id ? "A track" : "Page not found" });
```

```js
/* Nav items accept href. */
LimeDOM.nav.begin({ left: [
  { label: "Tracks", href: LimeDOM.router.link("/tracks") }
] });

/* go() fills :names and the query string. */
LimeDOM.router.go("/tracks/:id", { params: { id: 7 }, query: { sort: "plays" } });

/* go() with replace swaps the current history entry, so Back goes to the
   page before the one you left. */
LimeDOM.router.go("/tracks", { replace: true });

/* title(route) returns the tab title: "Tracks" on /tracks, "A track" on
   /tracks/7, "Page not found" anywhere else. */
```

- `LimeDOM.router.go(path, {params, query, replace})` moves the visitor, `LimeDOM.router.link(path, {params, query})` returns an address such as `#/tracks/42`, `LimeDOM.router.path` is the current page or null, and `LimeDOM.router.stop()` ends the router. A second router on the same page is refused.
- Addresses look like `#/tracks/42?sort=plays` and work on any static host. Only addresses starting with `#/` belong to the router; `#main` and `guide.html#shared-data` stay ordinary links and keep the current page.
- The page sits below content added before `router()`. Page-level content added after it belongs to the current page and goes with it. One router per site page.
- Fixed words win over `:names` in any order. A final slash is ignored, capitals matter, the first value of a repeated query name wins, and `*` only works alone. Without `*` a "Page not found" card appears.
- `params` and `query` are always decoded text and come from the visitor, so check them; the server decides what someone may see. A page change is not access control.
- Views build without waiting. A failing one shows a short card, logs the error, and is tried again next visit.
- Leaving a page cleans up everything in it and closes open dialogs and the image viewer. Toasts stay. `onRemove(fn)` runs on leaving, and a cleanup or `title()` may call `go()` or `stop()`. What you put in a page, or build inside a dialog, ends with that page. Everything else stays until you dispose it, including your own element that a dialog only shows.
- Browser tab title: "Heading - Site title", unless `title()` or the page sets one. `LimeDOM.page.title` inside a page also changes the visible header for later pages.
- Focus goes to the page's first heading, unless the page set it. First load moves nothing. New pages start at the top. If the page would begin below the screen, it scrolls to the page's start. Back and Forward restore scrolling.
- `go()` to the current address does nothing. During a build it replaces the entry, so Back is not trapped; after 10 redirects in a row a short error appears. Inside a live region, dialog or component builder it waits for the build, and the last call wins.
- There is no unsaved-changes warning, because Back cannot be stopped reliably. Use `form.connect(state)` to keep a draft. `history.state` gets one extra `ldPage` entry, so keep your own state a plain object.
- `LimeDOM.add.link(label, address, {newTab})` makes a plain link; the label is text. An unsafe or missing address shows plain text and a console warning. It opens in the same tab unless `newTab`, which gives no hint by itself, so say it in the label. The word `link` cannot be used as a component name. The current page's link gets `aria-current="page"`, and an `add.link` to the current page has a thicker underline. In the nav, the nearest parent page is marked with `aria-current="true"`; `/` is never a parent. Nav items accept `href`, alone or with `onClick`; `onClick` does not run for clicks that open a new tab or window. `document.querySelector()` finds the page's own content while it is being built, also on first load, unless the script is in `<head>` without `defer`. `stop()` removes the marking.
- Link card icons that failed are retried when the browser is back online.

### Validation before submission

Keep `validate` synchronous. Use `await form.validateAsync()` for both stages without submitting or moving focus. Submit runs both stages and focuses the first error. Form-wide rules return an object mapping names to messages. Field rules return a message, false for a generic error, or null for success.

```js
// Pass an application function that checks availability and accepts an AbortSignal.
function makeSignup(isAvailable, save) {
  const signup = LimeDOM.add.form({
    validate: v => v.alias === "admin" ? {alias:"Choose another name."} : {},
    onSubmit: save
  });
  signup.add.input({name:"alias", label:"Public name", required:true,
    async validateAsync(value, values, {signal}) {
      return await isAvailable(value, {signal}) ? null : "Name already taken.";
    }
  });
  signup.add.actions({submit:"Join", reset:true});
  return signup;
}
```

Use a form-wide `validateAsync(values, {signal})` for a second check across fields. Async rules run together once local checks pass. Pass the signal to your request to support cancellation. A change or reset invalidates pending checks. A rejected check blocks submission and shows `validationErrorMessage` or the default retry message. A valid native form without an app callback resumes submission after the checks pass.


### Forms: grouped controls and dynamic state

```js
const order = LimeDOM.add.form({errorSummary:true, validateOn:"blur"});
const row = order.add.row({columns:2});
row.add.input({name:"title", label:"Title", maxLength:60, counter:true, clearable:true});
row.add.select({name:"instrument", label:"Instrument", searchable:true,
  options:[{label:"Strings",options:["Guitar","Bass"]},"Piano"]});
order.add.checkboxGroup({name:"styles",label:"Styles",options:["Pop","Folk","Rock"],
  minSelected:1,maxSelected:2});
order.add.switch({name:"delivery",label:"Send a copy"});
const details = order.add.fieldset({legend:"Delivery",when:v=>v.delivery});
details.add.input({name:"email",label:"Email",type:"email",required:true});
order.add.tags({name:"keywords",label:"Keywords",maxItems:5});
order.add.file({name:"art",label:"Cover",accept:"image/*",fileTypes:"image/*",
  maxFileSize:5242880,preview:true});
```

- Checkbox groups return string arrays even with one choice. Use `value` and `defaultValue` arrays. Individual checkboxes support `indeterminate`.
- Select options can contain labeled groups. `setOptions(name,options)` replaces choices in place and keeps a valid selection. A required disabled choice fails validation. The optional search field filters visible options without changing the selection.
- Fields support predicates `requiredWhen`, `disabledWhen`, `readOnlyWhen` (for native read-only controls). Fieldsets and repeats accept `when` and `disabledWhen`. Base predicates on independent inputs, not other conditional fields.
- Use `getField(name)`, `show(name)`, `hide(name)`, `enable(name)`, `disable(name)`, `validateField(name)` (synchronous), `resetField(name)`, `setError(name,message)`, `clearErrors(name?)`. Use `setError(null,message)` for a form status. Manual visibility and disabled overrides persist until changed.
- `const stop = order.watch((values,name,form)=>{})` observes changes; call `stop()` to unsubscribe. The form option `onChange` accepts the same callback. Bulk edits may omit the name. Avoid writing the same values back in a watcher.
- `markSaved()` adopts current values as reset defaults. File selections can be compared but cannot be restored by reset. Form inputs accept `prefix`, `suffix`, `button:{label,onClick(button,control)}`, `clearable`, `counter` and password `reveal`. Use `add.tags()` to enter editable strings with Enter.

### Removing fields and retiring forms

Use `form.hide("email")` for a temporary change that retains the value. Use
`form.removeField("email")` to discard all controls with that name, including
their errors and reset defaults. It returns true on removal, false for an
unknown name. You can reuse the name immediately. For repeats, pass the list
name to remove the entire list, or use its row controller to remove one row.
An indexed child name does not remove part of a structured row.

```js
const editor = LimeDOM.add.form();
editor.add.input({name:"note", label:"Note"});
editor.removeField("note"); // removes the control, not just its value
editor.destroy();           // call when leaving the view
```

`destroy()` aborts pending checks and signals the submission callback, clears
watchers and previews, and removes the form and its empty standalone card.
Shared sections and sibling forms stay mounted. It returns true once and false
on subsequent calls. Discard the old API and controls; build a new form to
start over. Aborting a callback cannot undo an already completed request.

### Structured rows

```js
const credits = order.add.repeatGroup({
  name:"credits", label:"Credit", minItems:0, maxItems:8,
  build(row) {
    row.add.input({name:"artist",label:"Artist",required:true});
    row.add.select({name:"role",label:"Role",options:["Vocals","Keys"]});
  }
});
credits.add({artist:"Ada",role:"Keys"});
order.add.actions({submit:"Save",reset:true});
```

Use a unique name for each field in a row. The returned controller exposes `el`, `add(data)`, `update(i,patch)`, `remove(i)`, `move(i,j)` and `duplicate(i)`. Indices start at zero. `order.values().credits` is an array of records. Native names use `credits[0][artist]`; use these names for field errors. Moves preserve file controls, but duplication and list replacement do not copy files. Use `setValues({credits:[]})` to replace the list when the minimum is zero.

### Drag and drop with form.add.file()

```js
const files = LimeDOM.add.form({onSubmit(values, {formData}) {
  console.log(values.attachments, formData.getAll("attachments"));
  return false;
}});
files.add.file({
  name:"attachments", label:"Attachments", multiple:true, dragDrop:true,
  dropTitle:"Drop files here", dropHint:"Or click to browse",
  append:true, duplicates:false, preview:true, sortable:true,
  maxFiles:8, maxFileSize:5242880, maxTotalSize:20971520
});
files.add.actions({submit:"Preview",reset:true});
```

- The return value remains the native input. Use click, Enter or Space to browse.
  Without multiple, a drop takes only the first file. A new batch replaces the
  selection unless append is true. Empty drops do nothing.
- duplicates defaults to true. Set it to false to keep the first file with
  the same name, byte size and lastModified timestamp. This is not a content
  comparison. sortable adds Move up and Move down buttons for multiple files.
  preview shows names, supported image thumbnails and removal buttons.
- accept filters the browser picker; use fileTypes to validate both paths.
  Invalid selections remain available for correction and block submission.
  Use resetField("attachments") or setValues({attachments:null}) to clear.
- The enhanced field uses DataTransfer. Browsers without its constructor
  retain the native picker. No automatic upload. Give the field
  `import:true` to read the first file at once.

### Validation, files and submission

- Use `validateOn` on a field or form: `input`, `change`, `blur` or `submit`. Omit it to validate on blur and recheck touched fields. Set `debounce` in milliseconds to schedule asynchronous form checks after edits.
- Use `match:"password"`, optional `matchMessage`, or native validity messages such as `messages:{valueMissing:"Enter a name"}`.
- File controls accept `maxFiles` for the count, plus `maxFileSize` and `maxTotalSize` in bytes, plus `fileTypes` as comma-separated extensions, MIME names or wildcards. `preview:true` shows names, removal buttons and supported raster images. These are client checks only. Validate files on the server.
- `await form.submit(button)` returns the callback result when completed. Check `isSubmitting()` or `isValidating()`. Use `cancelSubmit()` to stop waiting and abort the `signal` passed to the callback. Forward that signal to fetch. Cancellation cannot undo work already accepted by a server.

### Handling a rejected submission

Browser checks help people correct mistakes. They cannot authorise a save. Your server must validate the submitted fields, check record permissions and derive protected values independently. The public package does not include a backend.

For an application that defines a repeat group named `credits`, this example targets the first row's artist field. Use the order of the submitted rows, not a record ID. For a plain repeat named `artists`, an array can target just the second row:

```js
form.setErrors({
  "credits[0][artist]": "Enter a name or remove this credit.",
  artists: [null, "Check the second artist."]
});
```

An asynchronous `onSubmit` can return `{errors, message}` instead. Keep the error keys aligned with the submitted snapshot. For a general failure, show a form status and return `false` to prevent a success message. Only treat a save as complete after your server confirms it.

### Loading data

```js
const tracks = LimeDOM.add.load("/api/tracks",
  rows => { LimeDOM.add.dataTable(rows); },
  { label: "tracks" });
tracks.reload();
```

- `add.load(source, build, opts)` covers loading, empty, error and Retry in one wrapper, for cards, tables and charts alike: `label` completes the default words ("Loading tracks", "Could not load tracks."), `empty` or `isEmpty` covers `null`, `""` and `[]` ("Nothing to show yet."), `error` is text or `err => text` ("Could not load this." plus a Retry button), and `text` replaces the built-in words. `update(data)` runs instead of a rebuild while content is showing, so `rows => table.setData(rows)` keeps a table's page and sorting.
- `source` is a URL (read as JSON, 30-second limit, Retry and `reload()` ask with `no-cache`) or a function `({signal}) => data` or a promise, which covers text, POST and several requests at once. `reload()` asks the same question again; nothing retries by itself. While content is showing, a reload keeps it visible and marks the region `aria-busy`; a failed reload keeps the old content below the error line, and after a 401 or 403 the old content is disposed. Each request has its own signal, aborted by `reload()`, `remove()`, `ui.dispose`, leaving a router view or a live rebuild; late answers from an older request are never shown. If an answer arrives while a region that was on the page has been detached, it is discarded and the `error` callback runs with the actual failure, or an `AbortError` when the answer itself was fine; when the region is reattached it offers Retry, not an automatic request. Disposal is different: `remove()` and `ui.dispose` stop the request and end `reload()` and Retry.
- `LimeDOM.data.fetch(url, {as, timeout, signal, ...fetchOptions})` is the browser's fetch with `as` ("json", the default, or "text") and a `timeout` in milliseconds. It resolves with the data itself, and every failure rejects: `HttpError` carries `status` and `data` ("The server answered 404."), plus messages for unreadable JSON, an unreachable server, a timeout and cancellation; if cancellation and the timeout both happen, the one that came first is reported. `error.data` is for code; it is never shown automatically.
- The demos run on simulated data, so the package needs no server: any function works as a source, including one over a local list with a timer for the delay.

### Uploads with progress

```js
const send = LimeDOM.add.form({
  async onSubmit(values, {formData, signal, progress}) {
    const res = await LimeDOM.upload("/your-endpoint", {data:formData, signal, onProgress:progress});
    if (!res.ok) throw new Error("Upload failed. Try again.");
  }
});
send.add.file({name:"photos", label:"Photos", multiple:true, dragDrop:true, preview:true});
send.add.actions({submit:"Upload", buttons:[{label:"Cancel", onClick:() => send.cancelSubmit()}]});
```

- `progress(fraction, label?)` accepts 0 to 1, or `null` when the amount is unknown. Use it with any transport. The bar is removed when the submission ends. Set the form option `progressLabel` to change its default text.
- `LimeDOM.upload(url, options)` accepts `data`, `method`, `headers`, `signal`, `onProgress`, `timeout` (milliseconds) and `withCredentials`. It resolves with `{ok, status, data}`; JSON responses are parsed. HTTP errors resolve with `ok:false`. Cancellation, timeouts and network failures reject.
- Progress counts bytes sent, not work finished on the server. The package includes no server.

### Dialogs, toasts and tooltips

```js
const dialog = LimeDOM.ui.dialog({
  title:"Track details",
  content() { LimeDOM.add.note("Use any LimeDOM.add call here."); },
  actions:[{label:"Close"}, {label:"Keep", value:"keep", primary:true}]
});
const choice = await dialog.result;             // "keep", or undefined when dismissed

const ok = await LimeDOM.ui.confirm("Delete this playlist?", {confirm:"Delete", danger:true});
LimeDOM.ui.toast("Deleted", {action:{label:"Undo", onClick:restore}});
const tip = LimeDOM.ui.tooltip(button, "Short hint"); // tip.set(text), tip.destroy()
```

- `content` is text, an element or a synchronous function. Text is never read as HTML. Focus moves into the dialog and returns when it closes.
- An action closes the dialog with its `value` unless `onClick` returns (or resolves to) `false`. `dismissible:false` disables Escape and outside clicks. `onClose(value)` runs after closing.
- Toast kinds are `info`, `success` and `error`. They close after 5 seconds and pause while hovered or focused. Errors and toasts with an action stay until dismissed. Set `duration` in milliseconds, or 0 to keep one open.

### Tabs, accordions and loading states

```js
const tabs = LimeDOM.add.tabs([
  {label:"Chart", content() { LimeDOM.add.chart({A:3, B:5}); }},
  {label:"Notes", content:"Plain text"}
], {label:"Report", onChange:index => console.log(index)});
tabs.select(1);

LimeDOM.add.accordion([{title:"Details", content:"Text", open:true}], {single:true});
const bar = LimeDOM.add.progress({label:"Import", value:0});   // bar.set(0.5), bar.remove()
const wait = LimeDOM.add.placeholder({lines:3});               // wait.replace(content), wait.remove()
```

Tabs are built when first opened, so a field in an unopened tab does not exist yet. Accordion content is built immediately.

### Data tables, line charts and CSV

Plain tables keep words and numbers whole and scroll sideways when too wide.

```js
const table = LimeDOM.add.dataTable(rows, {
  caption:"Tracks", sortable:true, filter:true, pageSize:10, stack:true, exportName:"tracks.csv",
  sort:{key:"plays", descending:true},
  columns:[{key:"title", label:"Title"}, {key:"plays", label:"Plays", align:"right", format:v => v + " plays"}]
});
table.setData(newRows);

LimeDOM.add.line({labels:["Mon","Tue"], series:{Radio:[4,7], Library:[3,null]}}, {title:"Plays"});
const rowsFromFile = LimeDOM.data.parseCSV(text);
```

- The returned controller has `el`, `rows` (the filtered, sorted rows), `page`, `sort(key, descending)`, `filter(text)`, `setData(rows)`, `toCSV()` and `exportCSV(name?)`. Omit `columns` to use every key. A column accepts `format(value,row)`, `compare(a,b)`, `align` and `sortable:false`.
- Sorting uses the original values and keeps blanks last. Filtering searches the displayed text. Your array is not changed.
- Wide tables scroll sideways. `stack:true` shows each row as a labelled list when the card is narrow.
- Export CSV puts an apostrophe before text that a spreadsheet could run as a formula. `LimeDOM.data.toCSV(rows, {escapeFormulas:true})` does the same; it is off by default there. `LimeDOM.data.download(name, text, type?)` saves a file.
- `null` leaves a gap in a line. Charts expose their values as a text label; set `ariaLabel` to replace it.

### Translations

```js
LimeDOM.language.set("lt", {
  "ld.form.submit": "Siųsti",
  "ld.table.rows": { one: "{count} eilutė", few: "{count} eilutės", other: "{count} eilučių" },
  "shop.greeting": "Labas, {name}"
}, { fallback: { "shop.greeting": "Hello, {name}" } });

LimeDOM.add.note(LimeDOM.language.text("shop.greeting", { name: "Ona" }));
LimeDOM.language.number(1234.5, { style: "currency", currency: "EUR" });
LimeDOM.language.date(new Date(), { dateStyle: "medium" });
LimeDOM.language.locale;    // "lt", or "" when none is set
LimeDOM.language.defaults;  // every built-in key with its English text
LimeDOM.language.reset();   // back to the built-in English
```

- Optional: a page that never calls `set()` keeps every word, number, date and sort order as before.
- Call `set()` before building the page, including the navbar. A control keeps the language it was built with, so a page never mixes two. To switch, build again or reload.
- Which text wins: the option given to one control (`submit`, `text`, `searchText`, `messages`...), then the dictionary, then `fallback`, then the built-in English. A missing own key shows the key itself and warns once in the console.
- Built-in keys start with `ld.`. Own keys can be anything else, so later versions cannot collide with them. An unknown `ld.` key warns, to catch typing mistakes.
- A message is plain text, or plural forms `{ one, few, many, other... }` chosen by `count`; `other` is required, and fallback texts use English plural rules. `{name}` is replaced by a value of the given object, once, and a value is never read as a pattern. A placeholder without a value stays visible. Results are text only: HTML in a message is shown as text.
- With a language set, numbers and dates in messages, percentages, dates in data tables and data table sorting follow it. A data table sorts in the language it was built with. An unsupported but valid language uses English rules, not the visitor's. Before `set()`, `number()` and `date()` follow the browser, as data tables do now. A date-only string such as `"2026-03-04"` means that day in the visitor's own time zone.
- Numbers in table cells and charts are not reformatted. Give a column `format: v => LimeDOM.language.number(v)`. Data tables built from plain values keep the column names `Value` and `Col 1`, because those are data keys you can sort by; simple tables (`add.table`) translate them.
- Field checks by the browser (required, email, minimum...) keep the browser's own words unless the dictionary has the `ld.valid.*` key. These have no built-in English text, so `defaults` lists them as null.
- In a validation message `{step}` is the number as written, in days for a date input, so a date input with `step 7` says 7.
- `set()` also sets `<html lang>`, so screen readers use the right voice; `reset()` puts the earlier value back. Text direction is not changed.
- `text()`, `number()` and `date()` use the language set at the moment they are called. `form.add.actions()` does too. Toasts, dialogs and the image viewer use the language current when they open; everything else keeps the language it was built with. A click or submit handler that calls `text()` after `reset()` gets the key back, plus one console warning.
- `set()`, build, then `reset()` scopes a translated card to one example. A real page calls `set()` once, before building anything, including the navbar. `reset()` clears the active language; it does not go back to an earlier `set()`.
- Wrong input (a language tag, a message type, a plural name, a missing `other`) throws before anything changes.
- Errors for developers and console messages stay in English. Errors from `data.fetch()` and `upload()` can reach visitors, so their `message` is translated; `name`, `status` and `data` never are.
- Not included: language detection, a language picker, ready-made translations and right-to-left layout. Load a dictionary from the server with `LimeDOM.data.fetch("lt.json")`.
- Dictionaries decide what visitors read, so load them from a source the page trusts.

### Cleaning up

```js
const dialog = LimeDOM.ui.dialog({title:"Report", content});
await dialog.result;
LimeDOM.ui.dispose(dialog.el);

const stop = LimeDOM.theme.onChange(theme => console.log(theme));
stop();
```

- Charts and countdowns stop by themselves once they are removed from the page. `LimeDOM.ui.dispose(element)` cleans up a whole section straight away. Do not reuse the element afterwards.
- A file field's `import` `onFile(file, url)` callback owns the URL it receives. Call `URL.revokeObjectURL(url)` when you have finished with it.

### Navbar
```js
LimeDOM.nav.begin({
  title: "Demo",
  left: [{ label: "Reload", onClick: () => location.reload() }],
  right: [{ label: "GitHub", onClick: () => open("https://github.com/adomm420/LimeDOM") }],
  showTheme: true // adds Dark/Light toggle
});
```

For an icon button, pass an element and a name for screen readers: `{ icon: myIconElement, aria: "Open settings", onClick: openSettings }`. Add `label` to show text beside the icon. Button text is never read as HTML.

The navbar sticks to the top of the window, so in-page anchors and focused controls stop just below the menu. Sticking needs `:has()` support in the browser, and a site rule that sets a fixed height on the body can stop it, because a sticky navbar cannot leave the body: the body only has to be as long as the page.

Nav items also take `href`, alone or with `onClick`. A `#/` address joins the router's pages; while on `/tracks/7`, the nearest parent page (`/tracks`) is marked with `aria-current="true"` in the nav, and `onClick` does not run for clicks that open a new tab or window.

```js
LimeDOM.nav.begin({ left: [
  { label: "Tracks", href: LimeDOM.router.link("/tracks") },
  { label: "Reload", onClick: () => location.reload() }
] });
```

---

## 📜 Changelog (Condensed)

## v0.6.8.8 - 2026-12-29
- `LimeDOM.add.audio()` takes an optional `serverTime` function that returns a Promise of the server's time in milliseconds. The radio (`live: true`) then follows the server's clock, so listeners hear nearly the same moment in the track even when their own clock is wrong. Without it nothing changes.
- While the radio plays on a visible page it asks every 2 seconds, one request at a time, and stops asking when paused, hidden or removed. A failed or malformed answer, or one that takes longer than 700 ms, is ignored, so a connection that is always slower stays on the device clock.

## v0.6.8.7 - 2026-12-28
- Internal clean-up: one helper now does the work that was written out eleven times, the two chart builders became one, and the theme button lost dead branches.
- Site code shares its repeated search, stylesheet, link-click and changelog-table routines.
- Stylesheet no longer restates declarations it already sets or keeps selectors for classes nothing creates.

## v0.6.8.6 - 2026-12-28
- Columns of cards line up in Safari.
- Safari carried the gap below the last card into the next column, so a column could start 12 px lower than the one before it. Cards placed directly in a column now keep their own gap, so those columns start at the same height.
- A section of columns now has one gap after it in every browser. Some browsers used to leave no gap and others left one.

## v0.6.8.5 - 2026-12-28
- Link cards use one line height for the title, description and address, so letters are no longer cut off.
- `LimeDOM.nav.begin()` works when the page starts with a form, whatever its fields are called.
- With `columns:auto`, a page that opens at a card, is reloaded or is reached with Back stays on that card.
- `columns:auto` also works in the pages of `LimeDOM.router()`, and in a part of the page that is shown later.

## v0.6.8.4 - 2026-12-27
- The skip link is the first Tab stop, before the navbar.
- Link card titles and descriptions show the whole of letters such as g and y.

## v0.6.8.3 - 2026-12-27
- A player made inside a dialog stops and is cleaned up when the dialog closes. The option `tab` takes page addresses only.
- A failed dialog, region, form or component build is cleaned up, and a radio that is not on the page no longer starts by itself.
- `player.html` now shows the `LimeDOM.add.audio()` radio and its code. `player.js`, `player.css` and `PLAYER.md` are no longer in the package.

## v0.6.8.2 - 2026-12-27
- The ordinary `LimeDOM.add.audio()` player repeats while the stop timer is set. Without a timer it plays once.

## v0.6.8.1 - 2026-12-27
- Every `LimeDOM.add.audio()` player has the stop timer, which starts at 00:00, and the same dark look with artwork.

## v0.6.8.0 - 2026-12-27
- `LimeDOM.add.audio()` has a radio mode: `live: true`, with a stop timer and the option `tab`.

## v0.6.7.0 - 2026-12-27
- Added `LimeDOM.add.audio(address, options)`, a player for one audio file. `audio` is an `add` name now, so a component of your own cannot use it.

## v0.6.6.0 - 2026-12-27
- Added `LimeDOM.add.video(url)`, which turns a video address into a player.

## v0.6.5.11 - 2026-12-26
- Performance: charts, link previews, the combobox, tooltips, the countdown, select option groups and the image viewer do their work with far fewer steps, and nothing in the API changed. The preview service is asked at most two requests at a time, so titles of many new cards arrive a little later. After a service reports its limit, the block now ends by itself, at most 24 hours or one hour when it gives no time, without a reload.

## v0.6.5.10 - 2026-12-25
- Every version title in the Log, the changelog and the README is written the same way.

## v0.6.5.9 - 2026-12-25
- Home, About and Log no longer load the function reference, which only Docs shows. A search in the Log also finds guides by their title.

## v0.6.5.8 - 2026-12-25
- Link cards show the path of their address, such as "adomm420/Ping-Monitor", when no title can be looked up. New `add.webpage(url, {title, description})` shows your own text without a lookup. GitHub users and repositories are read from GitHub's public API. Titles that were found are kept in the browser for 7 days.

## v0.6.5.7 - 2026-12-25
- Docs and Log: every card is one column wide. On wide screens a function shows its search, description and demo side by side.

## v0.6.5.6 - 2026-12-25
- The Docs page no longer shows the radio player. Home, About, Demo and Log keep it.

## v0.6.5.5 - 2026-12-25
- Docs index: the search is one column wide, first in the left column, with the function groups beside and under it. The field stays in place when a search finds nothing.

## v0.6.5.4 - 2026-12-25
- File import fixes: while a file is still being read, a newer file wins and the older result and its error note are dropped — also when the newer file is refused for its size. `onFile` still runs for each file that passes the field's checks. Inside a dialog, results and error notes appear after the form and go when the dialog closes. Over 10,000 chart values from an import show a note with the count instead of a chart; direct `add.chart` and `add.chartfile` keep drawing, and bar charts no longer fail on very long lists. Table mode shows "Empty file" for an empty file and "No data rows" for a header-only CSV.
- Docs index: category links, then the search box, then the list; a group link clears the search and Back returns to it.

## v0.6.5.3 - 2026-12-25
- Docs: every public function has its own container — signature, parameters, return values, errors and its own changelog — followed by its demo in the card directly below. The Docs index starts with a row of group links, and the search card counts functions and properties separately. Guides keep their walkthroughs and link to the containers instead of repeating option tables. The Common field options, Field builders and Cheat Sheet guides are folded into the containers after a fact check; the old Common field options address opens the `form.add.input` container.
- Docs search opens whole guides without hiding table rows inside them. In the Log, the My links and Image album demos wait behind their Show demo button. The Demo page's router example gained a "Go to Vesper" button that calls `LimeDOM.router.go()` to open the second track.

## v0.6.5.2 - 2026-12-25
- Breaking: `LimeDOM.add.filepicker()` is removed; its work moved into the file field. Old `add.filepicker({title, hint, accept, mode})` becomes `add.form().add.file({label, dragDrop:true, dropTitle, dropHint, accept, import:{mode}})`; `onfile` becomes `import:{onFile}`, `title2` becomes `import:{title}`, `limit` becomes `import:{limit}`.
- New `import` option on `form.add.file`: reads the first dropped or chosen file at once (chart, table, raw text or ping averages), the file stays selected, nothing is uploaded. `LimeDOM.add.file` (plain native input), `LimeDOM.upload`, `add.chartfile` and `add.chartfilePingLog` are unchanged.

## v0.6.5.1 - 2026-12-25
- Release builds now report raw, gzip and Brotli sizes of each exported file automatically — a private build-time report, not a browser tool, with no API and no published numbers.

## v0.6.5.0 - 2026-12-25
- The public `LimeDOM.js` is minified automatically when the package is built; the readable source is kept privately and is not part of the package. No build step for pages that use LimeDOM; API, examples, CSS and player unchanged.

## v0.6.4.1 - 2026-12-24
- Landscape: landscape windows at least 521px wide and at most 480px tall (a phone held sideways, or a desktop window that short) get a slimmer navbar and page header — the bar drops from 53px to about 39px and content starts about 80px higher. Other sizes are unchanged. CSS only.

## v0.6.4.0 - 2026-12-23
- Translations: `LimeDOM.language.set()`, `text()`, `number()`, `date()`, `defaults`, `reset()`. Optional and opt-in; controls keep the language they were built with; `set()` also sets `<html lang>`.
- Topic search: clearing or escaping a search now restores every hidden table row on plain cards. Search results show up to three live demos; when the search changes, waiting demos take any free places and the rest keep their Show demo button.
- Docs, Log, Demo and Home: Show demo becomes a named green button that keeps keyboard focus on its result; gaps between search-result blocks follow the page gap.

## v0.6.3.0 - 2026-12-23
- Added `LimeDOM.add.load(source, build, opts)`, one wrapper for loading, empty and error states with Retry, and `LimeDOM.data.fetch(url, {as, timeout, signal})`, which rejects every failure with a clear message.
- A combobox can search a server: `options` may be a function `(text, {signal})`. A failed search can be tried again and never locks the form.
- The navbar sticks to the top of the window. Docs and Log searches group each topic into one card with its rules, example and live result.
- `load` is an `add` name now, so a component of your own cannot use it.

## v0.6.2.0 - 2026-12-23
- Added `LimeDOM.router(routes, {title})`: pages without reloading, with addresses such as `#/tracks/42?sort=plays` that work on any static host.
- Leaving a page cleans up everything in it. Focus, the browser tab title and Back and Forward scrolling are handled.
- Added `LimeDOM.add.link(label, address, {newTab})`, and nav items accept `href`. The word `link` cannot be used as a component name.

## v0.6.1.0 - 2026-12-23
- Added `LimeDOM.component(name, build)` and `LimeDOM.add[name](props)` for reusable pieces with `{el, update, remove}` and builder-defined methods.
- Plain tables keep words and numbers whole and scroll sideways when too wide; link cards drop a site icon that fails to load; `LimeDOM.ui.dispose()` logs a failing cleanup and continues.

## v0.6.0.0 - 2026-12-23
- Added `LimeDOM.state()`, `add.live()` regions and `form.connect()` for shared data across a page.
- Added a search box to docs and log. The text lives in one file, content.js, and the page templates in pages.js, so the package now has 18 files.
- Shared data is optional; existing pages work as before.
- Fixed two lines of code showing as text at the bottom of the About page.

## v0.5.9.0 - 2026-12-23
- Added `form.add.combobox()`, a searchable dropdown, and `LimeDOM.ui.dispose(element)`.
- Navbar buttons take `icon` (an element) instead of the undocumented `html` option.
- Fixed charts and countdowns that kept running after removal, and selects that stayed disabled after `form.enable()`.

## v0.5.8.0 - 2026-12-23
- Added upload progress, dialogs, confirmations, toasts, tooltips, tabs, accordions, progress bars, placeholders, data tables, line charts and CSV helpers.
- Fixed negative bar chart values and hidden charts that kept redrawing.
- Security: `add.webpage()` no longer links to `javascript:` or other unsafe addresses. See CHANGELOG.md.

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
- Added local checks for blank credits, trimmed preview names and examples of row-specific errors. No public API change or bundled server.

## v0.5.4.0 - 2026-12-22
- Added dynamic form controls, file validation, structured rows and a richer playlist example. See CHANGELOG.md for the consolidated roadmap.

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
- Images: Album mode default (single preview → overlay). Use `{ grid: true }` for thumbnails.
- Charts: Theme-aware via CSS vars (`--chart-bg`, `--chart-axis`, `--chart-text`), auto blend dark/light.
- Synced files: LimeDOM.js, LimeDOM.css, demo.html.

## v0.5.3.9 - 2025-09-10 (Stable)
- Improved Light Scheme palette (softer backgrounds, better text contrast).
- Theme-aware charts (`drawBarChart`, `drawPieChart` use `--chart-*` CSS vars).
- Scheme toggle button fixed with `.btn-invert` theme-appropriate base and soft hover states.
- Navbar hover + theme switch visuals tuned.

## v0.5.3.8 - 2025-09-09 (Stable)
- Introduced `LimeDOM.nav.begin()` navbar.
- Added Dark/Light scheme toggle.
- Extended Light Scheme palette.
- Charts partially updated but background remained dark.

## v0.5.2.7 - 2025-09-09
- Added theme-aware chart rendering via `chartColors()`.
- Charts redraw on theme toggle.
- Bug: CSS vars missing, charts still dark.

## v0.5.2.6 - 2025-09-09
- Fixed Light Scheme palette (copy buttons, notes, tables readable).
- Explicit background/text for all components.
- Added navbar CSS section, `.btn` styling.
- First scheme toggle hover rules.

## v0.5.2.5 - 2025-09-09 (Stable base at the time)
- Reset baseline with Light/Dark palettes and working demo.

## v0.5.2.1 - 2025-09-09 (Stable)
- Build numbering introduced as regression tracker.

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

---

## 👤 Author

Mantas Adomavičius a.k.a adomm420
