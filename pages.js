window.LimeDOMPages = (function () {
  "use strict";

  var norm = function (s) {
    return String(s == null ? "" : s).normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").toLowerCase();
  };

  var pickServer = function (value, server, opts) {
    return opts && opts.server && server != null ? server : value;
  };

  var blockText = function (blocks, opts, cardId) {
    var parts = [];
    var noteIndex = 0;
    (blocks || []).forEach(function (b) {
      if (!b || typeof b !== "object") return;
      if (b.type === "note" || b.type === "code") {
        var text = pickServer(b.text, b.server, opts);
        var swap = opts && opts.noteOverrides && cardId && opts.noteOverrides[cardId];
        if (b.type === "note" && swap && noteIndex === 0) text = swap;
        if (b.type === "note") noteIndex++;
        parts.push(text);
      } else if (b.type === "quote") {
        parts.push(b.text, b.author || "");
      } else if (b.type === "table") {
        (b.rows || []).forEach(function (row) {
          rowValues(row, opts).forEach(function (v) { parts.push(String(v)); });
        });
      } else if (b.type === "link") {
        parts.push(b.label || pickServer(b.url, b.server, opts));
      } else if (b.type === "linknote") {
        parts.push(b.text, b.label || pickServer(b.url, b.server, opts));
      } else if (b.type === "caution") {
        parts.push("Caution");
      }
    });
    return parts.join(" ");
  };

  var rowObject = function (row, opts) {
    var clean = Object.create(null);
    Object.keys(row).forEach(function (k) {
      if (k !== "server") clean[k] = row[k];
    });
    if (opts && opts.server && row.server && typeof row.server === "object") {
      Object.keys(row.server).forEach(function (k) { clean[k] = row.server[k]; });
    }
    if (opts && opts.cellOverrides) {
      var first = Object.keys(clean)[0];
      var over = first != null ? opts.cellOverrides[clean[first]] : null;
      if (over && typeof over === "object") {
        Object.keys(over).forEach(function (k) { clean[k] = over[k]; });
      }
    }
    return clean;
  };

  var rowValues = function (row, opts) {
    var clean = rowObject(row, opts);
    return Object.keys(clean).map(function (k) { return clean[k]; });
  };

  var renderBlocks = function (blocks, opts, cardId) {
    var noteIndex = 0;
    (blocks || []).forEach(function (b) {
      if (!b || typeof b !== "object") return;
      if (b.type === "note" || b.type === "code") {
        var text = pickServer(b.text, b.server, opts);
        var swap = opts && opts.noteOverrides && cardId && opts.noteOverrides[cardId];
        if (b.type === "note" && swap && noteIndex === 0) text = swap;
        if (b.type === "note") noteIndex++;
        var el = LimeDOM.add.note(text);
        if (b.type === "code" && el && el.tagName === "P" &&
            String(text).indexOf("\n") !== -1) {
          el.style.whiteSpace = "pre-wrap";
        }
      } else if (b.type === "quote") {
        LimeDOM.add.quote(b.text, b.author);
      } else if (b.type === "table") {
        var rows = (b.rows || []).map(function (row) {
          return rowObject(row, opts);
        });
        LimeDOM.add.table(rows);
      } else if (b.type === "link") {
        var address = pickServer(b.url, b.server, opts);
        if (b.label) LimeDOM.add.note("").replaceWith(demoAction(b.label, "", address));
        else LimeDOM.add.webpage(address);
      } else if (b.type === "linknote") {
        var note = LimeDOM.add.note(b.text + " ");
        var a = document.createElement("a");
        a.className = "ld-link";
        a.href = pickServer(b.url, b.server, opts);
        a.textContent = b.label || b.url;
        note.appendChild(a);
      }
    });
  };

  var cardOf = function (body) { return body.parentElement; };

  var demoAction = function (label, name, go) {
    if (!document.getElementById("ld-demo-styles")) {
      var style = document.createElement("style");
      style.id = "ld-demo-styles";
      style.textContent = [
        ".ld-demo-action{display:flex}",
        ".ld-demo-action>.ld-btn{width:auto;max-width:100%;min-height:44px;box-sizing:border-box;justify-content:center;padding:12px 20px;font-family:Arial,sans-serif;line-height:normal;text-align:center;text-decoration:none}",
        ".ld-demo-action>.ld-btn:focus-visible{outline:2px solid var(--text);outline-offset:2px}",
        "@media (max-width:640px){.ld-demo-action>.ld-btn{width:100%}}",
        "@media (forced-colors:active){.ld-demo-action>.ld-btn{border:1px solid}}"
      ].join("\n");
      document.head.appendChild(style);
    }
    var row = document.createElement("div");
    row.className = "ld-demo-action";
    var el = document.createElement(typeof go === "function" ? "button" : "a");
    el.className = "ld-btn ld-btn-primary";
    el.textContent = label;
    if (name) el.setAttribute("aria-label", label + ": " + name);
    if (typeof go === "function") { el.type = "button"; el.addEventListener("click", go); }
    else el.href = go;
    row.appendChild(el);
    return row;
  };

  var safeId = function (id) {
    return !!(id && /^[a-z0-9][a-z0-9-]*$/.test(id) &&
      id !== "radio" && id !== "main" && id !== "ld-navbar" &&
      !document.getElementById(id));
  };

  var renderCard = function (title, id, blocks, opts) {
    var body = LimeDOM.begin(title);
    var card = cardOf(body);
    var validId = safeId(id) ? id : null;
    if (validId) card.id = validId;
    renderBlocks(blocks, opts, validId);
    LimeDOM.end();
    return card;
  };

  var unavailable = function () {
    LimeDOM.begin("Content unavailable");
    LimeDOM.add.note("The shared content file could not be read. Refresh the page or rebuild content.js.");
    LimeDOM.end();
  };

  var logTitle = function (entry) {
    var title = "v" + entry.version + " " + (entry.sep || "·") + " " + entry.date;
    if (entry.label) title += " (" + entry.label + ")";
    return title;
  };

  var noteText = function (n) {
    return n && typeof n === "object" ? String(n.text) : String(n);
  };
  var noteBlocks = function (notes) {
    return (notes || []).map(function (n) { return { type: "note", text: noteText(n) }; });
  };

  var setHidden = function (el, hidden) {
    el.hidden = hidden;
    el.style.display = hidden ? "none" : "";
  };

  var beginSearch = function () {
    var field = LimeDOM.add.input({
      type: "search", name: "q", label: "Search",
      placeholder: "Type a word or a version"
    });
    var searchCard = field.closest(".ld-card");
    var status = document.createElement("p");
    status.className = "ld-note";
    status.setAttribute("role", "status");
    searchCard.appendChild(status);
    return { field: field, searchCard: searchCard, status: status };
  };

  var finishSearch = function (search, items) {
    if (!items.length) return;
    var field = search.field;
    var emptyBody = LimeDOM.begin("No results");
    LimeDOM.add.note("No cards match the search. Clear the field to see everything again.");
    LimeDOM.end();
    var emptyCard = cardOf(emptyBody);
    setHidden(emptyCard, true);
    search.searchCard.insertAdjacentElement("afterend", emptyCard);

    var apply = function () {
      var words = norm(field.value).split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (item) {
        var match = words.every(function (w) { return item.text.indexOf(w) !== -1; });
        setHidden(item.el, !match);
        if (!match) return;
        shown++;
        var headMatch = words.every(function (w) { return item.head.indexOf(w) !== -1; });
        (item.tables || []).forEach(function (table) {
          var anyRow = table.rows.some(function (row) {
            return words.every(function (w) { return row.text.indexOf(w) !== -1; });
          });
          var whole = headMatch || !anyRow;
          table.rows.forEach(function (row) {
            var rowMatch = whole ||
              words.every(function (w) { return row.text.indexOf(w) !== -1; });
            setHidden(row.el, !rowMatch);
          });
        });
      });
      setHidden(emptyCard, !(words.length && !shown));
      search.status.textContent = words.length
        ? shown + " of " + items.length + " cards shown."
        : "All " + items.length + " cards shown.";
    };

    var syncUrl = function (value) {
      try {
        var url = new URL(location.href);
        if (value) url.searchParams.set("q", value);
        else url.searchParams.delete("q");
        history.replaceState(null, "", url);
      } catch (error) {
      }
    };

    field.addEventListener("input", function () {
      apply();
      syncUrl(field.value.trim());
    });
    field.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && field.value) {
        field.value = "";
        apply();
        syncUrl("");
      }
    });

    var initial = "";
    try { initial = new URLSearchParams(location.search).get("q") || ""; } catch (error) {}
    if (initial) {
      field.value = initial;
      apply();
    }
  };

  var cardTables = function (card) {
    return Array.prototype.map.call(card.querySelectorAll("table"), function (tbl) {
      var rows = Array.prototype.filter.call(tbl.querySelectorAll("tr"),
        function (tr) { return tr.querySelector("td"); });
      return {
        rows: rows.map(function (tr) {
          return { el: tr, text: norm(tr.textContent) };
        })
      };
    });
  };

  var DEMOS = [
    {
      id: "quote",
      title: "Quote",
      words: ["quote", "author", "saying", "note"],
      opens: true,
      build: function () {
  LimeDOM.begin("Quote");
      LimeDOM.add.quote("Simplicity is the ultimate sophistication.", "Leonardo da Vinci");
      LimeDOM.end();
      }
    },
    {
      id: "my-links",
      title: "My links",
      words: ["links", "webpage", "github", "url", "card"],
      opens: true,
      build: function () {
  LimeDOM.begin("My links");
      LimeDOM.add.webpage("github.com/adomm420");
      LimeDOM.add.webpage("github.com/adomm420/Ping-Monitor");
      LimeDOM.add.webpage("github.com/adomm420/YT-Zoom");
      LimeDOM.add.webpage("linktr.ee/adomm420");
      LimeDOM.end();
      }
    },
    {
      id: "copy-buttons",
      title: "Copy buttons",
      words: ["copy", "clipboard", "colour", "hex", "swatch", "button"],
      opens: true,
      build: function () {
  LimeDOM.begin("Copy buttons");
      LimeDOM.add.copy("#1db954");
      LimeDOM.add.copy(["API key: abc-123-xyz", "abc-123-xyz"]);
      LimeDOM.end();
      }
    },
    {
      id: "nba-scoreboard",
      title: "NBA Scoreboard",
      words: ["table", "scoreboard", "nba", "boston", "celtics", "lakers", "points", "quarter"],
      opens: true,
      build: function () {
  LimeDOM.begin("NBA Scoreboard");
      LimeDOM.add.table([
        { Team: "Boston Celtics",     Q1: 25, Q2: 27, Q3: 22, Q4: 29, Final: 103 },
        { Team: "Los Angeles Lakers", Q1: 28, Q2: 24, Q3: 31, Q4: 26, Final: 109 }
      ]);
      LimeDOM.end();
      }
    },
    {
      id: "celtics-chart",
      title: "Celtics points by quarter",
      words: ["chart", "bar", "celtics", "points", "quarter"],
      opens: true,
      build: function () {
  LimeDOM.begin("Celtics points by quarter");
      LimeDOM.add.chart(
        [
          { label: "Q1", value: 25 },
          { label: "Q2", value: 27 },
          { label: "Q3", value: 22 },
          { label: "Q4", value: 29 },
          { label: "TOTAL", value: 103 }
        ],
        { title: "Points" }
      );
      LimeDOM.end();
      }
    },
    {
      id: "lakers-chart",
      title: "Lakers points by quarter",
      words: ["chart", "bar", "lakers", "points", "quarter"],
      opens: true,
      build: function () {
  LimeDOM.begin("Lakers points by quarter");
      LimeDOM.add.chart(
        [
          { label: "Q1", value: 28 },
          { label: "Q2", value: 24 },
          { label: "Q3", value: 31 },
          { label: "Q4", value: 26 },
          { label: "TOTAL", value: 109 }
        ],
        { title: "Points" }
      );
      LimeDOM.end();
      }
    },
    {
      id: "pie-lakers",
      title: "Pie Chart \u2014 Lakers by quarter",
      words: ["pie", "chart", "lakers", "quarter", "points"],
      opens: true,
      build: function () {
  LimeDOM.begin("Pie Chart — Lakers by quarter");
      LimeDOM.add.pie({ Q1:28, Q2:24, Q3:31, Q4:26 }, { title: "Points", showValues: true });
      LimeDOM.end();
      }
    },
    {
      id: "pie-celtics",
      title: "Pie Chart \u2014 Celtics by quarter",
      words: ["pie", "chart", "celtics", "quarter", "points"],
      opens: true,
      build: function () {
  LimeDOM.begin("Pie Chart — Celtics by quarter");
      LimeDOM.add.pie({ Q1:25, Q2:27, Q3:22, Q4:29 }, { title: "Points", showValues: true });
      LimeDOM.end();
      }
    },
    {
      id: "pie-versus",
      title: "Pie Chart \u2014 Celtics vs Lakers",
      words: ["pie", "chart", "versus", "comparison", "celtics", "lakers"],
      opens: true,
      build: function () {
  LimeDOM.begin("Pie Chart — Celtics vs Lakers");
      LimeDOM.add.pie({ Celtics:103, Lakers:109 }, { title: "Points", showValues: true });
      LimeDOM.end();
      }
    },
    {
      id: "image-album",
      title: "Image album",
      words: ["images", "album", "grid", "overlay", "preview", "photos"],
      opens: true,
      build: function () {
  LimeDOM.begin("Image album");
      LimeDOM.add.images([
        "https://picsum.photos/seed/lime1/600/360",
        "https://picsum.photos/seed/lime2/600/360",
        { src: "https://picsum.photos/seed/lime3/600/360", alt: "Third image" },
        { src: "https://picsum.photos/seed/lime4/600/360", alt: "Fourth image" }
      ],{ grid: false });
      LimeDOM.end();
      }
    },
    {
      id: "playlist",
      title: "Build a playlist",
      words: ["form", "playlist", "preview", "fields", "validation", "repeat", "credits", "cover"],
      opens: true,
      build: function () {
  LimeDOM.begin("Build a playlist");
      LimeDOM.add.note("Local preview only. Add a credit, leave its name blank and select Preview to see how to correct a row.");
      const playlist = LimeDOM.add.form({
        ariaLabel: "Playlist preview", errorSummary:true,
        onSubmit(values, {form}) {
          const unit = values.tracks === "1" ? "track" : "tracks";
          const artists = values.artists.map(a => a.trim()).filter(Boolean);
          preview.value = values.title.trim() + " · " + values.tracks + " " + unit + " · " +
            values.order + (values.repeat ? " · " + values.cycles : "") +
            (artists.length ? " · " + artists.join(", ") : "") +
            (values.cover ? " · " + values.cover.name : "") +
            (values.moods.length ? " · " + values.moods.join(", ") : "") +
            (values.credits.length ? " · Credits: " + values.credits.map(c=>c.artist.trim()+" ("+c.role+")").join(", ") : "");
          form.setStatus("Preview updated. Nothing was uploaded.", "success");
          return false;
        }
      });
      playlist.add.input({label:"Playlist name", name:"title", required:true, maxLength:60,
        placeholder:"Evening mix", list:["Evening mix","Morning run"], counter:true, clearable:true,
        validate: v => v.trim() ? null : "Enter a playlist name."});
      const playback = playlist.add.fieldset({legend:"Playback"});
      playback.add.radioGroup({name:"order", label:"Track order", options:["In order","Shuffle"], value:"In order"});
      playback.add.range({name:"tracks", label:"Tracks", min:1, max:25, value:10, showValue:true});
      playback.add.switch({name:"repeat", label:"Repeat playlist"});
      playback.add.select({name:"cycles", label:"Repeat for", options:["2 plays","3 plays","Until stopped"],
        when: values => values.repeat});
      playlist.add.repeat({name:"artists", label:"Artist", maxItems:4, placeholder:"Optional",
        addLabel:"Add artist", maxLength:60});
      playlist.add.checkboxGroup({name:"moods",label:"Mood",options:["Calm","Upbeat","Focus"],maxSelected:2,help:"Choose up to two."});
      playlist.add.repeatGroup({name:"credits",label:"Credit",minItems:0,maxItems:4,addLabel:"Add credit",build(row){
        row.add.input({name:"artist",label:"Name",required:true,maxLength:60,
          messages:{valueMissing:"Enter a name or remove this credit."},
          validate:v=>v.trim() ? null : "Enter a name or remove this credit."});
        row.add.select({name:"role",label:"Role",options:[{label:"Performance",options:["Vocals","Guitar","Keys"]},{label:"Studio",options:["Producer","Engineer"]}]});
      }});
      playlist.add.file({name:"cover", label:"Cover image", accept:"image/*", fileTypes:"image/*",maxFileSize:5242880,preview:true,help:"Optional image, up to 5 MiB. Stays on this device."});
      const preview = playlist.add.output({label:"Preview", value:"Choose your settings and select Preview."});
      playlist.add.actions({submit:"Preview",reset:true});
      LimeDOM.end();
      }
    },
    {
      id: "multiple-files",
      title: "Multiple files",
      words: ["files", "drag", "drop", "attachments", "sortable", "preview"],
      opens: true,
      build: function () {
  LimeDOM.begin("Multiple files");
      const attachments = LimeDOM.add.form({
        ariaLabel:"Multiple files", errorSummary:true, validateOn:"change",
        onSubmit(values,{form}) {
          const batch=values.attachments;
          const bytes=batch.reduce((sum,file)=>sum+file.size,0);
          form.setStatus(batch.length+" file"+(batch.length===1?"":"s")+" · "+bytes.toLocaleString()+
            " bytes · "+batch.map(file=>file.name).join(", ")+". Nothing uploaded.","success");
          return false;
        }
      });
      attachments.add.file({
        name:"attachments", label:"Attachments", required:true, multiple:true, dragDrop:true,
        dropTitle:"Drop files here", dropHint:"Or click to browse. New files are added to the list.",
        append:true, duplicates:false, preview:true, sortable:true,
        maxFiles:8, maxFileSize:5242880, maxTotalSize:20971520,
        help:"Up to 8 files, 5 MiB each and 20 MiB total. Matching name, size and modification time count as a duplicate. Files stay on this device."
      });
      attachments.add.actions({submit:"Preview files",reset:true});
      LimeDOM.end();
      }
    },
    {
      id: "searchable-choice",
      title: "Searchable choice",
      words: ["combobox", "dropdown", "search", "filter", "choose", "instrument", "keyboard"],
      opens: true,
      build: function () {
        LimeDOM.begin("Searchable choice");
        LimeDOM.add.note("Type part of a name, or use the arrow keys and Enter. Nothing is sent.");
        const seat = LimeDOM.add.form({
          ariaLabel:"Searchable choice",
          onSubmit(values,{form}) {
            form.setStatus("You chose "+values.instrument+".","success");
            return false;
          }
        });
        seat.add.combobox({
          name:"instrument", label:"Instrument",
          placeholder:"Search instruments", required:true,
          options:[
            {label:"Strings",
             options:["Cello","Double bass","Guitar","Harp","Viola","Violin"]},
            {label:"Wind",
             options:["Bassoon","Clarinet","Flute","Oboe","Saxophone",
                       {label:"Bagpipes (not available)",value:"Bagpipes",disabled:true}]},
            {label:"Keys and percussion",
             options:["Drums","Marimba","Piano","Vibraphone"]}
          ]
        });
        seat.add.actions({submit:"Choose",reset:true});
        LimeDOM.end();
      }
    },
    {
      id: "server-combobox",
      title: "Server combobox",
      words: ["server", "combobox", "search", "options", "remote", "async",
              "station", "fail", "retry", "signal"],
      opens: true,
      build: function () {
        LimeDOM.begin("Server combobox");
        LimeDOM.add.note("Simulated data: the options come from a local list, with a short delay. No server is contacted and nothing leaves this device.");
        const stations = ["Aberdeen","Aviemore","Elgin","Inverness","Lagos",
                          "Leiden","Lisbon","Ljubljana","London","Lund"];
        let failNext = false;
        const pick = LimeDOM.add.form({
          ariaLabel:"Server combobox",
          onSubmit(values,{form}) {
            form.setStatus("You chose "+values.station+".","success");
            return false;
          }
        });
        pick.add.combobox({
          name:"station", label:"Station",
          placeholder:"Type a station name", required:true,
          searchDelay: 300,
          options: (text, {signal}) => new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
              if (failNext) { failNext = false; reject(new Error("Simulated failure.")); return; }
              const needle = text.trim().toLowerCase();
              resolve(stations.filter(s => s.toLowerCase().includes(needle)));
            }, 400);
            signal.addEventListener("abort", () => {
              clearTimeout(timer);
              reject(new DOMException("The request was cancelled.", "AbortError"));
            });
          })
        });
        pick.add.actions({submit:"Choose",reset:true});
        LimeDOM.add.actions({submit:false, buttons:[
          {label:"Fail the next search", onClick() { failNext = true; }}
        ]});
        LimeDOM.end();
      }
    },
    {
      id: "shared-data",
      title: "Shared data",
      words: ["state", "shared", "live", "connect", "watch", "plays", "sync"],
      opens: true,
      build: function () {
        LimeDOM.begin("Shared data");
        LimeDOM.add.note("One state feeds the form, the summary and the button. Nothing is sent.");
        const plays = LimeDOM.state({name:"", plays:"0"});
        const track = LimeDOM.add.form({ariaLabel:"Shared data"});
        track.add.input({name:"name", label:"Track name", placeholder:"Evening Drive", maxLength:60});
        track.add.input({name:"plays", label:"Plays", type:"number", min:0, max:999999});
        track.connect(plays);
        LimeDOM.add.live(plays, values => {
          const count = Number(values.plays) || 0;
          const name = values.name.trim() || "Untitled";
          LimeDOM.add.note("\"" + name + "\" has " + count.toLocaleString() +
            (count === 1 ? " play." : " plays."));
        });
        LimeDOM.add.actions({submit:false, buttons:[
          {label:"Add one play", onClick() { plays.set("plays", (Number(plays.get("plays")) || 0) + 1); }}
        ]});
        LimeDOM.end();
      }
    },
    {
      id: "load-states",
      title: "Loading states",
      words: ["load", "loading", "fetch", "empty", "error", "retry", "reload",
              "placeholder", "offline", "server", "tracks"],
      opens: true,
      build: function () {
        LimeDOM.begin("Loading states");
        LimeDOM.add.note("Simulated data: the source is a function over a local list, with a timer for the delay. No server is contacted and nothing leaves this device.");
        let answer = "rows";
        LimeDOM.add.actions({submit:false, buttons:[
          {label:"Answer with rows", onClick() { answer = "rows"; }},
          {label:"Answer empty", onClick() { answer = "empty"; }},
          {label:"Answer with an error", onClick() { answer = "error"; }}
        ]});
        const region = LimeDOM.add.load(
          ({signal}) => new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
              if (answer === "error") { reject(new Error("Simulated failure.")); return; }
              resolve(answer === "empty" ? [] : [
                {track:"Evening Drive", artist:"June Park", plays:1840},
                {track:"Paper Boats", artist:"Ada Wren", plays:920},
                {track:"Low Tide", artist:"June Park", plays:2310}
              ]);
            }, 700);
            signal.addEventListener("abort", () => {
              clearTimeout(timer);
              reject(new DOMException("The request was cancelled.", "AbortError"));
            });
          }),
          rows => { LimeDOM.add.dataTable(rows, {sortable:true}); },
          {label:"tracks"}
        );
        LimeDOM.add.actions({submit:false, buttons:[
          {label:"Reload", onClick() { region.reload(); }}
        ]});
        LimeDOM.end();
      }
    },
    {
      id: "custom-components",
      title: "Custom components",
      words: ["component", "custom", "reuse", "props", "play", "button"],
      opens: true,
      build: function () {
  LimeDOM.begin("Custom components");
      LimeDOM.add.note("One LimeDOM.component call, two track cards with different props. Each Play button counts on its own card.");
      LimeDOM.component("demoTrack", (props) => {
        let plays = 0;
        const view = LimeDOM.add.note(props.title + " · " + props.artist + " — 0 plays");
        const play = document.createElement("button");
        play.type = "button";
        play.className = "ld-btn";
        play.textContent = "Play";
        play.addEventListener("click", () => {
          plays += 1;
          view.textContent = props.title + " · " + props.artist + " — " + plays + (plays === 1 ? " play" : " plays");
        });
        view.parentElement.appendChild(play);
      });
      LimeDOM.add.demoTrack({ title: "Night Drive", artist: "Aurelia" });
      LimeDOM.add.demoTrack({ title: "Low Tide", artist: "North Sea" });
      LimeDOM.end();

      }
    },
    {
      id: "pages-without-reloading",
      title: "Pages without reloading",
      words: ["router", "pages", "navigation", "reload", "links", "hash", "tracks", "start", "stop"],
      opens: false,
      build: function () {
  LimeDOM.begin("Pages without reloading");
      LimeDOM.add.note("A tiny site with three pages: a list, an item page that reads its id from the address, and an unknown address. Press Start. The example opens at the bottom of this page, below all the cards. Use its links and your browser's Back button. Nothing else on this page changes; Stop ends it.");
      var pageTracks = {
        1: { title: "Aurora", artist: "Borderland" },
        2: { title: "Vesper", artist: "Night Swim" }
      };
      var pageExample = null;
      var pageStop = function () {
        LimeDOM.add.actions({ submit: false, buttons: [
          { label: "Stop the example", onClick: function () { stopExample(); } }
        ] });
      };
      var scrollExampleIntoView = function (focusHead) {
        var view = document.querySelector(".ld-view");
        if (!view) return;
        if (focusHead) {
          var head = view.querySelector("h1,h2,h3,h4,h5,h6");
          if (head) { head.tabIndex = -1; head.focus({ preventScroll: true }); }
        }
        var ended = false, last = -1, calm = 0, started = Date.now();
        var inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
        var end = function () {
          if (ended) return;
          ended = true;
          inputs.forEach(function (name) {
            document.removeEventListener(name, end, true);
          });
        };
        inputs.forEach(function (name) {
          document.addEventListener(name, end, { capture: true, passive: true });
        });
        var step = function () {
          if (ended) return;
          if (!pageExample || document.querySelector(".ld-view") !== view ||
              Date.now() - started > 2000 || calm >= 3) { end(); return; }
          var height = document.documentElement.scrollHeight;
          if (height !== last) view.scrollIntoView({ block: "start" });
          calm = height === last ? calm + 1 : 0;
          last = height;
          setTimeout(step, 150);
        };
        step();
      };
      var startExample = function (move, focusHead) {
        if (pageExample) return;
        if (location.hash.indexOf("#/") !== 0) {
          try { history.replaceState(null, "", location.pathname + location.search + "#/tracks"); } catch (e) {}
        }
        pageExample = LimeDOM.router({
          "/tracks": function () {
            LimeDOM.begin("Track list");
            LimeDOM.add.note("Two tracks live here. Pick one to see its page.");
            Object.keys(pageTracks).forEach(function (id) {
              LimeDOM.add.link(pageTracks[id].title + " · " + pageTracks[id].artist,
                LimeDOM.router.link("/tracks/:id", { params: { id: Number(id) } }));
            });
            LimeDOM.add.link("An unknown address", LimeDOM.router.link("/nowhere"));
            pageStop();
            LimeDOM.end();
          },
          "/tracks/:id": function (route) {
            var track = pageTracks[route.params.id];
            LimeDOM.begin(track ? track.title : "Track " + route.params.id);
            LimeDOM.add.note(track
              ? track.title + " by " + track.artist + ", track " + route.params.id + " of 2."
              : "There is no track " + route.params.id + " on this list.");
            LimeDOM.add.link("Back to the list", LimeDOM.router.link("/tracks"));
            pageStop();
            LimeDOM.end();
          },
          "*": function (route) {
            LimeDOM.begin("Page not found");
            LimeDOM.add.note("Nothing lives at " + route.path + ".");
            LimeDOM.add.link("Back to the list", LimeDOM.router.link("/tracks"));
            pageStop();
            LimeDOM.end();
          }
        });
        var buttons = pageButtons.querySelectorAll("button");
        buttons[0].disabled = true;
        buttons[1].disabled = false;
        if (move) scrollExampleIntoView(focusHead);
      };
      var stopExample = function () {
        if (!pageExample) return;
        pageExample = null;
        LimeDOM.router.stop();
        try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
        var buttons = pageButtons.querySelectorAll("button");
        buttons[0].disabled = false;
        buttons[1].disabled = true;
        buttons[0].focus();
        var card = pageButtons.closest(".ld-card");
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      var pageButtons = LimeDOM.add.actions({ submit: false, buttons: [
        { label: "Start the example", primary: true, onClick: function () { startExample(true, true); } },
        { label: "Stop the example", onClick: stopExample }
      ] });
      pageButtons.querySelectorAll("button")[1].disabled = true;
      LimeDOM.end();
        return { start: startExample };
      }
    },
    {
      id: "another-language",
      title: "Another language",
      words: ["language", "translation", "lithuanian", "plural", "currency",
              "number", "date", "start", "stop"],
      opens: false,
      build: function () {
  LimeDOM.begin("Another language");
      LimeDOM.add.note("Press Start for a small Lithuanian example. It opens at the bottom of this page, below all the cards. Only the example's own card is translated: the language is set while that card is built and returned to English straight after, because every control keeps the language it was built with. The example card carries its own lang=\"lt\", so screen readers read it in Lithuanian. Nothing else on this page changes. Stop removes the example.");
      var langExample = null;
      var startExample = function () {
        if (langExample) return;
        if (LimeDOM.language.locale) {
          LimeDOM.ui.toast("This page already uses a language, so the example stays off.");
          return;
        }
        try {
          LimeDOM.language.set("lt", {
            "ld.form.submit": "Siųsti",
            "ld.table.rows": { one: "{count} eilutė", few: "{count} eilutės", other: "{count} eilučių" },
            "shop.greeting": "Labas, {name}"
          }, { fallback: { "shop.greeting": "Hello, {name}" } });
          langExample = LimeDOM.begin("Pavyzdys lietuviškai");
          LimeDOM.add.note(LimeDOM.language.text("shop.greeting", { name: "Ona" }));
          var langForm = LimeDOM.add.form({ ariaLabel: "Pavyzdys", onSubmit: function () { return false; } });
          langForm.add.input({ name: "vardas", label: "Vardas", maxLength: 40 });
          langForm.add.actions();
          LimeDOM.add.note(LimeDOM.language.number(1234.5, { style: "currency", currency: "EUR" }));
          LimeDOM.add.note(LimeDOM.language.date(new Date(), { dateStyle: "medium" }));
          LimeDOM.add.note(LimeDOM.language.text("ld.table.rows", { count: 3 }));
          LimeDOM.end();
          var card = langExample.closest(".ld-card");
          if (card) card.lang = "lt";
        } finally {
          LimeDOM.language.reset();
        }
        if (langExample) {
          var shown = langExample.closest(".ld-card");
          if (shown) shown.scrollIntoView({ behavior: "smooth", block: "start" });
          var buttons = langButtons.querySelectorAll("button");
          buttons[0].disabled = true;
          buttons[1].disabled = false;
        }
      };
      var stopExample = function () {
        if (!langExample) return;
        var card = langExample.closest(".ld-card");
        langExample = null;
        if (card) card.remove();
        var buttons = langButtons.querySelectorAll("button");
        buttons[0].disabled = false;
        buttons[1].disabled = true;
        buttons[0].focus();
        var top = langButtons.closest(".ld-card");
        if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      var langButtons = LimeDOM.add.actions({ submit: false, buttons: [
        { label: "Start the example", primary: true, onClick: function () { startExample(); } },
        { label: "Stop the example", onClick: stopExample }
      ] });
      langButtons.querySelectorAll("button")[1].disabled = true;
      LimeDOM.end();
      }
    },
    {
      id: "upload-progress",
      title: "Upload progress",
      words: ["upload", "progress", "bar", "simulate", "cancel", "signal"],
      opens: true,
      build: function () {
  LimeDOM.begin("Upload progress");
      LimeDOM.add.note("Simulated upload. The bar moves on a timer and nothing leaves this device.");
      const transfer = LimeDOM.add.form({
        ariaLabel:"Simulated upload", pendingMessage:"Simulating upload…", successMessage:"Simulation finished. Nothing was uploaded.",
        async onSubmit(values,{progress,signal}) {
          for (let step=0; step<=20 && !signal.aborted; step++) {
            progress(step/20,"Simulated upload");
            await new Promise(resolve=>setTimeout(resolve,150));
          }
        }
      });
      transfer.add.actions({submit:"Start simulation",buttons:[{label:"Cancel",onClick:()=>transfer.cancelSubmit()}]});
      LimeDOM.end();
      }
    },
    {
      id: "track-library",
      title: "Track library",
      words: ["datatable", "library", "tracks", "sort", "filter", "page", "export", "csv"],
      opens: true,
      build: function () {
  LimeDOM.begin("Track library");
      LimeDOM.add.dataTable([
        {track:"Evening Drive",artist:"June Park",plays:1840,added:"2026-03-14"},
        {track:"Paper Boats",artist:"Ada Wren",plays:920,added:"2026-05-02"},
        {track:"Low Tide",artist:"June Park",plays:2310,added:"2025-11-20"},
        {track:"Glasshouse",artist:"Tomas Reed",plays:415,added:"2026-08-09"},
        {track:"Northbound",artist:"Ada Wren",plays:1275,added:"2026-01-30"},
        {track:"Second Sun",artist:"Mira Holt",plays:3050,added:"2025-09-18"},
        {track:"Quiet Rooms",artist:"Tomas Reed",plays:null,added:"2026-10-01"}
      ],{
        caption:"Sample tracks", sortable:true, filter:true, pageSize:3, stack:true, exportName:"sample-tracks.csv",
        columns:[{key:"track",label:"Track"},{key:"artist",label:"Artist"},
          {key:"plays",label:"Plays",align:"right",format:v=>v==null ? "No data" : v.toLocaleString()},{key:"added",label:"Added"}]
      });
      LimeDOM.end();
      }
    },
    {
      id: "tabs-chart",
      title: "Tabs and line chart",
      words: ["tabs", "line", "chart", "accordion", "placeholder", "loading", "panels"],
      opens: true,
      build: function () {
  LimeDOM.begin("Tabs and line chart");
      LimeDOM.add.tabs([
        {label:"Plays",content(){
          LimeDOM.add.line({labels:["Mon","Tue","Wed","Thu","Fri","Sat"],series:{Radio:[12,19,14,22,30,41],Library:[8,9,15,13,18,24]}},{title:"Sample plays"});
        }},
        {label:"Questions",content(){
          LimeDOM.add.accordion([
            {title:"When is a tab built?",content:"The first time you open it. Charts in other tabs do no work until then.",open:true},
            {title:"Can I use the keyboard?",content:"Yes. Use the arrow keys, Home and End to move between tabs."}
          ],{single:true});
        }},
        {label:"Loading",content(){
          const waiting=LimeDOM.add.placeholder({lines:3,label:"Loading sample"});
          setTimeout(()=>waiting.replace("Loaded. This placeholder was replaced after two seconds."),2000);
        }}
      ],{label:"Sample panels"});
      LimeDOM.end();
      }
    },
    {
      id: "dialogs",
      title: "Dialogs and notifications",
      words: ["dialog", "modal", "confirm", "toast", "tooltip", "rename", "delete"],
      opens: true,
      build: function () {
  LimeDOM.begin("Dialogs and notifications");
      const messages = LimeDOM.add.actions({submit:false,buttons:[
        {label:"Rename",onClick(){
          LimeDOM.ui.dialog({
            title:"Rename playlist",
            content(dialog){
              const rename=LimeDOM.add.form({onSubmit(values){ dialog.close(values.name.trim()); return false; }});
              rename.add.input({name:"name",label:"New name",required:true,maxLength:60,validate:v=>v.trim() ? null : "Enter a name."});
              rename.add.actions({submit:"Rename",buttons:[{label:"Cancel",onClick:()=>dialog.close()}]});
            }
          }).result.then(name=>{ if (name) LimeDOM.ui.toast("Renamed to "+name+" in this preview.",{kind:"success"}); });
        }},
        {label:"Delete",async onClick(){
          if (!await LimeDOM.ui.confirm("Delete the sample playlist? Nothing real is removed.",{title:"Delete playlist",confirm:"Delete",danger:true})) return;
          LimeDOM.ui.toast("Sample playlist deleted.",{action:{label:"Undo",onClick:()=>LimeDOM.ui.toast("Restored.",{kind:"success"})}});
        }}
      ]});
      LimeDOM.ui.tooltip(messages.querySelector("button"),"Opens a dialog with its own form");
      LimeDOM.end();
      }
    },
    {
      id: "filepicker",
      title: "Try your own file",
      words: ["filepicker", "file", "csv", "json", "tsv", "import", "drop", "parse"],
      opens: true,
      build: function () {
  LimeDOM.begin("Try your own file");
      LimeDOM.add.note("This picker reads one file immediately. Use Multiple files above to keep a list instead.");
      LimeDOM.add.filepicker({
        title: "Drop CSV/JSON/TSV or Ping-Check .txt",
        hint:  "Auto-detect & render",
        accept: ".csv,.tsv,.json,.txt",
        limit: 40
      });
      LimeDOM.end();
      }
    },
    {
      id: "countdown",
      title: "Countdown example",
      words: ["countdown", "timer", "minutes", "nap"],
      opens: true,
      build: function () {
  LimeDOM.begin("Countdown example");
      LimeDOM.add.countdown(Date.now()+2*60e3, { title:"2 min timer", start:Date.now() });
      LimeDOM.end();
      }
    },
    {
      id: "radio-player",
      title: "LimeDOM Radio",
      words: ["radio", "player", "music", "track", "play", "live", "nap", "timer"],
      opens: false,
      build: function () {
  LimeDOM.begin("LimeDOM Radio");
      LimeDOM.add.note("The player at the top of this page loops one track. Press Play to join the live moment, or open it in a new tab to keep listening while you browse.");
      LimeDOM.add.note("Try the ∞ button beside the track time: it opens a nap timer with separate hour and minute controls.");
      LimeDOM.add.note("See player.html for the standalone player and PLAYER.md for setup and checks.");
      LimeDOM.end();
      }
    }
  ];

  var DEMOS_BY_ID = {};
  DEMOS.forEach(function (entry) { DEMOS_BY_ID[entry.id] = entry; });

  var sourceOf = function (fn) {
    var text = Function.prototype.toString.call(fn);
    var open = text.indexOf("{");
    var close = text.lastIndexOf("}");
    var lines = String(text.slice(open + 1, close)).replace(/\r\n/g, "\n").split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    var lead = null;
    lines.forEach(function (line) {
      if (!line.trim()) return;
      var match = /^[ \t]+/.exec(line);
      var ind = match ? match[0] : "";
      if (lead === null) { lead = ind; return; }
      while (lead && ind.indexOf(lead) !== 0) lead = lead.slice(0, -1);
    });
    if (lead) lines = lines.map(function (line) {
      return line.indexOf(lead) === 0 ? line.slice(lead.length) : line;
    });
    return lines.join("\n");
  };

  var runDemo = function (entry) {
    var probe = LimeDOM.add.note(" ");
    var host = probe ? probe.closest(".ld-card") : null;
    var stack = host ? host.parentElement : document.querySelector(".ld-stack");
    if (host) host.remove();
    var before = stack ? Array.prototype.slice.call(stack.children) : [];
    var handle = entry.build();
    var made = stack ? Array.prototype.filter.call(stack.children, function (el) {
      return before.indexOf(el) === -1;
    }) : [];
    return { handle: handle, made: made };
  };

  var topicStyles = function () {
    if (document.getElementById("ld-topic-styles")) return;
    var style = document.createElement("style");
    style.id = "ld-topic-styles";
    style.textContent = [
      ".ld-topic-group{break-inside:avoid;-webkit-column-break-inside:avoid;margin:0 0 var(--gap) 0;display:block;width:100%;min-width:0}",
      ".ld-topic-group.ld-topic-primary{column-span:all;-webkit-column-span:all}",
      ".ld-stack[data-layout=columns]>.ld-topic-group.ld-topic-primary{margin-top:var(--gap)}",
      ".ld-stack[data-layout=columns]>.ld-card.ld-topic-above{margin-bottom:0}",
      ".ld-stack[data-layout=grid] .ld-topic-group.ld-topic-primary{grid-column:1/-1}",
      ".ld-topic-group>.ld-card{display:block;width:100%;margin:0 0 var(--gap) 0}",
      ".ld-topic-group>.ld-card:last-child{margin-bottom:0}",
      ".ld-topic-part{font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.02em;margin:0}",
      ".ld-topic-call{margin:0;padding:8px 12px;background:var(--card2);border:1px solid var(--border);border-radius:8px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}",
      ".ld-codebox{margin:0;background:var(--card2);border:1px solid var(--border);border-radius:8px;min-width:0}",
      ".ld-codehead{display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid var(--border)}",
      ".ld-codebox pre{margin:0;padding:10px 12px;overflow:auto;max-height:60vh;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:1.5;white-space:pre;min-width:0}",
      ".ld-topic-result{font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.02em;margin:0 2px calc(var(--gap)/2);scroll-margin-top:80px}",
      ".ld-topic-links{margin:0}",
      ".ld-topic-links a{color:var(--accent)}",
      ".ld-note a.ld-link{display:inline;font-size:12px;padding:0}"
    ].join("\n");
    document.head.appendChild(style);
  };

  var partLabel = function (body, text) {
    var el = document.createElement("p");
    el.className = "ld-topic-part";
    el.textContent = text;
    body.appendChild(el);
  };

  var copyText = function (text, done) {
    var fallback = function () {
      var box = document.createElement("textarea");
      box.value = text;
      box.setAttribute("readonly", "");
      box.style.position = "fixed";
      box.style.left = "-9999px";
      document.body.appendChild(box);
      box.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (error) {}
      box.remove();
      return ok;
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); },
        function () { done(fallback()); });
    } else done(fallback());
  };

  var codeBox = function (source) {
    var box = document.createElement("div");
    box.className = "ld-codebox";
    var head = document.createElement("div");
    head.className = "ld-codehead";
    var copy = document.createElement("button");
    copy.type = "button";
    copy.className = "ld-btn";
    copy.textContent = "Copy";
    copy.addEventListener("click", function () {
      copyText(source, function (ok) {
        copy.textContent = ok ? "Copied" : "Select and copy";
        setTimeout(function () { copy.textContent = "Copy"; }, 1100);
      });
    });
    head.appendChild(copy);
    var pre = document.createElement("pre");
    var code = document.createElement("code");
    code.textContent = source;
    pre.appendChild(code);
    if (String(source).split("\n").length > 15) {
      pre.hidden = true;
      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "ld-btn";
      toggle.textContent = "Show code";
      toggle.setAttribute("aria-expanded", "false");
      toggle.addEventListener("click", function () {
        pre.hidden = !pre.hidden;
        toggle.textContent = pre.hidden ? "Show code" : "Hide code";
        toggle.setAttribute("aria-expanded", pre.hidden ? "false" : "true");
      });
      head.appendChild(toggle);
    }
    box.appendChild(head);
    box.appendChild(pre);
    return box;
  };

  var finishTopicSearch = function (search, items, topics, opts, logEntries, plainFirst) {
    topicStyles();
    var field = search.field;
    var stack = items.length ? items[0].el.parentElement : document.querySelector(".ld-stack");
    var emptyBody = LimeDOM.begin("No results");
    LimeDOM.add.note("No cards match the search. Clear the field to see everything again.");
    LimeDOM.end();
    var emptyCard = cardOf(emptyBody);
    setHidden(emptyCard, true);
    search.searchCard.insertAdjacentElement("afterend", emptyCard);

    var live = {};
    var liveDemos = [];
    var settleTimer = null;
    var aboveCard = null;
    var logStates = {};

    var scoreOfTopic = function (topic, words) {
      if (!words.length) return 0;
      var inHead = words.every(function (w) {
        return (topic.item ? topic.item.head.indexOf(w) !== -1 : false) ||
          topic.demoHead.indexOf(w) !== -1 ||
          topic.logHead.indexOf(w) !== -1;
      });
      if (inHead) return 3;
      var inText = words.every(function (w) {
        return (topic.item ? topic.item.text.indexOf(w) !== -1 : false) ||
          topic.logText.indexOf(w) !== -1;
      });
      if (inText) return 2;
      return words.every(function (w) { return topic.source.indexOf(w) !== -1; }) ? 1 : 0;
    };

    var buildDemo = function (dstate) {
      if (dstate.made) return;
      while (liveDemos.length >= 3) {
        var oldest = liveDemos.shift();
        clearDemo(oldest);
        showRow(oldest);
      }
      var made = runDemo(dstate.entry).made;
      var anchor = dstate.result;
      made.forEach(function (el) {
        anchor.insertAdjacentElement("afterend", el);
        anchor = el;
      });
      dstate.made = made;
      liveDemos.push(dstate);
      dstate.result.hidden = false;
      if (dstate.row) {
        var focused = dstate.row.contains(document.activeElement);
        dstate.row.remove();
        dstate.row = null;
        if (focused) focusResult(dstate);
      }
    };

    var focusResult = function (dstate) {
      dstate.result.tabIndex = -1;
      dstate.result.focus();
    };

    var clearDemo = function (dstate) {
      if (dstate.row) { dstate.row.remove(); dstate.row = null; }
      var at = liveDemos.indexOf(dstate);
      if (at !== -1) liveDemos.splice(at, 1);
      if (!dstate.made) return;
      dstate.made.forEach(function (el) {
        try { LimeDOM.ui.dispose(el); } catch (error) {}
      });
      dstate.made = null;
      dstate.result.hidden = true;
    };

    var showRow = function (dstate) {
      if (dstate.row) return;
      dstate.row = demoAction("Show demo", dstate.entry.title, function () {
        buildDemo(dstate);
        focusResult(dstate);
      });
      dstate.exCard.lastElementChild.appendChild(dstate.row);
    };

    var buildGroup = function (state) {
      var topic = state.topic;
      var group = document.createElement("div");
      group.className = "ld-topic-group";
      group.setAttribute("data-topic", topic.id);
      state.group = group;
      var body = LimeDOM.begin(topic.card.title);
      var card = cardOf(body);
      if (safeId(topic.id + "-topic")) card.id = topic.id + "-topic";
      if (topic.card.summary) LimeDOM.add.note(topic.card.summary);
      partLabel(body, "How to call");
      var call = document.createElement("p");
      call.className = "ld-topic-call";
      call.textContent = topic.card.call;
      body.appendChild(call);
      partLabel(body, "Description and rules");
      renderBlocks(topic.blocks, opts, null);
      LimeDOM.end();
      group.appendChild(card);
      state.demos = {};
      var single = topic.demos.length === 1;
      topic.demos.forEach(function (entry) {
        var exBody = LimeDOM.begin(single ? "Example" : "Example — " + entry.title);
        var exCard = cardOf(exBody);
        if (safeId(topic.id + "-" + entry.id)) exCard.id = topic.id + "-" + entry.id;
        exBody.appendChild(codeBox(sourceOf(entry.build)));
        LimeDOM.end();
        group.appendChild(exCard);
        if (entry.opens) {
          var result = document.createElement("p");
          result.className = "ld-topic-result";
          result.textContent = single ? "Result" : "Result — " + entry.title;
          result.hidden = true;
          group.appendChild(result);
          state.demos[entry.id] = { entry: entry, exCard: exCard,
            result: result, made: null, row: null };
        } else {
          var open = document.createElement("p");
          open.className = "ld-note";
          open.textContent = "This example takes over the page, so it runs in Demo.";
          exBody.appendChild(open);
          exBody.appendChild(demoAction("Open in Demo", entry.title,
            pickServer("demo.html", "/demo", opts) + "#" + entry.id));
        }
      });
      if (topic.logs.length || topic.see.length) {
        var tail = LimeDOM.begin(topic.logs.length ? "Changelog" : "See also");
        if (topic.logs.length) {
          LimeDOM.add.table(topic.logs.map(function (log) {
            return { "Version": log.entry.version, "What changed": log.note.text };
          }));
        }
        if (topic.see.length) {
          if (topic.logs.length) partLabel(tail, "See also");
          var links = document.createElement("p");
          links.className = "ld-note ld-topic-links";
          topic.see.forEach(function (other, index) {
            if (index) links.appendChild(document.createTextNode(", "));
            var a = document.createElement("a");
            a.href = "?q=" + encodeURIComponent(other.title);
            a.textContent = other.title;
            links.appendChild(a);
          });
          tail.appendChild(links);
        }
        LimeDOM.end();
        state.tail = cardOf(tail);
        group.appendChild(state.tail);
      }
      if (topic.item) topic.item.el.insertAdjacentElement("beforebegin", group);
      else stack.appendChild(group);
      return state;
    };

    var restoreOrder = function () {
      var anchor = emptyCard;
      items.forEach(function (item) {
        anchor.insertAdjacentElement("afterend", item.el);
        anchor = item.el;
      });
    };

    var apply = function () {
      var words = norm(field.value).split(/\s+/).filter(Boolean);
      var ranked = [];
      var shownTopics = 0;
      var shownCards = 0;
      var matched = {};
      (logEntries || []).forEach(function (entry, index) {
        var head = norm(entry.version + " " + (entry.label || ""));
        var match = words.length && words.every(function (w) {
          return head.indexOf(w) !== -1;
        });
        var state = logStates[entry.version];
        if (state && !match) setHidden(state.el, true);
        if (!match) return;
        if (!state) {
          state = logStates[entry.version] = {
            el: renderCard(logTitle(entry), null, noteBlocks(entry.notes), opts)
          };
          setHidden(state.el, true);
        }
        setHidden(state.el, false);
        shownCards++;
        ranked.push({ score: 4, pos: index, el: state.el });
      });
      topics.forEach(function (topic) {
        var score = scoreOfTopic(topic, words);
        var state = live[topic.id];
        var show = words.length && score > 0;
        if (topic.item) setHidden(topic.item.el, true);
        if (!show) {
          if (state) {
            Object.keys(state.demos).forEach(function (id) {
              clearDemo(state.demos[id]);
            });
            state.group.remove();
            delete live[topic.id];
            state.shown = false;
          }
          return;
        }
        matched[topic.id] = true;
        shownTopics++;
        if (!state) {
          state = live[topic.id] = { topic: topic, shown: false, group: null,
            demos: {}, tail: null };
          buildGroup(state);
        }
        state.shown = true;
        setHidden(state.group, false);
        ranked.push({ score: score, pos: topic.pos, el: state.group, group: state.group });
      });
      items.forEach(function (item, index) {
        if (matched[item.id]) return;
        var topic = item.topic;
        if (topic && words.length) { setHidden(item.el, true); return; }
        if (topic) { setHidden(item.el, false); return; }
        var match = words.every(function (w) { return item.text.indexOf(w) !== -1; });
        setHidden(item.el, !match);
        if (!match) return;
        shownCards++;
        var plainScore = words.every(function (w) { return item.head.indexOf(w) !== -1; }) ? 3 : 2;
        if (plainFirst) plainScore += 2;
        ranked.push({ score: plainScore, pos: index, el: item.el });
        var headMatch = words.every(function (w) { return item.head.indexOf(w) !== -1; });
        (item.tables || []).forEach(function (table) {
          var anyRow = table.rows.some(function (row) {
            return words.every(function (w) { return row.text.indexOf(w) !== -1; });
          });
          var whole = headMatch || !anyRow;
          table.rows.forEach(function (row) {
            setHidden(row.el, !(whole ||
              words.every(function (w) { return row.text.indexOf(w) !== -1; })));
          });
        });
      });
      setHidden(emptyCard, !(words.length && !shownTopics && !shownCards));
      if (aboveCard) aboveCard.classList.remove("ld-topic-above");
      aboveCard = null;
      if (words.length) {
        ranked.sort(function (a, b) { return b.score - a.score || a.pos - b.pos; });
        var anchor = emptyCard;
        ranked.forEach(function (unit) {
          anchor.insertAdjacentElement("afterend", unit.el);
          anchor = unit.el;
        });
        Object.keys(live).forEach(function (id) {
          live[id].group.classList.remove("ld-topic-primary");
        });
        var primaryGiven = false;
        ranked.forEach(function (unit) {
          if (!unit.group || primaryGiven) return;
          unit.group.classList.add("ld-topic-primary");
          primaryGiven = true;
          aboveCard = unit.group.previousElementSibling;
          while (aboveCard && aboveCard.style.display === "none") {
            aboveCard = aboveCard.previousElementSibling;
          }
          if (aboveCard) aboveCard.classList.add("ld-topic-above");
        });
      } else {
        restoreOrder();
      }
      search.status.textContent = words.length
        ? shownTopics + (shownTopics === 1 ? " topic, " : " topics, ") +
          shownCards + (shownCards === 1 ? " card" : " cards") + " shown."
        : "All " + items.length + " cards shown.";
    };

    var settle = function () {
      settleTimer = null;
      if (!norm(field.value).trim()) return;
      var pending = [];
      topics.forEach(function (topic) {
        var state = live[topic.id];
        if (!state || !state.shown) return;
        topic.demos.forEach(function (entry) {
          var dstate = state.demos[entry.id];
          if (dstate && !dstate.made) pending.push(dstate);
        });
      });
      pending.forEach(function (dstate) {
        if (liveDemos.length < 3) buildDemo(dstate);
        else if (!dstate.row) showRow(dstate);
      });
    };

    var scheduleSettle = function () {
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 300);
    };

    var syncUrl = function (value) {
      try {
        var url = new URL(location.href);
        if (value) url.searchParams.set("q", value);
        else url.searchParams.delete("q");
        history.replaceState(null, "", url);
      } catch (error) {
      }
    };

    field.addEventListener("input", function () {
      apply();
      syncUrl(field.value.trim());
      scheduleSettle();
    });
    field.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && field.value) {
        field.value = "";
        apply();
        syncUrl("");
      }
    });

    var initial = "";
    try { initial = new URLSearchParams(location.search).get("q") || ""; } catch (error) {}
    if (initial) {
      field.value = initial;
      apply();
      scheduleSettle();
    }
    apply();
  };

  var resolveShared = function (data) {
    var shared = data && data.shared && typeof data.shared === "object" ? data.shared : {};
    return function (blocks) {
      return (blocks || []).map(function (b) {
        if (b && b.type === "caution" && b.text && typeof shared[b.text] === "string") {
          return { type: "quote", text: shared[b.text], author: "Caution" };
        }
        return b;
      });
    };
  };

  var buildTopics = function (entries, byId, items, logsByTopic, resolve) {
    var topics = [];
    (entries || []).forEach(function (entry, index) {
      var demos = (entry.demos || []).map(function (id) { return DEMOS_BY_ID[id]; })
        .filter(Boolean);
      if (!demos.length) return;
      var logs = logsByTopic[entry.id] || [];
      var sourceText = demos.map(function (d) { return sourceOf(d.build); }).join("\n\n");
      topics.push({
        id: entry.id,
        pos: index,
        card: entry,
        item: items ? items[index] : null,
        demos: demos,
        logs: logs,
        see: (entry.see || []).map(function (id) { return byId[id]; }).filter(Boolean),
        sourceText: sourceText,
        blocks: resolve(entry.blocks).filter(function (b) {
          return !(b && b.type === "code" && entry.call && b.text === entry.call);
        }),
        source: norm(sourceText),
        demoHead: norm(demos.map(function (d) {
          return d.title + " " + (d.words || []).join(" ");
        }).join(" ")),
        logHead: norm(logs.map(function (l) {
          return l.entry.version + " " + l.entry.date;
        }).join(" ")),
        logText: norm(logs.map(function (l) { return l.note.text; }).join(" "))
      });
    });
    return topics;
  };

  var logsByTopicOf = function (data, byId) {
    var logsByTopic = {};
    (Array.isArray(data && data.log) ? data.log : []).forEach(function (entry) {
      (entry.notes || []).forEach(function (n) {
        if (n && typeof n === "object" && n.topic && byId[n.topic]) {
          (logsByTopic[n.topic] = logsByTopic[n.topic] || []).push({ entry: entry, note: n });
        }
      });
    });
    return logsByTopic;
  };

  var docs = function (data, opts) {
    var entries = data && Array.isArray(data.docs) ? data.docs : null;
    if (!entries) { unavailable(); return; }
    var resolveBlocks = resolveShared(data);
    var search = beginSearch();
    var byId = {};
    entries.forEach(function (entry) { byId[entry.id] = entry; });
    var items = entries.map(function (entry) {
      var blocks = resolveBlocks(entry.blocks);
      var el = renderCard(entry.title, entry.id, blocks, opts);
      var head = norm(entry.title + " " + (entry.tags || []).join(" "));
      var text = norm(entry.title + " " + (entry.tags || []).join(" ") + " " +
        blockText(blocks, opts, el.id || null));
      var item = { el: el, head: head, text: text, tables: cardTables(el), id: entry.id };
      item.topic = DEMOS.some(function (d) { return (entry.demos || []).indexOf(d.id) !== -1; });
      return item;
    });
    var topics = buildTopics(entries, byId, items, logsByTopicOf(data, byId), resolveBlocks);
    if (topics.length) finishTopicSearch(search, items, topics, opts, data.log);
    else finishSearch(search, items);
  };

  var log = function (data, opts) {
    var entries = data && Array.isArray(data.log) ? data.log : null;
    if (!entries) { unavailable(); return; }
    topicStyles();
    var search = beginSearch();
    var items = entries.map(function (entry) {
      var el = renderCard(logTitle(entry), null, noteBlocks(entry.notes), opts);
      var head = norm(logTitle(entry) + " " + entry.version + " " + entry.date + " " +
        (entry.label || ""));
      var text = norm(logTitle(entry) + " " + entry.version + " " + entry.date + " " +
        (entry.label || "") + " " + (entry.notes || []).map(noteText).join(" "));
      return { el: el, head: head, text: text };
    });
    var byId = {};
    (Array.isArray(data && data.docs) ? data.docs : []).forEach(function (entry) {
      byId[entry.id] = entry;
    });
    var topics = buildTopics(data && data.docs, byId, null,
      logsByTopicOf(data, byId), resolveShared(data));
    if (topics.length) finishTopicSearch(search, items, topics, opts, null, true);
    else finishSearch(search, items);
  };

  var homeNews = function (data, opts) {
    var home = data && data.home && typeof data.home === "object" ? data.home : null;
    if (!home || !Array.isArray(home.cards)) { unavailable(); return; }
    topicStyles();
    (home.cards || []).forEach(function (card) {
      renderCard(card.title, null, card.blocks, opts);
    });
    (Array.isArray(data.log) ? data.log : []).forEach(function (entry) {
      if (!entry.home) return;
      renderCard(logTitle(entry), null, noteBlocks(entry.home), opts);
    });
    (home.links || []).forEach(function (url) { LimeDOM.add.webpage(url); });
  };

  var about = function (data, opts) {
    var entries = data && Array.isArray(data.about) ? data.about : null;
    if (!entries) { unavailable(); return; }
    topicStyles();
    entries.forEach(function (entry) {
      if (entry.title) renderCard(entry.title, null, entry.blocks, opts);
      else renderBlocks(entry.blocks, opts, null);
    });
  };

  var demoCard = function (id) {
    var entry = DEMOS_BY_ID[id];
    if (!entry) return null;
    var run = runDemo(entry);
    if (run.made[0] && safeId(id)) run.made[0].id = id;
    return run;
  };

  var demo = function (opts) {
    "use strict";
    topicStyles();
    var runs = {};
    DEMOS.forEach(function (entry) { runs[entry.id] = demoCard(entry.id); });
    if (opts && opts.radioNote) {
      var radioRun = runs["radio-player"];
      var radioCard = radioRun && radioRun.made[0];
      var radioNote = radioCard && radioCard.querySelector(".ld-note");
      if (radioNote) radioNote.textContent = opts.radioNote;
    }
    var startPages = function (move) {
      var navEntry = (performance.getEntriesByType("navigation") || [])[0];
      var pagesRun = runs["pages-without-reloading"];
      if (pagesRun && pagesRun.handle && pagesRun.handle.start) {
        pagesRun.handle.start(move && !!navEntry && navEntry.type === "navigate", false);
      }
    };
    if (location.hash.indexOf("#/") === 0) startPages(true);
    window.addEventListener("hashchange", function () {
      if (location.hash.indexOf("#/") === 0) startPages(false);
    });
  };

  return { docs: docs, log: log, homeNews: homeNews, about: about, demo: demo };
})();
