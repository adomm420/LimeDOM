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
   "version": "0.6.5.10",
   "date": "2026-12-25",
   "notes": [
    "Every title in the Log is written the same way: version, dot, date."
   ]
  },
  {
   "version": "0.6.5.9",
   "date": "2026-12-25",
   "home": [
    "Pages load less text, and a search in the Log finds guides by their title."
   ],
   "notes": [
    "Home, About and Log no longer load the function reference, which only Docs shows. It is now in docs.html instead of content.js, so content.js is about a third of its former size.",
    "A search in the Log also finds guides by their title, so Translations finds the guide Translations."
   ]
  },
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
   "version": "0.5.3.18",
   "date": "2025-09-18",
   "label": "website",
   "notes": [
    "Added local link cards, rendering in the main landmark and a shared version indicator."
   ]
  },
  {
   "version": "0.5.3.10",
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
   "date": "2025-09-09",
   "notes": [
    {
     "text": "Theme-aware chart rendering via chartColors(); redraw on theme toggle; vars missing at this stage.",
     "topic": "tables-charts"
    }
   ]
  },
  {
   "version": "0.5.2.6",
   "date": "2025-09-09",
   "notes": [
    "Fixed Light palette; explicit colors; navbar CSS + .btn styling; initial toggle hover rules."
   ]
  },
  {
   "version": "0.5.2.5",
   "date": "2025-09-09",
   "label": "Stable base at the time",
   "notes": [
    "Reset baseline with Light/Dark palettes and working demo."
   ]
  },
  {
   "version": "0.5.2.1",
   "date": "2025-09-09",
   "label": "Stable",
   "notes": [
    "Build numbering introduced as regression tracker."
   ]
  },
  {
   "version": "0.5.2",
   "date": "2025-09-08",
   "label": "Stable",
   "notes": [
    "Added LimeDOM.add.pie() pie charts (labels outside + values inside).",
    "Overlay navigation restricted to image bounds, with smart cursor (w-resize / e-resize).",
    "Simplified webpage cards (favicon + title + description).",
    "Restored filepicker styling (dashed border, centered text, hover highlight).",
    "Removed duplicate chart titles (canvas handles titles only).",
    "Cleaned CSS (removed old nav rules).",
    "Unified global chart palette (LimeDOM.palette)."
   ]
  },
  {
   "version": "0.5.0",
   "date": "2025-09-06",
   "notes": [
    "Added support for tables (LimeDOM.add.table).",
    "Added support for bar charts (LimeDOM.add.chart).",
    "Filepicker introduced with auto-detect for CSV/TSV/JSON and Ping-Check logs.",
    "Inline CSV/JSON supported via add.chartfile."
   ]
  },
  {
   "version": "0.4.9",
   "date": "2025-09-01",
   "notes": [
    "Improved webpage() fallback: clean hostname used if metadata fails."
   ]
  },
  {
   "version": "0.4.8",
   "date": "2025-08-28",
   "notes": [
    "Added add.images() gallery with fullscreen overlay + ←/→ navigation.",
    "Alt text defaults to filename if omitted.",
    "Navigation clamped (no wrap-around)."
   ]
  },
  {
   "version": "0.4.7",
   "date": "2025-08-25",
   "notes": [
    "Restored rich webpage cards.",
    "Added add.image() single image overlay with Esc/backdrop close."
   ]
  },
  {
   "version": "0.4.5",
   "date": "2025-08-20",
   "notes": [
    "Renamed tab.* → add.title / add.subtitle.",
    "Removed duplicate clicktocopy."
   ]
  },
  {
   "version": "0.4.4",
   "date": "2025-08-18",
   "notes": [
    "Added API reference section in banner."
   ]
  },
  {
   "version": "0.4.3",
   "date": "2025-08-17",
   "notes": [
    "Introduced \"columns\" masonry layout mode."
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
 }
};
