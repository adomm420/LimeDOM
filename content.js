window.LIMEDOM_CONTENT = {
 "docs": [
  {
   "id": "api-overview",
   "title": "API Overview",
   "tags": [
    "api",
    "api-overview",
    "intro",
    "overview",
    "start"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "Tiny, dependency-free helpers for building dashboards and UI boards."
    },
    {
     "type": "note",
     "text": "Album-by-default images, theme-aware charts, and a simple navbar."
    }
   ]
  },
  {
   "id": "file-names",
   "title": "File names and capital letters",
   "tags": [
    "file",
    "files",
    "name",
    "names",
    "capital",
    "letters",
    "case",
    "uppercase",
    "lowercase",
    "rename",
    "404",
    "not-found",
    "not-loading",
    "linux",
    "server",
    "missing",
    "styles",
    "windows",
    "macs"
   ],
   "blocks": [
    {
     "type": "caution",
     "text": "filenameCaution"
    },
    {
     "type": "note",
     "text": "The rule covers every file a page loads: LimeDOM.js and LimeDOM.css, content.js, pages.js, player.js, and your own images, style sheets, scripts and data files."
    },
    {
     "type": "note",
     "text": "To fix a wrong name, open the browser's Network panel and look for the 404 entry: it names the file the page asked for. Then make the name in the code and the name of the file agree, capital letters included, and keep to that one spelling everywhere."
    }
   ]
  },
  {
   "id": "page-layout",
   "title": "Page & Layout",
   "tags": [
    "columns",
    "grid",
    "layout",
    "page",
    "page-layout",
    "page.icon",
    "section"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "LimeDOM.page.title = \"My Dashboard\";"
    },
    {
     "type": "code",
     "text": "LimeDOM.page.icon  = \"favicon.svg\"; // sets <link rel=\\\"icon\\\">"
    },
    {
     "type": "code",
     "text": "LimeDOM.layout.mode = \"columns\";     // or \"grid\""
    },
    {
     "type": "code",
     "text": "LimeDOM.layout.columns = 3;          // 1..6"
    },
    {
     "type": "code",
     "text": "LimeDOM.begin(\"Section\"); /* ... */ LimeDOM.end();"
    },
    {
     "type": "note",
     "text": "The navbar sticks to the top of the window, so in-page anchors and focused controls stop just below the menu. Sticking needs :has() support in the browser, and a site rule that sets a fixed height on the body can stop it, because a sticky navbar cannot leave the body: the body only has to be as long as the page."
    },
    {
     "type": "note",
     "text": "A landscape window at least 521px wide and at most 480px tall — usually a phone held sideways, but also a desktop window made that short — gets a slimmer navbar and page header: the bar goes from 53px to about 39px, buttons keep at least 32px, and the page's content starts about 80px higher. The bar still sticks to the top, and links stop just below it. Other sizes keep the usual look, and turning the phone applies the right one."
    },
    {
     "type": "code",
     "text": "LimeDOM.page / LimeDOM.layout / LimeDOM.begin(title) / LimeDOM.end()"
    },
    {
     "type": "linknote",
     "text": "Every member of page, layout and the library itself has its own card, from page.title to begin() and end().",
     "url": "#group-routing-pages-and-layout",
     "label": "the page and layout cards"
    },
    {
     "type": "code",
     "text": "LimeDOM.theme"
    },
    {
     "type": "linknote",
     "text": "The theme members each have their own card, including onChange and its window event.",
     "url": "#group-theme-language-and-components",
     "label": "the theme cards"
    }
   ]
  },
  {
   "id": "content",
   "title": "Content",
   "tags": [
    "clipboard",
    "content",
    "copy",
    "images",
    "note",
    "quote",
    "webpage"
   ],
   "summary": "Notes, quotes, webpage and copy cards, and image albums: the everyday content of a LimeDOM page.",
   "call": "LimeDOM.add.note(\"Some text\");\nLimeDOM.add.quote(\"Quote text\", \"Author\");\nLimeDOM.add.webpage(\"github.com/adomm420/LimeDOM\");\nLimeDOM.add.copy(\"abc-123\");\nLimeDOM.add.images([\"a.png\", {src:\"b.png\", alt:\"The band\"}]);",
   "demos": [
    "quote",
    "my-links",
    "copy-buttons",
    "image-album"
   ],
   "see": [
    "page-layout",
    "custom-components"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "// Copy buttons"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.copy(\"#1db954\");"
    },
    {
     "type": "note",
     "text": "A value such as \"#1db954\" is a hex colour, so the button shows a colour swatch beside it. The array form is [label, value]: the label is shown on the button and the value is what gets copied."
    },
    {
     "type": "code",
     "text": "LimeDOM.add.copy([\"Label\", \"Value\"]);"
    },
    {
     "type": "code",
     "text": "// Webpage cards"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.webpage(\"github.com/adomm420/LimeDOM\");"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.webpage(\"github.com/adomm420/LimeDOM\", { title: \"LimeDOM.js\", description: \"The source code\" });   // your own text, no lookup"
    },
    {
     "type": "code",
     "text": "// Notes & Quotes"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.note(\"Some text...\");"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.quote(\"Quote text\", \"Author\");"
    },
    {
     "type": "code",
     "text": "// Images (album default)"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.images(\"a.png\");                            // single → overlay"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.images([\"a.png\",\"b.png\",\"c.png\"]);          // album default → single preview, overlay nav"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.images([\"a.png\",\"b.png\"], { grid:true });   // force thumbnail grid"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.note(text) / quote / copy / link / webpage"
    },
    {
     "type": "linknote",
     "text": "Every one of these builders has its own card, with its options and cautions.",
     "url": "#group-content-builders",
     "label": "the content builder cards"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.images(list, options)"
    },
    {
     "type": "linknote",
     "text": "add.images takes a list of pictures and a grid option; every option is on its card.",
     "url": "?f=LimeDOM.add.images",
     "label": "the add.images card"
    }
   ]
  },
  {
   "id": "tables-charts",
   "title": "Tables & Charts",
   "tags": [
    "bar",
    "chart",
    "charts",
    "pie",
    "table",
    "tables",
    "tables-charts"
   ],
   "summary": "Tables and bar, pie and line charts drawn from one small object of numbers.",
   "call": "LimeDOM.add.table([{A:1, B:2}, {A:3, B:4}]);\nLimeDOM.add.chart({Q1:28, Q2:24}, {title:\"Points\"});\nLimeDOM.add.pie({Q1:28, Q2:24}, {title:\"Points\"});\nLimeDOM.add.line({labels:[\"Mon\",\"Tue\"], series:{Plays:[3,7]}});",
   "demos": [
    "nba-scoreboard",
    "celtics-chart",
    "lakers-chart",
    "pie-lakers",
    "pie-celtics",
    "pie-versus"
   ],
   "see": [
    "data-tables-and-csv",
    "tabs-accordions-and-loading"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "// Tables"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.table([{ Key:\"A\", Value:1 }, { Key:\"B\", Value:2 }]);"
    },
    {
     "type": "code",
     "text": "// Bar chart (theme-aware)"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.chart({ Apples:5, Oranges:3 }, { title: \"Fruit\" });"
    },
    {
     "type": "code",
     "text": "// Pie chart (theme-aware)"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.pie({ Cats:4, Dogs:6 }, { title:\"Pets\", showValues:true });"
    },
    {
     "type": "note",
     "text": "Every chart takes one series input: [{label, value}], [number], [string] counted by repeats, or {label: number}. add.line takes that, or {labels, series:{name:[values]}}. Complete option lists:"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.chart(values, options)"
    },
    {
     "type": "linknote",
     "text": "Every chart option, from title to palette, is on the add.chart card.",
     "url": "?f=LimeDOM.add.chart",
     "label": "the add.chart card"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.pie(values, options)"
    },
    {
     "type": "linknote",
     "text": "Every pie option, including valueFormat, is on the add.pie card.",
     "url": "?f=LimeDOM.add.pie",
     "label": "the add.pie card"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.line(values, options)"
    },
    {
     "type": "linknote",
     "text": "Every line option, including min and max, is on the add.line card.",
     "url": "?f=LimeDOM.add.line",
     "label": "the add.line card"
    }
   ]
  },
  {
   "id": "countdown-files",
   "title": "Countdown & Files",
   "tags": [
    "add.chartfile",
    "add.chartfilePingLog",
    "chartfile",
    "chartfilePingLog",
    "countdown",
    "countdown-files",
    "csv",
    "files",
    "import",
    "json",
    "tsv"
   ],
   "summary": "A live countdown to a date, and a file field that imports the first dropped or chosen file at once.",
   "call": "LimeDOM.add.countdown(Date.now() + 2*60e3, {title:\"2 min timer\", start:Date.now()});\nLimeDOM.add.form().add.file({label:\"Data file\", dragDrop:true, accept:\".csv,.json\", import:true});",
   "demos": [
    "countdown",
    "import-file"
   ],
   "see": [
    "tables-charts",
    "multiple-files",
    "form.add.file"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "// Countdown"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.countdown(Date.now()+60e3, { title: \"1 minute\" });"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.countdown(target, options)"
    },
    {
     "type": "linknote",
     "text": "Every countdown option, from title to hideZeroDays, is on the add.countdown card.",
     "url": "?f=LimeDOM.add.countdown",
     "label": "the add.countdown card"
    },
    {
     "type": "note",
     "text": "Give a file field import:true to read the first dropped or chosen file at once. By the file's name, a .txt with ping-style lines draws ping averages, another .txt shows its first 10 lines, and everything else draws a chart from CSV, TSV or JSON. The file stays selected; nothing is uploaded."
    },
    {
     "type": "code",
     "text": "const local = LimeDOM.add.form();\nlocal.add.file({label:\"Data file\", dragDrop:true, accept:\".csv,.tsv,.json,.txt\", import:{limit:40}});"
    },
    {
     "type": "note",
     "text": "import:{mode:\"chart\"|\"table\"|\"raw\"|\"pinglog\"} fixes the kind instead of detecting it. The rest of the object goes to the chart, and a chart's default title is the file name. Ping averages keep their defaults: title \"Ping Averages\", last 20 lines."
    },
    {
     "type": "note",
     "text": "Table mode reads CSV with data.parseCSV: quoted commas, doubled quotes and line breaks work, repeated headers get a number, missing cells are empty text, and a .tsv name or a text/tab-separated-values type is split on tabs. CSV and TSV charts use label and value columns; invalid numbers produce an error message."
    },
    {
     "type": "note",
     "text": "import:{onFile(file, url)} replaces the built-in result. The callback owns the URL it receives: call URL.revokeObjectURL(url) when you have finished with it."
    },
    {
     "type": "note",
     "text": "Import runs once, for the first file of a browse or drop — even with append:true and several files — and not on reorder, remove, reset, setValues or clear. The selection is updated first, then input and change run, then the import starts — but only if the field is still enabled, still holds files and is still on the page. If onChange disables, clears or resets the field, nothing is read and onFile is not called. Before anything is imported, the whole selection must pass maxFiles, maxFileSize, maxTotalSize and fileTypes. If one of them fails, the files stay selected, the field shows its usual error and nothing is imported. A repeated event for the same selection does not import again, and a browser may not report choosing the very same file again. If the field is reset, cleared, disabled or removed while its file is being read, nothing is added. If reading or onFile fails, a note says \"Could not load file. See console for details.\""
    },
    {
     "type": "code",
     "text": "form.add.file({import: {mode, title, limit, onFile}})"
    },
    {
     "type": "linknote",
     "text": "Every key of the import object, from mode to onFile, is on the file field's card.",
     "url": "?f=form.add.file",
     "label": "the form.add.file card"
    },
    {
     "type": "note",
     "text": "The rest of the import object goes to the chart: height, max, paddingTop, showValues and palette. Ping averages take title, limit, height (180) and paddingTop (36) only. With onFile the other import options are not used."
    },
    {
     "type": "code",
     "text": "LimeDOM.add.chartfile(input, options)"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.chartfilePingLog(input, options)"
    },
    {
     "type": "linknote",
     "text": "The two file functions behind the modes each have their own card.",
     "url": "?f=LimeDOM.add.chartfile",
     "label": "the chartfile cards"
    },
    {
     "type": "note",
     "text": "add.chartfile reads CSV, TSV and JSON: a JSON array holds numbers, strings or {label, value} records, and CSV and TSV use label and value columns. add.chartfilePingLog reads ping-style lines of host:ms groups and averages them per host. Each returns a promise of the added element. On failure the element is a note and the promise does not reject. A URL input is fetched without the cache."
    }
   ]
  },
  {
   "id": "forms",
   "title": "Forms",
   "tags": [
    "fields",
    "fieldset",
    "form",
    "forms",
    "input",
    "validation"
   ],
   "summary": "One add.form() call builds labelled fields, validation and actions; onSubmit receives the values.",
   "call": "const form = LimeDOM.add.form({ onSubmit(values) { console.log(values); return false; } });",
   "demos": [
    "playlist"
   ],
   "see": [
    "searchable-choice",
    "shared-data",
    "multiple-files",
    "LimeDOM.add.form",
    "form.add.input"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "Browser validation gives feedback. Your server must verify submitted values and permissions before saving. No server is included."
    },
    {
     "type": "note",
     "text": "Use form.setErrors({\"credits[0][artist]\":\"Enter a name.\"}) to target the first credit. Indexes start at zero."
    },
    {
     "type": "note",
     "text": "Each form owns its fields. Use the playlist example in Demo to try it locally."
    },
    {
     "type": "code",
     "text": "const form = LimeDOM.add.form({ onSubmit(values) { console.log(values); return false; } });"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.form(options)"
    },
    {
     "type": "linknote",
     "text": "Every form option, from id to errorMessage, is on the add.form card.",
     "url": "?f=LimeDOM.add.form",
     "label": "the add.form card"
    },
    {
     "type": "note",
     "text": "onSubmit may return false to stop, or {errors:{name:message}, message} to fail with field errors. progress(fraction, label) moves the bar: 0 to 1, null when the amount is unknown, false to remove it."
    },
    {
     "type": "code",
     "text": "form.add.input({ name:\"email\", label:\"Email\", type:\"email\", required:true });"
    },
    {
     "type": "code",
     "text": "form.add.switch({ name:\"alerts\", label:\"Send alerts\" });"
    },
    {
     "type": "code",
     "text": "form.add.actions({ submit:\"Preview\", reset:true });"
    },
    {
     "type": "note",
     "text": "Use form.values(), form.setValues(patch), form.validate(), form.reset() and form.submit(). A valid form without onSubmit uses browser submission."
    },
    {
     "type": "note",
     "text": "Use form.isDirty(\"email\") for unsaved changes and form.isTouched(\"email\") for interactions. Show a field error with form.setErrors({email:\"Choose another address\"}). Use errorSummary:true for clickable links to invalid fields."
    },
    {
     "type": "note",
     "text": "Use when: values => values.alerts on a field to show it only when alerts are on. Hidden fields retain their contents and are excluded from submission."
    },
    {
     "type": "code",
     "text": "form.add.repeat({name:\"guests\", label:\"Guest\", value:[\"Sam\"], maxItems:4});"
    },
    {
     "type": "note",
     "text": "Use form.focus(\"email\") to move focus and await form.validateAsync() to run local and asynchronous rules. Submit waits for both. See README.md for examples."
    },
    {
     "type": "note",
     "text": "Use form.add.file() to retain a selection and new FormData(form.el) to collect files. Give it import:true to read the first file at once. See README.md for grouped controls, validators and callbacks."
    },
    {
     "type": "code",
     "text": "form.add.checkboxGroup({name:\"moods\",label:\"Mood\",options:[\"Calm\",\"Focus\"],maxSelected:1});"
    },
    {
     "type": "note",
     "text": "Use form.setOptions(name, options) to update a select. Group choices with {label:\"Studio\",options:[\"Producer\",\"Engineer\"]}."
    },
    {
     "type": "note",
     "text": "Use form.add.row({columns:2}).add for responsive fields. Add when or disabledWhen to fieldsets, requiredWhen and readOnlyWhen to controls."
    },
    {
     "type": "code",
     "text": "form.add.repeatGroup({name:\"credits\",minItems:0,build(row){row.add.input({name:\"artist\",label:\"Artist\"});}});"
    },
    {
     "type": "note",
     "text": "Use form.watch(callback), form.validateField(name), form.resetField(name), form.clearErrors(name) and form.markSaved(). See README.md for file rules and cancellation."
    },
    {
     "type": "note",
     "text": "Use form.hide(\"email\") to keep a value for later. Use form.removeField(\"email\") to discard it. Pass a repeat name to remove the list. Call form.destroy() when the view closes; shared sections stay in place."
    },
    {
     "type": "note",
     "text": "The playlist example's optional cover picker can be left out of a custom view with playlist.removeField(\"cover\"), and playlist.destroy() retires the form once it is no longer used; ordinary resets reuse it."
    },
    {
     "type": "code",
     "text": "form.add.actions(options)"
    },
    {
     "type": "linknote",
     "text": "Every actions option, including the extra button specs, is on the actions card.",
     "url": "?f=form.add.actions",
     "label": "the form.add.actions card"
    },
    {
     "type": "note",
     "text": "A buttons spec takes label, type (\"button\" by default), primary, name, value, disabled and onClick(event), which receives the click Event."
    },
    {
     "type": "code",
     "text": "const form = LimeDOM.add.form();"
    },
    {
     "type": "linknote",
     "text": "Every controller method, from values() to destroy(), has its own card with a runnable demo.",
     "url": "#group-form-controller",
     "label": "the form controller cards"
    }
   ]
  },
  {
   "id": "multiple-files",
   "title": "Multiple files",
   "tags": [
    "attachments",
    "batch",
    "drag",
    "drop",
    "file",
    "files",
    "multiple",
    "multiple-files"
   ],
   "summary": "A file field that keeps a sortable list of several files, with drag and drop, previews and duplicate checks.",
   "call": "const batch = LimeDOM.add.form({onSubmit(values, {formData}) { console.log(formData.getAll(\"attachments\")); return false; }});",
   "demos": [
    "multiple-files"
   ],
   "see": [
    "countdown-files",
    "uploads-and-progress",
    "form.add.file"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "Create a local preview. Drop two files, add another batch, then use Tab and Enter to move or remove a file."
    },
    {
     "type": "code",
     "text": "const batch = LimeDOM.add.form({onSubmit(values, {formData}) { console.log(formData.getAll(\"attachments\")); return false; }});"
    },
    {
     "type": "code",
     "text": "batch.add.file({name:\"attachments\", label:\"Attachments\", multiple:true, dragDrop:true, preview:true, append:true, duplicates:false, sortable:true, maxFiles:8, maxFileSize:5242880, maxTotalSize:20971520});"
    },
    {
     "type": "code",
     "text": "batch.add.actions({submit:\"Preview files\", reset:true});"
    },
    {
     "type": "code",
     "text": "form.add.file(options)"
    },
    {
     "type": "linknote",
     "text": "Every file-field option, from multiple to import, sits on the file card beside the common field options.",
     "url": "?f=form.add.file",
     "label": "the form.add.file card"
    },
    {
     "type": "note",
     "text": "The field returns the native file input. In values() a multiple field is a File array; a single field is a File or null. The whole selection must pass maxFiles, maxFileSize, maxTotalSize and fileTypes; a failed check shows the field's usual error and blocks submission."
    },
    {
     "type": "note",
     "text": "The stand-alone LimeDOM.add.file(options) returns a plain native input. dragDrop, append, sortable, preview, the size rules, fileTypes, validate and import do nothing there."
    },
    {
     "type": "note",
     "text": "Use dropTitle and dropHint to customise the zone. A single-file field takes the first file. Multiple selections replace the previous batch unless append is true."
    },
    {
     "type": "note",
     "text": "duplicates:false keeps the first match by name, byte size and last-modified time. It does not compare contents. sortable adds Move up and Move down buttons."
    },
    {
     "type": "note",
     "text": "accept guides browsing. Use fileTypes to validate both dropped and browsed files. The example allows 8 files, 5 MiB each and 20 MiB total. Invalid selections remain editable but block submission."
    },
    {
     "type": "note",
     "text": "Read batch.values().attachments for a File array. Use batch.resetField(\"attachments\") to clear it. The drop zone, sorting, removal, append and duplicates:false need the DataTransfer constructor. Browsing, import and the preview list work without it, but without it the preview's Remove and Move buttons are disabled."
    },
    {
     "type": "note",
     "text": "A multiple field can take import too. It runs once, for the first file of a browse or drop, and the other files stay selected as usual. The whole selection must pass maxFiles, maxFileSize, maxTotalSize and fileTypes before anything is imported."
    }
   ]
  },
  {
   "id": "uploads-and-progress",
   "title": "Uploads and progress",
   "tags": [
    "and",
    "cancel",
    "progress",
    "signal",
    "upload",
    "uploads",
    "uploads-and-progress"
   ],
   "summary": "Uploads with a progress bar: onSubmit receives a signal and a progress callback to pass on.",
   "call": "LimeDOM.add.form({async onSubmit(values, {formData, signal, progress}) {\n  const res = await LimeDOM.upload(\"/your-endpoint\", {data:formData, signal, onProgress:progress});\n  if (!res.ok) throw new Error(\"Upload failed.\");\n}});",
   "demos": [
    "upload-progress"
   ],
   "see": [
    "multiple-files",
    "forms"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "onSubmit receives progress(fraction, label). Pass 0 to 1, or null when the amount is unknown. The bar disappears when the submission ends."
    },
    {
     "type": "code",
     "text": "LimeDOM.add.form({async onSubmit(values, {formData, signal, progress}) { const res = await LimeDOM.upload(\"/your-endpoint\", {data:formData, signal, onProgress:progress}); if (!res.ok) throw new Error(\"Upload failed.\"); }});"
    },
    {
     "type": "code",
     "text": "LimeDOM.upload() resolves with {ok, status, data}. Check ok: an HTTP error does not reject. Cancelling, timeouts and network failures do. Any backend works, or use your own transport and call progress yourself."
    },
    {
     "type": "note",
     "text": "Progress counts bytes sent, not work finished on the server."
    },
    {
     "type": "code",
     "text": "LimeDOM.upload(url, options)"
    },
    {
     "type": "linknote",
     "text": "Every upload option, from data to withCredentials, is on the upload card.",
     "url": "?f=LimeDOM.upload",
     "label": "the upload card"
    },
    {
     "type": "linknote",
     "text": "The promise resolves with {ok, status, data}; what each field means is on the upload card.",
     "url": "?f=LimeDOM.upload",
     "label": "the upload card"
    },
    {
     "type": "note",
     "text": "An HTTP error resolves with ok:false. Cancelling, a timeout, a network failure or unreadable JSON rejects instead."
    }
   ]
  },
  {
   "id": "dialogs-and-notifications",
   "title": "Dialogs and notifications",
   "tags": [
    "and",
    "confirm",
    "dialog",
    "dialogs",
    "dialogs-and-notifications",
    "modal",
    "notifications",
    "toast",
    "tooltip"
   ],
   "summary": "Dialogs that await an answer, and toast notifications that stack and leave on their own.",
   "call": "const dialog = LimeDOM.ui.dialog({title:\"Rename\", content(dialog) { LimeDOM.add.note(\"Built with the usual API\"); }, actions:[{label:\"Close\", value:\"closed\"}]});\nLimeDOM.ui.toast(\"Saved\", {kind:\"success\"});",
   "demos": [
    "dialogs"
   ],
   "see": [
    "forms",
    "cleaning-up"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "const dialog = LimeDOM.ui.dialog({title:\"Rename\", content(dialog) { LimeDOM.add.note(\"Built with the usual API\"); }, actions:[{label:\"Close\", value:\"closed\"}]});"
    },
    {
     "type": "note",
     "text": "Await dialog.result for the chosen value. Escape or a click outside gives undefined. Set dismissible:false to require an action. An action whose onClick returns false keeps the dialog open."
    },
    {
     "type": "code",
     "text": "if (await LimeDOM.ui.confirm(\"Delete this playlist?\", {confirm:\"Delete\", danger:true})) { /* delete */ }"
    },
    {
     "type": "code",
     "text": "LimeDOM.ui.toast(\"Saved\", {kind:\"success\"}); Kinds are info, success and error. Toasts close after 5 seconds and pause while hovered or focused. Errors and toasts with an action stay until dismissed. Set duration in milliseconds to change this."
    },
    {
     "type": "code",
     "text": "LimeDOM.ui.tooltip(element, \"Short hint\") shows on hover and keyboard focus. Call destroy() to remove it. Keep essential instructions visible on the page."
    },
    {
     "type": "code",
     "text": "LimeDOM.ui.dialog(options)"
    },
    {
     "type": "linknote",
     "text": "ui.dialog returns {el, body, result, close(value)}, and result settles with the chosen value; every option is on its card.",
     "url": "?f=LimeDOM.ui.dialog",
     "label": "the dialog card"
    },
    {
     "type": "code",
     "text": "LimeDOM.ui.confirm(message, options)"
    },
    {
     "type": "linknote",
     "text": "ui.confirm resolves with a boolean; every option, from title to dismissible, is on its card.",
     "url": "?f=LimeDOM.ui.confirm",
     "label": "the confirm card"
    },
    {
     "type": "code",
     "text": "LimeDOM.ui.toast(message, options)"
    },
    {
     "type": "linknote",
     "text": "ui.toast returns {el, close()}; every option, from kind to onClose, is on its card.",
     "url": "?f=LimeDOM.ui.toast",
     "label": "the toast card"
    },
    {
     "type": "note",
     "text": "ui.tooltip(element, text) returns {el, set(text), destroy()}. ui.dispose(element) ends the timers, listeners and links of anything built inside."
    }
   ]
  },
  {
   "id": "tabs-accordions-and-loading",
   "title": "Tabs, accordions and loading",
   "tags": [
    "accordion",
    "accordions",
    "and",
    "loading",
    "panels",
    "placeholder",
    "tabs",
    "tabs-accordions-and-loading"
   ],
   "summary": "Tabs, accordions and placeholders that build their content the first time it is shown.",
   "call": "LimeDOM.add.tabs([{label:\"Chart\", content() { LimeDOM.add.chart({A:1, B:2}); }}, {label:\"Notes\", content:\"Text\"}]);",
   "demos": [
    "tabs-chart"
   ],
   "see": [
    "tables-charts",
    "content"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "LimeDOM.add.tabs([{label:\"Chart\", content() { LimeDOM.add.chart({A:1, B:2}); }}, {label:\"Notes\", content:\"Text\"}]);"
    },
    {
     "type": "note",
     "text": "content is text, an element or a function that calls LimeDOM.add. Each tab is built the first time it opens. A field in an unopened tab does not exist yet, so keep required fields of one form together."
    },
    {
     "type": "code",
     "text": "LimeDOM.add.accordion([{title:\"Details\", content:\"Text\", open:true}], {single:true});"
    },
    {
     "type": "code",
     "text": "const bar = LimeDOM.add.progress({label:\"Import\", value:0}); bar.set(0.5); bar.remove();"
    },
    {
     "type": "code",
     "text": "const waiting = LimeDOM.add.placeholder({lines:3}); waiting.replace(() => LimeDOM.add.note(\"Ready\"));"
    },
    {
     "type": "note",
     "text": "Content functions run synchronously. Load data first, then build."
    },
    {
     "type": "code",
     "text": "LimeDOM.add.tabs(items, options)"
    },
    {
     "type": "linknote",
     "text": "Each tab item takes label, content and disabled; the result has el, select(i), index and panels. The list options, including selected and onChange, are on the tabs card too.",
     "url": "?f=LimeDOM.add.tabs",
     "label": "the tabs card"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.accordion(items, {single})"
    },
    {
     "type": "note",
     "text": "Each item takes title, content and open; the result has el, open(i) and close(i)."
    },
    {
     "type": "code",
     "text": "LimeDOM.add.progress(options)"
    },
    {
     "type": "linknote",
     "text": "The result has el, set(value, label) and remove(); both options are on the progress card.",
     "url": "?f=LimeDOM.add.progress",
     "label": "the progress card"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.placeholder(options)"
    },
    {
     "type": "linknote",
     "text": "The result has el, replace(content) and remove(); both options are on the placeholder card.",
     "url": "?f=LimeDOM.add.placeholder",
     "label": "the placeholder card"
    }
   ]
  },
  {
   "id": "data-tables-and-csv",
   "title": "Data tables and CSV",
   "tags": [
    "and",
    "csv",
    "data",
    "data-tables-and-csv",
    "datatable",
    "export",
    "filter",
    "paging",
    "sort",
    "tables"
   ],
   "summary": "A data table with sorting, filtering, pages and CSV export, fed by plain rows.",
   "call": "const table = LimeDOM.add.dataTable(rows, {sortable:true, filter:true, pageSize:10, exportName:\"tracks.csv\"});",
   "demos": [
    "track-library"
   ],
   "see": [
    "tables-charts",
    "countdown-files"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "const table = LimeDOM.add.dataTable(rows, {sortable:true, filter:true, pageSize:10, exportName:\"tracks.csv\", columns:[{key:\"plays\", label:\"Plays\", align:\"right\", format:v => v + \" plays\"}]});"
    },
    {
     "type": "note",
     "text": "Sorting uses the original values and keeps blanks last. Filtering searches the text shown. Wide tables scroll sideways; stack:true shows each row as a small list in narrow cards."
    },
    {
     "type": "code",
     "text": "table.setData(rows), table.sort(\"plays\", true), table.filter(\"ada\"), table.page = 2 and table.rows control the view. add.table() remains the simple static table."
    },
    {
     "type": "note",
     "text": "Export CSV saves the filtered and sorted rows. Text that looks like a spreadsheet formula gets a leading apostrophe."
    },
    {
     "type": "code",
     "text": "LimeDOM.data.parseCSV(text) returns row objects. LimeDOM.data.toCSV(rows, {escapeFormulas:true}) returns text that is safer to open in a spreadsheet. LimeDOM.data.download(\"rows.csv\", text) saves it."
    },
    {
     "type": "code",
     "text": "LimeDOM.add.line({labels:[\"Mon\",\"Tue\"], series:{Radio:[4,7], Library:[3,5]}}, {title:\"Plays\"});"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.dataTable(rows, options)"
    },
    {
     "type": "linknote",
     "text": "Every dataTable option, from sortable to noMatches, is on the dataTable card.",
     "url": "?f=LimeDOM.add.dataTable",
     "label": "the dataTable card"
    },
    {
     "type": "linknote",
     "text": "The controller's members, from el to exportCSV, each have their own card with a runnable demo.",
     "url": "#group-tables-tabs-and-status",
     "label": "the table cards"
    },
    {
     "type": "code",
     "text": "LimeDOM.data.parseCSV / toCSV / download / fetch"
    },
    {
     "type": "linknote",
     "text": "Each data helper, from parseCSV to fetch, has its own card.",
     "url": "#group-data-helpers",
     "label": "the data helper cards"
    }
   ]
  },
  {
   "id": "loading-data",
   "title": "Loading data",
   "tags": [
    "add.load",
    "data.fetch",
    "empty",
    "error",
    "fetch",
    "loading",
    "loading-data",
    "offline",
    "reload",
    "retry",
    "server",
    "update"
   ],
   "summary": "Show data from any backend with loading, empty, error and Retry handled by one wrapper.",
   "call": "const tracks = LimeDOM.add.load(\"/api/tracks\",\n  rows => { LimeDOM.add.dataTable(rows); },\n  { label: \"tracks\" });\ntracks.reload();",
   "demos": [
    "load-states"
   ],
   "see": [
    "data-tables-and-csv",
    "shared-data",
    "searchable-choice"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "const rows = await LimeDOM.data.fetch(\"/api/tracks\", { signal, timeout: 10000 });\nconst csv  = await LimeDOM.data.fetch(\"/tracks.csv\", { as: \"text\" });"
    },
    {
     "type": "note",
     "text": "LimeDOM.data.fetch(url, options) is the browser's own fetch with two additions: as is \"json\" (the default) or \"text\" — the caller decides, not the Content-Type, and anything else is a TypeError — and timeout is in milliseconds and covers reading the body. It resolves with the data itself; an empty body such as status 204 gives null for JSON and \"\" for text."
    },
    {
     "type": "note",
     "text": "Every failure rejects: a status outside 200-299 rejects with HttpError carrying status and data (\"The server answered 404.\"), unreadable JSON (\"The server sent an unreadable response.\"), an unreachable server or CORS (\"Could not reach the server.\", the original error in cause), a timeout (\"The server took too long to answer.\") and the caller's abort (\"The request was cancelled.\"). If cancellation and the timeout both happen, the one that came first is reported. error.data is the error body, parsed if it is JSON, and is for code; it is never shown automatically. LimeDOM.upload resolves HTTP errors with ok:false, because a form only needs to know it failed; a loader has to know too, so this one rejects. upload does not change."
    },
    {
     "type": "note",
     "text": "The source of add.load is a URL, read as JSON, or a function ({signal}) => data or a promise. A function covers text, POST, several requests at once and any other client. It is called once, immediately, and again for each Retry or reload(). A plain value is allowed, but the content still appears after the current code has finished. For the URL form, Retry and reload() ask the server whether its copy has changed; the URL form gives up after 30 seconds, which timeout changes in milliseconds or switches off with 0 or false. A function sets its own limit, and add.load adds none."
    },
    {
     "type": "note",
     "text": "build(data) is synchronous and uses ordinary LimeDOM.add calls, which is why cards, tables and charts need no loading options of their own. begin() and end() are errors inside it, as in add.live, and returning a promise is an error. If it throws, its partial content is cleaned up, the error is logged and the error state is shown."
    },
    {
     "type": "note",
     "text": "Loading shows the existing placeholder lines (lines). Empty means null, undefined, \"\" or [] and shows \"Nothing to show yet.\"; isEmpty(data) replaces that test, and empty is text or a synchronous builder. Error shows \"Could not load this.\" with a Retry button; error is text or err => text. label completes the default words: \"Loading tracks\", \"Could not load tracks.\" The error text is never taken from the server or from err.message by default, the full error goes to the console (an answer discarded because its region is off the page is not logged), Retry is always offered and nothing retries by itself. text replaces the built-in words: {loading, loaded, retry, refresh, earlier}."
    },
    {
     "type": "note",
     "text": "While content is showing, a reload keeps it visible and marks the region aria-busy; there is no flash of placeholder lines. If the reload fails, the old content stays below the error line and Retry, which says \"Could not refresh. Showing earlier data.\" unless the page's error text takes the place of the first sentence. After a 401 or 403 the old content is disposed and the error state is shown instead, whichever source the error comes from: someone who has signed out must not keep seeing the data. By default new data disposes the old content and builds again, which resets a data table's page and sorting; update(data) runs instead while content is showing, so rows => table.setData(rows) keeps the page and sorting. If update throws, the content is cleaned up and the error state is shown. An empty answer always replaces the content with the empty state, and the next answer with data calls build."
    },
    {
     "type": "note",
     "text": "Inside a live region a changed value rebuilds the region, which cancels the old request and starts a new one: data for the old question is never left under the new one. So reload() means the same question again, and a live region means a new question. Read the state before the first await; later reads are not followed, as in any live region."
    },
    {
     "type": "note",
     "text": "Each request has its own signal. It is aborted by reload(), remove(), LimeDOM.ui.dispose, leaving a router view, a component's removal or a live rebuild, and an answer or failure from an older request is ignored even when the source does not use the signal; it is never an unhandled rejection. An AbortError counts as cancelled only if LimeDOM aborted that request, so a region cannot stay on Loading by mistake. Plain el.remove() cannot be noticed at once, as elsewhere in LimeDOM, and a region that is detached while a request is running is not asked to stop. If the answer arrives while a region that was on the page is off it, the answer is discarded and the error callback runs instead: with the actual failure, or with an AbortError (\"The answer came while the region was off the page.\") when the answer itself was fine. Nothing is logged for that, and nothing is asked again by itself: when the region comes back it shows the error message with Retry, above the earlier content if there was any, as after any failed reload. A region that was never attached, such as dialog content being prepared, still fills. Disposal is different: remove() and LimeDOM.ui.dispose stop the request and end reload() and Retry, so a disposed region stays as it was left, and while build is running reload() does nothing."
    },
    {
     "type": "note",
     "text": "One status element stays in place for the region's lifetime, and content is never inside it, so a table is not read out in full. Loading is announced only after one second, and Loaded only if Loading was, or after Retry. Empty and error are always announced, politely. If focus was inside something being replaced, including Retry, it goes to the same button or link in the new content if there is one, and otherwise to the region; in every other case focus is never moved."
    },
    {
     "type": "note",
     "text": "Safety: labels, messages and values are text, never HTML, and build is safe while it uses LimeDOM.add. A choice from server results is still user input, so the server must check that the value exists and is allowed. Reading an answer proves nothing about permission, and LimeDOM adds no tokens, cookies or CORS settings. URLs from data or users are not checked: encode every value with encodeURIComponent, and do not let users choose the host."
    },
    {
     "type": "note",
     "text": "LimeDOM keeps no answers. The browser's HTTP cache already follows the server's rules and needs no code; a page that wants its own cache can keep a Map in its source function."
    },
    {
     "type": "note",
     "text": "Left out on purpose: automatic retries and polling (a page can call reload() from a timer), paging and server-side sorting in dataTable, saving or optimistic updates (forms and upload cover sending), response headers, streams, blobs and download progress (use the browser's fetch inside a source), and loading options on table, chart or card, because one wrapper covers them all."
    },
    {
     "type": "note",
     "text": "Watch for: a form inside a region that is reloaded loses its typed text, so use update; reload() after changing a variable the source reads keeps the old content while the new question loads, so use a live region; a POST or other changing request as a source is sent again by Retry, so sources should only read; writing to the same state in a source inside a live region can loop; showing err.message or err.data through error is safe as text but may reveal server details; and a function source that throws a plain error for a 401 or 403 keeps earlier data visible, so give the error a status or use LimeDOM.data.fetch."
    },
    {
     "type": "code",
     "text": "LimeDOM.add.load(source, build, options)"
    },
    {
     "type": "linknote",
     "text": "The result has el, reload() and remove(); every option, from empty to text, is on the load card.",
     "url": "?f=LimeDOM.add.load",
     "label": "the load card"
    }
   ],
   "source": null
  },
  {
   "id": "searchable-choice",
   "title": "Searchable choice",
   "tags": [
    "choice",
    "combobox",
    "dropdown",
    "search",
    "searchable",
    "searchable-choice",
    "select"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "form.add.combobox({name:\"city\", label:\"City\", placeholder:\"Search cities\", required:true, options:[{label:\"Scotland\", options:[\"Elgin\",\"Inverness\"]}, \"London\"]});"
    },
    {
     "type": "note",
     "text": "Type to filter. Up and Down move, Enter chooses and Escape closes the list. It takes the same options as select, including groups and disabled options."
    },
    {
     "type": "note",
     "text": "It holds one value from the list. Text that matches nothing is never submitted. values(), setValues(), setOptions(), reset and validation work as they do for select."
    },
    {
     "type": "note",
     "text": "Submitting or validating settles a half-typed search first, as if the user had left the field. values() does not, so an autosave cannot interrupt typing. Call validate() first if a shortcut reads values directly."
    },
    {
     "type": "note",
     "text": "A disabled option cannot be the value. If the chosen option becomes disabled, the field is cleared."
    },
    {
     "type": "note",
     "text": "Every match is drawn, so keep lists to a few thousand options. A server combobox draws everything it is given, so let the server return at most about 50. Set resultText:n => n + \" cities\" to change the announced count."
    },
    {
     "type": "note",
     "text": "select with searchable:true is unchanged. It shows a separate search box above a native dropdown."
    },
    {
     "type": "code",
     "text": "form.add.combobox({ name: \"station\", label: \"Station\",\n  options: (text, { signal }) =>\n    LimeDOM.data.fetch(\"/api/stations?q=\" + encodeURIComponent(text), { signal }) });"
    },
    {
     "type": "note",
     "text": "options may also be a function (text, {signal}) => array or promise of an array; a function used to be refused, so no working page changes. Items take the same forms as now, including groups and disabled. searchDelay is the milliseconds after the last key (250), searchMin the characters needed (1; 0 also searches when the list opens), known lists options whose labels are already known before a search, together with the current choice, and searchText replaces the search words: {more, searching, failed, choose}, where more may be n => text. debounce and minLength are not reused: they already mean validation delay and the HTML attribute."
    },
    {
     "type": "note",
     "text": "Text is trimmed, and no search starts while an input method is composing or while the field is disabled, hidden or read-only. New text removes the old results at once, aborts the old request and shows \"Searching…\", so an old result cannot be chosen by accident; older answers are ignored. Results appear in the server's order with no second filter in the browser, because a server may match on other names or spellings. Closing the list, choosing, reset, removing the field, destroying the form, disabling or hiding the field through LimeDOM, or setting its value — including setting the saved value again — aborts the search and its delay, and a late answer never opens the list or changes the value. A page that disables an ancestor of the field directly, without LimeDOM, can leave a running request: its result is ignored while the field is disabled, the list closes and the label goes back, and nothing is sent once the part is enabled again. All results are drawn, so the server should return at most about 50. Each row of a repeating group searches by itself."
    },
    {
     "type": "note",
     "text": "The list and the status element say \"Type to search.\" or \"Type at least 2 characters.\", \"Searching…\" (announced only after one second), the result count, \"No matching options\", and after a failure \"Could not load options. Tap the field or press the down arrow to try again.\" Retry is the down arrow, Enter (the Go key on a phone), reopening the list or more typing; a button inside a listbox would not be reachable by screen readers. A failed search or an answer that is not an array is logged. It does not make the form invalid or change the choice."
    },
    {
     "type": "note",
     "text": "The hidden select still owns the value. The chosen option stays in it whatever later searches return, and is listed before a search and whenever it is in the results. values(), formData(), watch and connect see only the value, and searching never fires change or makes the form dirty. A starting value takes its label from known, and an unknown value from value, setValues() or a connected state is kept and shown as its raw value until a label arrives from known, setOptions or a search; an ordinary combobox still goes blank. The label of anything chosen is remembered by its form, so reset, setValues() and duplicated rows show it again. setOptions(name, array) replaces known, and setOptions(name, function) replaces the source; the current choice is kept in both cases, and reset restores the starting value and its label without a request."
    },
    {
     "type": "note",
     "text": "Empty text clears the choice, one exact label in the finished results chooses it, and text that is too short to search or that a finished search did not match goes back to the current choice. A search is unfinished while its answer is on the way and after it has failed: leaving the field then stops the search, keeps the text and shows \"Choose an option from the list.\" on the field. The choice itself has not changed, so values() still gives it, but submit, validate(), validateAsync() and validateField() fail with the same message while such text is in the box, also when the field is optional, and they never wait for the search. Enter during a search chooses nothing and does not submit, and an answer that arrives later never chooses for the user."
    },
    {
     "type": "note",
     "text": "A failed search never locks the form. With the text still in the box the visitor can search again (the down arrow, a click or tap on the field, or more typing), go back to the earlier choice (Escape, also when the list is already closed; without a keyboard, empty the box and the list offers the current choice), or clear the field (empty the box and leave or submit: an optional field is then valid and sends an empty value, a required field shows its usual message). The page can do the same with reset(), resetField(), setValues(), setOptions(), or by disabling, hiding or removing the field; a field that becomes disabled, hidden or read-only goes back to its choice by itself, because nobody could correct it there."
    }
   ],
   "summary": "A dropdown you can also type into: it filters the options and keeps one chosen value.",
   "call": "form.add.combobox({name:\"city\", label:\"City\", placeholder:\"Search cities\", required:true, options:[{label:\"Scotland\", options:[\"Elgin\",\"Inverness\"]}, \"London\"]});",
   "demos": [
    "searchable-choice",
    "server-combobox"
   ],
   "see": [
    "forms",
    "shared-data",
    "loading-data",
    "form.add.combobox"
   ]
  },
  {
   "id": "shared-data",
   "title": "Shared data",
   "tags": [
    "add.live",
    "connect",
    "form.connect",
    "live",
    "shared",
    "shared-data",
    "state",
    "sync",
    "values",
    "watch"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "LimeDOM.state() holds one shared object for a page. Forms, live regions and plain watchers read and write the same values."
    },
    {
     "type": "code",
     "text": "const s = LimeDOM.state({ count: 0, city: \"Elgin\" });\ns.get(\"count\"); s.get();               // one value; shallow copy of all\ns.set({ count: 1 }); s.set(\"count\", 1); // merges\nconst stop = s.watch((values, changedKeys) => {});\nconst stop2 = s.watch(\"count\", (value, previous) => {});\ns.reset();"
    },
    {
     "type": "code",
     "text": "const region = LimeDOM.add.live(s, values => {\n  LimeDOM.add.note(\"Count: \" + values.count);\n});\nregion.el; region.update(); region.stop();\nconst unlink = form.connect(s); // or form.connect(s, [\"city\"])"
    },
    {
     "type": "note",
     "text": "live() rebuilds only when a value it read changes, and several changes at once cause one rebuild. Only the values argument is tracked, not s.get(). values is a read-only snapshot, so use s.get() in click handlers. Builders run synchronously, and begin()/end() inside live() is an error."
    },
    {
     "type": "note",
     "text": "Copies are shallow: set a new array or object. Editing one in place notifies nobody."
    },
    {
     "type": "note",
     "text": "After a rebuild a focused button or link keeps focus, matched by id, then by the same label or text in the same position. If a button's text changes (\"Likes 3\"), give it an id. Text fields lose focus and typed text, so keep forms outside live regions."
    },
    {
     "type": "note",
     "text": "stop() keeps the content on the page. Watchers last until stopped; do not call s.watch() inside a live() builder."
    },
    {
     "type": "note",
     "text": "connect(): when both have a value the state wins; other fields join the state. A field edited by a user gives the form's type, usually text (\"7\")."
    },
    {
     "type": "note",
     "text": "Password and hidden fields stay out in both directions unless the page names them, for example form.connect(s, [\"city\", \"token\"]). A password shown as text stays out too, and inside repeatGroup rows they always stay out. Outputs and files never join."
    },
    {
     "type": "note",
     "text": "form.reset() returns to the form's own defaults. Call form.markSaved() after connect() to make the connected values the reset point. In a repeatGroup, password, hidden and file values stay only with rows that are unchanged and unique. Other rows start empty, so keep any record id you need in the state."
    },
    {
     "type": "note",
     "text": "Closing a dialog stops its live regions and form links; its form values can still be read after closing. If the state holds a value the form cannot show, such as too many rows, it is reported once in the console and the form keeps working."
    },
    {
     "type": "note",
     "text": "state.reset() removes keys added later; a connected field keeps its text, and editing it adds the key again. Setting a connected value inside onSubmit clears the \"Saved.\" message, and a submit or validation delivers waiting state changes first, so fields filled in by a watcher are included."
    },
    {
     "type": "note",
     "text": "A watcher that keeps changing its own state is stopped after 100 rounds with an error. Everything is optional; existing pages do not change."
    },
    {
     "type": "note",
     "text": "In the example the form sits outside the live region on purpose, so typing in it keeps its focus and text."
    },
    {
     "type": "code",
     "text": "const state = LimeDOM.state(initial)"
    },
    {
     "type": "linknote",
     "text": "The state controller, from get() to watch(), is on the state card.",
     "url": "?f=LimeDOM.state",
     "label": "the state card"
    },
    {
     "type": "code",
     "text": "LimeDOM.add.live(state, values => { ... })"
    },
    {
     "type": "linknote",
     "text": "The result has el, update() and stop(); both arguments are on the live card.",
     "url": "?f=LimeDOM.add.live",
     "label": "the live card"
    },
    {
     "type": "note",
     "text": "form.connect(state, names?) links fields two-way. The return stops it."
    }
   ],
   "summary": "One LimeDOM.state() object shared by a form, a live region and plain watchers.",
   "call": "const s = LimeDOM.state({ count: 0 });\nconst region = LimeDOM.add.live(s, values => {\n  LimeDOM.add.note(\"Count: \" + values.count);\n});\nform.connect(s);",
   "demos": [
    "shared-data"
   ],
   "see": [
    "forms",
    "custom-components",
    "cleaning-up"
   ]
  },
  {
   "id": "translations",
   "title": "Translations",
   "tags": [
    "language",
    "languages",
    "translation",
    "translations",
    "locale",
    "localisation",
    "plural",
    "lithuanian"
   ],
   "summary": "Show LimeDOM's own words, and the page's, in another language. A page that never calls set() stays exactly as it is.",
   "call": "LimeDOM.language.set(\"lt\", {\n  \"ld.form.submit\": \"Siųsti\",\n  \"shop.greeting\": \"Labas, {name}\"\n}, { fallback: { \"shop.greeting\": \"Hello, {name}\" } });\nLimeDOM.add.note(LimeDOM.language.text(\"shop.greeting\", { name: \"Ona\" }));",
   "demos": [
    "another-language"
   ],
   "see": [
    "forms",
    "data-tables-and-csv",
    "loading-data"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "LimeDOM.language.set(\"lt\", {\n  \"ld.form.submit\": \"Siųsti\",\n  \"ld.table.rows\": { one: \"{count} eilutė\", few: \"{count} eilutės\", other: \"{count} eilučių\" },\n  \"shop.greeting\": \"Labas, {name}\"\n}, { fallback: { \"shop.greeting\": \"Hello, {name}\" } });"
    },
    {
     "type": "note",
     "text": "It is optional. Without set() every word, number, date and sort order is as before."
    },
    {
     "type": "note",
     "text": "Set the language before building the page, including the navbar. A control keeps the language it was built with, so a page never mixes two. To switch, build again or reload."
    },
    {
     "type": "note",
     "text": "text(), number() and date() use the language set at the moment they are called. form.add.actions() does too. Toasts, dialogs and the image viewer use the language current when they open. Everything else keeps the language it was built with. A click or submit handler that calls text() after reset() gets the key back, plus one console warning."
    },
    {
     "type": "note",
     "text": "set(), build, then reset() scopes a translated card to one example. A real page calls set() once, before building anything, including the navbar. reset() clears the active language; it does not go back to an earlier set()."
    },
    {
     "type": "note",
     "text": "Which text wins: the option given to one control (submit, text, searchText, messages, matchMessage...), then the dictionary, then the fallback, then the built-in English. A missing own key shows the key itself and warns once in the console."
    },
    {
     "type": "note",
     "text": "Built-in keys start with \"ld.\". Own keys can be anything else, so later versions cannot collide with them. An unknown ld. key warns, to catch typing mistakes."
    },
    {
     "type": "note",
     "text": "A message is plain text, or plural forms { one, few, many, other... } chosen by count; \"other\" is required, and fallback texts use English plural rules. {name} is replaced by a value of the given object, once, and a value is never read as a pattern. A placeholder without a value stays visible. Results are text only: HTML in a message is shown as text."
    },
    {
     "type": "note",
     "text": "With a language set, numbers and dates in messages, percentages, dates in data tables and data table sorting follow it. An unsupported but valid language uses English rules, not the visitor's. Before set(), number() and date() follow the browser, as data tables do now. A data table sorts in the language it was built with."
    },
    {
     "type": "note",
     "text": "A date-only string such as \"2026-03-04\" means that day in the visitor's own time zone."
    },
    {
     "type": "code",
     "text": "LimeDOM.language.number(1234.5, { style: \"currency\", currency: \"EUR\" });\nLimeDOM.language.date(new Date(), { dateStyle: \"medium\" });"
    },
    {
     "type": "note",
     "text": "Numbers in table cells and charts are not reformatted. Give a column format: v => LimeDOM.language.number(v). Data tables built from plain values keep the column names \"Value\" and \"Col 1\", because those are data keys you can sort by; simple tables (add.table) translate them."
    },
    {
     "type": "note",
     "text": "Field checks by the browser (required, email, minimum...) keep the browser's own words unless the dictionary has the ld.valid.* key. These have no built-in English text, so defaults lists them as null."
    },
    {
     "type": "note",
     "text": "In a validation message {step} is the number as written, in days for a date input, so a date input with step 7 says 7."
    },
    {
     "type": "note",
     "text": "set() also sets <html lang>, so screen readers use the right voice; reset() puts the earlier value back. Text direction is not changed."
    },
    {
     "type": "note",
     "text": "LimeDOM.language.locale is the language in use, or \"\" when none is set. LimeDOM.language.defaults lists every built-in key with its English text, as a starting list for translators. LimeDOM.language.reset() returns to the built-in English."
    },
    {
     "type": "note",
     "text": "Wrong input (a language tag, a message type, a plural name, a missing \"other\") throws before anything changes."
    },
    {
     "type": "note",
     "text": "Errors for developers and console messages stay in English. Errors from data.fetch() and upload() can reach visitors, so their message is translated; name, status and data never are."
    },
    {
     "type": "note",
     "text": "Not included: language detection, a language picker, ready-made translations and right-to-left layout. Load a dictionary from the server with LimeDOM.data.fetch(\"lt.json\")."
    },
    {
     "type": "caution",
     "text": "Dictionaries decide what visitors read, so load them from a source the page trusts."
    },
    {
     "type": "code",
     "text": "LimeDOM.language.set(locale, messages, {fallback})"
    },
    {
     "type": "linknote",
     "text": "Every language member, from set() to date(), has its own card.",
     "url": "#group-theme-language-and-components",
     "label": "the language cards"
    }
   ]
  },
  {
   "id": "custom-components",
   "title": "Custom components",
   "tags": [
    "component",
    "components",
    "custom",
    "onremove",
    "props",
    "reuse",
    "reusable",
    "update"
   ],
   "summary": "Turn a set of add calls into a named component you can place with different props.",
   "call": "LimeDOM.component(\"playCount\", (props, {onRemove}) => { /* LimeDOM.add calls */ });\nLimeDOM.add.playCount({title:\"Night Swim\", start:41});",
   "demos": [
    "custom-components"
   ],
   "see": [
    "shared-data",
    "cleaning-up"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "LimeDOM.component(name, build) turns a set of LimeDOM.add calls into a reusable piece. After it is defined, LimeDOM.add[name](props) places it and returns a small handle: {el, update, remove} plus the methods the build returns."
    },
    {
     "type": "code",
     "text": "LimeDOM.component(\"playCount\", (props, { onRemove }) => {\n  let plays = props.start || 0;\n  const view = LimeDOM.add.note(props.title + \": \" + plays + \" plays\");\n  const timer = setInterval(() => {\n    plays += 1;\n    view.textContent = props.title + \": \" + plays + \" plays\";\n  }, 1000);\n  onRemove(() => clearInterval(timer));\n  return { total: () => plays };\n});\n\nconst song = LimeDOM.add.playCount({ title: \"Night Drive\", start: 3 });\nsong.total();                        // 3\nsong.update({ title: \"Low Tide\" });  // a new build; the old timer is cleared"
    },
    {
     "type": "note",
     "text": "Component names start with a letter and use letters, numbers, _ and $. The name must be new. The word \"then\" cannot be used as a name."
    },
    {
     "type": "note",
     "text": "update(props) replaces the props, it does not merge them, and update() reuses the last ones. Text typed inside is lost on update, and focus returns to a matching button or link."
    },
    {
     "type": "note",
     "text": "A first build that fails throws. A failed update is logged, leaves the component empty, and a later update can recover."
    },
    {
     "type": "note",
     "text": "onRemove(fn) runs before each rebuild, and once when the component is removed, disposed with LimeDOM.ui.dispose(), or its dialog closes. It does not run after a plain el.remove(), nor when a dialog closes around an element you made yourself and passed in as content. Use it for timers, listeners and state.watch()."
    },
    {
     "type": "note",
     "text": "After a dialog closes, update() does nothing; the content and form.values() stay readable."
    },
    {
     "type": "note",
     "text": "Returned methods last only as long as their build: they go at the start of update(), after a failed update, and on removal. el, update and remove stay. A component's own methods are gone in its own onRemove, but an outer component's onRemove can still call the methods of components inside it, for example to save a draft. Their update() does nothing at that point."
    },
    {
     "type": "note",
     "text": "Only an object's own enumerable properties become methods; arrays, elements and text are ignored. Returning el, update or remove is refused. Builders cannot be async: load data first, then call update()."
    },
    {
     "type": "note",
     "text": "Components are not available on form.add, rows or fieldsets, and begin()/end() cannot be used inside. Style them with .ld-component[data-component=\"name\"]."
    },
    {
     "type": "note",
     "text": "load is an add name of its own now, so LimeDOM.component(\"load\", ...) throws, as with every add name. Rename a component that already uses the word."
    },
    {
     "type": "code",
     "text": "LimeDOM.component(name, build)"
    },
    {
     "type": "code",
     "text": "LimeDOM.add[name](props)"
    },
    {
     "type": "linknote",
     "text": "The first registers a builder; the second builds it. Both have their own cards, with update() and remove() on the add[name] card.",
     "url": "?f=LimeDOM.component",
     "label": "the component card"
    }
   ]
  },
  {
   "id": "pages",
   "title": "Pages without reloading",
   "tags": [
    "pages",
    "router",
    "navigation",
    "go",
    "link",
    "address",
    "hash",
    "routes",
    "stop",
    "spa"
   ],
   "summary": "Pages built from #/ addresses without reloading; go(), link() and onRemove handle moving and leaving.",
   "call": "LimeDOM.router(routes, { title });\nLimeDOM.router.go(\"/tracks\");\nLimeDOM.router.stop();",
   "demos": [
    "pages-without-reloading"
   ],
   "see": [
    "navbar",
    "cleaning-up"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "LimeDOM.router(routes, {title}) builds pages without reloading. Each route function receives {params, query, path, onRemove}. LimeDOM.router.go(path, {params, query, replace}) moves the visitor, LimeDOM.router.link(path, {params, query}) returns an address such as \"#/tracks/42\", LimeDOM.router.path is the current page or null, and LimeDOM.router.stop() ends it. A second router on the same page is refused."
    },
    {
     "type": "code",
     "text": "LimeDOM.router({\n  \"/\": () => LimeDOM.router.go(\"/tracks\", { replace: true }),\n  \"/tracks\": () => {\n    LimeDOM.begin(\"Tracks\");\n    LimeDOM.add.link(\"Aurora — Borderland\", LimeDOM.router.link(\"/tracks/:id\", { params: { id: 1 } }));\n    LimeDOM.add.link(\"Vesper — Night Swim\", LimeDOM.router.link(\"/tracks/:id\", { params: { id: 2 } }));\n    LimeDOM.end();\n  },\n  \"/tracks/:id\": ({ params, query, onRemove }) => {\n    const names = { 1: \"Aurora — Borderland\", 2: \"Vesper — Night Swim\" };\n    LimeDOM.begin(names[params.id] || \"Track \" + params.id);\n    LimeDOM.add.note(names[params.id]\n      ? \"Track \" + params.id + \" of 2.\" + (query.sort ? \" Sorted by \" + query.sort + \".\" : \"\")\n      : \"There is no track \" + params.id + \" on this list.\");\n    LimeDOM.add.link(\"Back to the list\", LimeDOM.router.link(\"/tracks\"));\n    LimeDOM.end();\n    onRemove(() => console.log(\"Left /tracks/\" + params.id + \".\"));\n  },\n  \"*\": ({ path }) => {\n    LimeDOM.begin(\"Page not found\");\n    LimeDOM.add.note(\"Nothing lives at \" + path + \".\");\n    LimeDOM.end();\n  }\n}, { title: route => route.path === \"/tracks\" ? \"Tracks\" : route.params.id ? \"A track\" : \"Page not found\" });"
    },
    {
     "type": "code",
     "text": "/* Nav items accept href. */\nLimeDOM.nav.begin({ left: [\n  { label: \"Tracks\", href: LimeDOM.router.link(\"/tracks\") }\n] });\n\n/* go() fills :names and the query string. */\nLimeDOM.router.go(\"/tracks/:id\", { params: { id: 7 }, query: { sort: \"plays\" } });\n\n/* go() with replace swaps the current history entry, so Back goes to the\n   page before the one you left. */\nLimeDOM.router.go(\"/tracks\", { replace: true });\n\n/* title(route) returns the tab title: \"Tracks\" on /tracks, \"A track\" on\n   /tracks/7, \"Page not found\" anywhere else. */"
    },
    {
     "type": "note",
     "text": "Nav items accept href, alone or with onClick; onClick does not run for clicks that open a new tab or window."
    },
    {
     "type": "note",
     "text": "Addresses look like #/tracks/42?sort=plays and work on any static host. Only addresses starting with #/ belong to the router; #main and docs.html#shared-data stay ordinary links and keep the current page."
    },
    {
     "type": "note",
     "text": "document.querySelector() finds the page's own content while it is being built, also on first load, unless the script is in <head> without defer."
    },
    {
     "type": "note",
     "text": "The page sits below content added before router(). Page-level content added after it belongs to the current page and goes with it. One router per site page."
    },
    {
     "type": "note",
     "text": "Fixed words win over :names in any order. A final slash is ignored, capitals matter, the first value of a repeated query name wins, and \"*\" only works alone. Without \"*\" a \"Page not found\" card appears."
    },
    {
     "type": "note",
     "text": "params and query are always decoded text and come from the visitor, so check them; the server decides what someone may see. A page change is not access control."
    },
    {
     "type": "note",
     "text": "Views build without waiting. A failing one shows a short card, logs the error, and is tried again next visit."
    },
    {
     "type": "note",
     "text": "Leaving a page cleans up everything in it and closes open dialogs and the image viewer. Toasts stay. onRemove(fn) runs on leaving, and a cleanup or title() may call go() or stop()."
    },
    {
     "type": "note",
     "text": "What you put in a page, or build inside a dialog, ends with that page. Everything else stays until you dispose it, including your own element that a dialog only shows."
    },
    {
     "type": "note",
     "text": "Browser tab title: \"Heading - Site title\", unless title() or the page sets one. LimeDOM.page.title inside a page also changes the visible header for later pages."
    },
    {
     "type": "note",
     "text": "Focus goes to the page's first heading, unless the page set it. First load moves nothing. New pages start at the top. If the page would begin below the screen, it scrolls to the page's start. Back and Forward restore scrolling."
    },
    {
     "type": "note",
     "text": "go() to the current address does nothing. During a build it replaces the entry, so Back is not trapped; after 10 redirects in a row a short error appears. Inside a live region, dialog or component builder it waits for the build, and the last call wins."
    },
    {
     "type": "note",
     "text": "There is no unsaved-changes warning, because Back cannot be stopped reliably. Use form.connect(state) to keep a draft."
    },
    {
     "type": "note",
     "text": "history.state gets one extra ldPage entry; keep your own state a plain object."
    },
    {
     "type": "note",
     "text": "LimeDOM.add.link(label, address, {newTab}) makes a plain link; the label is text. An unsafe or missing address shows plain text and a console warning. It opens in the same tab unless newTab, which gives no hint by itself, so say it in the label. The word \"link\" cannot be used as a component name."
    },
    {
     "type": "note",
     "text": "The current page's link gets aria-current=\"page\", and an add.link to the current page has a thicker underline. In the nav, the nearest parent page is marked with aria-current=\"true\"; \"/\" is never a parent. stop() removes the marking."
    },
    {
     "type": "note",
     "text": "Link card icons that failed are retried when the browser is back online."
    },
    {
     "type": "note",
     "text": "The three-page example starts nothing by itself: the Start button runs it below the cards, opening the page with a #/ address starts it on its own, and a reload with one keeps the browser's place. Without a #/ address it opens at its list page, and a reload does not restart it."
    },
    {
     "type": "note",
     "text": "Every example page carries its own Stop button. The scroll jumps again as the page height settles, until it has been stable for a while; the jumps are instant and end at the visitor's first wheel, touch, pointer or key action, on Stop, on moving to another page, or after two seconds in total."
    },
    {
     "type": "code",
     "text": "LimeDOM.router(routes, {title})"
    },
    {
     "type": "linknote",
     "text": "The router's routes and title options, and its go(), link(), path and stop() members, each have their own card.",
     "url": "?f=LimeDOM.router",
     "label": "the router cards"
    }
   ]
  },
  {
   "id": "cleaning-up",
   "title": "Cleaning up",
   "tags": [
    "cleaning",
    "cleaning-up",
    "cleanup",
    "dispose",
    "revokeObjectURL",
    "theme",
    "theme.current",
    "theme.setTo",
    "theme.toggle",
    "up"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "Charts and countdowns stop by themselves once they are removed from the page. For single-page apps, call LimeDOM.ui.dispose(element) to clean up a section straight away. Do not reuse it afterwards."
    },
    {
     "type": "code",
     "text": "const dialog = LimeDOM.ui.dialog({title:\"Report\", content}); await dialog.result; LimeDOM.ui.dispose(dialog.el);"
    },
    {
     "type": "code",
     "text": "const stop = LimeDOM.theme.onChange(theme => console.log(theme)); stop();"
    },
    {
     "type": "note",
     "text": "A file field's import onFile(file, url) callback owns the URL it receives. Call URL.revokeObjectURL(url) when you have finished with it."
    }
   ]
  },
  {
   "id": "navbar",
   "title": "Navbar",
   "tags": [
    "buttons",
    "nav",
    "nav.end",
    "navbar",
    "theme"
   ],
   "blocks": [
    {
     "type": "code",
     "text": "LimeDOM.nav.begin({"
    },
    {
     "type": "code",
     "text": "  title: \"Demo\","
    },
    {
     "type": "code",
     "text": "  left:  [{ label:\"Home\", onClick:() => open(\"/\", \"_self\") }],"
    },
    {
     "type": "code",
     "text": "  right: [{ label:\"GitHub\", onClick:() => open(\"https://github.com/adomm420/LimeDOM\") }],"
    },
    {
     "type": "code",
     "text": "  showTheme: true"
    },
    {
     "type": "code",
     "text": "});"
    },
    {
     "type": "note",
     "text": "For an icon button, pass an element and a name for screen readers: { icon:myIconElement, aria:\"Open settings\", onClick:openSettings }. Add label to show text beside it."
    },
    {
     "type": "note",
     "text": "Button text is never read as HTML. The old html button option was removed in v0.5.9.0; use icon instead."
    },
    {
     "type": "code",
     "text": "LimeDOM.nav.begin(options)"
    },
    {
     "type": "note",
     "text": "Returns {el, left, right}. nav.end() is reserved and does nothing."
    },
    {
     "type": "linknote",
     "text": "Every option, from title to showTheme, is on the nav.begin card.",
     "url": "?f=LimeDOM.nav.begin",
     "label": "the nav.begin card"
    },
    {
     "type": "linknote",
     "text": "Each nav button takes label, icon, aria, title, href, onClick and invert; an html key is rejected with a warning.",
     "url": "?f=LimeDOM.nav.begin",
     "label": "the nav.begin card"
    }
   ]
  },
  {
   "id": "limedom-radio",
   "title": "LimeDOM Radio",
   "tags": [
    "limedom",
    "limedom-radio",
    "music",
    "player",
    "radio",
    "stop",
    "timer"
   ],
   "summary": "A standalone single-track radio player: player.css and player.js, no LimeDOM calls needed.",
   "call": "<link rel=\"stylesheet\" href=\"player.css\">\n<script defer src=\"player.js\"></script>\n<div id=\"radio\"></div>",
   "demos": [
    "radio-player"
   ],
   "see": [
    "pages"
   ],
   "blocks": [
    {
     "type": "note",
     "text": "Radio is a standalone single-track player. No PHP or LimeDOM calls are needed; include player.css and player.js in the head."
    },
    {
     "type": "note",
     "text": "No music is bundled with LimeDOM. Supply your own audio file at the relative path configured in player.js, and match its file name, capitalisation and extension exactly."
    },
    {
     "type": "code",
     "text": "<link rel=\"stylesheet\" href=\"player.css\">"
    },
    {
     "type": "code",
     "text": "<script defer src=\"player.js\"></script>"
    },
    {
     "type": "note",
     "text": "Add <div id=\"radio\"></div> to place the player. Without that target it mounts as the first card in a LimeDOM page."
    },
    {
     "type": "note",
     "text": "The ∞ button opens a stop-timer panel. Set hours and minutes separately with plus and minus, like an alarm clock."
    },
    {
     "type": "note",
     "text": "Set the track at the top of player.js. See PLAYER.md for hosting, volume, autoplay and embed details."
    }
   ]
  }
 ],
 "log": [
  {
   "version": "0.6.5.8",
   "date": "2026-12-25",
   "home": [
    "Link cards show a useful title, such as adomm420/Ping-Monitor, also when no title can be looked up."
   ],
   "notes": [
    {
     "text": "A link card now starts with the path of its address, so a GitHub link shows adomm420/Ping-Monitor instead of github.com. LimeDOM.add.webpage(address, {title, description}) shows your own text and looks nothing up.",
     "topic": "content"
    },
    {
     "text": "Titles that were looked up stay in the browser for 7 days, for at most 50 addresses. Cards with the same address share one request, and after a service reports its limit it is asked no more until that limit ends. Screen readers hear the title of each card, not only its domain.",
     "topic": "content"
    },
    {
     "text": "GitHub users and repositories are now read from GitHub's own public API, so their cards show the live name and description. No key or cookie is sent.",
     "topic": "content"
    },
    "LimeDOM starts when the browser blocks storage. Before, it stopped while reading the saved theme."
   ]
  },
  {
   "version": "0.6.5.7",
   "date": "2026-12-25",
   "home": [
    "In Docs, the search, a function and its demo now sit side by side."
   ],
   "notes": [
    "Every card in Docs is one column wide. In three columns the search, the description of a function and its demo start side by side; in two columns the description is below the search and the demo beside them. Guides and properties follow the same rule, and phones are unchanged.",
    "A guide found by a search in the Log is one column wide too. Long card titles in guides wrap instead of being cut off on wide screens."
   ]
  },
  {
   "version": "0.6.5.6",
   "date": "2026-12-25",
   "home": [
    "The Docs page no longer shows the radio player. The other pages keep it."
   ],
   "notes": [
    {
     "text": "The Docs page no longer shows the radio player and no longer loads its files. Home, About, Demo and Log keep the player, and the LimeDOM Radio guide now says where it is.",
     "topic": "limedom-radio"
    }
   ]
  },
  {
   "version": "0.6.5.5",
   "date": "2026-12-25",
   "home": [
    "The Docs search takes one column, with the function groups beside it."
   ],
   "notes": [
    {
     "text": "The search on the Docs index is one column wide again, like the function groups. It is the first card of the left column, below the category links, and the groups fill the space beside and under it. The search field also stays in place when a search finds nothing."
    }
   ]
  },
  {
   "version": "0.6.5.4",
   "date": "2026-12-25",
   "home": [
    "File imports are more reliable: the newest file wins, results stay inside their dialog, very long lists give a note instead of a chart, and empty files say so. See the Log for the details."
   ],
   "notes": [
    {
     "text": "A file field with import now keeps only the newest file's result. Choosing a new file while an earlier one is still being read drops the earlier result and its error note, also when the new file is refused, for example for its size. onFile is still called for each file that passes the field's checks, and two files chosen one after the other, each fully read, still give two results.",
     "topic": "countdown-files"
    },
    {
     "text": "Import inside a dialog now shows its results and error notes inside that dialog, directly after the form, oldest first, and they go when the dialog closes. Fields on the page are unchanged.",
     "topic": "dialogs-and-notifications"
    },
    {
     "text": "An import of more than 10,000 chart values shows a note with the count instead of an unreadable chart, and repeated words count as one value per different word. LimeDOM.add.chart and LimeDOM.add.chartfile called directly have no limit, and bar charts no longer fail on very long lists.",
     "topic": "tables-charts"
    },
    {
     "text": "Table mode shows the existing empty-file notes: an empty or blank file shows \"Empty file\" and a header-only CSV shows \"No data rows\", instead of a blank card.",
     "topic": "countdown-files"
    },
    {
     "text": "The Docs index now shows the category links first, then the search box, then the list; with the player on a wide screen the links sit beside it. The links stay during a search; pressing one clears the search and goes to that group, and Back returns to the search."
    }
   ]
  },
  {
   "version": "0.6.5.3",
   "date": "2026-12-25",
   "home": [
    "The searchable docs now give every function its own container, and its demo in the card right below it. Three guide pages folded into the containers."
   ],
   "notes": [
    {
     "text": "The docs give every public function its own container: the signature, parameters with types, defaults and required state, return values, errors and the function's own changelog. The demo follows in its own card directly below the reference card, so the reference and the running example sit together. The guides keep their walkthroughs and link to the containers instead of repeating option tables."
    },
    {
     "text": "Three guide pages are gone after a fact check: Common field options, Field builders and the Cheat Sheet. Their facts were merged into the function containers. The old Common field options address now opens the form.add.input container.",
     "topic": "api-overview"
    },
    {
     "text": "The Docs index starts with a row of links to the groups, and the search card counts functions and properties separately: 148 functions and 30 properties. Docs search opens whole guides and no longer hides table rows inside a guide. In the Log, the My links and Image album demos wait behind their Show demo button instead of opening on their own."
    },
    {
     "text": "The router example on the Demo page gained a Go to Vesper button that calls LimeDOM.router.go(\"/tracks/:id\", {params:{id:2}}) and opens the second track's page."
    }
   ]
  },
  {
   "version": "0.6.5.2",
   "date": "2026-12-25",
   "home": [
    "Breaking change: the standalone file picker is gone and its work moved into the file field. Drop a CSV, TSV, JSON or ping log on a file field with import:true to see it drawn. See the Log for the migration."
   ],
   "notes": [
    {
     "text": "Breaking: LimeDOM.add.filepicker is removed, with no alias or wrapper. Its work moved into the file field. Old: LimeDOM.add.filepicker({title:\"Drop a file\", hint:\"CSV or JSON\", accept:\".csv,.json\", mode:\"table\"}). New: LimeDOM.add.form().add.file({label:\"Data file\", dragDrop:true, dropTitle:\"Drop a file\", dropHint:\"CSV or JSON\", accept:\".csv,.json\", import:{mode:\"table\"}}). An onfile(file, url) callback becomes import:{onFile}, title2 becomes import:{title} and limit becomes import:{limit}. The old picker read 30 ping lines by default; import now reads 20 (import:{limit} changes it). The old picker headed results with title2 or title, else \"Chart\" or \"Ping averages\"; import now titles charts with the file's name and ping logs \"Ping Averages\", and import:{title} chooses your own."
    },
    {
     "text": "The new import option on form.add.file reads the first dropped or chosen file at once: by the file's name, a .txt with ping-style lines draws ping averages, another .txt shows its first 10 lines, and everything else draws a chart from CSV, TSV or JSON. import:{mode:\"chart\"|\"table\"|\"raw\"|\"pinglog\"} fixes the kind; the rest of the object goes to the chart. The file stays selected, the result is a new card on the page, and nothing is uploaded. The stand-alone LimeDOM.add.file (a plain native input), LimeDOM.upload, add.chartfile and add.chartfilePingLog are unchanged.",
     "topic": "countdown-files"
    },
    {
     "text": "The searchable docs gained a php.net-style parameter reference for every public function: a signature line, a table of options with types, defaults and required state, callback shapes, returns and limits, beside the live demos. Shared option groups are written once and linked, not duplicated."
    }
   ]
  },
  {
   "version": "0.6.5.1",
   "date": "2026-12-25",
   "notes": [
    {
     "text": "Building a release package now reports the raw, gzip and Brotli sizes of each exported file automatically. The report is part of the private build process only: it is not a browser tool, it adds no API, and no sizes are published. Nothing changes for pages that use LimeDOM."
    }
   ]
  },
  {
   "version": "0.6.5.0",
   "date": "2026-12-25",
   "home": [
    "The public LimeDOM.js download is now minified automatically when the package is built. Same API, same examples, and pages need no build step — include the file as before."
   ],
   "notes": [
    {
     "text": "The public LimeDOM.js file is minified automatically when the release package is built. The readable source is kept privately and is not part of the package; only the exported public file changes. Pages that use LimeDOM need no build step and no new tool: the API, the examples, LimeDOM.css and the player are unchanged. No file sizes are promised; they can change from version to version."
    }
   ]
  },
  {
   "version": "0.6.4.1",
   "date": "2026-12-24",
   "home": [
    "Hold a phone sideways: the navbar and the page header take less height, so more of the page fits. Buttons stay big enough to tap."
   ],
   "notes": [
    {
     "text": "Landscape: a landscape window at least 521px wide and at most 480px tall — usually a phone held sideways, but also a desktop window that short — now gets a slimmer navbar and page header. The bar goes from 53px to about 39px, the gap to the page header from 40px to 10px, and the page's content starts about 80px higher. Buttons keep 32px, the safe-area padding is honoured, the bar still sticks to the top, and links stop just below it. Other sizes keep the usual look, and turning the phone applies the right one. CSS only; no API change.",
     "topic": "page-layout"
    }
   ]
  },
  {
   "version": "0.6.4.0",
   "date": "2026-12-23",
   "home": [
    "Translations: LimeDOM.language.set() puts LimeDOM's words, and the page's own, into another language. Optional and opt-in; a page that never calls it works as before. See the Translations topic and the offline example in Demo."
   ],
   "notes": [
    {
     "text": "Added LimeDOM.language.set(tag, dictionary, {fallback}): LimeDOM's own words and the page's show in another language. Built-in keys start with \"ld.\"; own keys can be anything else. Plural forms {one, few, many, other...} are chosen by count (\"other\" required) and {name} placeholders are replaced once, as text only. text(), number(), date(), locale, defaults and reset() complete the API, and set() also sets <html lang>, so screen readers use the right voice. A control keeps the language it was built with, and a page that never calls set() works as before.",
     "topic": "translations"
    },
    {
     "text": "Numbers and dates in messages, percentages, dates in data tables and data table sorting follow the set language; a data table sorts in the language it was built with. Numbers in table cells and charts are not reformatted: give a column format: v => LimeDOM.language.number(v). Errors from data.fetch() and upload() can have a translated message; name, status and data never are.",
     "topic": "translations"
    },
    {
     "text": "Docs and Log: clearing a topic search, Escape, or moving from a no-match query back to empty now restores every hidden table row on plain cards, instead of leaving the rows at the last query's filter."
    },
    {
     "text": "Docs and Log: searching again after demos had already waited behind Show demo buttons now promotes them to live demos as slots free up, instead of leaving the new results with buttons and no demos. Search results show up to three live demos; when the search changes, waiting demos take any free places and the rest keep their Show demo button."
    },
    {
     "text": "Docs, Log, Demo and Home: the Show demo control is a green button named after its demo, and pressing it moves keyboard focus to that demo's Result label instead of losing it. Open in Demo looks like the same button and stays a real link. The first topic result keeps the page gap to the card above, Result labels sit half a gap above their demos, and Home's Try the Demo card shows an Open the Demo button."
    }
   ]
  },
  {
   "version": "0.6.3.0",
   "date": "2026-12-23",
   "home": [
    "Loading data: one wrapper for loading, empty and error, with Retry. See the Loading data topic and the offline demos in Demo.",
    "Comboboxes can search a server as the visitor types; a failed search never locks the form."
   ],
   "notes": [
    {
     "text": "Added LimeDOM.add.load(source, build, opts): one wrapper for loading, empty and error states with Retry, for cards, tables and charts alike. source is a URL read as JSON, or a function ({signal}) => data or a promise, which covers text, POST and several requests at once. reload() asks the same question again, update(data) runs instead of a rebuild while content is showing, and each request has its own signal, aborted by reload(), remove(), LimeDOM.ui.dispose, leaving a router view or a live rebuild. Late answers from an older request are never shown.",
     "topic": "loading-data"
    },
    {
     "text": "Loading shows the existing placeholder lines, an empty answer shows \"Nothing to show yet.\", and a failed load shows \"Could not load this.\" with a Retry button. While content is showing, a reload keeps it visible and marks the region aria-busy; a failed reload keeps the old content below the error line, and after a 401 or 403 the old content is disposed. Status changes are announced to screen readers after one second.",
     "topic": "loading-data"
    },
    {
     "text": "Added LimeDOM.data.fetch(url, {as, timeout, signal, ...fetchOptions}): the browser's fetch with as (\"json\", the default, or \"text\") and a timeout in milliseconds that covers reading the body. Every failure rejects: HttpError carries status and data (\"The server answered 404.\"), with messages for unreadable JSON, an unreachable server, a timeout and cancellation; if cancellation and the timeout both happen, the one that came first is reported. error.data is for code and is never shown automatically. LimeDOM.upload is unchanged.",
     "topic": "loading-data"
    },
    {
     "text": "A combobox can now search a server: options may be a function (text, {signal}) => array or promise of an array, with searchDelay (250 ms), searchMin (1 character), known and searchText. Results appear in the server's order with no second filter, so the server may match on other names or spellings, and should return at most about 50. Searching never fires change or makes the form dirty.",
     "topic": "searchable-choice"
    },
    {
     "text": "A failed search says \"Could not load options. Tap the field or press the down arrow to try again.\" and never locks the form: the down arrow, Enter, a tap on the field or more typing tries again, Escape goes back to the earlier choice, and the field can be cleared. While a search is unfinished, submitting shows \"Choose an option from the list.\"; the choice itself has not changed.",
     "topic": "searchable-choice"
    },
    {
     "text": "Disabling or hiding a server-search field through LimeDOM, or setting its value — including the saved value again — ends an active search. A page that disables an ancestor of the field directly, without LimeDOM, can leave the request running: its result is ignored while the field is disabled, the list closes and the label goes back.",
     "topic": "searchable-choice"
    },
    {
     "text": "The navbar sticks to the top of the window, so in-page anchors and focused controls stop just below the menu. Sticking needs :has() support in the browser, and a site rule that sets a fixed height on the body can stop it, because a sticky navbar cannot leave the body.",
     "topic": "page-layout"
    },
    {
     "text": "load is an add name of its own now, so LimeDOM.component(\"load\", ...) throws, as with every add name. Rename a component that already uses the word.",
     "topic": "custom-components"
    },
    {
     "text": "Search results on Docs and Log group each topic into one card: title, summary, how to call it, the rules, the example code with the live result under it, the topic's changelog notes and see-also links. At most three live demos run at once; the rest wait behind a Show demo button, examples that take over the page run in Demo, and a version search shows the log entry first. Two new demos run on simulated data, so the package needs no server."
    }
   ]
  },
  {
   "version": "0.6.2.0",
   "date": "2026-12-23",
   "notes": [
    {
     "text": "Added LimeDOM.router(routes, {title}): pages without reloading. Each route function receives {params, query, path, onRemove}. LimeDOM.router.go(path, {params, query, replace}) moves the visitor, LimeDOM.router.link(path, {params, query}) builds an address, LimeDOM.router.path is the current page and LimeDOM.router.stop() ends the router.",
     "topic": "pages"
    },
    {
     "text": "Addresses look like #/tracks/42?sort=plays and work on any static host. Only addresses starting with #/ belong to the router; other hashes stay ordinary links. The page sits below content added before router(), and content added after it goes with the current page.",
     "topic": "pages"
    },
    {
     "text": "Fixed words win over :names in any order. A final slash is ignored, capitals matter, the first value of a repeated query name wins, and \"*\" only works alone. Without \"*\" a \"Page not found\" card appears. params and query are decoded text from the visitor; the server decides what someone may see.",
     "topic": "pages"
    },
    {
     "text": "Views build without waiting; a failing one shows a short card, logs the error and is tried again next visit. Leaving a page cleans up everything in it, closes open dialogs and the image viewer, and runs onRemove(fn). Toasts stay.",
     "topic": "pages"
    },
    {
     "text": "Browser tab title: \"Heading - Site title\", unless title() or the page sets one; LimeDOM.page.title inside a page also changes the visible header for later pages. Focus goes to the page's first heading, new pages start at the top, if a page would begin below the screen it scrolls to the page's start, and Back and Forward restore scrolling.",
     "topic": "pages"
    },
    {
     "text": "go() to the current address does nothing. During a build it replaces the entry, so Back is not trapped, and after 10 redirects in a row a short error appears. Inside a live region, dialog or component builder go() waits for the build, and the last call wins. There is no unsaved-changes warning: use form.connect(state) to keep a draft. history.state gets one extra ldPage entry, so keep your own state a plain object.",
     "topic": "pages"
    },
    {
     "text": "Added LimeDOM.add.link(label, address, {newTab}). The label is text; an unsafe or missing address shows plain text with a console warning. The current page's link gets aria-current=\"page\" and a thicker underline; in the nav, the nearest parent page is marked with aria-current=\"true\", and \"/\" is never a parent. Nav items accept href, and onClick does not run for clicks that open a new tab or window. The word \"link\" cannot be used as a component name.",
     "topic": "pages"
    },
    {
     "text": "Link card icons that failed are retried when the browser is back online.",
     "topic": "content"
    },
    {
     "text": "A double slash address no longer marks Home, and the theme button in a navbar keeps following the theme.",
     "topic": "navbar"
    }
   ],
   "home": [
    "Pages without reloading: try the three-page example in Demo. Press Start; the example opens at the bottom of the page, below all the cards. Use its links and the Back button.",
    "LimeDOM.add.link(label, address) makes a plain link that can lead into the router."
   ]
  },
  {
   "version": "0.6.1.0",
   "date": "2026-12-23",
   "notes": [
    {
     "text": "Added LimeDOM.component(name, build): define a reusable piece once, then place it with LimeDOM.add[name](props). The handle has el, update(props) and remove(), plus the methods the build returns.",
     "topic": "custom-components"
    },
    {
     "text": "Component names start with a letter and use letters, numbers, _ and $, and must be new. The word \"then\" cannot be used as a name. update(props) replaces the props without merging, a failed update is logged and a later one can recover, and builders cannot be async.",
     "topic": "custom-components"
    },
    {
     "text": "onRemove(fn) cleans up timers, listeners and state.watch() before each rebuild and on removal. Returned methods last only as long as their build. Components are not available on form.add, rows or fieldsets. An outer component's onRemove can still call the methods of components inside it, for example to save a draft.",
     "topic": "custom-components"
    },
    {
     "text": "Plain tables keep words and numbers whole and scroll sideways when too wide.",
     "topic": "tables-charts"
    },
    {
     "text": "Link cards drop a site icon that fails to load.",
     "topic": "content"
    },
    {
     "text": "LimeDOM.ui.dispose() logs a failing cleanup and continues with the rest.",
     "topic": "cleaning-up"
    }
   ],
   "home": [
    "Custom components: define a piece once, place it anywhere with LimeDOM.add[name](props).",
    "Tables keep words whole and scroll sideways when too wide."
   ]
  },
  {
   "version": "0.6.0.0",
   "sep": "·",
   "date": "2026-12-23",
   "notes": [
    {
     "text": "New: LimeDOM.state() makes one shared object for a page. Read values with get(), change them with set(), go back to the start with reset() and react to changes with watch().",
     "topic": "shared-data"
    },
    {
     "text": "New: LimeDOM.add.live(state, build) draws a region that rebuilds only when a value it read changes. Buttons keep focus across rebuilds, and content stays after stop().",
     "topic": "shared-data"
    },
    {
     "text": "New: form.connect(state, names?) links a form and a state both ways. Password and hidden inputs join only when the page names them, and files never enter the state.",
     "topic": "shared-data"
    },
    "New: docs and log have a search box. The text lives in one file, content.js, and the page templates in pages.js, so the package now has 18 files.",
    "Fixed: two lines of code showing as text at the bottom of the About page.",
    {
     "text": "Shared data is optional and existing pages work as before.",
     "topic": "shared-data"
    }
   ],
   "home": [
    "Try Shared data in Demo. Type a track name and a number of plays, and the summary follows at once. Add one play moves the same values."
   ]
  },
  {
   "version": "0.5.9.0",
   "sep": "·",
   "date": "2026-12-23",
   "notes": [
    {
     "text": "New: form.add.combobox() is a dropdown you can search. It supports groups, disabled options and the keyboard. Text that matches no option is never submitted.",
     "topic": "searchable-choice"
    },
    {
     "text": "New: LimeDOM.ui.dispose(element) cleans up a section you are discarding. theme.onChange() now returns a function that stops the listener.",
     "topic": "cleaning-up"
    },
    {
     "text": "Changed: navbar buttons take icon, a ready-made element, instead of the undocumented html option. Give icon-only buttons an aria name.",
     "topic": "navbar"
    },
    {
     "text": "Fixed: charts and countdowns removed from the page no longer keep running. A dropdown created disabled can be enabled even if its first option is disabled.",
     "topic": "tables-charts"
    }
   ],
   "home": [
    "Try Searchable choice in Demo. Type part of a name, move with the arrow keys and press Enter to choose."
   ]
  },
  {
   "version": "0.5.8.0",
   "sep": "·",
   "date": "2026-12-23",
   "notes": [
    {
     "text": "New: upload progress in forms and LimeDOM.upload(), dialogs, confirmations, toasts, tooltips, tabs, accordions, progress bars and loading placeholders.",
     "topic": "uploads-and-progress"
    },
    {
     "text": "New: add.dataTable() with sorting, filtering, pages and CSV export, add.line() charts and CSV helpers. Existing calls keep working.",
     "topic": "data-tables-and-csv"
    },
    {
     "text": "Security: add.webpage() no longer turns javascript: or other unsafe addresses into links. Update if you show addresses from other people.",
     "topic": "content"
    },
    {
     "text": "Fixed: bar charts now draw negative values below the axis instead of labelling them 0. Hidden charts no longer redraw on every frame. Charts describe their values to screen readers.",
     "topic": "tables-charts"
    }
   ],
   "home": [
    "Sort and filter the Track library in Demo, open a dialog, switch tabs or run the simulated upload. Everything runs in your browser."
   ]
  },
  {
   "version": "0.5.6.0",
   "sep": "·",
   "date": "2026-12-23",
   "notes": [
    {
     "text": "form.add.file() now accepts dragDrop, dropTitle and dropHint. Enable multiple for batches, append to keep earlier files, duplicates:false to skip metadata matches and sortable for Move up and Move down.",
     "topic": "multiple-files"
    },
    {
     "text": "Previews, validation and FormData use the same order. The standalone filepicker still imports one file at a time. Try Multiple files in Demo.",
     "topic": "multiple-files"
    }
   ],
   "home": [
    "Open Multiple files in Demo. Add a second batch, move a file up or down, then select Preview files to check the order. The demo does not upload files."
   ]
  },
  {
   "version": "0.5.5.0",
   "sep": "·",
   "date": "2026-12-23",
   "notes": [
    {
     "text": "Use form.removeField(name) to discard a field or form.destroy() to close a form. Re-enabled radio groups now enforce required choices, conditional values return and disabled lists stay disabled.",
     "topic": "forms"
    }
   ],
   "home": [
    "Use form.removeField(name) to discard a field or form.destroy() to close a form. Re-enabled radio groups now enforce required choices, conditional values return and disabled lists stay disabled."
   ]
  },
  {
   "version": "0.5.4.2",
   "sep": "·",
   "date": "2026-12-22",
   "notes": [
    {
     "text": "The playlist preview now trims names and flags blank credits. The forms guide explains indexed errors and which checks belong on your server. No backend is bundled.",
     "topic": "forms"
    }
   ],
   "home": [
    "Try Build a playlist in Demo. Add a credit to see inline validation and use the error summary to return to the field. Your entries stay in the browser."
   ]
  },
  {
   "version": "0.5.4.0",
   "sep": "·",
   "date": "2026-12-22",
   "notes": [
    {
     "text": "Forms now support grouped choices, conditional fieldsets, responsive rows, file checks and structured repeat groups. Fixed cancelled resets, disabled selections, repeated names, hidden repeat actions and blur summaries.",
     "topic": "forms"
    }
   ],
   "home": [
    "Build a playlist with selectable moods, artist credits and a local cover preview. Try reordering credits in the demo."
   ]
  },
  {
   "version": "0.5.3.28",
   "sep": "·",
   "date": "2026-12-22",
   "notes": [
    {
     "text": "Try Build a playlist in Demo. Add artists and turn on Repeat to choose how many times to play. Forms can now check multiple fields together and wait for asynchronous validation.",
     "topic": "forms"
    }
   ],
   "home": [
    "Try Build a playlist in Demo. Add artists and turn on Repeat to choose how many times to play. Forms can now check multiple fields together and wait for asynchronous validation."
   ]
  },
  {
   "version": "0.5.3.27",
   "sep": "·",
   "date": "2026-12-22",
   "notes": [
    {
     "text": "Forms now support grouped fields, inline validation, named files, reset, change tracking and asynchronous submission with field errors. Try Build a playlist in Demo.",
     "topic": "forms"
    }
   ],
   "home": [
    "Forms now support grouped fields, inline validation, named files, reset, change tracking and asynchronous submission with field errors. Try Build a playlist in Demo."
   ]
  },
  {
   "version": "0.5.3.26",
   "sep": "—",
   "date": "2026-12-17",
   "notes": [
    {
     "text": "The radio stop timer is now an alarm-style panel. Open it from the infinity button and use plus and minus to set hours and minutes separately. Infinity keeps playing forever and the countdown still follows playback.",
     "topic": "limedom-radio"
    }
   ],
   "home": [
    "The radio stop timer is now an alarm-style panel. Open it from the infinity button and use plus and minus to set hours and minutes separately. Infinity keeps playing forever and the countdown still follows playback."
   ]
  },
  {
   "version": "0.5.3.25",
   "sep": "—",
   "date": "2026-12-17",
   "notes": [
    {
     "text": "The radio has a stop timer button. It starts at infinity for endless listening, cycles through whole-hour countdowns shown as HH:MM:SS, and returns to zero on the next click. At zero the music stops and the button resets to infinity.",
     "topic": "limedom-radio"
    }
   ],
   "home": [
    "The radio has a stop timer button. It starts at infinity for endless listening, cycles through whole-hour countdowns shown as HH:MM:SS, and returns to zero on the next click. At zero the music stops and the button resets to infinity."
   ]
  },
  {
   "version": "0.5.3.24",
   "sep": "—",
   "date": "2026-12-17",
   "notes": [
    {
     "text": "Radio docs, examples and release notes are synced across the pages.",
     "topic": "limedom-radio"
    }
   ],
   "home": [
    "Radio docs, examples and release notes are synced across the pages."
   ]
  },
  {
   "version": "0.5.3.23",
   "sep": "—",
   "date": "2026-12-17",
   "notes": [
    {
     "text": "LimeDOM Radio now fits in one card alongside the other page content. The standalone player keeps its original layout.",
     "topic": "limedom-radio"
    }
   ],
   "home": [
    "LimeDOM Radio now fits in one card alongside the other page content. The standalone player keeps its original layout."
   ]
  },
  {
   "version": "0.5.3.22",
   "sep": "—",
   "date": "2026-12-17",
   "notes": [
    {
     "text": "Radio saves Play before loading and stops the timer while paused. Open the radio in a new tab to keep listening through page refreshes.",
     "topic": "limedom-radio"
    }
   ],
   "home": [
    "Radio saves Play before loading and stops the timer while paused. Open the radio in a new tab to keep listening through page refreshes."
   ]
  },
  {
   "version": "0.5.3.21",
   "sep": "—",
   "date": "2026-12-17",
   "notes": [
    {
     "text": "LimeDOM Radio remembers listening and mute in this tab. Reloading rejoins the live loop when allowed. Pause keeps it silent.",
     "topic": "limedom-radio"
    }
   ],
   "home": [
    "LimeDOM Radio remembers listening and mute in this tab. Reloading rejoins the live loop when allowed. Pause keeps it silent."
   ]
  },
  {
   "version": "0.5.3.20",
   "sep": "—",
   "date": "2026-12-17",
   "notes": [
    {
     "text": "LimeDOM Radio now loops one track in the standalone player and on all five static pages.",
     "topic": "limedom-radio"
    },
    {
     "text": "Playback starts at 10% volume. Pause stops listening and Play rejoins the current point in the loop.",
     "topic": "limedom-radio"
    }
   ],
   "home": [
    "LimeDOM Radio now loops one track in the standalone player and on all five static pages.",
    "Playback starts at 10% volume. Pause stops listening and Play rejoins the current point in the loop."
   ]
  },
  {
   "version": "0.5.3.19",
   "sep": "—",
   "date": "2026-12-17",
   "notes": [
    {
     "text": "CSV, TSV and JSON imports check file names and types and report invalid chart values.",
     "topic": "countdown-files"
    },
    {
     "text": "Expired countdowns finish immediately. The navigation wraps on small screens.",
     "topic": "countdown-files"
    },
    {
     "text": "Use Enter or Space for images and file selection. Arrow keys browse the album and Escape closes it.",
     "topic": "content"
    }
   ],
   "home": [
    "CSV, TSV and JSON imports check file names and types and report invalid chart values.",
    "Expired countdowns finish immediately. The navigation wraps on small screens.",
    "Use Enter or Space for images and file selection. Arrow keys browse the album and Escape closes it."
   ]
  },
  {
   "version": "0.5.3.10",
   "sep": "—",
   "date": "2025-09-12",
   "label": "Stable",
   "notes": [
    {
     "text": "Images: Album mode default (single preview → overlay). Use { grid: true } for thumbnails.",
     "topic": "content"
    },
    {
     "text": "Charts: Theme-aware via CSS vars (--chart-bg, --chart-axis, --chart-text), auto blend dark/light.",
     "topic": "tables-charts"
    },
    "Synced files: LimeDOM.js, LimeDOM.css, demo.html."
   ],
   "home": [
    "Images: Album mode default (single preview → overlay). Use { grid: true } for thumbnails.",
    "Charts: Theme-aware via CSS vars (--chart-bg, --chart-axis, --chart-text), auto blend dark/light.",
    "Synced files: LimeDOM.js, LimeDOM.css, demo.html."
   ]
  },
  {
   "version": "0.5.3.9",
   "sep": "—",
   "date": "2025-09-10",
   "label": "Stable",
   "notes": [
    "Improved Light Scheme palette; theme-aware charts; fixed .btn-invert toggle; tuned navbar hover."
   ],
   "home": [
    "Improved Light Scheme palette; theme-aware charts; fixed .btn-invert toggle; tuned navbar hover."
   ]
  },
  {
   "version": "0.5.3.8",
   "sep": "—",
   "date": "2025-09-09",
   "label": "Stable",
   "notes": [
    {
     "text": "Introduced navbar API; dark/light scheme toggle; extended Light palette; partial chart updates.",
     "topic": "navbar"
    }
   ],
   "home": [
    "Introduced navbar API; dark/light scheme toggle; extended Light palette; partial chart updates."
   ]
  },
  {
   "version": "0.5.2.7",
   "sep": "—",
   "date": "2025-09-08",
   "notes": [
    {
     "text": "Theme-aware chart rendering via chartColors(); redraw on theme toggle; vars missing at this stage.",
     "topic": "tables-charts"
    }
   ]
  },
  {
   "version": "0.5.2.6",
   "sep": "—",
   "date": "2025-09-07",
   "notes": [
    "Fixed Light palette; explicit colors; navbar CSS + .btn styling; initial toggle hover rules."
   ]
  },
  {
   "version": "0.5.2.5",
   "sep": "—",
   "date": "2025-09-05",
   "label": "Stable",
   "notes": [
    "Reset baseline with Light/Dark palettes and working demo."
   ]
  },
  {
   "version": "0.5.2.1",
   "sep": "—",
   "date": "2025-09-09",
   "label": "Stable",
   "notes": [
    "Build numbering introduced as regression tracker."
   ]
  }
 ],
 "home": {
  "cards": [
   {
    "title": "Welcome to LimeDOM.js",
    "blocks": [
     {
      "type": "note",
      "text": "A minimal-effort JavaScript framework for building neat, responsive HTML UIs. Cards, charts, tables, images, all in one tiny API — no dependencies."
     },
     {
      "type": "link",
      "url": "https://github.com/adomm420/LimeDOM"
     }
    ]
   },
   {
    "title": "Key Features",
    "blocks": [
     {
      "type": "table",
      "rows": [
       {
        "Feature": "Cards & Layouts",
        "Value": "Columns and grid modes"
       },
       {
        "Feature": "Images",
        "Value": "Albums with overlay navigation"
       },
       {
        "Feature": "Charts",
        "Value": "Bar, line & pie, fully theme-aware"
       },
       {
        "Feature": "Countdowns",
        "Value": "Timers with progress bar"
       },
       {
        "Feature": "Forms",
        "Value": "Conditional fields, repeatable rows and validation"
       },
       {
        "Feature": "Attachments",
        "Value": "Select, preview, reorder and remove multiple files"
       },
       {
        "Feature": "File import",
        "Value": "Import one chart or ping log at a time"
       },
       {
        "Feature": "Data tables",
        "Value": "Sort, filter, page and export to CSV"
       },
       {
        "Feature": "Loading data",
        "Value": "Loading, empty and error with Retry"
       },
       {
        "Feature": "Translations",
        "Value": "Opt-in other-language words, numbers and dates"
       },
       {
        "Feature": "Panels",
        "Value": "Dialogs, tabs, accordions and notifications"
       },
       {
        "Feature": "Navbar",
        "Value": "Custom buttons + Dark/Light toggle"
       },
       {
        "Feature": "Radio",
        "Value": "Single-track player, loops one song"
       }
      ]
     }
    ]
   },
   {
    "title": "Try the Demo",
    "blocks": [
     {
      "type": "note",
      "text": "Build a playlist, arrange files or import a chart. The previews run in your browser."
     },
     {
      "type": "link",
      "url": "demo.html",
      "server": "/demo",
      "label": "Open the Demo"
     }
    ]
   },
   {
    "title": "Quick Start",
    "blocks": [
     {
      "type": "note",
      "text": "Include LimeDOM in your project:"
     },
     {
      "type": "code",
      "text": "<link rel=\"stylesheet\" href=\"LimeDOM.css\">"
     },
     {
      "type": "code",
      "text": "<script src=\"LimeDOM.js\"></script>"
     },
     {
      "type": "linknote",
      "text": "Keep the file names exactly as they are, capital letters included: a page can work on your computer and break once it is online.",
      "label": "File names and capital letters",
      "url": "docs.html#file-names",
      "server": "/docs#file-names"
     }
    ]
   }
  ],
  "links": [
   "github.com/adomm420",
   {
    "url": "linktr.ee/adomm420",
    "title": "adomm420 Official: TikTok, Instagram, X, Twitch, Threads | Linktree",
    "description": "Gamer, programmer, developer"
   },
   {
    "url": "adomm420.eu",
    "title": "@adomm420",
    "description": "@adomm420 Projects and Social Media Links"
   }
  ]
 },
 "about": [
  {
   "title": "About LimeDOM.js",
   "blocks": [
    {
     "type": "note",
     "text": "LimeDOM.js is a minimal-effort JavaScript framework for building neat, responsive HTML UIs. It comes with a tiny API for creating dashboards, config boards, and UI elements — all without external dependencies."
    },
    {
     "type": "link",
     "url": "github.com/adomm420/LimeDOM"
    }
   ]
  },
  {
   "blocks": [
    {
     "type": "note",
     "text": "🖼 Cards & Layouts — Masonry (\"columns\") and grid modes; responsive by default."
    },
    {
     "type": "note",
     "text": "📋 Copy to Clipboard — Copy buttons with hex swatch previews + \"Copied!\" feedback."
    },
    {
     "type": "note",
     "text": "🌐 Webpage Cards — Auto title/description/favicon; graceful fallback to the path or domain of the address."
    },
    {
     "type": "note",
     "text": "📝 Notes & Quotes — Simple styled blocks for text or citations."
    },
    {
     "type": "note",
     "text": "🖼 Images — Album by default (single preview → overlay with ←/→); { grid:true } for thumbnails; smart cursor."
    },
    {
     "type": "note",
     "text": "📊 Tables & Charts — Arrays/objects/CSV → tables; bar & pie charts; theme-aware via CSS vars; custom palettes."
    },
    {
     "type": "note",
     "text": "⏳ Countdown — Tiles (days/hours/mins/secs), progress bar (when start provided), pulse when <10s."
    },
    {
     "type": "note",
     "text": "Forms: validate inputs, show conditional fields and manage repeatable groups. Remove a field or retire the entire form when a view closes."
    },
    {
     "type": "note",
     "text": "Attachments: drop or browse for multiple files, preview images and change the order before submission. Selection alone never uploads files."
    },
    {
     "type": "note",
     "text": "📂 File import — drop or browse one file on a file field; CSV/TSV/JSON → charts; Ping-Check logs → average ping chart."
    },
    {
     "type": "note",
     "text": "Data tables: sort, filter, page and export rows. Line charts and CSV helpers included."
    },
    {
     "type": "note",
     "text": "Dialogs, notifications, tooltips, tabs, accordions and loading states with keyboard support."
    },
    {
     "type": "note",
     "text": "🎛 Navbar — LimeDOM.nav.begin({ title, left, right, showTheme }); sticky bar + built-in Dark/Light toggle."
    },
    {
     "type": "note",
     "text": "🎵 LimeDOM Radio — Single-track player loops one song; volume and mute are remembered in this tab."
    },
    {
     "type": "note",
     "text": "⚡ Zero dependencies — Pure JS + CSS."
    }
   ]
  },
  {
   "title": "Quick Start",
   "blocks": [
    {
     "type": "note",
     "text": "Include LimeDOM.css and LimeDOM.js, then use LimeDOM.* calls inside a <script> block."
    },
    {
     "type": "code",
     "text": "<link rel='stylesheet' href='LimeDOM.css'>"
    },
    {
     "type": "code",
     "text": "<script src='LimeDOM.js'></script>"
    },
    {
     "type": "linknote",
     "text": "Keep the file names exactly as they are, capital letters included: a page can work on your computer and break once it is online.",
     "label": "File names and capital letters",
     "url": "docs.html#file-names",
     "server": "/docs#file-names"
    }
   ]
  }
 ],
 "shared": {
  "filenameCaution": "Keep file names exactly as supplied, including capital letters, and match them in every path in your code. On a case-sensitive server, LimeDOM.js and limedom.js are different names. A page can work locally but fail online. If scripts or styles are missing, check the browser's Network panel for a 404 and compare the requested path with the actual file name."
 },
 "functions": [
  {
   "id": "LimeDOM.begin",
   "group": "Sections",
   "purpose": "Start a section, return its body.",
   "signature": "LimeDOM.begin(title?: string): HTMLDivElement",
   "description": [
    "Starts a section with the given heading and returns its body element, so what is added next lands inside it. A falsy title gives no heading.",
    "At the top level the section becomes a card on the page."
   ],
   "notes": [
    "Calling begin() while a section is open starts a new top-level card; sections do not nest."
   ],
   "params": [
    {
     "name": "title",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Heading of the section."
    }
   ],
   "returns": "The section body element.",
   "errors": [
    "Throws Error inside a live region, a load region or a component build, which own their own content."
   ],
   "see": [
    "LimeDOM.end",
    "LimeDOM.add.note"
   ]
  },
  {
   "id": "LimeDOM.end",
   "group": "Sections",
   "purpose": "Close the section.",
   "signature": "LimeDOM.end(): true",
   "description": [
    "Ends the open section. What is added next lands at the top level again."
   ],
   "returns": "Always true.",
   "see": [
    "LimeDOM.begin"
   ]
  },
  {
   "id": "LimeDOM.add.title",
   "group": "Content builders",
   "purpose": "Set the page heading.",
   "signature": "LimeDOM.add.title(text?: string): void",
   "description": [
    "Sets the heading at the top of the page. It does not change the browser tab's title; LimeDOM.page.title does that."
   ],
   "params": [
    {
     "name": "text",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "The heading. null clears it."
    }
   ],
   "changelog": [
    [
     "0.4.5",
     "Renamed tab.* to add.title and add.subtitle."
    ]
   ],
   "see": [
    "LimeDOM.add.subtitle",
    "LimeDOM.page.title"
   ]
  },
  {
   "id": "LimeDOM.add.subtitle",
   "group": "Content builders",
   "purpose": "Set the page subheading.",
   "signature": "LimeDOM.add.subtitle(text?: string): void",
   "description": [
    "Sets the subheading under the page heading. It does not change the browser tab's title."
   ],
   "params": [
    {
     "name": "text",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "The subheading. null clears it."
    }
   ],
   "changelog": [
    [
     "0.4.5",
     "Renamed tab.* to add.title and add.subtitle."
    ]
   ],
   "see": [
    "LimeDOM.add.title"
   ]
  },
  {
   "id": "LimeDOM.add.note",
   "group": "Content builders",
   "purpose": "A short paragraph.",
   "signature": "LimeDOM.add.note(text?: string): HTMLElement",
   "description": [
    "Adds a paragraph of text. At the top level it sits in its own card; inside a section it fills the section body. The text is never parsed as HTML."
   ],
   "params": [
    {
     "name": "text",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "The text. null gives an empty paragraph."
    }
   ],
   "returns": "The paragraph, or the card holding it at the top level.",
   "see": [
    "LimeDOM.add.quote",
    "LimeDOM.begin"
   ]
  },
  {
   "id": "LimeDOM.add.quote",
   "group": "Content builders",
   "purpose": "A quotation.",
   "signature": "LimeDOM.add.quote(text?: string, author?: string): HTMLElement",
   "description": [
    "Adds a quotation with its author. The author is shown as \"— author\" only when it is not empty. At the top level it sits in its own card."
   ],
   "params": [
    {
     "name": "text",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "The quotation."
    },
    {
     "name": "author",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "The author, shown after an em dash."
    }
   ],
   "returns": "The quotation element, or the card holding it at the top level.",
   "demo": "quote",
   "see": [
    "LimeDOM.add.note"
   ]
  },
  {
   "id": "LimeDOM.add.copy",
   "group": "Content builders",
   "purpose": "A copy-to-clipboard button.",
   "signature": [
    "LimeDOM.add.copy(value: string): HTMLElement",
    "LimeDOM.add.copy(label: string, value: string): HTMLElement",
    "LimeDOM.add.copy(pair: [string, string]): HTMLElement"
   ],
   "description": [
    "Adds a button that copies a value to the clipboard. The value is a string, a label and a value as two arguments, or a [label, value] pair passed as one array; every part becomes a string. With a pair, anything passed as a second argument is ignored.",
    "A value that looks like a colour, for example \"#0af\", gets a swatch beside the label. After a click the button says \"Copied!\" for about a second."
   ],
   "notes": [
    "A clipboard that refuses the copy only reports to the console; nothing is shown to the visitor."
   ],
   "params": [
    {
     "name": "value",
     "type": "string",
     "required": false,
     "default": "",
     "text": "The value to copy, in the one-argument form."
    },
    {
     "name": "label",
     "type": "string",
     "required": false,
     "default": "",
     "text": "The button's label, first in the two-argument form."
    },
    {
     "name": "pair",
     "type": "array",
     "required": false,
     "default": "",
     "text": "A [label, value] pair in the one-argument form."
    }
   ],
   "returns": "The button, or the card holding it at the top level.",
   "demo": "copy-buttons",
   "see": [
    "LimeDOM.data.download"
   ]
  },
  {
   "id": "LimeDOM.add.link",
   "group": "Content builders",
   "purpose": "A link.",
   "signature": "LimeDOM.add.link(label: string, address: string, options?: object): HTMLElement",
   "description": [
    "Adds a link. http, https, mailto, tel and ftp addresses, \"//host\" forms and bare domains are linked; a bare domain gains https. A same-origin local path links in the same tab.",
    "An address none of these fit renders as plain text and a console warning; nothing is thrown. A link to the router's current page is marked aria-current."
   ],
   "params": [
    {
     "name": "label",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The link text. Trimmed; empty falls back to the address."
    },
    {
     "name": "address",
     "type": "string",
     "required": true,
     "default": "",
     "text": "Where the link leads."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Link options.",
     "params": [
      {
       "name": "newTab",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Opens the link in a new tab, with noopener."
      }
     ]
    }
   ],
   "returns": "The link, a span when the address is unsafe, or the card holding it at the top level.",
   "errors": [
    "Throws TypeError when the third argument is null."
   ],
   "changelog": [
    [
     "0.6.2.0",
     "Added LimeDOM.add.link(label, address, {newTab})."
    ]
   ],
   "see": [
    "LimeDOM.add.webpage",
    "router.link"
   ]
  },
  {
   "id": "LimeDOM.add.webpage",
   "group": "Content builders",
   "purpose": "A link preview card.",
   "signature": "LimeDOM.add.webpage(urlLike: string, options?: object): HTMLElement",
   "description": [
    "Adds a card that previews an address: a URL, a bare domain or a local path. Another origin's page opens in a new tab; a same-origin address opens in the same tab. Anything that is neither a web, mail, tel or ftp address nor a safe same-site path shows a card with no link, such as javascript: or data:.",
    "The title starts as the path of the address, such as adomm420/Ping-Monitor for github.com/adomm420/Ping-Monitor, or as the domain when there is no path. A local name is shown as written. For another origin's http(s) page the title and description are then looked up, unless you give a title. A GitHub user or repository is read from api.github.com, any other page through api.microlink.io. If the lookup fails, the first title stays. The favicon is requested for every address.",
    "Titles that were found are kept in the visitor's browser for 7 days, for the latest 50 addresses, in localStorage under ld-previews. Failed lookups are never kept. When GitHub or Microlink answers that its limit is reached, that service is not asked again until the page is loaded again, or until the time it gives, at most 24 hours."
   ],
   "cautions": [
    "Contacts outside services. The favicon comes from Google's favicon service for every address, including same-origin and local paths; it receives the host name only. For a GitHub user or repository, api.github.com receives its name, without a key or cookies, and allows 60 requests an hour. For any other page of another origin, api.microlink.io receives the full address and has a daily limit. A title may therefore not arrive; give title to show your own text without that request. The demo runs only when the reader presses Show demo."
   ],
   "params": [
    {
     "name": "urlLike",
     "type": "string",
     "required": true,
     "default": "",
     "text": "A URL, bare domain or local path."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Your own text for the card.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "",
       "text": "The title, as plain text. When given, the title and description are not looked up. An empty title counts as not given."
      },
      {
       "name": "description",
       "type": "string",
       "required": false,
       "default": "",
       "text": "The line below the title, as plain text. It is kept when a title is looked up. Hidden on screens up to 520 px wide, like every description."
      }
     ]
    }
   ],
   "returns": "The card, in every case, also inside a section.",
   "changelog": [
    [
     "0.4.9",
     "Improved webpage() fallback: a clean hostname is used if metadata fails."
    ],
    [
     "0.5.8.0",
     "Security: add.webpage() shows javascript:, data: and other unsafe addresses as plain text instead of a link."
    ],
    [
     "0.6.5.8",
     "Added the title and description options. Without them the card starts with the path of the address, reads GitHub users and repositories from GitHub, keeps titles it has found for 7 days, and stops asking a service when its limit is reached."
    ]
   ],
   "demo": "my-links",
   "see": [
    "LimeDOM.add.link",
    "LimeDOM.add.images"
   ]
  },
  {
   "id": "LimeDOM.add.images",
   "group": "Content builders",
   "purpose": "An album or thumbnail grid.",
   "signature": "LimeDOM.add.images(list: string|object|array, options?: object): HTMLElement|null",
   "description": [
    "Adds an album or a thumbnail grid of images. By default the first image is shown and the viewer steps through all of them; with grid and at least two items, thumbnails are shown instead.",
    "list is one address, one {src, alt} object, or an array of them; alt defaults to the file name. A null entry throws; an object without src is not skipped."
   ],
   "params": [
    {
     "name": "list",
     "type": "string|object|array",
     "required": true,
     "default": "",
     "text": "An address, {src, alt} or a list of them."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Image options.",
     "params": [
      {
       "name": "grid",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Shows thumbnails instead of an album."
      }
     ]
    }
   ],
   "returns": "The album or grid, or the card holding it at the top level. null when the list is empty or every src is empty.",
   "errors": [
    "Throws TypeError when an entry is null."
   ],
   "changelog": [
    [
     "0.4.8",
     "Added add.images() gallery with fullscreen overlay and navigation."
    ],
    [
     "0.5.3.10",
     "Images: album mode is now the default, showing a single preview image."
    ]
   ],
   "see": [
    "LimeDOM.add.webpage",
    "LimeDOM.add.table"
   ]
  },
  {
   "id": "LimeDOM.add.table",
   "group": "Content builders",
   "purpose": "A plain table.",
   "signature": "LimeDOM.add.table(values: array|object): HTMLElement",
   "description": [
    "Adds a plain table. An object becomes Key/Value rows; an array of objects uses the union of their keys; an array of arrays uses the first row as a header when every cell is a string, and \"Col 1\", \"Col 2\" otherwise; an array of strings or numbers becomes a Value column. Anything else gives an empty table."
   ],
   "params": [
    {
     "name": "values",
     "type": "object|array",
     "required": true,
     "default": "",
     "text": "The rows to show."
    }
   ],
   "returns": "The table, or the card holding it at the top level.",
   "errors": [
    "Throws TypeError when a row among objects is null, or a row among arrays is not an array."
   ],
   "changelog": [
    [
     "0.5.0",
     "Added support for tables (LimeDOM.add.table)."
    ]
   ],
   "demo": "nba-scoreboard",
   "see": [
    "LimeDOM.add.dataTable",
    "LimeDOM.data.toCSV"
   ]
  },
  {
   "id": "LimeDOM.add.chart",
   "group": "Charts",
   "purpose": "Draw a bar chart of one series.",
   "signature": "LimeDOM.add.chart(values: array|object, options?: object): HTMLDivElement",
   "description": [
    "Draws a themed bar chart on a canvas. At the top level the chart sits in its own card; inside a section it fills the section body.",
    "values is one of: an array of {label, value} objects; an array of numbers, labelled \"1\", \"2\" and so on; an array of strings, counted into a frequency chart; or an object mapping label to number.",
    "The chart follows the current theme and redraws when its width changes."
   ],
   "notes": [
    "Negative bars extend below the axis.",
    "The canvas describes the title, kind and values to screen readers; ariaLabel replaces that description."
   ],
   "params": [
    {
     "name": "values",
     "type": "array|object",
     "required": true,
     "default": "",
     "text": "The series: array of {label, value}, array of numbers, array of strings, or an object of label to number."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Chart options."
    }
   ],
   "shared": [
    "chart-options"
   ],
   "returns": "The card element at the top level, or the chart's wrap element inside a section. Both are HTMLDivElement.",
   "errors": [
    "A drawing error is logged to the console and the chart stays as it was.",
    "Unknown values shapes draw an empty chart."
   ],
   "changelog": [
    [
     "0.6.5.4",
     "Very long lists of values no longer fail to draw."
    ],
    [
     "0.5.0",
     "Added support for bar charts (LimeDOM.add.chart)."
    ],
    [
     "0.5.3.10",
     "Charts are fully theme-aware, following the chart CSS variables."
    ],
    [
     "0.5.8.0",
     "Fixed bar charts that showed negative values as 0; they now extend below the axis."
    ]
   ],
   "demo": "celtics-chart",
   "see": [
    "LimeDOM.add.pie",
    "LimeDOM.add.line",
    "LimeDOM.add.chartfile",
    "LimeDOM.add.table",
    "form.add.file"
   ]
  },
  {
   "id": "LimeDOM.add.pie",
   "group": "Charts",
   "purpose": "A pie chart.",
   "signature": "LimeDOM.add.pie(values: array|object, options?: object): HTMLDivElement",
   "description": [
    "Draws a themed pie chart on a canvas. values is an array of {label, value} objects; an array of numbers, labelled \"1\", \"2\" and so on; an array of strings, counted into a frequency chart; or an object mapping label to number. Negative and non-numeric values count as 0. At the top level the pie sits in its own card."
   ],
   "params": [
    {
     "name": "values",
     "type": "array|object",
     "required": true,
     "default": "",
     "text": "The series: array of {label, value}, array of numbers, array of strings, or an object of label to number."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Pie options.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Heading above the pie."
      },
      {
       "name": "height",
       "type": "number",
       "required": false,
       "default": "220",
       "text": "Pie height, at least 160."
      },
      {
       "name": "paddingTop",
       "type": "number",
       "required": false,
       "default": "30",
       "text": "Space above the pie."
      },
      {
       "name": "palette",
       "type": "array",
       "required": false,
       "default": "theme",
       "text": "Colours, one per slice."
      },
      {
       "name": "showLabels",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "Show slice labels. Set false to hide them."
      },
      {
       "name": "showValues",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "Show slice values. Set false to hide them."
      },
      {
       "name": "valueFormat",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(value, fraction) => text."
      },
      {
       "name": "ariaLabel",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Accessible name of the pie."
      }
     ]
    }
   ],
   "returns": "The chart element, or the card holding it at the top level.",
   "changelog": [
    [
     "0.5.2",
     "Added LimeDOM.add.pie() pie charts."
    ]
   ],
   "demo": "pie-lakers",
   "see": [
    "LimeDOM.add.chart",
    "LimeDOM.add.line",
    "LimeDOM.palette"
   ]
  },
  {
   "id": "LimeDOM.add.line",
   "group": "Charts",
   "purpose": "A line chart.",
   "signature": "LimeDOM.add.line(values: array|object, options?: object): HTMLDivElement",
   "description": [
    "Draws themed lines on a canvas. values is {labels: [], series: {name: [numbers]}} for several lines — where a null or empty value leaves a gap — or one series: an array of {label, value} objects; an array of numbers, labelled \"1\", \"2\" and so on; an array of strings, counted into a frequency chart; or an object mapping label to number, where a null value draws as 0.",
    "min and max set the scale; they are kept exactly as given. At the top level the chart sits in its own card."
   ],
   "params": [
    {
     "name": "values",
     "type": "array|object",
     "required": true,
     "default": "",
     "text": "The series: {labels, series}, or one series: array of {label, value}, array of numbers, array of strings, or an object of label to number."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Line chart options.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Heading above the chart."
      },
      {
       "name": "height",
       "type": "number",
       "required": false,
       "default": "200",
       "text": "Chart height, at least 140."
      },
      {
       "name": "min",
       "type": "number",
       "required": false,
       "default": "auto",
       "text": "Smallest value on the scale. 0 unless a value is below."
      },
      {
       "name": "max",
       "type": "number",
       "required": false,
       "default": "auto",
       "text": "Largest value on the scale."
      },
      {
       "name": "palette",
       "type": "array",
       "required": false,
       "default": "theme",
       "text": "Colours, one per line."
      },
      {
       "name": "ariaLabel",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Accessible name of the chart."
      }
     ]
    }
   ],
   "returns": "The chart element, or the card holding it at the top level.",
   "errors": [
    "Throws TypeError when the second argument is null. LimeDOM.add.chart and LimeDOM.add.pie accept null."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.line() charts."
    ]
   ],
   "see": [
    "LimeDOM.add.chart",
    "LimeDOM.add.pie"
   ]
  },
  {
   "id": "LimeDOM.add.chartfile",
   "group": "Charts",
   "purpose": "A chart from a file, blob or address.",
   "signature": "LimeDOM.add.chartfile(input: File|Blob|URL, options?: object): Promise",
   "description": [
    "Reads a CSV, TSV or JSON file and charts it, resolving what LimeDOM.add.chart returns. The type comes from the extension, else the MIME type, else CSV.",
    "JSON must be a non-empty array or object. CSV needs a label column and a value column, found by name, else the first two columns; the header row is detected on its own. Reading and chart errors add a note with the reason instead of rejecting."
   ],
   "notes": [
    "It mounts wherever the open container is when it finishes, not where it was called.",
    "It must be called on LimeDOM.add.chartfile; it uses its this value."
   ],
   "params": [
    {
     "name": "input",
     "type": "File|Blob|URL",
     "required": true,
     "default": "",
     "text": "The file, blob or address to read. An address is fetched relative to the page."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Chart options, listed below."
    }
   ],
   "shared": [
    "chart-options"
   ],
   "returns": "A promise that resolves the chart, or a note with the reason on any error.",
   "changelog": [
    [
     "0.5.0",
     "Inline CSV/JSON supported via add.chartfile."
    ],
    [
     "0.5.3.19",
     "CSV, TSV and JSON imports check file names and types and report invalid chart values."
    ]
   ],
   "see": [
    "LimeDOM.add.chart",
    "LimeDOM.add.chartfilePingLog",
    "form.add.file"
   ]
  },
  {
   "id": "LimeDOM.add.chartfilePingLog",
   "group": "Charts",
   "purpose": "Ping averages from ping-log text.",
   "signature": "LimeDOM.add.chartfilePingLog(input: File|Blob|URL, options?: object): Promise",
   "description": [
    "Reads ping-log text and charts the average reply time per host, resolving what LimeDOM.add.chart returns. Each line holds a time and one or more \"host:milliseconds\" entries; the averages are rounded.",
    "Only title, limit, height and paddingTop apply; every other chart option is ignored."
   ],
   "notes": [
    "It mounts wherever the open container is when it finishes, not where it was called.",
    "It must be called on LimeDOM.add.chartfilePingLog; it uses its this value."
   ],
   "params": [
    {
     "name": "input",
     "type": "File|Blob|URL",
     "required": true,
     "default": "",
     "text": "Anything with a text() method, such as a Blob, File or Response, or an address to fetch. The HTTP status is not checked."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Ping options.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "\"Ping Averages\"",
       "text": "Heading above the chart."
      },
      {
       "name": "limit",
       "type": "number",
       "required": false,
       "default": "20",
       "text": "Lines to read, from the end. 0 reads all of them."
      },
      {
       "name": "height",
       "type": "number",
       "required": false,
       "default": "180",
       "text": "Chart height."
      },
      {
       "name": "paddingTop",
       "type": "number",
       "required": false,
       "default": "36",
       "text": "Space for the values above the bars."
      }
     ]
    }
   ],
   "returns": "A promise that resolves the chart, or a note with the reason; failures also log to the console.",
   "see": [
    "LimeDOM.add.chartfile",
    "LimeDOM.add.chart"
   ]
  },
  {
   "id": "LimeDOM.add.dataTable",
   "group": "Tables, tabs and status",
   "purpose": "A sortable, filterable, paged table.",
   "signature": "LimeDOM.add.dataTable(rows?: array, options?: object): object",
   "description": [
    "Adds a data table from rows of objects, or rows of cells, and returns its controller. Object rows get one column per key; array rows use the first all-string row as a header, else \"Col 1\", \"Col 2\"; a list of strings or numbers becomes a Value column.",
    "Column headers sort the table when sortable is on; the filter box filters rows when filter is on; pageSize splits the rows into pages."
   ],
   "params": [
    {
     "name": "rows",
     "type": "array",
     "required": false,
     "default": "[]",
     "text": "The rows: objects, or rows of cells. Object rows get one column per key; array rows use the first all-string row as a header, else \"Col 1\", \"Col 2\"; a list of strings or numbers becomes a Value column."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Table options.",
     "params": [
      {
       "name": "columns",
       "type": "array",
       "required": false,
       "default": "all keys",
       "text": "Column keys, or {key, label, align, format(value, row), compare(a, b), sortable} entries."
      },
      {
       "name": "sortable",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Column headers sort the table."
      },
      {
       "name": "sort",
       "type": "string|object",
       "required": false,
       "default": "none",
       "text": "Starting sort: a key, or {key, descending}."
      },
      {
       "name": "filter",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Adds the filter box above the table; it starts empty."
      },
      {
       "name": "pageSize",
       "type": "number",
       "required": false,
       "default": "no paging",
       "text": "Rows per page. A positive integer, else all rows."
      },
      {
       "name": "exportName",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Names the export button's file. Without it there is no export button; exportCSV() falls back to \"table.csv\"."
      },
      {
       "name": "stack",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Stacks narrow columns on small screens."
      },
      {
       "name": "caption",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Table caption."
      },
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Accessible name of the table region, used only when there is no caption."
      },
      {
       "name": "empty",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Text when there are no rows."
      },
      {
       "name": "noMatches",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Text when a filter matches nothing."
      }
     ]
    }
   ],
   "returns": "The table controller: el, rows, page, sort, filter, setData, toCSV and exportCSV.",
   "errors": [
    "Throws TypeError when rows is not an array, or the second argument is null."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.dataTable() with sorting, filtering, pages, CSV export and a stacked view for narrow cards."
    ]
   ],
   "demo": "track-library",
   "see": [
    "dataTable.sort",
    "dataTable.filter",
    "LimeDOM.add.table"
   ]
  },
  {
   "id": "dataTable.sort",
   "group": "Tables, tabs and status",
   "purpose": "Sort by a column.",
   "signature": "dataTable.sort(key: string|null, descending?: boolean): boolean",
   "description": [
    "Sorts the table by a column, or removes the sorting when key is null. It works whether or not sortable is on, and returns to the first page. Blank cells sort last."
   ],
   "params": [
    {
     "name": "key",
     "type": "string|null",
     "required": true,
     "default": "",
     "text": "Column key, or null to remove the sorting."
    },
    {
     "name": "descending",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Sort from largest to smallest."
    }
   ],
   "returns": "True when the sort was set. False for an unknown column key.",
   "changelog": [
    [
     "0.5.8.0",
     "Added sorting, filtering, pages and CSV export."
    ]
   ],
   "see": [
    "LimeDOM.add.dataTable",
    "dataTable.filter"
   ]
  },
  {
   "id": "dataTable.filter",
   "group": "Tables, tabs and status",
   "purpose": "Filter the rows.",
   "signature": "dataTable.filter(text: string): number",
   "description": [
    "Keeps the rows whose shown text matches every word of text. It works whether or not the filter option is on."
   ],
   "params": [
    {
     "name": "text",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The words to match. Empty text shows every row."
    }
   ],
   "returns": "The number of matching rows.",
   "changelog": [
    [
     "0.5.8.0",
     "Added sorting, filtering, pages and CSV export."
    ]
   ],
   "see": [
    "LimeDOM.add.dataTable",
    "dataTable.sort"
   ]
  },
  {
   "id": "dataTable.setData",
   "group": "Tables, tabs and status",
   "purpose": "Replace the rows.",
   "signature": "dataTable.setData(rows: array): object",
   "description": [
    "Replaces the table's rows. The filter text is kept; the sort is dropped when its column is gone from the new rows."
   ],
   "params": [
    {
     "name": "rows",
     "type": "array",
     "required": true,
     "default": "",
     "text": "The new rows."
    }
   ],
   "returns": "The table controller, for chaining.",
   "errors": [
    "Throws TypeError when rows is not an array."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.dataTable()."
    ]
   ],
   "see": [
    "LimeDOM.add.dataTable",
    "dataTable.filter"
   ]
  },
  {
   "id": "dataTable.toCSV",
   "group": "Tables, tabs and status",
   "purpose": "The table as CSV text.",
   "signature": "dataTable.toCSV(options?: object): string",
   "description": [
    "Returns the current view — filtered, sorted, all pages — as CSV text, with the column labels as the header row. The raw values are used; a column's format is not applied."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "CSV options: columns (keys, or {key, label} entries; default the table's), delimiter (\",\"), escapeFormulas (false, prefixing fields that could read as formulas)."
    }
   ],
   "returns": "The CSV text.",
   "changelog": [
    [
     "0.5.8.0",
     "Added sorting, filtering, pages and CSV export."
    ]
   ],
   "see": [
    "LimeDOM.data.toCSV",
    "dataTable.exportCSV"
   ]
  },
  {
   "id": "dataTable.exportCSV",
   "group": "Tables, tabs and status",
   "purpose": "Download the table as CSV.",
   "signature": "dataTable.exportCSV(file?: string): object",
   "description": [
    "Downloads the current view as a CSV file, with formula escaping on. The file is named after the argument, else the exportName string, else \"table.csv\"."
   ],
   "params": [
    {
     "name": "file",
     "type": "string",
     "required": false,
     "default": "\"table.csv\"",
     "text": "Name of the downloaded file."
    }
   ],
   "returns": "The table controller, for chaining.",
   "changelog": [
    [
     "0.5.8.0",
     "Added sorting, filtering, pages and CSV export."
    ]
   ],
   "see": [
    "dataTable.toCSV",
    "LimeDOM.data.download"
   ]
  },
  {
   "id": "LimeDOM.add.tabs",
   "group": "Tables, tabs and status",
   "purpose": "Tab panels.",
   "signature": "LimeDOM.add.tabs(items: array, options?: object): object",
   "description": [
    "Adds one panel per tab. A tab's content is built the first time the tab is shown, so hidden tabs do no work. The tab list works by keyboard, with arrow keys."
   ],
   "params": [
    {
     "name": "items",
     "type": "array",
     "required": true,
     "default": "",
     "text": "One entry per tab.",
     "params": [
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Tab label. Defaults to \"Tab 1\", \"Tab 2\" and so on."
      },
      {
       "name": "content",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "What the tab shows: text, a Node, or a function that builds it."
      },
      {
       "name": "disabled",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "The tab cannot be chosen."
      }
     ]
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Tabs options.",
     "params": [
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Accessible name of the tab list."
      },
      {
       "name": "selected",
       "type": "number",
       "required": false,
       "default": "0",
       "text": "Tab shown first; the first enabled one when it is disabled."
      },
      {
       "name": "onChange",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(index). Runs when the choice changes, also for the tab shown first."
      }
     ]
    }
   ],
   "returns": "{el, select, index, panels}: the region, its methods and the panel elements.",
   "errors": [
    "Throws TypeError when items is empty."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.tabs()."
    ]
   ],
   "demo": "tabs-chart",
   "see": [
    "tabs.select",
    "LimeDOM.add.accordion"
   ]
  },
  {
   "id": "tabs.select",
   "group": "Tables, tabs and status",
   "purpose": "Show one tab.",
   "signature": "tabs.select(index: number): boolean",
   "description": [
    "Shows the tab at index, building its content the first time."
   ],
   "params": [
    {
     "name": "index",
     "type": "number",
     "required": true,
     "default": "",
     "text": "The tab to show, from 0."
    }
   ],
   "returns": "True when the tab was shown. False when it is missing or disabled.",
   "changelog": [
    [
     "0.5.8.0",
     "Added add.tabs()."
    ]
   ],
   "see": [
    "LimeDOM.add.tabs"
   ]
  },
  {
   "id": "LimeDOM.add.accordion",
   "group": "Tables, tabs and status",
   "purpose": "Collapsible entries.",
   "signature": "LimeDOM.add.accordion(items: array, options?: object): object",
   "description": [
    "Adds one collapsible entry per item. Unlike tabs, every entry's content is built at once."
   ],
   "params": [
    {
     "name": "items",
     "type": "array",
     "required": true,
     "default": "",
     "text": "One entry per item.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Entry heading. Defaults to \"Section 1\", \"Section 2\" and so on."
      },
      {
       "name": "content",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "What the entry shows: text, a Node, or a function that builds it."
      },
      {
       "name": "open",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "The entry starts open."
      }
     ]
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Accordion options.",
     "params": [
      {
       "name": "single",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Only one entry open at a time."
      }
     ]
    }
   ],
   "returns": "{el, open, close}: the region and its methods.",
   "errors": [
    "Throws TypeError when items is empty."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.accordion()."
    ]
   ],
   "see": [
    "accordion.open",
    "accordion.close",
    "LimeDOM.add.tabs"
   ]
  },
  {
   "id": "accordion.open",
   "group": "Tables, tabs and status",
   "purpose": "Open one entry.",
   "signature": "accordion.open(index: number): boolean",
   "description": [
    "Opens the entry at index."
   ],
   "params": [
    {
     "name": "index",
     "type": "number",
     "required": true,
     "default": "",
     "text": "The entry to open, from 0."
    }
   ],
   "returns": "True when the entry opened. False for an unknown index.",
   "changelog": [
    [
     "0.5.8.0",
     "Added add.accordion()."
    ]
   ],
   "see": [
    "LimeDOM.add.accordion",
    "accordion.close"
   ]
  },
  {
   "id": "accordion.close",
   "group": "Tables, tabs and status",
   "purpose": "Close one entry.",
   "signature": "accordion.close(index: number): boolean",
   "description": [
    "Closes the entry at index."
   ],
   "params": [
    {
     "name": "index",
     "type": "number",
     "required": true,
     "default": "",
     "text": "The entry to close, from 0."
    }
   ],
   "returns": "True when the entry closed. False for an unknown index.",
   "changelog": [
    [
     "0.5.8.0",
     "Added add.accordion()."
    ]
   ],
   "see": [
    "LimeDOM.add.accordion",
    "accordion.open"
   ]
  },
  {
   "id": "LimeDOM.add.progress",
   "group": "Tables, tabs and status",
   "purpose": "A progress bar.",
   "signature": "LimeDOM.add.progress(options?: object): object",
   "description": [
    "Adds a progress bar. A value from 0 to 1 fills it; without one, the bar shows work without an amount."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Progress options.",
     "params": [
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Text beside the bar. Without it no text is shown; only the accessible name is translated."
      },
      {
       "name": "value",
       "type": "number",
       "required": false,
       "default": "indeterminate",
       "text": "0 to 1. Anything else, or nothing, shows work without an amount."
      }
     ]
    }
   ],
   "returns": "{el, set, remove}: the bar's element and its methods.",
   "errors": [
    "Throws TypeError when the argument is null."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.progress()."
    ]
   ],
   "see": [
    "progress.set",
    "progress.remove"
   ]
  },
  {
   "id": "progress.set",
   "group": "Tables, tabs and status",
   "purpose": "Set the bar's amount and caption.",
   "signature": "progress.set(value?: number, label?: string): void",
   "description": [
    "A number from 0 to 1 fills the bar; calling set with no value shows work without an amount. label changes the caption; leaving it out keeps the current one."
   ],
   "params": [
    {
     "name": "value",
     "type": "number",
     "required": false,
     "default": "indeterminate",
     "text": "0 to 1, or nothing for an indeterminate bar."
    },
    {
     "name": "label",
     "type": "string",
     "required": false,
     "default": "keeps the caption",
     "text": "New caption of the bar. null or undefined keeps the current one."
    }
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.progress()."
    ]
   ],
   "see": [
    "LimeDOM.add.progress",
    "progress.remove"
   ]
  },
  {
   "id": "progress.remove",
   "group": "Tables, tabs and status",
   "purpose": "Remove the bar element.",
   "signature": "progress.remove(): void",
   "description": [
    "Removes the bar from the page. A card built around it at the top level stays."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.progress()."
    ]
   ],
   "see": [
    "LimeDOM.add.progress",
    "progress.set"
   ]
  },
  {
   "id": "LimeDOM.add.placeholder",
   "group": "Tables, tabs and status",
   "purpose": "Skeleton lines while content loads.",
   "signature": "LimeDOM.add.placeholder(options?: object): object",
   "description": [
    "Adds skeleton lines that stand in for content on its way."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Placeholder options.",
     "params": [
      {
       "name": "lines",
       "type": "number",
       "required": false,
       "default": "3",
       "text": "Skeleton lines, 1 to 20."
      },
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "What is being loaded, for screen readers."
      }
     ]
    }
   ],
   "returns": "{el, replace, remove}: the skeleton's element and its methods.",
   "errors": [
    "Throws TypeError when the argument is null."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.placeholder()."
    ]
   ],
   "see": [
    "placeholder.replace",
    "placeholder.remove",
    "LimeDOM.add.load"
   ]
  },
  {
   "id": "placeholder.replace",
   "group": "Tables, tabs and status",
   "purpose": "Replace the skeleton with content.",
   "signature": "placeholder.replace(content: any): HTMLElement|null",
   "description": [
    "Replaces the skeleton with content: text, a Node, or a function that builds it."
   ],
   "params": [
    {
     "name": "content",
     "type": "any",
     "required": true,
     "default": "",
     "text": "Text, a Node, or a function that builds the content."
    }
   ],
   "returns": "The new element, or null when the placeholder is no longer in the page.",
   "changelog": [
    [
     "0.5.8.0",
     "Added add.placeholder()."
    ]
   ],
   "see": [
    "LimeDOM.add.placeholder",
    "placeholder.remove"
   ]
  },
  {
   "id": "placeholder.remove",
   "group": "Tables, tabs and status",
   "purpose": "Remove the skeleton.",
   "signature": "placeholder.remove(): void",
   "description": [
    "Removes the skeleton from the page."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added add.placeholder()."
    ]
   ],
   "see": [
    "LimeDOM.add.placeholder",
    "placeholder.replace"
   ]
  },
  {
   "id": "LimeDOM.add.load",
   "group": "Loading and shared state",
   "purpose": "Loading, empty and error states.",
   "signature": "LimeDOM.add.load(source: string|URL|function, build: function, options?: object): object",
   "description": [
    "Adds a region that loads its own content. source is an address, fetched as JSON, or a function ({signal}) => data that may return a promise.",
    "build(data) draws the content; it must not be async. When the source of a reload fails, the old content stays with a note (dropped on status 401 or 403); when build or update throws, the old content is replaced by the error."
   ],
   "notes": [
    "Failures show a message with a Retry button, and log to the console."
   ],
   "params": [
    {
     "name": "source",
     "type": "string|URL|function",
     "required": true,
     "default": "",
     "text": "An address or URL object, or ({signal}) => data."
    },
    {
     "name": "build",
     "type": "function",
     "required": true,
     "default": "",
     "text": "(data) renders the content. Must not be async."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Load options.",
     "params": [
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "What is being loaded."
      },
      {
       "name": "empty",
       "type": "string|function",
       "required": false,
       "default": "translated",
       "text": "Text for no rows, or a function that gets no arguments and builds the content itself. Its return value is ignored."
      },
      {
       "name": "isEmpty",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(data) => boolean. Without it, null, \"\" and [] count as empty."
      },
      {
       "name": "error",
       "type": "string|function",
       "required": false,
       "default": "translated",
       "text": "Text for a failure, or (err) => text."
      },
      {
       "name": "update",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(data) refreshes the content in place, used instead of build on a reload."
      },
      {
       "name": "lines",
       "type": "number",
       "required": false,
       "default": "3",
       "text": "Skeleton lines while loading."
      },
      {
       "name": "timeout",
       "type": "number",
       "required": false,
       "default": "30000",
       "text": "Milliseconds to wait. Address sources only."
      },
      {
       "name": "text",
       "type": "object",
       "required": false,
       "default": "translated",
       "text": "{loading, loaded, retry, refresh, earlier} messages."
      }
     ]
    }
   ],
   "returns": "{el, reload, remove}: the region's element and its methods.",
   "errors": [
    "Throws TypeError when source or build is unusable, or the third argument is null."
   ],
   "changelog": [
    [
     "0.6.3.0",
     "Added LimeDOM.add.load(source, build, opts): one wrapper for loading, empty and error states with Retry."
    ]
   ],
   "demo": "load-states",
   "see": [
    "load.reload",
    "load.remove",
    "LimeDOM.data.fetch"
   ]
  },
  {
   "id": "load.reload",
   "group": "Loading and shared state",
   "purpose": "Ask the same source again.",
   "signature": "load.reload(): void",
   "description": [
    "Loads the source again. A load still running is aborted and started over; only a build running at that moment is left to finish. Nothing happens after remove or disposal."
   ],
   "changelog": [
    [
     "0.6.3.0",
     "Added reload(), update(data) and per-request signals."
    ]
   ],
   "see": [
    "LimeDOM.add.load",
    "load.remove"
   ]
  },
  {
   "id": "load.remove",
   "group": "Loading and shared state",
   "purpose": "Remove the load region.",
   "signature": "load.remove(): void",
   "description": [
    "Removes the region and its content from the page."
   ],
   "changelog": [
    [
     "0.6.3.0",
     "Added remove(); each request's signal is aborted by it."
    ]
   ],
   "see": [
    "LimeDOM.add.load",
    "load.reload"
   ]
  },
  {
   "id": "LimeDOM.state",
   "group": "Loading and shared state",
   "purpose": "Create shared state.",
   "signature": "LimeDOM.state(initial?: object): object",
   "description": [
    "Creates a state several views can share: a plain object of starting values, with get, set, reset and watch on it."
   ],
   "params": [
    {
     "name": "initial",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "The starting values."
    }
   ],
   "returns": "The state: get, set, reset and watch.",
   "errors": [
    "Throws TypeError when the argument is not a plain object."
   ],
   "changelog": [
    [
     "0.6.0.0",
     "Added LimeDOM.state(initial?): one shared object for a page."
    ]
   ],
   "demo": "shared-data",
   "see": [
    "state.get",
    "state.set",
    "LimeDOM.add.live",
    "form.connect"
   ]
  },
  {
   "id": "state.get",
   "group": "Loading and shared state",
   "purpose": "Read the state, or one value.",
   "signature": "state.get(key?: string): any",
   "description": [
    "Without a key, a shallow copy of every value; with one, that value."
   ],
   "params": [
    {
     "name": "key",
     "type": "string",
     "required": false,
     "default": "the whole state",
     "text": "The key to read."
    }
   ],
   "returns": "One value, or a shallow copy of all of them.",
   "changelog": [
    [
     "0.6.0.0",
     "Added get, set, reset and watch on LimeDOM.state."
    ]
   ],
   "see": [
    "LimeDOM.state",
    "state.set"
   ]
  },
  {
   "id": "state.set",
   "group": "Loading and shared state",
   "purpose": "Change values and notify the watchers.",
   "signature": [
    "state.set(patch: object): void",
    "state.set(key: string, value: any): void"
   ],
   "description": [
    "Changes the values in patch, or the one named key, and notifies the watchers. A value equal to the old one is left alone. The watchers run later, in a microtask."
   ],
   "params": [
    {
     "name": "patch",
     "type": "object",
     "required": false,
     "default": "",
     "text": "The values to change, keyed by name. Or a key, with the new value next to it."
    },
    {
     "name": "key",
     "type": "string",
     "required": false,
     "default": "",
     "text": "One key to change, in the second call form."
    },
    {
     "name": "value",
     "type": "any",
     "required": false,
     "default": "",
     "text": "Its new value, in the second call form."
    }
   ],
   "errors": [
    "Throws TypeError when a patch is not an object.",
    "Throws Error when a watcher keeps changing the state, round after round."
   ],
   "changelog": [
    [
     "0.6.0.0",
     "Added get, set, reset and watch on LimeDOM.state."
    ]
   ],
   "see": [
    "state.get",
    "state.watch",
    "state.reset"
   ]
  },
  {
   "id": "state.reset",
   "group": "Loading and shared state",
   "purpose": "Back to the initial values.",
   "signature": "state.reset(): void",
   "description": [
    "Restores the values the state was made with; keys added later are removed."
   ],
   "changelog": [
    [
     "0.6.0.0",
     "Added get, set, reset and watch on LimeDOM.state."
    ]
   ],
   "see": [
    "LimeDOM.state",
    "state.set"
   ]
  },
  {
   "id": "state.watch",
   "group": "Loading and shared state",
   "purpose": "Run on change.",
   "signature": [
    "state.watch(fn: function): function",
    "state.watch(key: string, fn: function): function"
   ],
   "description": [
    "Without a key, fn(values, changedKeys) runs on every change; with one, fn(value, previous) runs for that key only. The return stops it."
   ],
   "notes": [
    "A watcher that throws only logs to the console."
   ],
   "params": [
    {
     "name": "fn",
     "type": "function",
     "required": true,
     "default": "",
     "text": "(values, changedKeys), or (value, previous) in the keyed form."
    },
    {
     "name": "key",
     "type": "string",
     "required": false,
     "default": "",
     "text": "One key to watch, in the second call form."
    }
   ],
   "returns": "A function that removes the watcher; call it to stop watching.",
   "errors": [
    "Throws TypeError when the keyed form has no function."
   ],
   "changelog": [
    [
     "0.6.0.0",
     "Added get, set, reset and watch on LimeDOM.state."
    ]
   ],
   "see": [
    "LimeDOM.state",
    "LimeDOM.add.live",
    "form.watch"
   ]
  },
  {
   "id": "LimeDOM.add.live",
   "group": "Loading and shared state",
   "purpose": "Rebuild on state change.",
   "signature": "LimeDOM.add.live(state: object, build: function): object",
   "description": [
    "Adds a region rebuilt whenever a state value it read changes. build(values) draws the content from a read-only snapshot; changes are batched."
   ],
   "notes": [
    "An error in the first build throws; later ones only log to the console.",
    "Starting a section inside throws."
   ],
   "params": [
    {
     "name": "state",
     "type": "object",
     "required": true,
     "default": "",
     "text": "A state made by LimeDOM.state()."
    },
    {
     "name": "build",
     "type": "function",
     "required": true,
     "default": "",
     "text": "(values) builds the region. Must be synchronous."
    }
   ],
   "returns": "{el, update, stop}: the region's element and its methods.",
   "errors": [
    "Throws TypeError when state was not made by LimeDOM.state(), or build is not a function."
   ],
   "changelog": [
    [
     "0.6.0.0",
     "Added LimeDOM.add.live(state, build): a region that rebuilds only when a value it read changes."
    ]
   ],
   "demo": "shared-data",
   "see": [
    "live.update",
    "live.stop",
    "LimeDOM.state"
   ]
  },
  {
   "id": "live.update",
   "group": "Loading and shared state",
   "purpose": "Rebuild now.",
   "signature": "live.update(): void",
   "description": [
    "Rebuilds the region at once. Nothing happens while a build is running, after stop, or after the region is gone."
   ],
   "changelog": [
    [
     "0.6.0.0",
     "Added LimeDOM.add.live(state, build): a region that rebuilds only when a value it read changes."
    ]
   ],
   "see": [
    "LimeDOM.add.live",
    "live.stop"
   ]
  },
  {
   "id": "live.stop",
   "group": "Loading and shared state",
   "purpose": "Stop rebuilding.",
   "signature": "live.stop(): void",
   "description": [
    "Stops following the state; the content stays as it is."
   ],
   "changelog": [
    [
     "0.6.0.0",
     "Added LimeDOM.add.live(state, build): a region that rebuilds only when a value it read changes. stop() keeps the content on the page."
    ]
   ],
   "see": [
    "LimeDOM.add.live",
    "live.update"
   ]
  },
  {
   "id": "form.connect",
   "group": "Form controller",
   "purpose": "Two-way link between fields and state.",
   "signature": "form.connect(state: object, names?: array): function",
   "description": [
    "Links the form's fields to a LimeDOM.state: field changes write to the state and state changes write to the fields. Without names, every named field links except file, output and password fields; hidden fields link only when named."
   ],
   "notes": [
    "A key already in the state sets the field; a key only the form has adds it to the state."
   ],
   "params": [
    {
     "name": "state",
     "type": "object",
     "required": true,
     "default": "",
     "text": "A state made by LimeDOM.state()."
    },
    {
     "name": "names",
     "type": "array",
     "required": false,
     "default": "every named field except files, outputs and passwords",
     "text": "Field names to link."
    }
   ],
   "returns": "A function that unlinks the form; call it to stop.",
   "errors": [
    "Throws TypeError when state was not made by LimeDOM.state().",
    "Throws Error when the form has been destroyed."
   ],
   "changelog": [
    [
     "0.6.0.0",
     "Added form.connect(state, names?): a two-way link between a form and a state that returns a stop function."
    ]
   ],
   "see": [
    "LimeDOM.state",
    "form.values",
    "form.setValues"
   ]
  },
  {
   "id": "LimeDOM.add.form",
   "group": "Forms",
   "purpose": "Build a form.",
   "signature": "LimeDOM.add.form(options?: object): object",
   "description": [
    "Builds a form card with its fields, status line and actions, and returns the form controller. Without options an empty form is built, with no submit button; form.add.actions adds one.",
    "Fields are added with form.add, and the form's own options cover validation, messages and the submit path."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Form options.",
     "params": [
      {
       "name": "id",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Form id."
      },
      {
       "name": "name",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Form name."
      },
      {
       "name": "ariaLabel",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Accessible name for the form."
      },
      {
       "name": "action",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Native form attribute, passed straight through."
      },
      {
       "name": "method",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Native form attribute, passed straight through."
      },
      {
       "name": "enctype",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Native form attribute, passed straight through."
      },
      {
       "name": "target",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Native form attribute, passed straight through."
      },
      {
       "name": "autocomplete",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Browser autocomplete token for the form."
      },
      {
       "name": "errorSummary",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Show clickable links to invalid fields."
      },
      {
       "name": "progressLabel",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Heading of the progress bar."
      },
      {
       "name": "validateOn",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "\"input\", \"change\", \"blur\" or \"submit\". Without it, fields are checked on blur and on submit, and a touched field is rechecked on each edit."
      },
      {
       "name": "debounce",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Milliseconds before the form's asynchronous checks run after an edit."
      },
      {
       "name": "onChange",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values, name, form). Runs on every edit; name is the field's name, or undefined when a setValues patch changed several fields at once. reset() does not run it."
      },
      {
       "name": "onSubmit",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values, {form, event, submitter, formData, signal, progress}).",
       "params": [
        {
         "name": "progress",
         "type": "function",
         "required": false,
         "default": "none",
         "text": "Draws the form's progress bar while the submit runs. A number from 0 to 1 fills the bar, false removes it, anything else shows work without an amount. label changes the caption. Ignored once the submit has ended."
        }
       ]
      },
      {
       "name": "validate",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values) => {name: message} to fail with field errors. Any other return counts as valid. Errors naming no field, or a disabled, hidden or output field, or a read-only text input or textarea, are ignored. A read-only select is still checked."
      },
      {
       "name": "validateAsync",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values, {signal}) => Promise. Checked before submit. Resolves {name: message} to fail; any other value counts as valid. The same fields are ignored as for validate."
      },
      {
       "name": "invalidMessage",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Status shown when values are invalid and a submit is blocked."
      },
      {
       "name": "validationErrorMessage",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Status shown when a check throws or rejects, so the values could not be checked."
      },
      {
       "name": "checkingMessage",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Status while checks run."
      },
      {
       "name": "pendingMessage",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Status while the submit runs."
      },
      {
       "name": "successMessage",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Status after a successful submit."
      },
      {
       "name": "errorMessage",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Status when onSubmit throws or rejects. Used only when the error has no message of its own."
      }
     ]
    }
   ],
   "returns": "The form controller: its values, checks and field methods.",
   "errors": [
    "Throws TypeError when options is null."
   ],
   "changelog": [
    [
     "0.5.3.27",
     "Added independent forms and standalone controls."
    ],
    [
     "0.5.8.0",
     "Added progress(fraction, label) to the form onSubmit context."
    ]
   ],
   "demo": "playlist",
   "see": [
    "form.values",
    "form.add.input",
    "form.add.actions",
    "form.submit"
   ]
  },
  {
   "id": "form.add.input",
   "group": "Forms",
   "purpose": "Text, number, date and other native inputs.",
   "signature": "form.add.input(options?: object): HTMLInputElement",
   "description": [
    "Adds one input control to the form and returns it. The common field options apply.",
    "type sets the native control type; \"hidden\" uses only name, id, value, defaultValue and disabled. A password field can add a reveal button, and list feeds the browser's suggestion list."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "type",
       "type": "string",
       "required": false,
       "default": "\"text\"",
       "text": "Control type, for example \"text\", \"number\", \"date\", \"email\" or \"password\"."
      },
      {
       "name": "value",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      },
      {
       "name": "list",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Options for the browser's suggestion list."
      }
     ]
    }
   ],
   "shared": [
    "field-options",
    "form-field-options"
   ],
   "returns": "The input control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added independent forms and standalone controls."
    ]
   ],
   "see": [
    "form.add.textarea",
    "form.add.range",
    "form.add.field",
    "form.values"
   ]
  },
  {
   "id": "form.add.textarea",
   "group": "Forms",
   "purpose": "A multi-line text field.",
   "signature": "form.add.textarea(options?: object): HTMLTextAreaElement",
   "description": [
    "Adds one textarea to the form and returns it. The common field options apply; rows sets the visible rows."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "value",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "field-options",
    "form-field-options"
   ],
   "returns": "The textarea control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.input",
    "form.values"
   ]
  },
  {
   "id": "form.add.select",
   "group": "Forms",
   "purpose": "A drop-down, with groups.",
   "signature": "form.add.select(options?: object): HTMLSelectElement",
   "description": [
    "Adds one select to the form and returns it. Options are strings, numbers, {value,label,disabled,selected} entries, or {label,disabled,options} groups. With multiple, value is an array.",
    "The common field options apply. A filter box can be added above the list, and the options can be replaced later with form.setOptions.",
    "placeholder adds a blank first option; it is not used with multiple, and a required field disables it."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "options",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "The choices. Strings, numbers, entries or groups."
      },
      {
       "name": "value",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Starting value. An array with multiple."
      },
      {
       "name": "defaultValue",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "field-options",
    "form-field-options"
   ],
   "returns": "The select control.",
   "errors": [
    "Throws TypeError when an option is null."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added optgroups and replaceable select options."
    ]
   ],
   "see": [
    "form.add.combobox",
    "form.setOptions",
    "form.values"
   ]
  },
  {
   "id": "form.add.combobox",
   "group": "Forms",
   "purpose": "A select that searches.",
   "signature": "form.add.combobox(options?: object): HTMLSelectElement",
   "description": [
    "Adds a combobox: a text box with a list of choices that filters as the user types. It returns the select that holds the value; the visible search box and its list are part of the field.",
    "With a function for options the server searches: the function receives (text, {signal}) and returns options, which need not be known ahead. The first option is always blank, so nothing is chosen on the user's behalf."
   ],
   "notes": [
    "A search that does not return an array is reported as failed in the list.",
    "The common multiple option does not apply here: a combobox holds one value."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "options",
       "type": "array|function",
       "required": false,
       "default": "none",
       "text": "The choices, or (text, {signal}) => options for a server search."
      },
      {
       "name": "known",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Choices the field accepts from outside options."
      },
      {
       "name": "searchDelay",
       "type": "number",
       "required": false,
       "default": "250",
       "text": "Milliseconds before a search runs."
      },
      {
       "name": "searchMin",
       "type": "number",
       "required": false,
       "default": "1",
       "text": "Fewest characters before a search runs."
      },
      {
       "name": "searchText",
       "type": "object",
       "required": false,
       "default": "translated",
       "text": "{more, searching, failed, choose} messages."
      },
      {
       "name": "resultText",
       "type": "function",
       "required": false,
       "default": "translated",
       "text": "(count) => summary of the results."
      }
     ]
    }
   ],
   "shared": [
    "field-options",
    "form-field-options"
   ],
   "returns": "The select that holds the value.",
   "errors": [
    "Throws TypeError when multiple is set; a combobox holds one value."
   ],
   "changelog": [
    [
     "0.5.9.0",
     "Added form.add.combobox(), a searchable dropdown for one choice."
    ],
    [
     "0.6.3.0",
     "A combobox can now search a server: options may be a function (text, {signal}) => array."
    ]
   ],
   "demo": "searchable-choice",
   "see": [
    "form.add.select",
    "form.setOptions",
    "LimeDOM.data.fetch"
   ]
  },
  {
   "id": "form.add.checkbox",
   "group": "Forms",
   "purpose": "A single checkbox.",
   "signature": "form.add.checkbox(options?: object): HTMLInputElement",
   "description": [
    "Adds one checkbox to the form and returns it. values() gives true or false for the field, whatever value is set."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "value",
       "type": "string",
       "required": false,
       "default": "\"on\"",
       "text": "Submitted value when checked."
      },
      {
       "name": "checked",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Starting state."
      },
      {
       "name": "defaultChecked",
       "type": "boolean",
       "required": false,
       "default": "the value of checked",
       "text": "State restored by reset."
      },
      {
       "name": "indeterminate",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "The mixed state."
      }
     ]
    }
   ],
   "shared": [
    "checkbox-options",
    "form-field-options"
   ],
   "returns": "The checkbox control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.switch",
    "form.add.checkboxGroup",
    "form.values"
   ]
  },
  {
   "id": "form.add.switch",
   "group": "Forms",
   "purpose": "An on or off switch.",
   "signature": "form.add.switch(options?: object): HTMLInputElement",
   "description": [
    "Adds one switch to the form and returns it. A switch is a checkbox drawn as a switch; values() gives true or false."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Switch options: the checkbox set below, plus these.",
     "params": [
      {
       "name": "value",
       "type": "string",
       "required": false,
       "default": "\"on\"",
       "text": "Submitted value when switched on."
      },
      {
       "name": "checked",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Starting state."
      },
      {
       "name": "defaultChecked",
       "type": "boolean",
       "required": false,
       "default": "the value of checked",
       "text": "State restored by reset."
      },
      {
       "name": "indeterminate",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "The mixed state."
      }
     ]
    }
   ],
   "shared": [
    "checkbox-options",
    "form-field-options"
   ],
   "returns": "The checkbox control behind the switch.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.checkbox",
    "form.values"
   ]
  },
  {
   "id": "form.add.radioGroup",
   "group": "Forms",
   "purpose": "One choice of several.",
   "signature": "form.add.radioGroup(options?: object): HTMLDivElement",
   "description": [
    "Adds a group of radio buttons to the form and returns the group element. values() gives the chosen value, or \"\" when none is chosen."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "options",
       "type": "array",
       "required": true,
       "default": "",
       "text": "The choices: strings, or {value, label, disabled, selected} entries."
      },
      {
       "name": "value",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "radio-group-options",
    "form-field-options"
   ],
   "returns": "The group element (a div with role=\"radiogroup\").",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ],
    [
     "0.5.5.0",
     "Fixed required radio groups after enable()."
    ]
   ],
   "see": [
    "form.add.checkboxGroup",
    "form.add.select",
    "form.values"
   ]
  },
  {
   "id": "form.add.checkboxGroup",
   "group": "Forms",
   "purpose": "Several choices.",
   "signature": "form.add.checkboxGroup(options?: object): HTMLDivElement",
   "description": [
    "Adds a group of checkboxes to the form and returns the group element. values() gives an array of the chosen values, empty when none is chosen."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "options",
       "type": "array",
       "required": false,
       "default": "",
       "text": "The choices: strings, or {value, label, disabled, selected} entries."
      },
      {
       "name": "value",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Starting values."
      },
      {
       "name": "minSelected",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Fewest boxes that must be checked."
      },
      {
       "name": "maxSelected",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Most boxes that may be checked."
      },
      {
       "name": "defaultValue",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Values restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "checkbox-group-options",
    "form-field-options"
   ],
   "returns": "The group element (a div with role=\"group\").",
   "changelog": [
    [
     "0.5.4.0",
     "Added checkbox groups."
    ]
   ],
   "see": [
    "form.add.radioGroup",
    "form.add.checkbox",
    "form.values"
   ]
  },
  {
   "id": "form.add.range",
   "group": "Forms",
   "purpose": "A slider.",
   "signature": "form.add.range(options?: object): HTMLInputElement",
   "description": [
    "Adds one range control to the form and returns it. min, max and step come from the common field options; showValue prints the number beside the slider."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "value",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      },
      {
       "name": "showValue",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Show the number beside the slider."
      }
     ]
    }
   ],
   "shared": [
    "field-options",
    "form-field-options"
   ],
   "returns": "The range control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.input",
    "form.values"
   ]
  },
  {
   "id": "form.add.file",
   "group": "Forms",
   "purpose": "Add a file field to a form.",
   "signature": "form.add.file(options?: object): HTMLInputElement",
   "description": [
    "Builds a native file input inside a form, with an optional drop zone, a preview list, whole-selection validation and an optional one-file import. Returns the input element.",
    "At its simplest the field browses one file. multiple accepts a batch, dragDrop draws the drop zone, preview lists the chosen files with thumbnails and Remove buttons, and import reads the first new file at once and draws the result on the page."
   ],
   "cautions": [
    "The drop zone, sorting, removal, append and duplicates:false need the DataTransfer constructor. Browsing, import and the preview list work without it, but without it the preview's Remove and Move buttons are disabled.",
    "Before anything is imported, the whole selection must pass maxFiles, maxFileSize, maxTotalSize and fileTypes. If one of them fails, the files stay selected, the field shows its usual error and nothing is imported.",
    "The import starts only if the field is still enabled, still holds files and is still on the page after input and change have run. If onChange disables, clears or resets the field, nothing is read and onFile is not called."
   ],
   "notes": [
    "By the file's name, a .txt with ping-style lines draws ping averages, another .txt shows its first 10 lines, and everything else draws a chart from CSV, TSV or JSON.",
    "TSV is detected by a .tsv name or a text/tab-separated-values MIME type.",
    "A repeated event for the same selection does not import again, and a browser may not report choosing the very same file again. Dropping the same file again does import it again.",
    "More than 10,000 chart values from an import show a note with the count instead of a chart, and repeated words count as one value per different word. LimeDOM.add.chart and LimeDOM.add.chartfile called directly have no limit and keep drawing.",
    "Table mode shows \"Empty file\" for an empty or blank file and \"No data rows\" for a header-only CSV, instead of a blank card.",
    "A page that accepts files from visitors should set maxFileSize and maxTotalSize, so oversized files are refused by validation before anything is read."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "File field options, beside the common field options below.",
     "params": [
      {
       "name": "multiple",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Accept several files at once."
      },
      {
       "name": "dragDrop",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Draw the drop zone with its title and hint."
      },
      {
       "name": "dropTitle",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Drop-zone heading. \"Drop files here\" with multiple."
      },
      {
       "name": "dropHint",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Drop-zone hint. Default \"Click or press Enter to browse\"."
      },
      {
       "name": "preview",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Show names, image thumbnails and Remove buttons."
      },
      {
       "name": "append",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Keep earlier files when a new batch arrives. Needs multiple."
      },
      {
       "name": "duplicates",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "Keep files that repeat name, byte size and last-modified time."
      },
      {
       "name": "sortable",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Add Move up and Move down buttons. Needs multiple."
      },
      {
       "name": "counter",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "List the chosen files with Remove buttons."
      },
      {
       "name": "maxFiles",
       "type": "number",
       "required": false,
       "default": "no limit",
       "text": "Most files in one selection."
      },
      {
       "name": "maxFileSize",
       "type": "number",
       "required": false,
       "default": "no limit",
       "text": "Largest single file, in bytes."
      },
      {
       "name": "maxTotalSize",
       "type": "number",
       "required": false,
       "default": "no limit",
       "text": "Largest selection total, in bytes."
      },
      {
       "name": "accept",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Filter for the browse window only. Not a validation rule."
      },
      {
       "name": "fileTypes",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Comma list of \".csv\", \"text/csv\" or \"image/*\". Validates every file."
      },
      {
       "name": "import",
       "type": "true|object",
       "required": false,
       "default": "none",
       "text": "Read the first new chosen or dropped file at once. It stays selected for validation, values() and FormData, and nothing is uploaded. On the page the result is a new card; inside a dialog it appears directly after the form, oldest first, and goes when the dialog closes. Only the newest file's result is kept: a file chosen while an earlier one is still being read replaces it, also when the newer file is refused, for example for its size.",
       "params": [
        {
         "name": "mode",
         "type": "string",
         "required": false,
         "default": "detected by name",
         "text": "\"chart\", \"table\", \"raw\" or \"pinglog\"."
        },
        {
         "name": "title",
         "type": "string",
         "required": false,
         "default": "file name for charts",
         "text": "Heading of the added result. A chart defaults to the file name; table and raw results have no title; ping defaults to \"Ping Averages\"."
        },
        {
         "name": "limit",
         "type": "number",
         "required": false,
         "default": "20",
         "text": "Ping lines to read, from the end."
        },
        {
         "name": "onFile",
         "type": "function",
         "required": false,
         "default": "built-in result",
         "text": "(file, url). Must be a function; anything else is ignored and the normal import runs. May be async. Owns the URL: call URL.revokeObjectURL(url) when finished. Called instead of the built-in result, for each import whose file passes the field's checks, even when a newer file follows."
        }
       ]
      }
     ]
    }
   ],
   "shared": [
    "field-options",
    "form-field-options"
   ],
   "returns": "The native file input element.",
   "errors": [
    "A maxFiles, maxFileSize, maxTotalSize or fileTypes failure shows the field's usual error text and blocks submission.",
    "If reading or onFile fails, a note says \"Could not load file. See console for details.\" and the error is logged to the console."
   ],
   "changelog": [
    [
     "0.6.5.4",
     "The newest file's result wins while an earlier one is still being read; import results follow their form inside a dialog; more than 10,000 chart values show a note; empty and header-only files show notes."
    ],
    [
     "0.6.5.2",
     "Gained import, and the removed file picker's work moved into this field."
    ],
    [
     "0.5.6.0",
     "Added dragDrop, dropTitle and dropHint. The native input, previews, validation, values() and FormData share the same file order."
    ]
   ],
   "demo": "import-file",
   "see": [
    "LimeDOM.add.file",
    "form.values",
    "form.formData",
    "LimeDOM.upload",
    "form.add.actions"
   ]
  },
  {
   "id": "form.add.output",
   "group": "Forms",
   "purpose": "A display-only read-out.",
   "signature": "form.add.output(options?: object): HTMLOutputElement",
   "description": [
    "Adds an output element that shows a value. It is display-only: nothing is computed and nothing follows other fields. for only sets the attribute.",
    "The value is never checked, never part of values() or FormData, and cannot be set with setValues; change it through the element's own value."
   ],
   "notes": [
    "Errors naming an output field are ignored by the form's validate hooks."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus:",
     "params": [
      {
       "name": "for",
       "type": "string|array",
       "required": false,
       "default": "none",
       "text": "id of the control the output belongs to."
      },
      {
       "name": "value",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "field-options",
    "form-field-options"
   ],
   "returns": "The output control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.values",
    "form.add.input"
   ]
  },
  {
   "id": "form.add.row",
   "group": "Forms",
   "purpose": "Fields side by side.",
   "signature": "form.add.row(options?: object): object",
   "description": [
    "Adds a row container to the form and returns an object with the row element and its own add, so the next fields built with it land inside the row."
   ],
   "notes": [
    "This builder lives on form.add only; LimeDOM.add has no twin for it."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Row options.",
     "params": [
      {
       "name": "columns",
       "type": "number",
       "required": false,
       "default": "2",
       "text": "Columns of the row, 1 to 6."
      }
     ]
    }
   ],
   "returns": "{el, add}: the row element and a field builder bound to it.",
   "errors": [
    "Throws TypeError when options is null."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added responsive rows."
    ]
   ],
   "see": [
    "form.add.fieldset",
    "LimeDOM.layout.columns"
   ]
  },
  {
   "id": "form.add.fieldset",
   "group": "Forms",
   "purpose": "A labelled group of fields.",
   "signature": "form.add.fieldset(options?: object): object",
   "description": [
    "Adds a fieldset to the form and returns an object with the group element and its own add. disabled locks every field inside, and when shows or hides the whole group."
   ],
   "notes": [
    "This builder lives on form.add only; LimeDOM.add has no twin for it."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Group options.",
     "params": [
      {
       "name": "id",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Group id."
      },
      {
       "name": "legend",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Heading of the group."
      },
      {
       "name": "disabled",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Locks every field inside."
      },
      {
       "name": "when",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values) => boolean. The group shows while true."
      },
      {
       "name": "disabledWhen",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values) => boolean. Locks the group on demand."
      }
     ]
    }
   ],
   "returns": "{el, add}: the fieldset element and a field builder bound to it.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ],
    [
     "0.5.4.0",
     "Added conditional fieldsets."
    ]
   ],
   "see": [
    "form.add.row",
    "form.add.repeatGroup"
   ]
  },
  {
   "id": "form.add.field",
   "group": "Forms",
   "purpose": "Dispatch to a builder by kind.",
   "signature": "form.add.field(options?: object): HTMLElement",
   "description": [
    "Builds one field by dispatching to the builder named by kind, or type, and returns what that builder returns.",
    "kind reaches the field builders only: input, textarea, select, combobox, checkbox, switch, radioGroup, checkboxGroup, range, file and output. \"radio\" and \"radiogroup\" both reach radioGroup. Any other kind — repeat, repeatGroup, tags, row, fieldset, actions — falls back to form.add.input, so it gives a text box; {kind: \"email\"} also gives a text box, since input reads type only."
   ],
   "notes": [
    "This builder lives on form.add only; LimeDOM.add has no twin for it."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options, plus kind.",
     "params": [
      {
       "name": "kind",
       "type": "string",
       "required": false,
       "default": "\"text\"",
       "text": "Builder to use, for example \"select\", \"checkbox\" or \"repeatGroup\"."
      }
     ]
    }
   ],
   "returns": "What the chosen builder returns.",
   "see": [
    "form.add.input",
    "form.add.select",
    "form.add.repeatGroup"
   ]
  },
  {
   "id": "form.add.repeat",
   "group": "Forms",
   "purpose": "A list of one input.",
   "signature": "form.add.repeat(options?: object): HTMLFieldSetElement",
   "description": [
    "Adds a repeat list: rows of one input each, with an add button and a remove button per row. The list element carries the row methods addRow, removeRow, updateRow, moveRow and duplicateRow.",
    "values() gives the row values as an array under one name; an empty list gives []. The list is disabled with the form's disabled option.",
    "The other input options given — placeholder, autocomplete, min, max and the rest — pass to every row."
   ],
   "notes": [
    "This builder lives on form.add only; LimeDOM.add has no twin for it."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "List options.",
     "params": [
      {
       "name": "name",
       "type": "string",
       "required": true,
       "default": "",
       "text": "One name for the whole list."
      },
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "the name",
       "text": "Legend of the list."
      },
      {
       "name": "type",
       "type": "string",
       "required": false,
       "default": "\"text\"",
       "text": "text, email, tel, url, search, number, date, time or textarea."
      },
      {
       "name": "value",
       "type": "array",
       "required": false,
       "default": "[]",
       "text": "Starting rows."
      },
      {
       "name": "minItems",
       "type": "number",
       "required": false,
       "default": "1",
       "text": "Fewest rows."
      },
      {
       "name": "maxItems",
       "type": "number",
       "required": false,
       "default": "no limit",
       "text": "Most rows."
      },
      {
       "name": "addLabel",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Label of the add button."
      },
      {
       "name": "removeLabel",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Label of the remove button."
      },
      {
       "name": "disabled",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Locks the whole list."
      },
      {
       "name": "when",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values) => boolean. The list shows while true."
      },
      {
       "name": "disabledWhen",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values) => boolean. Locks the list on demand."
      }
     ]
    }
   ],
   "returns": "The list element, with the row methods on it.",
   "errors": [
    "Throws TypeError when name is missing or not unique.",
    "Throws TypeError for an unsupported type.",
    "Throws RangeError when the bounds are invalid, or a set value is not an array within maxItems."
   ],
   "changelog": [
    [
     "0.5.3.28",
     "Added repeatable inputs with native form data, keyboard focus and reset support."
    ],
    [
     "0.5.4.0",
     "Added optional empty lists."
    ]
   ],
   "see": [
    "repeat.addRow",
    "form.add.repeatGroup",
    "form.add.tags",
    "form.values"
   ]
  },
  {
   "id": "form.add.repeatGroup",
   "group": "Forms",
   "purpose": "A list of built rows.",
   "signature": "form.add.repeatGroup(options?: object): object",
   "description": [
    "Adds a repeat group: rows built by your own callback, with an add button and a per-row move, copy and remove. The controller carries the row methods add, remove, move, duplicate and update.",
    "build receives ({el, add}) and builds one row; its fields keep their controls during moves, including FileLists. values() gives one object per row, keyed by each field's name in add.",
    "Row field names must be unique across rows; the same name twice throws."
   ],
   "notes": [
    "This builder lives on form.add only; LimeDOM.add has no twin for it."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Group options.",
     "params": [
      {
       "name": "name",
       "type": "string",
       "required": true,
       "default": "",
       "text": "One name for the whole list."
      },
      {
       "name": "build",
       "type": "function",
       "required": true,
       "default": "",
       "text": "({el, add}) builds one row."
      },
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "the name",
       "text": "Legend of the list."
      },
      {
       "name": "value",
       "type": "array",
       "required": false,
       "default": "[]",
       "text": "Starting row objects."
      },
      {
       "name": "minItems",
       "type": "number",
       "required": false,
       "default": "1",
       "text": "Fewest rows."
      },
      {
       "name": "maxItems",
       "type": "number",
       "required": false,
       "default": "no limit",
       "text": "Most rows."
      },
      {
       "name": "addLabel",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Label of the add button."
      },
      {
       "name": "disabled",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Locks the whole group."
      },
      {
       "name": "when",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values) => boolean. The group shows while true."
      },
      {
       "name": "disabledWhen",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(values) => boolean. Locks the group on demand."
      }
     ]
    }
   ],
   "returns": "{el, add, remove, move, duplicate, update}: the list element and its row methods.",
   "errors": [
    "Throws TypeError when name or build is missing, or not unique, or when two rows use the same field name.",
    "Throws RangeError when the bounds are invalid, or a set value is not an array within maxItems."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added indexed repeat groups with movable and duplicable rows."
    ]
   ],
   "see": [
    "repeatGroup.add",
    "form.add.repeat",
    "form.add.fieldset",
    "form.values"
   ]
  },
  {
   "id": "form.add.tags",
   "group": "Forms",
   "purpose": "A list of chips.",
   "signature": "form.add.tags(options?: object): HTMLFieldSetElement",
   "description": [
    "Adds a tags field: a repeat list of one-line chips with a typing box. Pressing Enter or the add button adds the typed text as a chip; each chip keeps its remove button.",
    "values() gives the chips as an array of strings under one name. The list is a repeat list with no minimum and a text type; the add button reads \"Add tag\"."
   ],
   "notes": [
    "This builder lives on form.add only; LimeDOM.add has no twin for it."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Tags options.",
     "params": [
      {
       "name": "name",
       "type": "string",
       "required": true,
       "default": "",
       "text": "One name for the whole list."
      },
      {
       "name": "label",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Legend of the list."
      },
      {
       "name": "value",
       "type": "array",
       "required": false,
       "default": "[]",
       "text": "Starting chips."
      },
      {
       "name": "maxItems",
       "type": "number",
       "required": false,
       "default": "no limit",
       "text": "Most chips."
      },
      {
       "name": "removeLabel",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Label of each chip's remove button."
      },
      {
       "name": "disabled",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Locks the field."
      },
      {
       "name": "when",
       "type": "function",
       "required": false,
       "default": "",
       "text": "(values) => boolean. The field shows while true. The values it receives hold no other conditional fields."
      },
      {
       "name": "disabledWhen",
       "type": "function",
       "required": false,
       "default": "",
       "text": "(values) => boolean. Locks the field on demand. The values it receives hold no other conditional fields."
      }
     ]
    }
   ],
   "returns": "The list element, with the repeat row methods on it.",
   "errors": [
    "Throws TypeError when name is missing or not unique.",
    "Throws RangeError when value holds more items than maxItems."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added tags."
    ]
   ],
   "see": [
    "form.add.repeat",
    "form.values"
   ]
  },
  {
   "id": "form.add.actions",
   "group": "Forms",
   "purpose": "Submit, reset and extra buttons.",
   "signature": "form.add.actions(options?: object): HTMLDivElement",
   "description": [
    "Adds the actions row of a form, at the end of its container, and returns it. Without it a form shows no submit button of its own.",
    "LimeDOM.add.actions builds the same row at the top level, where its buttons are in no form."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Actions options.",
     "params": [
      {
       "name": "submit",
       "type": "string|spec|false",
       "required": false,
       "default": "translated \"Submit\"",
       "text": "The submit button. false hides it."
      },
      {
       "name": "submitLabel",
       "type": "string",
       "required": false,
       "default": "translated \"Submit\"",
       "text": "Label of the submit button."
      },
      {
       "name": "reset",
       "type": "boolean|string",
       "required": false,
       "default": "false",
       "text": "Adds a reset button. A string names it."
      },
      {
       "name": "resetLabel",
       "type": "string",
       "required": false,
       "default": "translated \"Reset\"",
       "text": "Label of the reset button."
      },
      {
       "name": "buttons",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Extra buttons beside submit and reset. Spec keys: {label, type, primary, name, value, disabled, onClick}. onClick receives the click Event."
      }
     ]
    }
   ],
   "returns": "The actions row.",
   "changelog": [
    [
     "0.6.4.0",
     "form.add.actions() uses the language set at the moment it is called."
    ]
   ],
   "see": [
    "form.submit",
    "form.reset",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "repeat.addRow",
   "group": "Forms",
   "purpose": "Add a row.",
   "signature": "repeat.addRow(value?: string): object",
   "description": [
    "Appends a row with the given value to a repeat list."
   ],
   "params": [
    {
     "name": "value",
     "type": "string",
     "required": false,
     "default": "\"\"",
     "text": "The new row's value."
    }
   ],
   "returns": "The repeat list, for chaining. False when the row is missing, the list is inactive, or a bound would be broken.",
   "errors": [
    "Throws RangeError when the list is already at maxItems."
   ],
   "changelog": [
    [
     "0.5.3.28",
     "Added repeatable inputs with keyboard focus and reset support."
    ]
   ],
   "see": [
    "form.add.repeat",
    "repeatGroup.add",
    "form.values"
   ]
  },
  {
   "id": "repeat.removeRow",
   "group": "Forms",
   "purpose": "Remove row i.",
   "signature": "repeat.removeRow(i: number): object",
   "description": [
    "Removes row i from a repeat list, when the list would not fall below minItems."
   ],
   "notes": [
    "While the list is disabled the list is returned but nothing is removed."
   ],
   "params": [
    {
     "name": "i",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Row to remove, from 0."
    }
   ],
   "returns": "The repeat list, for chaining. False when the row is missing, the list is inactive, or a bound would be broken.",
   "changelog": [
    [
     "0.5.3.28",
     "Added repeatable inputs with keyboard focus and reset support."
    ]
   ],
   "see": [
    "form.add.repeat",
    "repeatGroup.add",
    "form.values"
   ]
  },
  {
   "id": "repeat.updateRow",
   "group": "Forms",
   "purpose": "Replace the value of row i.",
   "signature": "repeat.updateRow(i: number, value: string): object",
   "description": [
    "Replaces the value of row i."
   ],
   "params": [
    {
     "name": "i",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Row to change, from 0."
    },
    {
     "name": "value",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The new value."
    }
   ],
   "returns": "The repeat list, for chaining. False when the row is missing, the list is inactive, or a bound would be broken.",
   "changelog": [
    [
     "0.5.3.28",
     "Added repeatable inputs with keyboard focus and reset support."
    ]
   ],
   "see": [
    "form.add.repeat",
    "repeatGroup.add",
    "form.values"
   ]
  },
  {
   "id": "repeat.moveRow",
   "group": "Forms",
   "purpose": "Move row i to place j.",
   "signature": "repeat.moveRow(i: number, j: number): object",
   "description": [
    "Moves row i to place j; the other rows shift around it."
   ],
   "params": [
    {
     "name": "i",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Row to move, from 0."
    },
    {
     "name": "j",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Place to move it to, from 0."
    }
   ],
   "returns": "The repeat list, for chaining. False when the row is missing, the list is inactive, or a bound would be broken.",
   "see": [
    "form.add.repeat",
    "repeatGroup.add",
    "form.values"
   ]
  },
  {
   "id": "repeat.duplicateRow",
   "group": "Forms",
   "purpose": "Copy row i to the end.",
   "signature": "repeat.duplicateRow(i: number): object",
   "description": [
    "Copies row i and appends the copy to the list."
   ],
   "params": [
    {
     "name": "i",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Row to copy, from 0."
    }
   ],
   "returns": "The repeat list, for chaining. False when the row is missing, the list is inactive, or a bound would be broken.",
   "errors": [
    "Throws RangeError when the list is already at maxItems."
   ],
   "see": [
    "form.add.repeat",
    "repeatGroup.add",
    "form.values"
   ]
  },
  {
   "id": "repeatGroup.add",
   "group": "Forms",
   "purpose": "Add a built row.",
   "signature": "repeatGroup.add(data?: object): object",
   "description": [
    "Builds and appends one row from data. The new row's first control is focused."
   ],
   "params": [
    {
     "name": "data",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Starting values for the row, keyed by field name."
    }
   ],
   "returns": "The repeat group, for chaining. False when the row is missing, the group is inactive, or a bound would be broken.",
   "errors": [
    "Throws TypeError when data is not an object."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added indexed repeat groups with movable and duplicable rows."
    ]
   ],
   "see": [
    "form.add.repeatGroup",
    "repeat.addRow",
    "form.values"
   ]
  },
  {
   "id": "repeatGroup.remove",
   "group": "Forms",
   "purpose": "Remove row i.",
   "signature": "repeatGroup.remove(i: number): object",
   "description": [
    "Removes row i from a repeat group, when the list would not fall below minItems."
   ],
   "params": [
    {
     "name": "i",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Row to remove, from 0."
    }
   ],
   "returns": "The repeat group, for chaining. False when the row is missing, the group is inactive, or a bound would be broken.",
   "changelog": [
    [
     "0.5.4.0",
     "Added indexed repeat groups with movable and duplicable rows."
    ]
   ],
   "see": [
    "form.add.repeatGroup",
    "repeat.addRow",
    "form.values"
   ]
  },
  {
   "id": "repeatGroup.move",
   "group": "Forms",
   "purpose": "Move row i to place j.",
   "signature": "repeatGroup.move(i: number, j: number): object",
   "description": [
    "Moves row i to place j; each row's controls move with it."
   ],
   "params": [
    {
     "name": "i",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Row to move, from 0."
    },
    {
     "name": "j",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Place to move it to, from 0."
    }
   ],
   "returns": "The repeat group, for chaining. False when the row is missing, the group is inactive, or a bound would be broken.",
   "changelog": [
    [
     "0.5.4.0",
     "Added indexed repeat groups with movable and duplicable rows."
    ]
   ],
   "see": [
    "form.add.repeatGroup",
    "repeat.addRow",
    "form.values"
   ]
  },
  {
   "id": "repeatGroup.duplicate",
   "group": "Forms",
   "purpose": "Copy row i to the end.",
   "signature": "repeatGroup.duplicate(i: number): object",
   "description": [
    "Reads row i and appends a row with the same values."
   ],
   "notes": [
    "Files and outputs are not copied; the new row starts without them."
   ],
   "params": [
    {
     "name": "i",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Row to copy, from 0."
    }
   ],
   "returns": "The repeat group, for chaining. False when the row is missing, the group is inactive, or a bound would be broken.",
   "changelog": [
    [
     "0.5.4.0",
     "Added indexed repeat groups with movable and duplicable rows."
    ]
   ],
   "see": [
    "form.add.repeatGroup",
    "repeat.addRow",
    "form.values"
   ]
  },
  {
   "id": "repeatGroup.update",
   "group": "Forms",
   "purpose": "Change only the keys given.",
   "signature": "repeatGroup.update(i: number, data: object): object",
   "description": [
    "Changes only the keys given in data on row i; it does not replace the row."
   ],
   "params": [
    {
     "name": "i",
     "type": "number",
     "required": true,
     "default": "",
     "text": "Row to change, from 0."
    },
    {
     "name": "data",
     "type": "object",
     "required": true,
     "default": "",
     "text": "The keys to change, keyed by field name."
    }
   ],
   "returns": "The repeat group, for chaining. False when the row is missing, the group is inactive, or a bound would be broken.",
   "errors": [
    "Throws TypeError when data is null or left out."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added indexed repeat groups with movable and duplicable rows."
    ]
   ],
   "see": [
    "form.add.repeatGroup",
    "repeat.addRow",
    "form.values"
   ]
  },
  {
   "id": "LimeDOM.add.input",
   "group": "Top-level fields",
   "purpose": "Text, number, date and other native inputs, at the top level.",
   "signature": "LimeDOM.add.input(options?: object): HTMLInputElement",
   "description": [
    "The same builder as form.add.input, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option: validate, validateAsync, when, requiredWhen, disabledWhen, readOnlyWhen, prefix, suffix, clearable, reveal, button, searchable, counter, match, matchMessage, messages and debounce do nothing here. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "type",
       "type": "string",
       "required": false,
       "default": "\"text\"",
       "text": "Control type, for example \"text\", \"number\", \"date\", \"email\" or \"password\"."
      },
      {
       "name": "value",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      },
      {
       "name": "list",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Options for the browser's suggestion list."
      }
     ]
    }
   ],
   "shared": [
    "field-options"
   ],
   "returns": "The input control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.input",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.textarea",
   "group": "Top-level fields",
   "purpose": "A multi-line text field, at the top level.",
   "signature": "LimeDOM.add.textarea(options?: object): HTMLTextAreaElement",
   "description": [
    "The same builder as form.add.textarea, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option, including the counter. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "value",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "field-options"
   ],
   "returns": "The textarea control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.textarea",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.select",
   "group": "Top-level fields",
   "purpose": "A drop-down, with groups, at the top level.",
   "signature": "LimeDOM.add.select(options?: object): HTMLSelectElement",
   "description": [
    "The same builder as form.add.select, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option: validate, validateAsync, when, requiredWhen, disabledWhen, readOnlyWhen, prefix, suffix, clearable, reveal, button, searchable, counter, match, matchMessage, messages and debounce do nothing here. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "options",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "The choices. Strings, numbers, entries or groups."
      },
      {
       "name": "value",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Starting value. An array with multiple."
      },
      {
       "name": "defaultValue",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "field-options"
   ],
   "returns": "The select control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.select",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.combobox",
   "group": "Top-level fields",
   "purpose": "A select that searches, at the top level.",
   "signature": "LimeDOM.add.combobox(options?: object): HTMLSelectElement",
   "description": [
    "The same builder as form.add.combobox, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option: validate, validateAsync, when, requiredWhen, disabledWhen, readOnlyWhen, prefix, suffix, clearable, reveal, button, searchable, counter, match, matchMessage, messages and debounce do nothing here. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission.",
    "The common multiple option does not apply here: a combobox holds one value."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "options",
       "type": "array|function",
       "required": false,
       "default": "none",
       "text": "The choices, or (text, {signal}) => options for a server search."
      },
      {
       "name": "known",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Choices the field accepts from outside options."
      },
      {
       "name": "searchDelay",
       "type": "number",
       "required": false,
       "default": "250",
       "text": "Milliseconds before a search runs."
      },
      {
       "name": "searchMin",
       "type": "number",
       "required": false,
       "default": "1",
       "text": "Fewest characters before a search runs."
      },
      {
       "name": "searchText",
       "type": "object",
       "required": false,
       "default": "translated",
       "text": "{more, searching, failed, choose} messages."
      },
      {
       "name": "resultText",
       "type": "function",
       "required": false,
       "default": "translated",
       "text": "(count) => summary of the results."
      }
     ]
    }
   ],
   "shared": [
    "field-options"
   ],
   "returns": "The select that holds the value.",
   "errors": [
    "Throws TypeError when multiple is set; a combobox holds one value."
   ],
   "see": [
    "form.add.combobox",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.checkbox",
   "group": "Top-level fields",
   "purpose": "A single checkbox, at the top level.",
   "signature": "LimeDOM.add.checkbox(options?: object): HTMLInputElement",
   "description": [
    "The same builder as form.add.checkbox, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option: validate, validateAsync, when, requiredWhen, disabledWhen, readOnlyWhen, prefix, suffix, clearable, reveal, button, searchable, counter, match, matchMessage, messages and debounce do nothing here. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "value",
       "type": "string",
       "required": false,
       "default": "\"on\"",
       "text": "Submitted value when checked."
      },
      {
       "name": "checked",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Starting state."
      },
      {
       "name": "defaultChecked",
       "type": "boolean",
       "required": false,
       "default": "the value of checked",
       "text": "State restored by reset."
      },
      {
       "name": "indeterminate",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "The mixed state."
      }
     ]
    }
   ],
   "shared": [
    "checkbox-options"
   ],
   "returns": "The checkbox control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.checkbox",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.switch",
   "group": "Top-level fields",
   "purpose": "An on or off switch, at the top level.",
   "signature": "LimeDOM.add.switch(options?: object): HTMLInputElement",
   "description": [
    "The same builder as form.add.switch, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option: validate, validateAsync, when, requiredWhen, disabledWhen, readOnlyWhen, prefix, suffix, clearable, reveal, button, searchable, counter, match, matchMessage, messages and debounce do nothing here. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "value",
       "type": "string",
       "required": false,
       "default": "\"on\"",
       "text": "Submitted value when switched on."
      },
      {
       "name": "checked",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Starting state."
      },
      {
       "name": "defaultChecked",
       "type": "boolean",
       "required": false,
       "default": "the value of checked",
       "text": "State restored by reset."
      },
      {
       "name": "indeterminate",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "The mixed state."
      }
     ]
    }
   ],
   "shared": [
    "checkbox-options"
   ],
   "returns": "The checkbox control behind the switch.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.switch",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.radioGroup",
   "group": "Top-level fields",
   "purpose": "One choice of several, at the top level.",
   "signature": "LimeDOM.add.radioGroup(options?: object): HTMLDivElement",
   "description": [
    "The same builder as form.add.radioGroup, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option: validate, validateAsync, when, requiredWhen, disabledWhen, readOnlyWhen, prefix, suffix, clearable, reveal, button, searchable, counter, match, matchMessage, messages and debounce do nothing here. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "options",
       "type": "array",
       "required": true,
       "default": "",
       "text": "The choices: strings, or {value, label, disabled, selected} entries."
      },
      {
       "name": "value",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "radio-group-options"
   ],
   "returns": "The group element (a div with role=\"radiogroup\").",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.radioGroup",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.checkboxGroup",
   "group": "Top-level fields",
   "purpose": "Several choices, at the top level.",
   "signature": "LimeDOM.add.checkboxGroup(options?: object): HTMLDivElement",
   "description": [
    "The same builder as form.add.checkboxGroup, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option: validate, validateAsync, when, requiredWhen, disabledWhen, readOnlyWhen, prefix, suffix, clearable, reveal, button, searchable, counter, match, matchMessage, messages and debounce do nothing here. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "options",
       "type": "array",
       "required": false,
       "default": "",
       "text": "The choices: strings, or {value, label, disabled, selected} entries."
      },
      {
       "name": "value",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Starting values."
      },
      {
       "name": "defaultValue",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Values restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "checkbox-group-options"
   ],
   "returns": "The group element (a div with role=\"group\").",
   "changelog": [
    [
     "0.5.4.0",
     "Added checkbox groups."
    ]
   ],
   "see": [
    "form.add.checkboxGroup",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.range",
   "group": "Top-level fields",
   "purpose": "A slider, at the top level.",
   "signature": "LimeDOM.add.range(options?: object): HTMLInputElement",
   "description": [
    "The same builder as form.add.range, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the same element.",
    "It ignores every form-only option: validate, validateAsync, when, requiredWhen, disabledWhen, readOnlyWhen, prefix, suffix, clearable, reveal, button, searchable, counter, match, matchMessage, messages and debounce do nothing here. The common field options apply."
   ],
   "notes": [
    "A field built this way belongs to no form, so it takes no part in values(), validation or submission."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "value",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      },
      {
       "name": "showValue",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Show the number beside the slider."
      }
     ]
    }
   ],
   "shared": [
    "field-options"
   ],
   "returns": "The range control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.range",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.output",
   "group": "Top-level fields",
   "purpose": "A display-only read-out.",
   "signature": "LimeDOM.add.output(options?: object): HTMLOutputElement",
   "description": [
    "Adds an output element that shows a value. It is display-only: nothing is computed and nothing follows other fields. for only sets the attribute.",
    "The value is never checked, never part of values() or FormData, and cannot be set with setValues; change it through the element's own value."
   ],
   "notes": [
    "Errors naming an output field are ignored by the form's validate hooks."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "for",
       "type": "string|array",
       "required": false,
       "default": "none",
       "text": "id of the control the output belongs to."
      },
      {
       "name": "value",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Starting value."
      },
      {
       "name": "defaultValue",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Value restored by reset."
      }
     ]
    }
   ],
   "shared": [
    "field-options"
   ],
   "returns": "The output control.",
   "changelog": [
    [
     "0.5.3.27",
     "Added standalone controls, including radio groups, switches, sliders, suggestions, fieldsets, file selections and outputs."
    ]
   ],
   "see": [
    "form.add.output",
    "LimeDOM.add.file",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "LimeDOM.add.actions",
   "group": "Top-level fields",
   "purpose": "Submit, reset and extra buttons, outside any form.",
   "signature": "LimeDOM.add.actions(options?: object): HTMLDivElement",
   "description": [
    "The same row of buttons form.add.actions builds, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the row.",
    "The buttons are in no form: the submit and reset buttons do nothing here, so this row is useful only for its extra buttons."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Only the common options apply.",
     "params": [
      {
       "name": "submit",
       "type": "string|spec|false",
       "required": false,
       "default": "translated \"Submit\"",
       "text": "The submit button. false hides it."
      },
      {
       "name": "submitLabel",
       "type": "string",
       "required": false,
       "default": "translated \"Submit\"",
       "text": "Label of the submit button."
      },
      {
       "name": "reset",
       "type": "boolean|string",
       "required": false,
       "default": "false",
       "text": "Adds a reset button. A string names it."
      },
      {
       "name": "resetLabel",
       "type": "string",
       "required": false,
       "default": "translated \"Reset\"",
       "text": "Label of the reset button."
      },
      {
       "name": "buttons",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Extra buttons beside submit and reset. Spec keys: {label, type, primary, name, value, disabled, onClick}. onClick receives the click Event."
      }
     ]
    }
   ],
   "returns": "The actions row.",
   "see": [
    "form.add.actions",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "form.values",
   "group": "Form controller",
   "purpose": "Read the form's current values.",
   "signature": "form.values(): object",
   "description": [
    "Returns a fresh snapshot of the form's values, keyed by field name. Conditions are settled first, so a field hidden by when is left out, as is any disabled field.",
    "A radio group gives the checked value, or \"\" when nothing is checked. A checkbox group gives an array of checked values. A single checkbox gives a boolean. A multiple select gives an array. A file field gives a File, or an array with multiple, and null when empty. A repeat or repeatGroup gives an array of row values; an empty list gives []."
   ],
   "notes": [
    "The snapshot is a new object each call; changing it does not change the form.",
    "values() and FormData share the same file order as the preview list.",
    "Radio and checkbox groups built without a name get a generated name and do appear in the values."
   ],
   "returns": "A new object of field name to value. After destroy() the form has no fields, so the snapshot is empty.",
   "changelog": [
    [
     "0.5.3.27",
     "Added form snapshots, with reset defaults."
    ]
   ],
   "see": [
    "form.setValues",
    "form.formData",
    "form.watch",
    "form.validate",
    "form.add.file"
   ]
  },
  {
   "id": "form.setValues",
   "group": "Form controller",
   "purpose": "Set values on the form.",
   "signature": "form.setValues(patch: object): object",
   "description": [
    "Sets the values in patch, keyed by field name, and re-checks any field already showing an error. Returns the form."
   ],
   "params": [
    {
     "name": "patch",
     "type": "object",
     "required": true,
     "default": "",
     "text": "Values by field name. A file field can only be cleared, with null or an empty string."
    }
   ],
   "returns": "The form, for chaining.",
   "see": [
    "form.values",
    "form.reset",
    "form.connect"
   ]
  },
  {
   "id": "form.formData",
   "group": "Form controller",
   "purpose": "Read the form data for sending.",
   "signature": "form.formData(submitter?: HTMLElement): FormData",
   "description": [
    "Returns the form's FormData, with the submitter's name and value when one is given. Disabled fields, fields hidden by when and fields hidden with hide() are left out."
   ],
   "notes": [
    "values() and FormData share the same file order as the preview list."
   ],
   "params": [
    {
     "name": "submitter",
     "type": "HTMLElement",
     "required": false,
     "default": "none",
     "text": "A submit button whose entry belongs in the data."
    }
   ],
   "returns": "A new FormData each call.",
   "errors": [
    "A submitter that is not this form's submit button throws the browser's TypeError."
   ],
   "see": [
    "form.values",
    "LimeDOM.upload",
    "form.add.actions"
   ]
  },
  {
   "id": "form.markSaved",
   "group": "Form controller",
   "purpose": "Clear the dirty flags.",
   "signature": "form.markSaved(): object",
   "description": [
    "Takes the current values as the saved baseline. isDirty turns false and a later reset() restores these values."
   ],
   "returns": "The form, for chaining.",
   "changelog": [
    [
     "0.5.4.0",
     "Added baseline updates."
    ]
   ],
   "see": [
    "form.isDirty",
    "form.reset"
   ]
  },
  {
   "id": "form.reset",
   "group": "Form controller",
   "purpose": "Restore the saved values.",
   "signature": "form.reset(): object",
   "description": [
    "Restores the starting values, or those from the last markSaved(). File fields are cleared; files are not restored. Errors, touched flags and the status line are cleared, and a running submit is aborted."
   ],
   "returns": "The form, for chaining.",
   "changelog": [
    [
     "0.5.3.27",
     "Added reset defaults and pending submission handling."
    ],
    [
     "0.5.4.0",
     "Corrected cancelled resets."
    ]
   ],
   "see": [
    "form.resetField",
    "form.markSaved",
    "form.add.actions"
   ]
  },
  {
   "id": "form.resetField",
   "group": "Form controller",
   "purpose": "Restore one field.",
   "signature": "form.resetField(name?: string): object",
   "description": [
    "Restores one field to its saved value and clears its errors. A repeat or group name restores the whole list."
   ],
   "notes": [
    "Without a name it resets every field, but repeat and group row counts stay as they are."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "every field",
     "text": "Field name."
    }
   ],
   "returns": "The form, for chaining.",
   "changelog": [
    [
     "0.5.4.0",
     "Added per-field reset."
    ]
   ],
   "see": [
    "form.reset",
    "form.clearErrors"
   ]
  },
  {
   "id": "form.isDirty",
   "group": "Form controller",
   "purpose": "Unsaved changes, one field or the whole form.",
   "signature": "form.isDirty(name?: string): boolean",
   "description": [
    "True when a value differs from the saved baseline. Without a name, any field, repeat or group counts. Output fields never count."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "the whole form",
     "text": "One field name."
    }
   ],
   "returns": "True when there are unsaved changes.",
   "changelog": [
    [
     "0.5.3.27",
     "Added change and interaction tracking."
    ]
   ],
   "see": [
    "form.isTouched",
    "form.markSaved",
    "form.reset"
   ]
  },
  {
   "id": "form.isTouched",
   "group": "Form controller",
   "purpose": "Interactions so far, one field or the whole form.",
   "signature": "form.isTouched(name?: string): boolean",
   "description": [
    "True when a field has been interacted with: set when focus leaves a field, when validation or setError touches it, or when an edit matches the field's validateOn.",
    "Focusing or typing alone does not set it. reset(), resetField() and disable() clear it."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "the whole form",
     "text": "One field name."
    }
   ],
   "returns": "True when anything has been touched.",
   "changelog": [
    [
     "0.5.3.27",
     "Added change and interaction tracking."
    ]
   ],
   "see": [
    "form.isDirty"
   ]
  },
  {
   "id": "form.validate",
   "group": "Form controller",
   "purpose": "Run the local checks.",
   "signature": "form.validate(): boolean",
   "description": [
    "Checks every enabled field, then the form's validate hook when every field passes. Errors are shown; focus does not move.",
    "The form-level validate hook returns {name: message} to fail; errors naming no field, or a disabled, hidden or output field, or a read-only text input or textarea, are ignored. A read-only select is still checked."
   ],
   "notes": [
    "Returns false while a submit is running or after destroy()."
   ],
   "returns": "True when every check passes.",
   "errors": [
    "A validate hook that throws propagates to the caller."
   ],
   "changelog": [
    [
     "0.5.3.28",
     "Added form-wide rules and async validation."
    ]
   ],
   "see": [
    "form.validateAsync",
    "form.validateField",
    "form.setErrors"
   ]
  },
  {
   "id": "form.validateAsync",
   "group": "Form controller",
   "purpose": "Run the local and asynchronous checks.",
   "signature": "form.validateAsync(): Promise",
   "description": [
    "Runs validate() first, then the form's and the fields' validateAsync hooks. The promise resolves when every check has settled.",
    "The form-level validateAsync hook resolves {name: message} to fail; errors naming no field, or a disabled, hidden or output field, or a read-only text input or textarea, are ignored. A read-only select is still checked."
   ],
   "notes": [
    "Resolves false when the run is cancelled by an edit, when a submit is running, or after destroy()."
   ],
   "returns": "A promise that resolves true when valid, false when not.",
   "errors": [
    "A hook that rejects sets the validationErrorMessage status and the promise resolves false.",
    "A hook that throws synchronously rejects the promise."
   ],
   "changelog": [
    [
     "0.5.3.28",
     "Added async validation, with cancellation on edit."
    ]
   ],
   "see": [
    "form.validate",
    "form.isSubmitting"
   ]
  },
  {
   "id": "form.validateField",
   "group": "Form controller",
   "purpose": "Check one field.",
   "signature": "form.validateField(name: string): boolean",
   "description": [
    "Runs the local checks for one field and marks it touched. The form's hooks do not run."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": true,
     "default": "",
     "text": "Field name."
    }
   ],
   "returns": "True when the field passes. False for an unknown name or an empty group.",
   "errors": [
    "A check that throws propagates to the caller."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added per-field validation."
    ]
   ],
   "see": [
    "form.validate",
    "form.setError"
   ]
  },
  {
   "id": "form.setError",
   "group": "Form controller",
   "purpose": "Show an error on one field.",
   "signature": "form.setError(name: string, message: string): object",
   "description": [
    "Shows a message under one field, as a server would. Without a name, the message goes to the status line."
   ],
   "notes": [
    "An unknown name does nothing."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Field name. Left out, the status line is used."
    },
    {
     "name": "message",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The error text. Empty clears the field's server error."
    }
   ],
   "returns": "The form, for chaining.",
   "changelog": [
    [
     "0.5.3.27",
     "Added field-level server errors."
    ]
   ],
   "see": [
    "form.setErrors",
    "form.clearErrors",
    "form.setStatus"
   ]
  },
  {
   "id": "form.setErrors",
   "group": "Form controller",
   "purpose": "Show errors by field name.",
   "signature": "form.setErrors(errors?: object, options?: object): object",
   "description": [
    "Shows one message per field, keyed by field name, and replaces the previous server messages. focus moves focus to the first invalid field.",
    "Called with no errors, it clears the server errors.",
    "A repeat name takes an array of messages, one per row."
   ],
   "params": [
    {
     "name": "errors",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field name to message."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Options.",
     "params": [
      {
       "name": "focus",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "Move focus to the first invalid field."
      }
     ]
    }
   ],
   "returns": "The form, for chaining.",
   "errors": [
    "Throws TypeError when the second argument is null."
   ],
   "changelog": [
    [
     "0.5.3.27",
     "Added field-level server errors."
    ]
   ],
   "see": [
    "form.setError",
    "form.clearErrors",
    "form.validate"
   ]
  },
  {
   "id": "form.clearErrors",
   "group": "Form controller",
   "purpose": "Clear errors.",
   "signature": "form.clearErrors(name?: string): object",
   "description": [
    "Clears the server and async errors of one field, or of every field without a name, and the local messages already shown with them. Without a name the status line is cleared too."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "all fields",
     "text": "One field name."
    }
   ],
   "returns": "The form, for chaining.",
   "see": [
    "form.setError",
    "form.setErrors",
    "form.setStatus"
   ]
  },
  {
   "id": "form.setStatus",
   "group": "Form controller",
   "purpose": "Set the status line under the fields.",
   "signature": "form.setStatus(message: string, kind?: string): void",
   "description": [
    "Writes the status line, which screen readers announce. \"error\" and \"success\" colour it; any other text is plain.",
    "A status that is not pending clears on the next edit."
   ],
   "params": [
    {
     "name": "message",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The text. Empty clears the line."
    },
    {
     "name": "kind",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "\"error\", \"success\" or \"pending\"."
    }
   ],
   "see": [
    "form.setErrors",
    "form.submit"
   ]
  },
  {
   "id": "form.submit",
   "group": "Form controller",
   "purpose": "Run the same path as the submit button.",
   "signature": "form.submit(submitter?: HTMLElement): Promise",
   "description": [
    "Runs validation, the onSubmit hook and the form's native submit path, exactly as the submit button would."
   ],
   "notes": [
    "A submitter that is not this form's submit button is rejected by the browser."
   ],
   "params": [
    {
     "name": "submitter",
     "type": "HTMLElement",
     "required": false,
     "default": "none",
     "text": "A submit button, used as the submitter in FormData."
    }
   ],
   "returns": "A promise that resolves false when the submit is stopped: by the local checks, when the form is destroyed, when a submit is already running, or when the submitter is disabled, and when the onSubmit handler returns false. It resolves undefined when the run is cancelled, when a field is edited while it runs, when the asynchronous checks fail or pass with no handler to answer for them, or when the validate hook or onSubmit throws. It resolves true for a plain native submit, and the onSubmit handler's result when it ran, also after passing the asynchronous checks.",
   "changelog": [
    [
     "0.5.4.0",
     "Added awaitable submission."
    ]
   ],
   "see": [
    "form.isSubmitting",
    "form.cancelSubmit",
    "form.validate"
   ]
  },
  {
   "id": "form.isSubmitting",
   "group": "Form controller",
   "purpose": "Whether a submit is running.",
   "signature": "form.isSubmitting(): boolean",
   "description": [
    "True from the moment a submit starts until its handler settles."
   ],
   "notes": [
    "A plain native submit, with no onSubmit handler, does not count: it stays false."
   ],
   "returns": "True when a submit is running.",
   "see": [
    "form.submit",
    "form.cancelSubmit",
    "form.isValidating"
   ]
  },
  {
   "id": "form.isValidating",
   "group": "Form controller",
   "purpose": "Whether an asynchronous check is running.",
   "signature": "form.isValidating(): boolean",
   "description": [
    "True while the form's or a field's validateAsync hook is settling."
   ],
   "returns": "True when a check is running.",
   "see": [
    "form.validateAsync",
    "form.isSubmitting"
   ]
  },
  {
   "id": "form.cancelSubmit",
   "group": "Form controller",
   "purpose": "End a running submit.",
   "signature": "form.cancelSubmit(): void",
   "description": [
    "Aborts the running submit's signal and clears the pending status. The onSubmit handler sees the abort.",
    "Nothing happens when no submit is running. A submit() call that was cancelled resolves undefined."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added cancellable callbacks."
    ]
   ],
   "see": [
    "form.submit",
    "form.isSubmitting"
   ]
  },
  {
   "id": "form.getField",
   "group": "Form controller",
   "purpose": "Read one field's control.",
   "signature": "form.getField(name: string): HTMLElement|null",
   "description": [
    "Returns the field's control element; a radio or checkbox group gives its group element. A repeat or group name gives its first control, or null when it has no rows."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": true,
     "default": "",
     "text": "Field name."
    }
   ],
   "returns": "The control element, the group element, or null.",
   "changelog": [
    [
     "0.5.4.0",
     "Added field lookup."
    ]
   ],
   "see": [
    "form.focus",
    "form.removeField",
    "form.el"
   ]
  },
  {
   "id": "form.focus",
   "group": "Form controller",
   "purpose": "Move focus to a field.",
   "signature": "form.focus(name?: string): boolean",
   "description": [
    "Focuses the first enabled, checkable field matching name, after conditions are settled. Read-only inputs, hidden fields and outputs are skipped."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "the first field",
     "text": "Field name."
    }
   ],
   "returns": "True when something was focused.",
   "changelog": [
    [
     "0.5.3.28",
     "Added form.focus(name)."
    ]
   ],
   "see": [
    "form.getField",
    "form.validate"
   ]
  },
  {
   "id": "form.show",
   "group": "Form controller",
   "purpose": "Show a hidden field.",
   "signature": "form.show(name?: string): object",
   "description": [
    "Undoes hide, and overrides the field's when condition, if any, from then on. A shown field rejoins values() and the submission."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "all fields",
     "text": "Field name."
    }
   ],
   "returns": "The form, for chaining.",
   "changelog": [
    [
     "0.5.5.0",
     "Fixed dependent values after show() or enable()."
    ]
   ],
   "see": [
    "form.hide",
    "form.disable"
   ]
  },
  {
   "id": "form.hide",
   "group": "Form controller",
   "purpose": "Hide a field.",
   "signature": "form.hide(name?: string): object",
   "description": [
    "Hides the field without removing it. A hidden field keeps its value but leaves values() and the submission."
   ],
   "notes": [
    "Hiding also disables: a hidden field is left out of values() and the submission, whatever enable says."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "all fields",
     "text": "Field name."
    }
   ],
   "returns": "The form, for chaining.",
   "see": [
    "form.show",
    "form.removeField"
   ]
  },
  {
   "id": "form.enable",
   "group": "Form controller",
   "purpose": "Unlock a field.",
   "signature": "form.enable(name?: string): object",
   "description": [
    "Unlocks the field, and overrides its disabledWhen condition, if any, from then on. An enabled field rejoins values() and the submission.",
    "It cannot unlock a hidden field, or a field inside a disabled fieldset; show() and the fieldset's own control come first."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "all fields",
     "text": "Field name."
    }
   ],
   "returns": "The form, for chaining.",
   "changelog": [
    [
     "0.5.5.0",
     "Fixed required radio groups after enable(), and dependent values after show() or enable()."
    ],
    [
     "0.5.9.0",
     "Fixed form.enable(name) leaving a select disabled when it was created disabled and its first option was disabled."
    ]
   ],
   "see": [
    "form.disable"
   ]
  },
  {
   "id": "form.disable",
   "group": "Form controller",
   "purpose": "Lock a field.",
   "signature": "form.disable(name?: string): object",
   "description": [
    "Locks the field. A disabled field is left out of values() and the submission, and its errors clear."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "all fields",
     "text": "Field name."
    }
   ],
   "returns": "The form, for chaining.",
   "see": [
    "form.enable",
    "form.hide"
   ]
  },
  {
   "id": "form.setOptions",
   "group": "Form controller",
   "purpose": "Replace a select's options.",
   "signature": "form.setOptions(name: string, options: array): object",
   "description": [
    "Replaces the options of a select or combobox field. The current choice is kept when it still exists and is not disabled. A function is allowed only for a combobox created with a function."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": true,
     "default": "",
     "text": "Field name."
    },
    {
     "name": "options",
     "type": "array",
     "required": true,
     "default": "",
     "text": "The same option shapes form.add.select takes."
    }
   ],
   "returns": "The form, for chaining.",
   "errors": [
    "Throws TypeError when the field is not a select."
   ],
   "changelog": [
    [
     "0.5.4.0",
     "Added replaceable select options."
    ]
   ],
   "see": [
    "form.add.select",
    "form.add.combobox"
   ]
  },
  {
   "id": "form.removeField",
   "group": "Form controller",
   "purpose": "Discard a field.",
   "signature": "form.removeField(name: string): boolean",
   "description": [
    "Removes the field from the form and the page. A repeat or group name removes the whole list."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": true,
     "default": "",
     "text": "Field name."
    }
   ],
   "returns": "True when something was removed. False for an unknown name.",
   "changelog": [
    [
     "0.5.5.0",
     "Added form.removeField(name) and form.destroy() for dynamic forms."
    ]
   ],
   "see": [
    "form.destroy",
    "form.hide"
   ]
  },
  {
   "id": "form.watch",
   "group": "Form controller",
   "purpose": "Run on every change.",
   "signature": "form.watch(fn: function): function",
   "description": [
    "Adds fn to the form's watchers. fn runs on every edit, receiving the values, the name of the field that changed and the form; the name is undefined when a setValues patch changed several fields at once. reset() does not run it."
   ],
   "params": [
    {
     "name": "fn",
     "type": "function",
     "required": true,
     "default": "",
     "text": "(values, name, form)."
    }
   ],
   "returns": "A function that removes fn; call it to stop watching.",
   "changelog": [
    [
     "0.5.4.0",
     "Added observers."
    ]
   ],
   "see": [
    "form.values",
    "form.connect",
    "LimeDOM.add.form"
   ]
  },
  {
   "id": "form.destroy",
   "group": "Form controller",
   "purpose": "Retire the form.",
   "signature": "form.destroy(): boolean",
   "description": [
    "Stops the form's timers, watchers and checks, empties it and removes it from the page.",
    "Removing the form's element from the page by hand does not destroy it; only LimeDOM's own disposal and rebuilds do."
   ],
   "notes": [
    "After destroy(), values() is empty; setOptions still throws TypeError; connect and the add builders throw Error."
   ],
   "returns": "True when the form was retired. False when it was already destroyed.",
   "changelog": [
    [
     "0.5.5.0",
     "Added form.removeField(name) and form.destroy() for dynamic forms."
    ]
   ],
   "see": [
    "form.removeField",
    "LimeDOM.ui.dispose"
   ]
  },
  {
   "id": "LimeDOM.add.file",
   "group": "Files and upload",
   "purpose": "A plain native file input, at the top level.",
   "signature": "LimeDOM.add.file(options?: object): HTMLInputElement",
   "description": [
    "The same builder as form.add.file, called on LimeDOM.add at the top level. It mounts into the open section, or the page in a new card, and returns the input.",
    "It ignores every form-only option: the drop zone, preview list, sortable buttons, counters, size and type rules and import all belong to a form's file field. The common options that make sense for a bare input work: id, name, label, help, ariaLabel, disabled, required, onInput, onChange, accept and multiple."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Field options. Of the common set, id, name, label, help, ariaLabel, disabled, required, onInput, onChange, accept and multiple apply.",
     "params": [
      {
       "name": "accept",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Browse-window filter, for example \".csv,.json\"."
      },
      {
       "name": "multiple",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Accepts several files at once."
      }
     ]
    }
   ],
   "returns": "The file input.",
   "see": [
    "form.add.file",
    "LimeDOM.upload"
   ]
  },
  {
   "id": "LimeDOM.upload",
   "group": "Files and upload",
   "purpose": "Upload with progress.",
   "signature": "LimeDOM.upload(url: string, options?: object): Promise",
   "description": [
    "Sends a request and follows its upload progress. The promise resolves for any HTTP status, with ok true only for 2xx.",
    "data is the request body, for example a FormData from onSubmit; the response is parsed when the server sent JSON."
   ],
   "params": [
    {
     "name": "url",
     "type": "string",
     "required": true,
     "default": "",
     "text": "Endpoint address."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Upload options.",
     "params": [
      {
       "name": "data",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "Request body, for example FormData from onSubmit."
      },
      {
       "name": "method",
       "type": "string",
       "required": false,
       "default": "\"POST\"",
       "text": "HTTP method."
      },
      {
       "name": "headers",
       "type": "object",
       "required": false,
       "default": "none",
       "text": "Header name to value."
      },
      {
       "name": "signal",
       "type": "AbortSignal",
       "required": false,
       "default": "none",
       "text": "Aborts the request."
      },
      {
       "name": "onProgress",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(fraction, {loaded, total}). fraction runs 0 to 1, or null when the size is unknown."
      },
      {
       "name": "timeout",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Milliseconds to wait."
      },
      {
       "name": "withCredentials",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Sends cookies across origins."
      }
     ]
    }
   ],
   "returns": "A promise of {ok, status, data}: ok is true for 2xx, status is the HTTP status, data the parsed response.",
   "errors": [
    "Rejects with \"AbortError\" when the signal aborts, and with an Error on timeout, offline, unreadable JSON, or a bad method, address or header."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added LimeDOM.upload() with progress, cancellation and timeout for any backend."
    ]
   ],
   "see": [
    "form.formData",
    "LimeDOM.data.fetch"
   ]
  },
  {
   "id": "LimeDOM.data.parseCSV",
   "group": "Data helpers",
   "purpose": "Read CSV text into rows.",
   "signature": "LimeDOM.data.parseCSV(text: string, options?: object): object[]|string[][]",
   "description": [
    "Parses comma-separated text into rows. Quoted fields may hold commas, line breaks and quotes doubled to \"\". A leading byte-order mark is removed.",
    "With header true (the default) the first row names the columns and each data row becomes an object. With header false every row stays an array of cells, first row included."
   ],
   "notes": [
    "Repeated header names are numbered \"Name (2)\" so that no column is lost; a blank header name becomes \"Column N\".",
    "A missing cell is empty text. Cells are always text; numbers are not converted.",
    "Table mode of a file field's import uses this function, choosing the tab delimiter for TSV files."
   ],
   "params": [
    {
     "name": "text",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The CSV text. Coerced to a string; null becomes empty text."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Parse options.",
     "params": [
      {
       "name": "delimiter",
       "type": "string",
       "required": false,
       "default": "\",\"",
       "text": "Field separator, one character. Use \"\\t\" for TSV."
      },
      {
       "name": "header",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "true returns objects keyed by the first row. false returns arrays of cells, first row included."
      }
     ]
    }
   ],
   "returns": "An array of row objects with header true, or an array of cell arrays with header false. Empty text gives an empty array.",
   "changelog": [
    [
     "0.5.8.0",
     "Added the LimeDOM.data CSV helpers."
    ]
   ],
   "see": [
    "LimeDOM.data.toCSV",
    "LimeDOM.data.download",
    "LimeDOM.add.dataTable",
    "LimeDOM.add.table",
    "form.add.file"
   ]
  },
  {
   "id": "LimeDOM.data.toCSV",
   "group": "Data helpers",
   "purpose": "Rows to CSV text.",
   "signature": "LimeDOM.data.toCSV(rows?: array, options?: object): string",
   "description": [
    "Turns an array of objects into CSV text with a header row and CRLF line ends. null becomes an empty field, a Date its ISO form."
   ],
   "params": [
    {
     "name": "rows",
     "type": "array",
     "required": false,
     "default": "[]",
     "text": "The rows: one object per row."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "CSV options.",
     "params": [
      {
       "name": "columns",
       "type": "array",
       "required": false,
       "default": "all keys",
       "text": "Column keys, or {key, label} entries."
      },
      {
       "name": "delimiter",
       "type": "string",
       "required": false,
       "default": "\",\"",
       "text": "Field separator."
      },
      {
       "name": "escapeFormulas",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Prefixes fields that could read as formulas, so spreadsheets show them as text."
      }
     ]
    }
   ],
   "returns": "The CSV text.",
   "errors": [
    "Throws TypeError when rows is not an array.",
    "Throws RangeError for an invalid Date."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added the LimeDOM.data CSV helpers."
    ]
   ],
   "see": [
    "LimeDOM.data.parseCSV",
    "dataTable.toCSV",
    "LimeDOM.data.download"
   ]
  },
  {
   "id": "LimeDOM.data.download",
   "group": "Data helpers",
   "purpose": "Download text as a file.",
   "signature": "LimeDOM.data.download(name: string, text: string, type?: string): void",
   "description": [
    "Saves text as a file in the browser. A type containing \"csv\" adds a byte-order mark, so Excel reads accents."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": true,
     "default": "",
     "text": "File name."
    },
    {
     "name": "text",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The file's text."
    },
    {
     "name": "type",
     "type": "string",
     "required": false,
     "default": "\"text/csv;charset=utf-8\"",
     "text": "MIME type of the file."
    }
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added the LimeDOM.data CSV helpers."
    ]
   ],
   "see": [
    "LimeDOM.data.toCSV",
    "dataTable.exportCSV"
   ]
  },
  {
   "id": "LimeDOM.data.fetch",
   "group": "Data helpers",
   "purpose": "Fetch JSON or text.",
   "signature": "LimeDOM.data.fetch(url: string, options?: object): Promise",
   "description": [
    "Fetches an address and resolves the parsed JSON, or the text when as is \"text\". An empty body resolves null. There is no default timeout; the usual fetch options also apply."
   ],
   "params": [
    {
     "name": "url",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The address to fetch."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Fetch options.",
     "params": [
      {
       "name": "as",
       "type": "string",
       "required": false,
       "default": "\"json\"",
       "text": "\"json\" or \"text\"."
      },
      {
       "name": "timeout",
       "type": "number",
       "required": false,
       "default": "none",
       "text": "Milliseconds to wait."
      },
      {
       "name": "signal",
       "type": "AbortSignal",
       "required": false,
       "default": "none",
       "text": "Aborts the request."
      }
     ]
    }
   ],
   "returns": "A promise of the parsed JSON or the text.",
   "errors": [
    "Throws TypeError for an unusable as value.",
    "Rejects with \"TimeoutError\" or \"AbortError\" when the request is timed out or aborted.",
    "Rejects with \"Could not reach the server.\" when the connection fails.",
    "Rejects with \"HttpError\", carrying the status and data, for an error status.",
    "Rejects when the body cannot be read as JSON."
   ],
   "changelog": [
    [
     "0.6.3.0",
     "Added LimeDOM.data.fetch(url, {as, timeout, signal, ...fetchOptions})."
    ]
   ],
   "see": [
    "LimeDOM.add.load",
    "LimeDOM.upload"
   ]
  },
  {
   "id": "LimeDOM.ui.dialog",
   "group": "Dialogs and messages",
   "purpose": "A modal dialog.",
   "signature": "LimeDOM.ui.dialog(options?: object): object",
   "description": [
    "Opens a modal dialog at once, over the page. It closes with a value when an action is chosen; Escape and a click outside close it when it is dismissible.",
    "An action's onClick may be async; returning false keeps the dialog open. A throw also keeps it open, and logs to the console."
   ],
   "notes": [
    "result is a promise of the chosen value; it resolves undefined when the dialog is dismissed."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Dialog options.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Heading of the dialog."
      },
      {
       "name": "ariaLabel",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Accessible name when there is no title."
      },
      {
       "name": "role",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "ARIA role, for example \"alertdialog\"."
      },
      {
       "name": "content",
       "type": "any",
       "required": false,
       "default": "none",
       "text": "What the dialog shows: text, a Node, or a function that receives the dialog."
      },
      {
       "name": "actions",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Buttons: {label, value, primary, danger, focus, onClick(dialog)}. A false from onClick keeps the dialog open."
      },
      {
       "name": "dismissible",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "Escape and a click outside close the dialog."
      },
      {
       "name": "onClose",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(value). Runs when the dialog closes."
      }
     ]
    }
   ],
   "returns": "{el, body, result, close}: the dialog, where its content goes, its close value and its close method.",
   "errors": [
    "Throws TypeError when the argument is null, or the content function throws."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added LimeDOM.ui.dialog()."
    ]
   ],
   "demo": "dialogs",
   "see": [
    "dialog.close",
    "LimeDOM.ui.confirm",
    "LimeDOM.ui.toast"
   ]
  },
  {
   "id": "dialog.close",
   "group": "Dialogs and messages",
   "purpose": "Close the dialog with a value.",
   "signature": "dialog.close(value?: any): object",
   "description": [
    "Closes the dialog, resolving its result with value."
   ],
   "params": [
    {
     "name": "value",
     "type": "any",
     "required": false,
     "default": "undefined",
     "text": "The value the dialog closes with."
    }
   ],
   "returns": "The dialog. Nothing happens when it is already closed.",
   "changelog": [
    [
     "0.5.8.0",
     "Added LimeDOM.ui.dialog()."
    ]
   ],
   "see": [
    "LimeDOM.ui.dialog"
   ]
  },
  {
   "id": "LimeDOM.ui.confirm",
   "group": "Dialogs and messages",
   "purpose": "A confirm question.",
   "signature": "LimeDOM.ui.confirm(message: string, options?: object): Promise",
   "description": [
    "Opens a dialog with a confirm and a cancel button, and resolves the answer. Escape and a click outside answer false when it is dismissible.",
    "With danger the cancel button is focused; without it the confirm button is."
   ],
   "params": [
    {
     "name": "message",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The question."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Confirm options.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Heading of the dialog."
      },
      {
       "name": "confirm",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Label of the confirm button."
      },
      {
       "name": "cancel",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Label of the cancel button."
      },
      {
       "name": "danger",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Marks the confirm button destructive."
      },
      {
       "name": "dismissible",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "Escape and a click outside answer false."
      }
     ]
    }
   ],
   "returns": "A promise that resolves true or false.",
   "changelog": [
    [
     "0.5.8.0",
     "Added confirm()."
    ]
   ],
   "see": [
    "LimeDOM.ui.dialog",
    "LimeDOM.ui.toast"
   ]
  },
  {
   "id": "LimeDOM.ui.toast",
   "group": "Dialogs and messages",
   "purpose": "A transient message.",
   "signature": "LimeDOM.ui.toast(message: string, options?: object): object",
   "description": [
    "Shows a toast at the edge of the page. It pauses while pointed at or focused, and closes on its own after its duration.",
    "The duration defaults to 5000 ms, and to staying until closed for errors, or when there is an action button."
   ],
   "params": [
    {
     "name": "message",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The text."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Toast options.",
     "params": [
      {
       "name": "kind",
       "type": "string",
       "required": false,
       "default": "\"info\"",
       "text": "\"info\", \"success\" or \"error\"."
      },
      {
       "name": "action",
       "type": "object",
       "required": false,
       "default": "none",
       "text": "{label, onClick}. Adds an action button."
      },
      {
       "name": "duration",
       "type": "number",
       "required": false,
       "default": "5000",
       "text": "Milliseconds. 0 keeps the toast until closed, which is the default for errors and actions."
      },
      {
       "name": "onClose",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "Runs when the toast closes."
      }
     ]
    }
   ],
   "returns": "{el, close}: the toast and its close method.",
   "errors": [
    "Throws TypeError when the argument is null."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added toast()."
    ]
   ],
   "see": [
    "toast.close",
    "form.setStatus",
    "LimeDOM.ui.dialog"
   ]
  },
  {
   "id": "toast.close",
   "group": "Dialogs and messages",
   "purpose": "Close the toast.",
   "signature": "toast.close(): boolean",
   "description": [
    "Closes the toast at once."
   ],
   "returns": "True when the toast closed. False when it was already gone.",
   "changelog": [
    [
     "0.5.8.0",
     "Added toast()."
    ]
   ],
   "see": [
    "LimeDOM.ui.toast"
   ]
  },
  {
   "id": "LimeDOM.ui.tooltip",
   "group": "Dialogs and messages",
   "purpose": "A hover tooltip.",
   "signature": "LimeDOM.ui.tooltip(el: HTMLElement, text: string): object",
   "description": [
    "Attaches a tooltip to an element. It shows on hover and on focus, and Escape hides it."
   ],
   "params": [
    {
     "name": "el",
     "type": "HTMLElement",
     "required": true,
     "default": "",
     "text": "The element to attach the tooltip to."
    },
    {
     "name": "text",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The tooltip text."
    }
   ],
   "returns": "{el, set, destroy}: the tooltip and its methods.",
   "errors": [
    "Throws TypeError when there is no element."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added tooltip()."
    ]
   ],
   "see": [
    "tooltip.set",
    "tooltip.destroy"
   ]
  },
  {
   "id": "tooltip.set",
   "group": "Dialogs and messages",
   "purpose": "Change the tooltip text.",
   "signature": "tooltip.set(text: string): void",
   "description": [
    "Replaces the tooltip's text."
   ],
   "params": [
    {
     "name": "text",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The new text."
    }
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added tooltip()."
    ]
   ],
   "see": [
    "LimeDOM.ui.tooltip",
    "tooltip.destroy"
   ]
  },
  {
   "id": "tooltip.destroy",
   "group": "Dialogs and messages",
   "purpose": "Remove the tooltip.",
   "signature": "tooltip.destroy(): void",
   "description": [
    "Removes the tooltip and its listeners from the element."
   ],
   "changelog": [
    [
     "0.5.8.0",
     "Added tooltip()."
    ]
   ],
   "see": [
    "LimeDOM.ui.tooltip",
    "tooltip.set"
   ]
  },
  {
   "id": "LimeDOM.ui.dispose",
   "group": "Dialogs and messages",
   "purpose": "Release timers and listeners.",
   "signature": "LimeDOM.ui.dispose(el: HTMLElement): void",
   "description": [
    "Runs the cleanups of an element and of everything inside it, then removes it. Regions that own their content — live, load, forms, countdowns — are ended by it."
   ],
   "params": [
    {
     "name": "el",
     "type": "HTMLElement",
     "required": true,
     "default": "",
     "text": "The element to release."
    }
   ],
   "errors": [
    "Throws TypeError when the argument is not an Element."
   ],
   "changelog": [
    [
     "0.5.9.0",
     "Added LimeDOM.ui.dispose(element) to clean up a section, form or dialog you are discarding."
    ],
    [
     "0.6.1.0",
     "LimeDOM.ui.dispose() logs a failing cleanup and continues with the rest."
    ]
   ],
   "see": [
    "form.destroy",
    "live.stop",
    "router.stop"
   ]
  },
  {
   "id": "LimeDOM.router",
   "group": "Routing, pages and layout",
   "purpose": "Pages without reloading.",
   "signature": "LimeDOM.router(routes: object, options?: object): object",
   "description": [
    "Starts the router: paths in the address lead to views, without reloading the page. A pattern like \"/path/:id\" fills params; \"*\" takes the rest. The router also runs at the top level only, and one at a time.",
    "Each view builds its page; a view that throws shows \"This page could not be shown\", and an address with no view and no \"*\" shows \"Page not found\"."
   ],
   "params": [
    {
     "name": "routes",
     "type": "object",
     "required": true,
     "default": "",
     "text": "\"/path/:id\" patterns, plus \"*\" for the rest.",
     "params": [
      {
       "name": "view",
       "type": "function",
       "required": true,
       "default": "",
       "text": "({params, query, path, onRemove}) builds the page. Must not be async.",
       "params": [
        {
         "name": "onRemove",
         "type": "function",
         "required": false,
         "default": "none",
         "text": "(fn) registers cleanup for when the page goes. It runs at once when the page is already gone."
        }
       ]
      }
     ]
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Router options.",
     "params": [
      {
       "name": "title",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(route) => document title. Without it, the first heading plus the site title."
      }
     ]
    }
   ],
   "returns": "The router itself, with go, link, path and stop.",
   "errors": [
    "Throws Error when a router is already running, or when called inside a section, a live region or a component.",
    "Throws TypeError for a bad title, pattern or view."
   ],
   "changelog": [
    [
     "0.6.2.0",
     "Added LimeDOM.router(routes, {title}): pages without reloading."
    ]
   ],
   "demo": "pages-without-reloading",
   "see": [
    "router.go",
    "router.link",
    "router.stop"
   ]
  },
  {
   "id": "router.go",
   "group": "Routing, pages and layout",
   "purpose": "Move to a path.",
   "signature": "router.go(path: string, options?: object): void",
   "description": [
    "Moves to a path, filling params and query into it."
   ],
   "params": [
    {
     "name": "path",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The path to move to."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Move options.",
     "params": [
      {
       "name": "params",
       "type": "object",
       "required": false,
       "default": "none",
       "text": "Values for the path's :params."
      },
      {
       "name": "query",
       "type": "object",
       "required": false,
       "default": "none",
       "text": "Query values. A null value removes a key."
      },
      {
       "name": "replace",
       "type": "boolean",
       "required": false,
       "default": "false",
       "text": "Replaces the history entry instead of adding one."
      }
     ]
    }
   ],
   "errors": [
    "Throws Error when no router is running.",
    "Throws TypeError as router.link does, for a bad path or value."
   ],
   "changelog": [
    [
     "0.6.2.0",
     "Added LimeDOM.router.go(path, {params, query, replace})."
    ]
   ],
   "demo": "pages-without-reloading",
   "see": [
    "LimeDOM.router",
    "router.link"
   ]
  },
  {
   "id": "router.link",
   "group": "Routing, pages and layout",
   "purpose": "An address for a link.",
   "signature": "router.link(path: string, options?: object): string",
   "description": [
    "Builds the address of a path, filling params and query into it. It works without a running router, so links can be written before the router starts."
   ],
   "params": [
    {
     "name": "path",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The path to link to. It starts with \"/\" or \"#/\"."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Link options.",
     "params": [
      {
       "name": "params",
       "type": "object",
       "required": false,
       "default": "none",
       "text": "Values for the path's :params."
      },
      {
       "name": "query",
       "type": "object",
       "required": false,
       "default": "none",
       "text": "Query values. A null value removes a key."
      }
     ]
    }
   ],
   "returns": "The address, starting with \"#\".",
   "errors": [
    "Throws TypeError when the path does not start with \"/\" or \"#/\", when a :param is missing or empty, or when a value is an object or function.",
    "Throws TypeError when the second argument is null."
   ],
   "changelog": [
    [
     "0.6.2.0",
     "Added LimeDOM.router.link(path, {params, query})."
    ]
   ],
   "demo": "pages-without-reloading",
   "see": [
    "router.go",
    "LimeDOM.router",
    "LimeDOM.add.link"
   ]
  },
  {
   "id": "router.stop",
   "group": "Routing, pages and layout",
   "purpose": "End the router.",
   "signature": "router.stop(): void",
   "description": [
    "Stops the router. Safe to call when no router is running."
   ],
   "changelog": [
    [
     "0.6.2.0",
     "Added LimeDOM.router.stop() to end the router."
    ]
   ],
   "demo": "pages-without-reloading",
   "see": [
    "LimeDOM.router"
   ]
  },
  {
   "id": "LimeDOM.nav.begin",
   "group": "Routing, pages and layout",
   "purpose": "The top navigation bar.",
   "signature": "LimeDOM.nav.begin(options?: object): object",
   "description": [
    "Adds the navigation bar at the top of the page. Buttons are built from left and right; a button with href becomes a link, and an unsafe address leads nowhere, with a console warning.",
    "The bar changes the whole page, so it belongs on a page of its own, not inside a section."
   ],
   "notes": [
    "An \"html\" key on a button is not accepted, and warns."
   ],
   "params": [
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Nav options.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Heading of the bar."
      },
      {
       "name": "left",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Buttons of the left end.",
       "params": [
        {
         "name": "label",
         "type": "string",
         "required": false,
         "default": "none",
         "text": "Button text."
        },
        {
         "name": "icon",
         "type": "HTMLElement",
         "required": false,
         "default": "none",
         "text": "An SVG or image element."
        },
        {
         "name": "aria",
         "type": "string",
         "required": false,
         "default": "none",
         "text": "Accessible name."
        },
        {
         "name": "title",
         "type": "string",
         "required": false,
         "default": "none",
         "text": "Tooltip text."
        },
        {
         "name": "href",
         "type": "string",
         "required": false,
         "default": "none",
         "text": "Makes a link instead of a button."
        },
        {
         "name": "invert",
         "type": "boolean",
         "required": false,
         "default": "false",
         "text": "Filled button style."
        },
        {
         "name": "onClick",
         "type": "function",
         "required": false,
         "default": "none",
         "text": "Click handler; this is the button."
        }
       ]
      },
      {
       "name": "right",
       "type": "array",
       "required": false,
       "default": "none",
       "text": "Buttons of the right end, as left takes them."
      },
      {
       "name": "showTheme",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "Adds the theme button."
      }
     ]
    }
   ],
   "returns": "{el, left, right}: the bar and its two button lists.",
   "errors": [
    "Throws TypeError when the argument is null."
   ],
   "changelog": [
    [
     "0.5.3.8",
     "Introduced the navbar function (LimeDOM.nav.begin) with title, left and right groups, and scheme button."
    ]
   ],
   "see": [
    "LimeDOM.nav.end",
    "LimeDOM.theme.setTo"
   ]
  },
  {
   "id": "LimeDOM.nav.end",
   "group": "Routing, pages and layout",
   "purpose": "Reserved.",
   "signature": "LimeDOM.nav.end(): void",
   "description": [
    "Reserved for ending the navigation bar. It does nothing today; remove the bar with LimeDOM.ui.dispose on the element nav.begin returned."
   ],
   "see": [
    "LimeDOM.nav.begin"
   ]
  },
  {
   "id": "LimeDOM.theme.setTo",
   "group": "Theme, language and components",
   "purpose": "Change the theme.",
   "signature": "LimeDOM.theme.setTo(name: string): void",
   "description": [
    "Sets the theme to \"light\" or \"dark\". Any other value is ignored."
   ],
   "cautions": [
    "The choice is saved in the browser, so it outlives the page. A demo must offer a button that puts the theme back, and restore it when the reader leaves."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": true,
     "default": "",
     "text": "\"light\" or \"dark\"."
    }
   ],
   "changelog": [
    [
     "0.5.3.8",
     "Added the theme toggle system (Dark and Light)."
    ]
   ],
   "see": [
    "LimeDOM.theme.toggle",
    "LimeDOM.theme.current",
    "LimeDOM.theme.onChange"
   ]
  },
  {
   "id": "LimeDOM.theme.toggle",
   "group": "Theme, language and components",
   "purpose": "Switch the theme.",
   "signature": "LimeDOM.theme.toggle(): void",
   "description": [
    "Switches between \"light\" and \"dark\"."
   ],
   "cautions": [
    "The choice is saved in the browser, so it outlives the page. A demo must offer a button that puts the theme back, and restore it when the reader leaves."
   ],
   "changelog": [
    [
     "0.5.3.8",
     "Added the theme toggle system (Dark and Light)."
    ]
   ],
   "see": [
    "LimeDOM.theme.setTo",
    "LimeDOM.theme.current"
   ]
  },
  {
   "id": "LimeDOM.theme.onChange",
   "group": "Theme, language and components",
   "purpose": "Run on theme change.",
   "signature": "LimeDOM.theme.onChange(fn: function): function",
   "description": [
    "Runs fn(theme) every time the theme is applied, also when setTo sets the theme it already had."
   ],
   "params": [
    {
     "name": "fn",
     "type": "function",
     "required": true,
     "default": "",
     "text": "(theme). Runs on every apply."
    }
   ],
   "returns": "A function that removes the watcher; call it to stop.",
   "changelog": [
    [
     "0.5.9.0",
     "LimeDOM.theme.onChange(fn) now returns a function that removes the listener."
    ]
   ],
   "see": [
    "LimeDOM.theme.setTo",
    "LimeDOM.theme.current"
   ]
  },
  {
   "id": "LimeDOM.language.set",
   "group": "Theme, language and components",
   "purpose": "Set language and messages.",
   "signature": "LimeDOM.language.set(locale: string, messages?: object, options?: object): void",
   "description": [
    "Sets the language. messages holds the page's own texts; \"ld.\" keys replace the library's built-in words. Call it before building, since it affects what is built afterwards, and it sets the html element's lang.",
    "A message may be a plural form: {zero, one, two, few, many, other}, with \"other\" required."
   ],
   "notes": [
    "An unknown \"ld.\" key warns to the console."
   ],
   "params": [
    {
     "name": "locale",
     "type": "string",
     "required": true,
     "default": "",
     "text": "A language tag, for example \"fr\" or \"en-GB\"."
    },
    {
     "name": "messages",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Message key to text, or to plural forms."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Language options.",
     "params": [
      {
       "name": "fallback",
       "type": "object",
       "required": false,
       "default": "{}",
       "text": "Texts for the keys messages leaves out."
      }
     ]
    }
   ],
   "errors": [
    "Throws TypeError for a bad tag, when messages is not an object, or when a plural form has no \"other\"."
   ],
   "changelog": [
    [
     "0.6.4.0",
     "Added LimeDOM.language.set(tag, dictionary, {fallback})."
    ]
   ],
   "demo": "another-language",
   "see": [
    "LimeDOM.language.reset",
    "LimeDOM.language.text"
   ]
  },
  {
   "id": "LimeDOM.language.reset",
   "group": "Theme, language and components",
   "purpose": "Back to the built-in language.",
   "signature": "LimeDOM.language.reset(): void",
   "description": [
    "Restores the built-in English texts and the html element's lang."
   ],
   "changelog": [
    [
     "0.6.4.0",
     "Added LimeDOM.language.reset()."
    ]
   ],
   "see": [
    "LimeDOM.language.set",
    "LimeDOM.language.defaults"
   ]
  },
  {
   "id": "LimeDOM.language.text",
   "group": "Theme, language and components",
   "purpose": "A message with placeholders.",
   "signature": "LimeDOM.language.text(key: string, values?: object): string",
   "description": [
    "Returns the message for key, with {name} placeholders filled from values. A count in values picks the plural form."
   ],
   "params": [
    {
     "name": "key",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The message key."
    },
    {
     "name": "values",
     "type": "object",
     "required": false,
     "default": "none",
     "text": "Placeholder values, and count for plurals."
    }
   ],
   "returns": "The message. An unknown key returns the key itself, and warns.",
   "changelog": [
    [
     "0.6.4.0",
     "Added LimeDOM.language.text(key, values)."
    ]
   ],
   "see": [
    "LimeDOM.language.set",
    "LimeDOM.language.number"
   ]
  },
  {
   "id": "LimeDOM.language.number",
   "group": "Theme, language and components",
   "purpose": "Format a number.",
   "signature": "LimeDOM.language.number(value: number, options?: object): string",
   "description": [
    "Formats a number in the current language, with the options Intl.NumberFormat takes. null and \"\" give \"\"; a non-number becomes a string."
   ],
   "params": [
    {
     "name": "value",
     "type": "number",
     "required": true,
     "default": "",
     "text": "The number to format."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Options, as for Intl.NumberFormat."
    }
   ],
   "returns": "The formatted number.",
   "errors": [
    "Throws RangeError or TypeError for options Intl rejects."
   ],
   "changelog": [
    [
     "0.6.4.0",
     "Added LimeDOM.language.number(value, opts)."
    ]
   ],
   "see": [
    "LimeDOM.language.date",
    "LimeDOM.language.text"
   ]
  },
  {
   "id": "LimeDOM.language.date",
   "group": "Theme, language and components",
   "purpose": "Format a date.",
   "signature": "LimeDOM.language.date(value: Date, options?: object): string",
   "description": [
    "Formats a date in the current language, with the options Intl.DateTimeFormat takes. A \"YYYY-MM-DD\" string is read as a local day.",
    "null and \"\" give \"\"; a value that is not a date becomes a string."
   ],
   "params": [
    {
     "name": "value",
     "type": "Date",
     "required": true,
     "default": "",
     "text": "The date to format."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Options, as for Intl.DateTimeFormat."
    }
   ],
   "returns": "The formatted date.",
   "errors": [
    "Throws RangeError or TypeError for options Intl rejects."
   ],
   "changelog": [
    [
     "0.6.4.0",
     "Added LimeDOM.language.date(value, opts)."
    ]
   ],
   "see": [
    "LimeDOM.language.number",
    "LimeDOM.language.text"
   ]
  },
  {
   "id": "LimeDOM.component",
   "group": "Theme, language and components",
   "purpose": "Register a component.",
   "signature": "LimeDOM.component(name: string, build: function): void",
   "description": [
    "Registers a component under its name, which becomes LimeDOM.add.name. A name is a letter, then letters, digits, _ or $; \"then\" is not allowed, and neither is a name LimeDOM.add already has.",
    "build draws one instance; the methods it returns, besides el, update and remove, land on the instance."
   ],
   "params": [
    {
     "name": "name",
     "type": "string",
     "required": true,
     "default": "",
     "text": "The component's name."
    },
    {
     "name": "build",
     "type": "function",
     "required": true,
     "default": "",
     "text": "(props, {onRemove}) builds one instance. Must be synchronous, and must not return el, update or remove.",
     "params": [
      {
       "name": "onRemove",
       "type": "function",
       "required": false,
       "default": "none",
       "text": "(fn) registers cleanup for when the component goes. It runs at once when the component is already gone."
      }
     ]
    }
   ],
   "errors": [
    "Throws TypeError for a bad name, for \"then\", or when build is not a function.",
    "Throws Error when LimeDOM.add already has the name."
   ],
   "changelog": [
    [
     "0.6.1.0",
     "Added LimeDOM.component(name, build): define a reusable piece once."
    ]
   ],
   "demo": "custom-components",
   "see": [
    "LimeDOM.add[name]",
    "component.update",
    "component.remove"
   ]
  },
  {
   "id": "LimeDOM.add[name]",
   "group": "Theme, language and components",
   "purpose": "Build the component.",
   "signature": "LimeDOM.add[name](props?: object): object",
   "description": [
    "Builds one instance of a registered component, and returns it: {el, update, remove} plus any methods build returned."
   ],
   "params": [
    {
     "name": "props",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "The component's own properties."
    }
   ],
   "returns": "The component instance.",
   "errors": [
    "Throws TypeError when build is async, or returns el, update or remove.",
    "Throws Error when build starts a section."
   ],
   "changelog": [
    [
     "0.6.1.0",
     "Added LimeDOM.add[name](props); the handle has el, update(props) and remove()."
    ]
   ],
   "demo": "custom-components",
   "see": [
    "LimeDOM.component",
    "component.update",
    "component.remove"
   ]
  },
  {
   "id": "component.update",
   "group": "Theme, language and components",
   "purpose": "Rebuild with new props.",
   "signature": "component.update(props?: object): void",
   "description": [
    "Rebuilds the component, with the props given or the current ones. Nothing happens while a build is running, or after removal."
   ],
   "notes": [
    "An error in the rebuild only logs to the console."
   ],
   "params": [
    {
     "name": "props",
     "type": "object",
     "required": false,
     "default": "the current props",
     "text": "The properties to rebuild with."
    }
   ],
   "changelog": [
    [
     "0.6.1.0",
     "Added update(props) on the component handle."
    ]
   ],
   "see": [
    "LimeDOM.component",
    "LimeDOM.add[name]",
    "component.remove"
   ]
  },
  {
   "id": "component.remove",
   "group": "Theme, language and components",
   "purpose": "Remove the component.",
   "signature": "component.remove(): void",
   "description": [
    "Removes the component from the page and runs its cleanups."
   ],
   "changelog": [
    [
     "0.6.1.0",
     "Added remove() on the component handle."
    ]
   ],
   "see": [
    "LimeDOM.component",
    "component.update",
    "LimeDOM.ui.dispose"
   ]
  },
  {
   "id": "LimeDOM.add.countdown",
   "group": "Countdown",
   "purpose": "Count down to a moment.",
   "signature": "LimeDOM.add.countdown(target: Date|string|number, options?: object): HTMLElement",
   "description": [
    "Adds tiles that count down to the target, updated on a timer that ends at zero or with the element. Under ten seconds the tiles get an urgent style.",
    "target is a Date, or anything new Date() takes; an invalid target adds and returns a note instead. The returned element is the countdown itself, not the card around it."
   ],
   "params": [
    {
     "name": "target",
     "type": "Date|string|number",
     "required": true,
     "default": "",
     "text": "The moment to count down to."
    },
    {
     "name": "options",
     "type": "object",
     "required": false,
     "default": "{}",
     "text": "Countdown options.",
     "params": [
      {
       "name": "title",
       "type": "string",
       "required": false,
       "default": "none",
       "text": "Heading above the tiles."
      },
      {
       "name": "start",
       "type": "Date",
       "required": false,
       "default": "none",
       "text": "Where the countdown started, for the progress bar."
      },
      {
       "name": "endText",
       "type": "string",
       "required": false,
       "default": "translated",
       "text": "Text shown when the time is up."
      },
      {
       "name": "interval",
       "type": "number",
       "required": false,
       "default": "1000",
       "text": "Update rate in milliseconds, at least 200."
      },
      {
       "name": "hideZeroDays",
       "type": "boolean",
       "required": false,
       "default": "true",
       "text": "Hide the days tile while it is zero."
      }
     ]
    }
   ],
   "returns": "The countdown element, or a note paragraph for an invalid target.",
   "errors": [
    "Throws TypeError when the second argument is null."
   ],
   "changelog": [
    [
     "0.5.3.19",
     "Expired countdowns finish immediately."
    ],
    [
     "0.5.9.0",
     "Fixed countdowns that kept running after they were removed from the page."
    ]
   ],
   "demo": "countdown",
   "see": [
    "LimeDOM.begin",
    "LimeDOM.ui.dispose"
   ]
  },
  {
   "id": "form.el",
   "group": "Properties",
   "purpose": "The form element.",
   "signature": "form.el: HTMLFormElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The form element."
   ],
   "see": [
    "LimeDOM.add.form",
    "form.getField"
   ]
  },
  {
   "id": "form.fields",
   "group": "Properties",
   "purpose": "The form's field records, live.",
   "signature": "form.fields: array",
   "access": "read-only",
   "default": "[]",
   "description": [
    "The form's field records, live."
   ],
   "notes": [
    "The array is the live internal one; copy it before keeping it."
   ],
   "see": [
    "form.getField",
    "form.values"
   ]
  },
  {
   "id": "form.add",
   "group": "Properties",
   "purpose": "The form's field builders.",
   "signature": "form.add: object",
   "access": "read-only",
   "default": "the builders",
   "description": [
    "The form's field builders."
   ],
   "see": [
    "form.add.input",
    "form.add.repeat"
   ]
  },
  {
   "id": "dataTable.el",
   "group": "Properties",
   "purpose": "The table region.",
   "signature": "dataTable.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The table region."
   ],
   "see": [
    "LimeDOM.add.dataTable",
    "dataTable.sort"
   ]
  },
  {
   "id": "dataTable.rows",
   "group": "Properties",
   "purpose": "The filtered and sorted rows, from all pages.",
   "signature": "dataTable.rows: array",
   "access": "read-only",
   "default": "[]",
   "description": [
    "The filtered and sorted rows, from all pages."
   ],
   "see": [
    "LimeDOM.add.dataTable",
    "dataTable.filter"
   ]
  },
  {
   "id": "dataTable.page",
   "group": "Properties",
   "purpose": "The current page, counting from 1.",
   "signature": "dataTable.page: number",
   "access": "get or set",
   "default": "1",
   "description": [
    "The current page, counting from 1."
   ],
   "notes": [
    "Setting it clamps to the pages there are; a non-number lands on 1."
   ],
   "see": [
    "LimeDOM.add.dataTable"
   ]
  },
  {
   "id": "router.path",
   "group": "Properties",
   "purpose": "The current path.",
   "signature": "router.path: string|null",
   "access": "read-only",
   "default": "null when no router runs",
   "description": [
    "The current path."
   ],
   "demo": "pages-without-reloading",
   "see": [
    "LimeDOM.router",
    "router.go"
   ]
  },
  {
   "id": "LimeDOM.page.title",
   "group": "Properties",
   "purpose": "The page heading and the browser tab's title.",
   "signature": "LimeDOM.page.title: string",
   "access": "get or set",
   "default": "the document title",
   "description": [
    "The page heading and the browser tab's title."
   ],
   "notes": [
    "Setting it changes both the header heading and document.title."
   ],
   "changelog": [
    [
     "0.6.2.0",
     "LimeDOM.page.title inside a page also changes the visible header for later pages."
    ]
   ],
   "see": [
    "LimeDOM.add.title"
   ]
  },
  {
   "id": "LimeDOM.page.icon",
   "group": "Properties",
   "purpose": "The favicon address.",
   "signature": "LimeDOM.page.icon: string",
   "access": "get or set",
   "default": "the favicon address",
   "description": [
    "The favicon address."
   ],
   "see": [
    "LimeDOM.page.title"
   ]
  },
  {
   "id": "LimeDOM.layout.mode",
   "group": "Properties",
   "purpose": "The page layout.",
   "signature": "LimeDOM.layout.mode: string",
   "access": "get or set",
   "default": "\"columns\"",
   "description": [
    "The page layout."
   ],
   "notes": [
    "Setting \"grid\" switches to the grid layout; any other value gives \"columns\"."
   ],
   "see": [
    "LimeDOM.layout.columns"
   ]
  },
  {
   "id": "LimeDOM.layout.columns",
   "group": "Properties",
   "purpose": "The column count of the page layout, 1 to 6.",
   "signature": "LimeDOM.layout.columns: number",
   "access": "get or set",
   "default": "3",
   "description": [
    "The column count of the page layout, 1 to 6."
   ],
   "notes": [
    "Setting it clamps to 1 to 6; a non-number or 0 gives 3."
   ],
   "see": [
    "LimeDOM.layout.mode"
   ]
  },
  {
   "id": "LimeDOM.theme.current",
   "group": "Properties",
   "purpose": "The current theme.",
   "signature": "LimeDOM.theme.current: string",
   "access": "read-only",
   "default": "the saved or system theme",
   "description": [
    "The current theme."
   ],
   "see": [
    "LimeDOM.theme.setTo",
    "LimeDOM.theme.onChange"
   ]
  },
  {
   "id": "LimeDOM.language.locale",
   "group": "Properties",
   "purpose": "The current locale.",
   "signature": "LimeDOM.language.locale: string",
   "access": "read-only",
   "default": "empty until set",
   "description": [
    "The current locale."
   ],
   "see": [
    "LimeDOM.language.set",
    "LimeDOM.language.reset"
   ]
  },
  {
   "id": "LimeDOM.language.defaults",
   "group": "Properties",
   "purpose": "The built-in English texts, frozen.",
   "signature": "LimeDOM.language.defaults: object",
   "access": "read-only",
   "default": "the built-in dictionary",
   "description": [
    "The built-in English texts, frozen."
   ],
   "see": [
    "LimeDOM.language.set",
    "LimeDOM.language.text"
   ]
  },
  {
   "id": "LimeDOM.palette",
   "group": "Properties",
   "purpose": "The chart colours.",
   "signature": "LimeDOM.palette: array",
   "access": "get or set",
   "default": "the theme colours",
   "description": [
    "The chart colours."
   ],
   "notes": [
    "Setting it takes a non-empty array; anything else is ignored."
   ],
   "changelog": [
    [
     "0.5.2",
     "Unified the global chart palette (LimeDOM.palette)."
    ]
   ],
   "see": [
    "LimeDOM.add.chart",
    "LimeDOM.add.pie"
   ]
  },
  {
   "id": "LimeDOM.version",
   "group": "Properties",
   "purpose": "The library version.",
   "signature": "LimeDOM.version: string",
   "access": "read-only",
   "default": "the library version",
   "description": [
    "The library version."
   ]
  },
  {
   "id": "tabs.el",
   "group": "Properties",
   "purpose": "The tabs region.",
   "signature": "tabs.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The tabs region."
   ],
   "see": [
    "LimeDOM.add.tabs",
    "tabs.select"
   ]
  },
  {
   "id": "tabs.index",
   "group": "Properties",
   "purpose": "The tab shown, counting from 0.",
   "signature": "tabs.index: number",
   "access": "read-only",
   "default": "the tab shown first",
   "description": [
    "The tab shown, counting from 0. -1 only when every tab is disabled."
   ],
   "see": [
    "LimeDOM.add.tabs",
    "tabs.select"
   ]
  },
  {
   "id": "tabs.panels",
   "group": "Properties",
   "purpose": "The tab panel elements.",
   "signature": "tabs.panels: array",
   "access": "read-only",
   "default": "[]",
   "description": [
    "The tab panel elements."
   ],
   "see": [
    "LimeDOM.add.tabs",
    "tabs.select"
   ]
  },
  {
   "id": "accordion.el",
   "group": "Properties",
   "purpose": "The accordion region.",
   "signature": "accordion.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The accordion region."
   ],
   "see": [
    "LimeDOM.add.accordion",
    "accordion.open"
   ]
  },
  {
   "id": "progress.el",
   "group": "Properties",
   "purpose": "The progress bar's element.",
   "signature": "progress.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The progress bar's element."
   ],
   "see": [
    "LimeDOM.add.progress",
    "progress.set"
   ]
  },
  {
   "id": "placeholder.el",
   "group": "Properties",
   "purpose": "The skeleton region.",
   "signature": "placeholder.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The skeleton region."
   ],
   "see": [
    "LimeDOM.add.placeholder",
    "placeholder.replace"
   ]
  },
  {
   "id": "tooltip.el",
   "group": "Properties",
   "purpose": "The tooltip's element.",
   "signature": "tooltip.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The tooltip's element."
   ],
   "see": [
    "LimeDOM.ui.tooltip",
    "tooltip.set"
   ]
  },
  {
   "id": "toast.el",
   "group": "Properties",
   "purpose": "The toast's element.",
   "signature": "toast.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The toast's element."
   ],
   "see": [
    "LimeDOM.ui.toast",
    "toast.close"
   ]
  },
  {
   "id": "dialog.el",
   "group": "Properties",
   "purpose": "The dialog element.",
   "signature": "dialog.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The dialog element."
   ],
   "see": [
    "LimeDOM.ui.dialog",
    "dialog.close"
   ]
  },
  {
   "id": "dialog.body",
   "group": "Properties",
   "purpose": "Where the dialog's content goes.",
   "signature": "dialog.body: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "Where the dialog's content goes."
   ],
   "see": [
    "LimeDOM.ui.dialog",
    "dialog.close"
   ]
  },
  {
   "id": "dialog.result",
   "group": "Properties",
   "purpose": "The value the dialog closes with; undefined when it is dismissed.",
   "signature": "dialog.result: Promise",
   "access": "read-only",
   "default": "—",
   "description": [
    "The value the dialog closes with; undefined when it is dismissed."
   ],
   "see": [
    "LimeDOM.ui.dialog",
    "LimeDOM.ui.confirm"
   ]
  },
  {
   "id": "load.el",
   "group": "Properties",
   "purpose": "The load region.",
   "signature": "load.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The load region."
   ],
   "see": [
    "LimeDOM.add.load",
    "load.reload"
   ]
  },
  {
   "id": "live.el",
   "group": "Properties",
   "purpose": "The live region.",
   "signature": "live.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The live region."
   ],
   "see": [
    "LimeDOM.add.live",
    "live.update"
   ]
  },
  {
   "id": "component.el",
   "group": "Properties",
   "purpose": "The component's root element.",
   "signature": "component.el: HTMLElement",
   "access": "read-only",
   "default": "—",
   "description": [
    "The component's root element."
   ],
   "see": [
    "LimeDOM.component",
    "component.update"
   ]
  }
 ],
 "sharedParams": {
  "chart-options": {
   "title": "Chart options",
   "text": "LimeDOM.add.chart and LimeDOM.add.chartfile take these.",
   "params": [
    {
     "name": "title",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Heading above the chart."
    },
    {
     "name": "height",
     "type": "number",
     "required": false,
     "default": "180",
     "text": "Chart height, at least 120."
    },
    {
     "name": "max",
     "type": "number",
     "required": false,
     "default": "auto",
     "text": "Largest value on the scale."
    },
    {
     "name": "paddingTop",
     "type": "number",
     "required": false,
     "default": "36",
     "text": "Space for the values above the bars."
    },
    {
     "name": "showValues",
     "type": "boolean",
     "required": false,
     "default": "true",
     "text": "Show the numbers above the bars. Set false to hide them."
    },
    {
     "name": "palette",
     "type": "array",
     "required": false,
     "default": "theme",
     "text": "Colours, one per bar."
    },
    {
     "name": "ariaLabel",
     "type": "string",
     "required": false,
     "default": "built from the series",
     "text": "Accessible name of the chart."
    }
   ]
  },
  "field-options": {
   "title": "Common field options",
   "text": "Every field built with a field function takes these.",
   "params": [
    {
     "name": "id",
     "type": "string",
     "required": false,
     "default": "generated",
     "text": "Field id. Generated when left out."
    },
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Control name used by values() and FormData."
    },
    {
     "name": "label",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Visible label. A required field adds a marker."
    },
    {
     "name": "ariaLabel",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Accessible name when no label is shown."
    },
    {
     "name": "help",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Helper text under the control."
    },
    {
     "name": "required",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "The value must be present to submit."
    },
    {
     "name": "disabled",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Locks the control."
    },
    {
     "name": "readOnly",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "readOnly or readonly. The value cannot change; it works on inputs, textareas and comboboxes. A select ignores it; a range or file stays usable but skips validation."
    },
    {
     "name": "placeholder",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Hint text in text-like controls."
    },
    {
     "name": "autocomplete",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Browser autocomplete token."
    },
    {
     "name": "inputMode",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Keyboard hint, for example \"numeric\"."
    },
    {
     "name": "min",
     "type": "number|string",
     "required": false,
     "default": "none",
     "text": "Smallest value, date or time."
    },
    {
     "name": "max",
     "type": "number|string",
     "required": false,
     "default": "none",
     "text": "Largest value, date or time."
    },
    {
     "name": "step",
     "type": "number|\"any\"",
     "required": false,
     "default": "none",
     "text": "Step for number and range controls."
    },
    {
     "name": "minLength",
     "type": "number",
     "required": false,
     "default": "none",
     "text": "Fewest characters."
    },
    {
     "name": "maxLength",
     "type": "number",
     "required": false,
     "default": "none",
     "text": "Most characters."
    },
    {
     "name": "pattern",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Regular expression the value must match."
    },
    {
     "name": "accept",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Browse-window filter of a file field, for example \".csv,.json\"."
    },
    {
     "name": "multiple",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Accepts several files or choices."
    },
    {
     "name": "rows",
     "type": "number",
     "required": false,
     "default": "none",
     "text": "Visible rows of a textarea."
    },
    {
     "name": "onInput",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(value, {field, control, form}). Runs as the value changes."
    },
    {
     "name": "onChange",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(value, {field, control, form}). Runs when the value settles."
    }
   ]
  },
  "form-field-options": {
   "title": "Form-only options",
   "text": "A field built inside a form also takes these. A top-level field ignores every one of them.",
   "params": [
    {
     "name": "validate",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(value, values) => true, an error text or false."
    },
    {
     "name": "validateAsync",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(value, values, {signal}) => Promise. Checked before submit. Resolves false or an error text to fail; anything else counts as valid."
    },
    {
     "name": "validateOn",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "\"input\", \"change\", \"blur\" or \"submit\". Without it, the field is checked on blur and on submit, and a touched field is rechecked on each edit."
    },
    {
     "name": "messages",
     "type": "object",
     "required": false,
     "default": "none",
     "text": "Validity key to text, for example {patternMismatch:\"Digits only\"}. The keys are valueMissing, typeMismatch, patternMismatch, tooShort, tooLong, rangeUnderflow, rangeOverflow, stepMismatch and badInput."
    },
    {
     "name": "match",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Name of the field this value must equal."
    },
    {
     "name": "matchMessage",
     "type": "string",
     "required": false,
     "default": "translated",
     "text": "Message shown when match fails."
    },
    {
     "name": "debounce",
     "type": "number",
     "required": false,
     "default": "none",
     "text": "Milliseconds before the form's asynchronous checks run after an edit."
    },
    {
     "name": "when",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(values) => boolean. The field shows while true. The values it receives hold no other conditional fields. A field hidden by it keeps its value and leaves the submission."
    },
    {
     "name": "requiredWhen",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(values) => boolean. Makes the field required on demand."
    },
    {
     "name": "disabledWhen",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(values) => boolean. Locks the field on demand. The values it receives hold no other conditional fields."
    },
    {
     "name": "readOnlyWhen",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(values) => boolean. Makes the field read-only on demand."
    },
    {
     "name": "prefix",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Text before the control."
    },
    {
     "name": "suffix",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Text after the control."
    },
    {
     "name": "clearable",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Adds a clear button."
    },
    {
     "name": "reveal",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Adds a show-password button to a password field."
    },
    {
     "name": "button",
     "type": "object",
     "required": false,
     "default": "none",
     "text": "{label, onClick(button, control)}. Adds an inline action button."
    },
    {
     "name": "searchable",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Adds a filter box above a select."
    },
    {
     "name": "counter",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Shows a count beside the field: the characters remaining with maxLength, else the characters typed. On a file field it lists the chosen files with Remove buttons."
    }
   ]
  },
  "checkbox-options": {
   "title": "Common checkbox options",
   "text": "A checkbox or switch takes these.",
   "params": [
    {
     "name": "id",
     "type": "string",
     "required": false,
     "default": "generated",
     "text": "Field id. Generated when left out."
    },
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Control name used by values() and FormData."
    },
    {
     "name": "label",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Visible label. A required field adds a marker."
    },
    {
     "name": "ariaLabel",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Accessible name when no label is shown."
    },
    {
     "name": "help",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Helper text under the control."
    },
    {
     "name": "required",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "The value must be present to submit."
    },
    {
     "name": "disabled",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Locks the control."
    },
    {
     "name": "onInput",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(value, {field, control, form}). Runs as the value changes."
    },
    {
     "name": "onChange",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(value, {field, control, form}). Runs when the value settles."
    }
   ]
  },
  "radio-group-options": {
   "title": "Common radio group options",
   "text": "A radio group takes these.",
   "params": [
    {
     "name": "id",
     "type": "string",
     "required": false,
     "default": "generated",
     "text": "Field id. Generated when left out."
    },
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Name shared by the buttons, used by values() and FormData."
    },
    {
     "name": "label",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Visible label. A required field adds a marker."
    },
    {
     "name": "ariaLabel",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Accessible name when no label is shown."
    },
    {
     "name": "help",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Helper text under the group."
    },
    {
     "name": "required",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "A choice must be made to submit."
    },
    {
     "name": "disabled",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Locks every button."
    },
    {
     "name": "onChange",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(value, {field, control, form}). Runs when the choice settles."
    }
   ]
  },
  "checkbox-group-options": {
   "title": "Common checkbox group options",
   "text": "A checkbox group takes these.",
   "params": [
    {
     "name": "id",
     "type": "string",
     "required": false,
     "default": "generated",
     "text": "Field id. Generated when left out."
    },
    {
     "name": "name",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Name shared by the boxes, used by values() and FormData."
    },
    {
     "name": "label",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Visible label. A required field adds a marker."
    },
    {
     "name": "ariaLabel",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Accessible name when no label is shown."
    },
    {
     "name": "help",
     "type": "string",
     "required": false,
     "default": "none",
     "text": "Helper text under the group."
    },
    {
     "name": "required",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "A choice must be made to submit. The group shows no required marker."
    },
    {
     "name": "disabled",
     "type": "boolean",
     "required": false,
     "default": "false",
     "text": "Locks every box."
    },
    {
     "name": "onInput",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(values, {field, control, form}) where values is the array of chosen values. Runs as the choice changes."
    },
    {
     "name": "onChange",
     "type": "function",
     "required": false,
     "default": "none",
     "text": "(values, {field, control, form}) where values is the array of chosen values. Runs when the choice settles."
    }
   ]
  }
 },
 "moved": {
  "common-options": "form.add.input",
  "field-builders": "",
  "cheat-sheet": ""
 }
};
