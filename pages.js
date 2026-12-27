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
      } else if (b.type === "list") {
        (b.items || []).forEach(function (item) { parts.push(item.name, item.text); });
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
      } else if (b.type === "list") {
        LimeDOM.add.note("").replaceWith(featureList(b.items));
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

  var featureList = function (items) {
    if (!document.getElementById("ld-feature-styles")) {
      var style = document.createElement("style");
      style.id = "ld-feature-styles";
      style.textContent = ".ld-features{list-style:none;margin:0;padding:0;display:grid;gap:10px;font-size:14px;line-height:1.45}" +
        ".ld-features strong{display:block}";
      document.head.appendChild(style);
    }
    var list = document.createElement("ul");
    list.className = "ld-features";
    list.setAttribute("role", "list");
    (items || []).forEach(function (item) {
      var li = document.createElement("li");
      var name = document.createElement("strong");
      name.textContent = item.name;
      li.append(name, " " + item.text);
      list.appendChild(li);
    });
    return list;
  };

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

  var renderCard = function (title, blocks, opts) {
    var body = LimeDOM.begin(title);
    var card = cardOf(body);
    renderBlocks(blocks, opts);
    LimeDOM.end();
    return card;
  };

  var unavailable = function () {
    LimeDOM.begin("Content unavailable");
    LimeDOM.add.note("The shared content file could not be read. Refresh the page or rebuild content.js.");
    LimeDOM.end();
  };

  var logTitle = function (entry) {
    var title = "v" + entry.version + " · " + entry.date;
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
      wait: true,
      build: function () {
      LimeDOM.begin("My links");
      LimeDOM.add.webpage("github.com/adomm420");
      LimeDOM.add.webpage("github.com/adomm420/Ping-Monitor");
      LimeDOM.add.webpage("github.com/adomm420/YT-Zoom");
      LimeDOM.add.webpage("linktr.ee/adomm420", {
        title: "adomm420 Official: TikTok, Instagram, X, Twitch, Threads | Linktree",
        description: "Gamer, programmer, developer"
      });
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
      id: "video-player",
      title: "Video player",
      words: ["video", "player", "youtube", "watch", "embed", "media"],
      opens: true,
      build: function () {
      LimeDOM.begin("Video player");
      LimeDOM.add.video("https://www.youtube.com/watch?v=dW7up7yRhkU");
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
      wait: true,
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
      LimeDOM.add.note("Local preview only. Add a credit, leave its name blank and select " +
        "Preview to see how to correct a row.");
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
            (values.credits.length ? " · Credits: " + values.credits.map(c=>c.artist.trim()+
              " ("+c.role+")").join(", ") : "");
          form.setStatus("Preview updated. Nothing was uploaded.", "success");
          return false;
        }
      });
      playlist.add.input({label:"Playlist name", name:"title", required:true, maxLength:60,
        placeholder:"Evening mix", list:["Evening mix","Morning run"],
        counter:true, clearable:true,
        validate: v => v.trim() ? null : "Enter a playlist name."});
      const playback = playlist.add.fieldset({legend:"Playback"});
      playback.add.radioGroup({name:"order", label:"Track order", 
        options:["In order","Shuffle"], value:"In order"});
      playback.add.range({name:"tracks", label:"Tracks", min:1, max:25, value:10,
        showValue:true});
      playback.add.switch({name:"repeat", label:"Repeat playlist"});
      playback.add.select({name:"cycles", label:"Repeat for", 
        options:["2 plays","3 plays","Until stopped"],
        when: values => values.repeat});
      playlist.add.repeat({name:"artists", label:"Artist", maxItems:4, placeholder:"Optional",
        addLabel:"Add artist", maxLength:60});
      playlist.add.checkboxGroup({name:"moods",label:"Mood",options:["Calm","Upbeat","Focus"],
        maxSelected:2,help:"Choose up to two."});
      playlist.add.repeatGroup({name:"credits",label:"Credit",minItems:0,maxItems:4,
        addLabel:"Add credit",build(row){
        row.add.input({name:"artist",label:"Name",required:true,maxLength:60,
          messages:{valueMissing:"Enter a name or remove this credit."},
          validate:v=>v.trim() ? null : "Enter a name or remove this credit."});
        row.add.select({name:"role",label:"Role",options:[
          {label:"Performance",options:["Vocals","Guitar","Keys"]},
          {label:"Studio",options:["Producer","Engineer"]}]});
      }});
      playlist.add.file({name:"cover", label:"Cover image", accept:"image/*",
        fileTypes:"image/*",maxFileSize:5242880,preview:true,
        help:"Optional image, up to 5 MiB. Stays on this device."});
      const preview = playlist.add.output({label:"Preview",
        value:"Choose your settings and select Preview."});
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
          form.setStatus(batch.length+" file"+(batch.length===1?"":"s")+" · "+
            bytes.toLocaleString()+
            " bytes · "+batch.map(file=>file.name).join(", ")+". Nothing uploaded.","success");
          return false;
        }
      });
      attachments.add.file({
        name:"attachments", label:"Attachments", required:true, multiple:true, dragDrop:true,
        dropTitle:"Drop files here", dropHint:"Or click to browse. New files are added to " +
          "the list.",
        append:true, duplicates:false, preview:true, sortable:true,
        maxFiles:8, maxFileSize:5242880, maxTotalSize:20971520,
        help:"Up to 8 files, 5 MiB each and 20 MiB total. Matching name, size and " +
          "modification time count as a duplicate. Files stay on this device."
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
        LimeDOM.add.note("Type part of a name, or use the arrow keys and Enter. Nothing is " +
          "sent.");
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
        LimeDOM.add.note("Simulated data: the options come from a local list, with a short " +
          "delay. No server is contacted and nothing leaves this device.");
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
        LimeDOM.add.note("One state feeds the form, the summary and the button. Nothing is " +
          "sent.");
        const plays = LimeDOM.state({name:"", plays:"0"});
        const track = LimeDOM.add.form({ariaLabel:"Shared data"});
        track.add.input({name:"name", label:"Track name", placeholder:"Evening Drive",
          maxLength:60});
        track.add.input({name:"plays", label:"Plays", type:"number", min:0, max:999999});
        track.connect(plays);
        LimeDOM.add.live(plays, values => {
          const count = Number(values.plays) || 0;
          const name = values.name.trim() || "Untitled";
          LimeDOM.add.note("\"" + name + "\" has " + count.toLocaleString() +
            (count === 1 ? " play." : " plays."));
        });
        LimeDOM.add.actions({submit:false, buttons:[
          {label:"Add one play", onClick() { plays.set("plays",
            (Number(plays.get("plays")) || 0) + 1); }}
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
        LimeDOM.add.note("Simulated data: the source is a function over a local list, with a " +
          "timer for the delay. No server is contacted and nothing leaves this device.");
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
      cleanup: function () { delete LimeDOM.add.demoTrack; },
      build: function () {
      LimeDOM.begin("Custom components");
      LimeDOM.add.note("One LimeDOM.component call, two track cards with different props. " +
        "Each Play button counts on its own card.");
      LimeDOM.component("demoTrack", (props) => {
        let plays = 0;
        const view = LimeDOM.add.note(props.title + " · " + props.artist + " — 0 plays");
        const play = document.createElement("button");
        play.type = "button";
        play.className = "ld-btn";
        play.textContent = "Play";
        play.addEventListener("click", () => {
          plays += 1;
          view.textContent = props.title + " · " + props.artist + " — " + plays +
            (plays === 1 ? " play" : " plays");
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
      LimeDOM.add.note("A tiny site with three pages: a list, an item page that reads its id " +
        "from the address, and an unknown address. Press Start. The example opens at the " +
        "bottom of this page, below all the cards. Use its links and your browser's Back " +
        "button. Nothing else on this page changes; Stop ends it.");
      var pageTracks = {
        1: { title: "Aurora", artist: "Borderland" },
        2: { title: "Vesper", artist: "Night Swim" }
      };
      var pageExample = null;
      var pageStop = function (more) {
        LimeDOM.add.actions({ submit: false, buttons: (more || []).concat([
          { label: "Stop the example", onClick: function () { stopExample(); } }
        ]) });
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
          try { history.replaceState(null, "", location.pathname + location.search +
            "#/tracks"); } catch (e) {}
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
            pageStop([{ label: "Go to Vesper", onClick: function () {
              LimeDOM.router.go("/tracks/:id", { params: { id: 2 } });
            } }]);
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
        try {
          history.replaceState(null, "", location.pathname + location.search);
        } catch (e) {}
        var buttons = pageButtons.querySelectorAll("button");
        buttons[0].disabled = false;
        buttons[1].disabled = true;
        buttons[0].focus();
        var card = pageButtons.closest(".ld-card");
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      var pageButtons = LimeDOM.add.actions({ submit: false, buttons: [
        { label: "Start the example", primary: true,
          onClick: function () { startExample(true, true); } },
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
      LimeDOM.add.note("Press Start for a small Lithuanian example. It opens at the bottom " +
        "of this page, below all the cards. Only the example's own card is translated: the " +
        "language is set while that card is built and returned to English straight after, " +
        "because every control keeps the language it was built with. The example card " +
        "carries its own lang=\"lt\", so screen readers read it in Lithuanian. Nothing else " +
        "on this page changes. Stop removes the example.");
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
            "ld.table.rows": { one: "{count} eilutė", few: "{count} eilutės",
              other: "{count} eilučių" },
            "shop.greeting": "Labas, {name}"
          }, { fallback: { "shop.greeting": "Hello, {name}" } });
          langExample = LimeDOM.begin("Pavyzdys lietuviškai");
          LimeDOM.add.note(LimeDOM.language.text("shop.greeting", { name: "Ona" }));
          var langForm = LimeDOM.add.form({ ariaLabel: "Pavyzdys",
            onSubmit: function () { return false; } });
          langForm.add.input({ name: "vardas", label: "Vardas", maxLength: 40 });
          langForm.add.actions();
          LimeDOM.add.note(LimeDOM.language.number(1234.5, { style: "currency",
            currency: "EUR" }));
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
      LimeDOM.add.note("Simulated upload. The bar moves on a timer and nothing leaves this " +
        "device.");
      const transfer = LimeDOM.add.form({
        ariaLabel:"Simulated upload", pendingMessage:"Simulating upload…",
        successMessage:"Simulation finished. Nothing was uploaded.",
        async onSubmit(values,{progress,signal}) {
          for (let step=0; step<=20 && !signal.aborted; step++) {
            progress(step/20,"Simulated upload");
            await new Promise(resolve=>setTimeout(resolve,150));
          }
        }
      });
      transfer.add.actions({submit:"Start simulation",buttons:[{label:"Cancel",
        onClick:()=>transfer.cancelSubmit()}]});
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
        caption:"Sample tracks", sortable:true, filter:true, pageSize:3, stack:true,
        exportName:"sample-tracks.csv",
        columns:[{key:"track",label:"Track"},{key:"artist",label:"Artist"},
          {key:"plays",label:"Plays",align:"right",
            format:v=>v==null ? "No data" : v.toLocaleString()},{key:"added",label:"Added"}]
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
          LimeDOM.add.line({labels:["Mon","Tue","Wed","Thu","Fri","Sat"],
            series:{Radio:[12,19,14,22,30,41],Library:[8,9,15,13,18,24]}},
            {title:"Sample plays"});
        }},
        {label:"Questions",content(){
          LimeDOM.add.accordion([
            {title:"When is a tab built?",content:"The first time you open it. Charts in " +
              "other tabs do no work until then.",open:true},
            {title:"Can I use the keyboard?",content:"Yes. Use the arrow keys, Home and End " +
              "to move between tabs."}
          ],{single:true});
        }},
        {label:"Loading",content(){
          const waiting=LimeDOM.add.placeholder({lines:3,label:"Loading sample"});
          setTimeout(()=>waiting.replace("Loaded. This placeholder was replaced after two " +
            "seconds."),2000);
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
              const rename=LimeDOM.add.form({onSubmit(values){ dialog.close(values.name.trim());
                return false; }});
              rename.add.input({name:"name",label:"New name",required:true,maxLength:60,
                validate:v=>v.trim() ? null : "Enter a name."});
              rename.add.actions({submit:"Rename",buttons:[{label:"Cancel",
                onClick:()=>dialog.close()}]});
            }
          }).result.then(name=>{ if (name) LimeDOM.ui.toast("Renamed to "+name+
            " in this preview.",{kind:"success"}); });
        }},
        {label:"Delete",async onClick(){
          if (!await LimeDOM.ui.confirm("Delete the sample playlist? Nothing real is removed.",
            {title:"Delete playlist",confirm:"Delete",danger:true})) return;
          LimeDOM.ui.toast("Sample playlist deleted.",{action:{label:"Undo",
            onClick:()=>LimeDOM.ui.toast("Restored.",{kind:"success"})}});
        }}
      ]});
      LimeDOM.ui.tooltip(messages.querySelector("button"),"Opens a dialog with its own form");
      LimeDOM.end();
      }
    },
    {
      id: "import-file",
      title: "Try your own file",
      words: ["import", "file", "csv", "json", "tsv", "drop", "parse", "ping"],
      opens: true,
      build: function () {
      LimeDOM.begin("Try your own file");
      LimeDOM.add.note("Choose a CSV, TSV or JSON file to draw a chart. Nothing is uploaded.");
      const form = LimeDOM.add.form();
      form.add.file({
        name:"data", label:"Data file", dragDrop:true, dropTitle:"Drop a data file here",
        accept:".csv,.tsv,.json,.txt", import:true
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
      LimeDOM.add.note("The player is at the top of the Home, Demo and Log pages and loops " +
        "one track. Press Play to join the live moment, or open it in a new tab to keep " +
        "listening while you browse.");
      LimeDOM.add.note("Try the ∞ button beside the track time: it opens a nap timer with " +
        "separate hour and minute controls.");
      LimeDOM.add.note("See player.html for the standalone player and PLAYER.md for setup " +
        "and checks.");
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
      ".ld-topic-unit{break-inside:avoid;-webkit-column-break-inside:avoid;margin:0 0 var(--gap);min-width:0}",
      ".ld-topic-group>.ld-card,.ld-topic-unit>.ld-card{display:block;width:100%;margin:0 0 var(--gap) 0}",
      ".ld-topic-group>:last-child,.ld-topic-unit>.ld-card:last-child{margin-bottom:0}",
      "@media (min-width:641px){.ld-topic-group .ld-sechead{white-space:normal;overflow-wrap:anywhere}}",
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

  var codeBox = function (source, always) {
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
    var long = String(source).split("\n").length > 15;
    if (long || always) {
      pre.hidden = long;
      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "ld-btn";
      toggle.textContent = long ? "Show code" : "Hide code";
      toggle.setAttribute("aria-expanded", long ? "false" : "true");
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

  var startDemo = function (entry) {
    var before = entry.setup ? entry.setup() : undefined;
    var run;
    try {
      run = runDemo(entry);
    } catch (error) {
      console.error("[LimeDOM] demo failed:", entry.id, error);
      LimeDOM.end();
      run = runDemo({ build: function () {
        LimeDOM.add.note("This demo could not start. See the console for details.");
      } });
    }
    run.before = before;
    return run;
  };

  var endDemo = function (dstate) {
    if (!dstate.entry.cleanup || dstate.ended) return;
    dstate.ended = true;
    try { dstate.entry.cleanup(dstate.before); }
    catch (error) { console.error("[LimeDOM] demo cleanup failed:", dstate.entry.id, error); }
  };

  var searchLink = function (title) {
    var a = document.createElement("a");
    a.href = "?q=" + encodeURIComponent(title);
    a.textContent = title;
    return a;
  };

  var demoHost = function (opts, stack, linkTo) {
    var liveDemos = [];

    var buildDemo = function (dstate) {
      if (dstate.made) return;
      while (liveDemos.length >= 3) {
        var oldest = liveDemos.shift();
        clearDemo(oldest);
        showRow(oldest);
      }
      var run = startDemo(dstate.entry);
      var made = run.made;
      dstate.before = run.before;
      dstate.ended = false;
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
      endDemo(dstate);
    };

    var showRow = function (dstate) {
      if (dstate.row) return;
      dstate.row = demoAction("Show demo", dstate.entry.title, function () {
        buildDemo(dstate);
        focusResult(dstate);
      });
      dstate.exCard.lastElementChild.appendChild(dstate.row);
    };

    var offer = function (pending) {
      pending.forEach(function (dstate) {
        if (dstate.made) return;
        if (liveDemos.length < 3 && !dstate.entry.wait) buildDemo(dstate);
        else if (!dstate.row) showRow(dstate);
      });
    };

    window.addEventListener("pagehide", function () { liveDemos.forEach(endDemo); });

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
      renderBlocks(topic.blocks, opts, topic.id);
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
        var unit = document.createElement("div");
        unit.className = "ld-topic-unit";
        unit.appendChild(exCard);
        group.appendChild(unit);
        if (entry.opens) {
          var result = document.createElement("p");
          result.className = "ld-topic-result";
          result.textContent = single ? "Result" : "Result — " + entry.title;
          result.hidden = true;
          unit.appendChild(result);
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
            links.appendChild(linkTo ? linkTo(other) : searchLink(other.title));
          });
          tail.appendChild(links);
        }
        LimeDOM.end();
        state.tail = cardOf(tail);
        group.appendChild(state.tail);
      }
      stack.appendChild(group);
      return state;
    };

    return { build: buildDemo, clear: clearDemo, offer: offer, group: buildGroup };
  };

  var finishTopicSearch = function (search, items, topics, opts) {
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
    var host = demoHost(opts, stack);
    var settleTimer = null;

    var scoreOfTopic = function (topic, words) {
      if (!words.length) return 0;
      var inHead = words.every(function (w) {
        return topic.title.indexOf(w) !== -1 || topic.demoHead.indexOf(w) !== -1 ||
          topic.logHead.indexOf(w) !== -1;
      });
      if (inHead) return 3;
      var inText = words.every(function (w) {
        return topic.logText.indexOf(w) !== -1;
      });
      if (inText) return 2;
      return words.every(function (w) { return topic.source.indexOf(w) !== -1; }) ? 1 : 0;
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
      topics.forEach(function (topic) {
        var score = scoreOfTopic(topic, words);
        var state = live[topic.id];
        var show = words.length && score > 0;
        if (!show) {
          if (state) {
            Object.keys(state.demos).forEach(function (id) {
              host.clear(state.demos[id]);
            });
            state.group.remove();
            delete live[topic.id];
            state.shown = false;
          }
          return;
        }
        shownTopics++;
        if (!state) {
          state = live[topic.id] = { topic: topic, shown: false, group: null,
            demos: {}, tail: null };
          host.group(state);
        }
        state.shown = true;
        setHidden(state.group, false);
        ranked.push({ score: score, pos: topic.pos, el: state.group });
      });
      items.forEach(function (item, index) {
        var match = words.every(function (w) { return item.text.indexOf(w) !== -1; });
        setHidden(item.el, !match);
        if (!match) return;
        shownCards++;
        var inHead = words.every(function (w) { return item.head.indexOf(w) !== -1; });
        ranked.push({ score: inHead ? 5 : 4, pos: index, el: item.el });
      });
      setHidden(emptyCard, !(words.length && !shownTopics && !shownCards));
      if (words.length) {
        ranked.sort(function (a, b) { return b.score - a.score || a.pos - b.pos; });
        var anchor = emptyCard;
        ranked.forEach(function (unit) {
          anchor.insertAdjacentElement("afterend", unit.el);
          anchor = unit.el;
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
      host.offer(pending);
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

  var buildTopics = function (entries, byId, logsByTopic, resolve) {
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
        demos: demos,
        logs: logs,
        see: (entry.see || []).map(function (id) { return byId[id]; }).filter(Boolean),
        sourceText: sourceText,
        blocks: resolve(entry.blocks).filter(function (b) {
          return !(b && b.type === "code" && entry.call && b.text === entry.call);
        }),
        source: norm(sourceText),
        title: norm(entry.title),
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

  var FUNCTION_DEMOS = Object.create(null);
  var demos = function (map) {
    Object.keys(map || {}).forEach(function (id) {
      var item = typeof map[id] === "function" ? { build: map[id] } : map[id];
      FUNCTION_DEMOS[id] = { id: id, title: id, words: [], opens: true, build: item.build,
        setup: item.setup, cleanup: item.cleanup, wait: !!item.wait };
    });
  };

  var make = function (tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };

  var dotted = function (node, text) {
    String(text).split(".").forEach(function (part, index) {
      if (index) node.append(".", document.createElement("wbr"));
      node.append(part);
    });
    return node;
  };

  var newestFirst = function (rows) {
    var numbers = function (row) { return String(row[0]).split(".").map(Number); };
    return rows.slice().sort(function (a, b) {
      var x = numbers(a), y = numbers(b);
      for (var i = 0; i < Math.max(x.length, y.length); i++) {
        if ((x[i] || 0) !== (y[i] || 0)) return (y[i] || 0) - (x[i] || 0);
      }
      return 0;
    });
  };

  var functionStyles = function () {
    if (document.getElementById("ld-fn-styles")) return;
    var style = document.createElement("style");
    style.id = "ld-fn-styles";
    var mono = "font-family:ui-monospace,Menlo,Consolas,monospace";
    var open = ".ld-stack.ld-fn-open[data-layout]";
    style.textContent = [
      ".ld-fn{font-size:14px;line-height:1.55}",
      ".ld-fn .ld-sechead{white-space:normal;overflow-wrap:anywhere}",
      ".ld-fn .ld-sechead:focus{outline:none}",
      ".ld-fn-ref>.ld-sechead{font-size:22px;" + mono + "}",
      ".ld-fn-ref p,.ld-fn-ref ul,.ld-params{margin:0;max-width:80ch}",
      ".ld-fn-ref ul{padding-left:18px}",
      ".ld-fn-ref li+li{margin-top:4px}",
      ".ld-fn-part{margin:12px 0 0;padding-top:12px;border-top:1px solid var(--border);font-size:16px;line-height:1.3}",
      ".ld-fn .ld-topic-call{max-width:none;font-size:13px}",
      ".ld-fn-caution{max-width:80ch;padding:8px 12px;border:1px solid var(--border);border-left:3px solid var(--text);border-radius:8px}",
      ".ld-params dt{margin-top:12px;overflow-wrap:anywhere}",
      ".ld-params>dt:first-child{margin-top:0}",
      ".ld-params dt code{font-size:14px;font-weight:700;" + mono + "}",
      ".ld-param-type{margin-left:8px;font-size:13px;opacity:.85;" + mono + "}",
      ".ld-param-need{margin-left:8px;font-size:13px;opacity:.85}",
      ".ld-params dd{margin:2px 0 0}",
      ".ld-params .ld-params{margin-top:10px;padding-left:14px;border-left:2px solid var(--border)}",
      ".ld-params .ld-param-hit{outline:2px solid var(--accent);outline-offset:4px;border-radius:4px}",
      ".ld-fn-shared{max-width:80ch;margin-top:8px;border:1px solid var(--border);border-radius:8px}",
      ".ld-fn-shared>summary{padding:11px 14px;cursor:pointer;font-weight:600}",
      ".ld-fn-shared>summary:focus-visible{outline:2px solid var(--text);outline-offset:2px;border-radius:8px}",
      ".ld-fn-shared>div{display:grid;gap:10px;padding:2px 14px 14px}",
      ".ld-fn-groups{padding:12px}",
      ".ld-fn-groups>div{display:flex;flex-wrap:wrap;gap:6px;font-size:13px;line-height:1.3}",
      ".ld-fn-top,.ld-fn-left{display:contents}",
      ".ld-fn-groups{grid-column:1/-1;column-span:all;-webkit-column-span:all}",
      ".ld-stack[data-layout=columns]>.ld-fn-top .ld-card{break-inside:avoid;-webkit-column-break-inside:avoid;margin:0 0 var(--gap)}",
      open + "{display:flow-root;column-count:auto;--ld-fn-one:calc((100% - var(--gap)*(var(--cols) - 1))/var(--cols))}",
      open + "[data-cols]{column-width:auto;column-count:auto;width:auto;margin-left:0;margin-right:0}",
      ".ld-topic-group.ld-topic-primary{display:contents}",
      open + ">.ld-card," + open + ">.ld-fn-top .ld-card," + open + ">.ld-topic-primary>*{margin:0 0 var(--gap)}",
      "@media (min-width:641px){" +
        open + " .ld-fn-left," + open + ">.ld-topic-primary>:first-child{display:block;float:left;clear:left;width:var(--ld-fn-one)}" +
        open + ">:not(.ld-fn-top,.ld-topic-primary)," + open + ">.ld-topic-primary>:not(:first-child){width:var(--ld-fn-one);margin-left:calc(var(--ld-fn-one) + var(--gap))}}",
      "@media (min-width:981px){" +
        open + ">.ld-topic-primary>:first-child{clear:none;margin-left:var(--gap)}" +
        open + ">:not(.ld-fn-top,.ld-topic-primary)," + open + ">.ld-topic-primary>:not(:first-child){margin-left:calc(2*(var(--ld-fn-one) + var(--gap)))}}",
      ".ld-fn-groups a{padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--card2);color:var(--text);text-decoration:none}",
      ".ld-fn-groups a:hover{text-decoration:underline}",
      ".ld-fn-groups a:focus-visible{outline:2px solid var(--text);outline-offset:2px}",
      ".ld-stack>.ld-card[id^=group-]{scroll-margin-top:80px}",
      ".ld-fn-list{list-style:none;margin:0;padding:0;display:grid;gap:10px;font-size:13px;line-height:1.4}",
      ".ld-fn-list .ld-link{overflow-wrap:anywhere}",
      ".ld-fn-list .ld-fn-name{font-weight:600;" + mono + "}",
      ".ld-fn-list span{display:block}",
      ".ld-fn-why{opacity:.85}",
      ".ld-fn a.ld-link{display:inline;padding:0}",
      ".ld-fn-demo .ld-topic-result{margin:4px 0 0}",
      ".ld-fn-demo .ld-secbody>.ld-card{padding:12px 14px;border:1px solid var(--border)}"
    ].join("\n");
    document.head.appendChild(style);
  };

  var docsPages = function (data, opts, resolveBlocks) {
    topicStyles();
    functionStyles();
    var functions = Array.isArray(data.functions) ? data.functions : [];
    var sets = data.sharedParams && typeof data.sharedParams === "object" ? data.sharedParams : {};
    var search = beginSearch();
    var field = search.field;
    var stack = search.searchCard.parentElement;
    var top = make("div", "ld-fn-top");
    var groupNav = make("nav", "ld-card ld-fn-groups");
    search.searchCard.before(top);
    var left = make("div", "ld-fn-left");
    top.append(groupNav, left);
    left.append(search.searchCard);
    var baseTitle = document.title;
    var slug = function (id) {
      return norm(id).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    };

    var byId = Object.create(null);
    var guides = data.docs.map(function (entry) {
      var blocks = resolveBlocks(entry.blocks);
      var guide = { guide: true, id: entry.id, title: entry.title, entry: entry, blocks: blocks,
        purpose: entry.summary || "" };
      var head = entry.title + " " + (entry.tags || []).join(" ");
      guide.head = norm(head);
      guide.text = norm(head + " " + guide.purpose + " " + blockText(blocks, opts, entry.id));
      byId[entry.id] = guide;
      return guide;
    });
    var flat = function (params, path, set) {
      var list = [];
      (params || []).forEach(function (p) {
        var name = path + p.name;
        list.push({ name: name, last: p.name, text: p.text || "", set: set });
        list = list.concat(flat(p.params, p.name === "options" && !path ? "" : name + ".", set));
      });
      return list;
    };
    var pages = functions.map(function (rec) {
      var entry = rec.demo ? DEMOS_BY_ID[rec.demo] : FUNCTION_DEMOS[rec.id];
      var own = flat(rec.params, "");
      var shared = [];
      (rec.shared || []).forEach(function (id) {
        if (sets[id]) shared = shared.concat(flat(sets[id].params, "", sets[id].title));
      });
      var names = function (list) { return list.map(function (p) { return p.name; }).join(" "); };
      var texts = function (list) { return list.map(function (p) { return p.text; }).join(" "); };
      var name = norm(rec.id);
      var tiers = [name];
      [rec.purpose + " " + rec.group, names(own), names(shared),
        [].concat(rec.signature || [], rec.description || [], rec.cautions || [], rec.notes || [],
          rec.returns || "", rec.errors || [], (rec.changelog || []).map(function (c) { return c.join(" "); }),
          texts(own), texts(shared)).join(" "),
        entry ? entry.title + " " + entry.words.join(" ") + " " + sourceOf(entry.build) : ""
      ].forEach(function (text) { tiers.push(tiers[tiers.length - 1] + " " + norm(text)); });
      var page = { id: rec.id, title: rec.id, purpose: rec.purpose, rec: rec, demo: entry || null,
        name: name, last: name.split(".").pop(), params: own.concat(shared), own: own, tiers: tiers };
      byId[rec.id] = page;
      return page;
    });
    var topicsById = {};
    buildTopics(data.docs, byId, logsByTopicOf(data, byId), resolveBlocks)
      .forEach(function (topic) { topicsById[topic.id] = topic; });

    var addressOf = function (page) {
      return location.pathname + (page.guide ? "#" + page.id : "?f=" + encodeURIComponent(page.id));
    };
    var linkTo = function (page, cls) {
      var a = make("a", cls || "ld-link");
      dotted(a, page.title);
      a.href = addressOf(page);
      a.setAttribute("data-page", page.id);
      follow(a);
      return a;
    };
    var follow = function (a) {
      a.addEventListener("click", function (event) {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
            event.shiftKey || event.altKey) return;
        try { history.pushState(null, "", a.href); } catch (error) { return; }
        event.preventDefault();
        show(true);
      });
    };
    var pageAt = function () {
      var query = new URLSearchParams(location.search);
      var q = (query.get("q") || "").trim();
      if (q) return { key: "q:" + q, words: q };
      var f = query.get("f");
      if (f) return { key: "f:" + f, page: byId[f] && !byId[f].guide ? byId[f] : null, missing: f };
      var hash = "";
      try { hash = decodeURIComponent(location.hash.slice(1)); } catch (error) {}
      var moved = data.moved && typeof data.moved === "object" ? data.moved[hash] : "";
      if (moved && byId[moved]) return { key: "f:" + moved, page: byId[moved] };
      if (byId[hash] && byId[hash].guide) return { key: "g:" + hash, page: byId[hash] };
      return { key: "", group: hash.indexOf("group-") === 0 };
    };

    var host = demoHost(opts, stack, linkTo);
    var listCard = function (title, list, why) {
      var body = LimeDOM.begin(title);
      var ul = make("ul", "ld-fn-list");
      list.forEach(function (page) {
        var li = make("li");
        li.append(linkTo(page, "ld-link" + (page.guide ? "" : " ld-fn-name")));
        if (page.purpose) li.append(make("span", "", page.purpose));
        var reason = why && why(page);
        if (reason) li.append(make("span", "ld-fn-why", reason));
        ul.append(li);
      });
      body.append(ul);
      LimeDOM.end();
      return cardOf(body);
    };

    var paramList = function (params, words) {
      var dl = make("dl", "ld-params");
      (params || []).forEach(function (p) {
        var dt = make("dt");
        dt.append(make("code", "", p.name));
        if (p.type) dt.append(" ", make("span", "ld-param-type", p.type));
        dt.append(" ", make("span", "ld-param-need", p.required ? "required"
          : p.default ? "optional, default " + p.default : "optional"));
        var hit = (words || []).some(function (w) { return w.length > 2 && norm(p.name).indexOf(w) !== -1; });
        if (hit) dt.className = "ld-param-hit";
        var dd = make("dd", "", p.text);
        if (p.params && p.params.length) dd.append(paramList(p.params, words));
        dl.append(dt, dd);
      });
      return dl;
    };

    var functionGroup = function (page, words) {
      var rec = page.rec;
      var group = make("div", "ld-topic-group ld-topic-primary ld-fn");
      var body = LimeDOM.begin(rec.id);
      var card = cardOf(body);
      var id = slug(rec.id);
      card.classList.add("ld-fn-ref");
      if (safeId(id)) card.id = id;
      var title = card.querySelector(".ld-sechead");
      title.textContent = "";
      dotted(title, rec.id);
      var part = function (text) { body.append(make("h3", "ld-fn-part", text)); };
      var lines = function (list) {
        if (list.length === 1) { body.append(make("p", "", list[0])); return; }
        var ul = make("ul");
        list.forEach(function (text) { ul.append(make("li", "", text)); });
        body.append(ul);
      };
      body.append(make("p", "", rec.id + " \u2014 " + rec.purpose));

      part("Description");
      var call = make("p", "ld-topic-call");
      [].concat(rec.signature || []).forEach(function (line, index) {
        if (index) call.append("\n");
        var at = line.search(/[(:]/);
        call.append(make("strong", "", at < 0 ? line : line.slice(0, at)), at < 0 ? "" : line.slice(at));
      });
      body.append(call);
      if (rec.access) {
        body.append(make("p", "", "Property, " + rec.access + (rec.default ? ". Default: " + rec.default : "") + "."));
      }
      (rec.description || []).forEach(function (text) { body.append(make("p", "", text)); });
      [["Caution", rec.cautions], ["Note", rec.notes]].forEach(function (kind) {
        (kind[1] || []).forEach(function (text) {
          var p = make("p", kind[0] === "Caution" ? "ld-fn-caution" : "");
          p.append(make("strong", "", kind[0] + ": "), text);
          body.append(p);
        });
      });

      var shared = (rec.shared || []).map(function (key) { return sets[key]; }).filter(Boolean);
      if ((rec.params && rec.params.length) || shared.length) {
        part("Parameters");
        if (rec.params && rec.params.length) body.append(paramList(rec.params, words));
        shared.forEach(function (set) {
          var box = make("details", "ld-fn-shared");
          var inside = make("div");
          box.append(make("summary", "", set.title), inside);
          if (set.text) inside.append(make("p", "", set.text));
          inside.append(paramList(set.params, words));
          box.open = !!inside.querySelector(".ld-param-hit");
          body.append(box);
        });
      }
      if (rec.returns) { part("Return values"); lines([].concat(rec.returns)); }
      if (rec.errors && rec.errors.length) { part("Errors"); lines(rec.errors); }
      if (rec.changelog && rec.changelog.length) {
        part("Changelog");
        LimeDOM.add.table(newestFirst(rec.changelog).map(function (row) {
          return { "Version": row[0], "What changed": row[1] };
        }));
      }
      var see = (rec.see || []).map(function (key) { return byId[key]; }).filter(Boolean);
      if (see.length) {
        part("See also");
        var ul = make("ul");
        see.forEach(function (other) {
          var li = make("li");
          li.append(linkTo(other), other.purpose ? " \u2014 " + other.purpose : "");
          ul.append(li);
        });
        body.append(ul);
      }
      LimeDOM.end();
      group.append(card);

      var pending = [];
      if (page.demo) {
        var demoBody = LimeDOM.begin("Demo");
        var demoBox = cardOf(demoBody);
        demoBox.classList.add("ld-fn-demo");
        if (safeId(id + "-demo")) demoBox.id = id + "-demo";
        demoBody.append(codeBox(sourceOf(page.demo.build), true));
        if (page.demo.opens) {
          var result = make("p", "ld-topic-result", "Result");
          result.hidden = true;
          demoBody.append(result);
          pending.push({ entry: page.demo, exCard: demoBox, result: result, made: null, row: null });
        } else {
          demoBody.append(make("p", "", "This example takes over the page, so it runs in Demo."),
            demoAction("Open in Demo", page.demo.title,
              pickServer("demo.html", "/demo", opts) + "#" + page.demo.id));
        }
        LimeDOM.end();
        group.append(demoBox);
      }
      stack.append(group);
      return { el: group, pending: pending };
    };

    var guideGroup = function (guide) {
      var topic = topicsById[guide.id];
      var state = { topic: topic, group: null };
      if (topic) host.group(state);
      else {
        state.group = make("div", "ld-topic-group");
        state.group.append(renderCard(guide.title, guide.blocks, opts));
        stack.append(state.group);
      }
      state.group.classList.add("ld-topic-primary");
      if (safeId(guide.id)) state.group.firstElementChild.id = guide.id;
      return { el: state.group, pending: Object.keys(state.demos || {}).map(function (id) {
        return state.demos[id];
      }) };
    };

    var hasAll = function (text, words) {
      return words.every(function (w) { return text.indexOf(w) !== -1; });
    };
    var guideScore = function (guide, words) {
      var topic = topicsById[guide.id];
      var add = function (key) { return topic ? " " + topic[key] : ""; };
      if (hasAll(guide.head + add("demoHead") + add("logHead"), words)) return 3;
      if (hasAll(guide.text + add("demoHead") + add("logHead") + add("logText"), words)) return 2;
      return topic && hasAll(topic.source, words) ? 1 : 0;
    };
    var find = function (text) {
      var query = norm(text).trim().replace(/\(\)?$/, "");
      var words = query.split(/\s+/).filter(Boolean);
      var found = pages.map(function (page, pos) {
        var score = page.name === query ? 100 : page.last === query ? 90 : 0;
        for (var i = 0; !score && i < page.tiers.length; i++) {
          if (hasAll(page.tiers[i], words)) score = 80 - i;
        }
        return { page: page, score: score, pos: pos };
      }).filter(function (hit) { return hit.score; })
        .sort(function (a, b) { return b.score - a.score || a.pos - b.pos; });
      var foundGuides = guides.map(function (guide, pos) {
        return { page: guide, score: guideScore(guide, words), pos: pos };
      }).filter(function (hit) { return hit.score; })
        .sort(function (a, b) { return b.score - a.score || a.pos - b.pos; });
      var only = function (list) { return list.length === 1 ? list[0] : null; };
      var pick = function (test) { return only(found.map(function (h) { return h.page; }).filter(test)); };
      var full = pick(function (p) { return p.name === query; }) ||
        pick(function (p) { return p.last === query; }) ||
        only(guides.filter(function (g) { return norm(g.title) === query || g.id === query; })) ||
        pick(function (p) { return p.own.some(function (o) { return norm(o.last) === query; }); });
      if (!full && found.length + foundGuides.length === 1) full = (found[0] || foundGuides[0]).page;
      var pageOf = function (hit) { return hit.page; };
      return { words: words, full: full, functions: found.map(pageOf), guides: foundGuides.map(pageOf) };
    };
    var reasonFor = function (words) {
      return function (page) {
        if (page.guide || hasAll(page.tiers[1], words)) return "";
        var param = null;
        page.params.some(function (p) {
          return words.some(function (w) { return norm(p.name).indexOf(w) !== -1; }) && (param = p);
        });
        if (param) return (param.set || "Parameter") + ": " + param.name + ". " + param.text;
        return hasAll(page.tiers[4], words) ? "Mentioned in its text." : "Used in its demo.";
      };
    };

    var indexCards = null;
    var keep = Array.prototype.slice.call(stack.children);
    var home = make("a", "ld-link", "All functions and guides");
    home.href = location.pathname;
    follow(home);
    search.searchCard.append(home);
    var current = null;
    var opened = null;
    var settleTimer = null;
    var pending = [];

    var clearView = function () {
      clearTimeout(settleTimer);
      pending.forEach(host.clear);
      pending = [];
      stack.classList.remove("ld-fn-open");
      Array.prototype.slice.call(stack.children).concat(Array.prototype.slice.call(left.children, 1)).forEach(function (el) {
        if (keep.indexOf(el) === -1) LimeDOM.ui.dispose(el);
      });
    };
    var place = function (made) {
      pending = pending.concat(made.pending);
      stack.classList.add("ld-fn-open");
      return made.el.firstElementChild;
    };
    var plural = function (n, one, many) { return n + " " + (n === 1 ? one : many || one + "s"); };
    var counted = function (list) {
      var properties = list.filter(function (page) { return page.rec.access; }).length;
      return plural(list.length - properties, "function") + ", " + plural(properties, "property", "properties");
    };

    var groups = [];
    pages.forEach(function (page) {
      var name = page.rec.group;
      var group = groups.filter(function (g) { return g.name === name; })[0];
      if (!group) groups.push(group = { name: name, pages: [] });
      group.pages.push(page);
    });
    groups.push({ name: "Guides", pages: guides });
    groupNav.setAttribute("aria-label", "Function groups");
    var groupRow = make("div");
    groupNav.append(groupRow);
    groups.forEach(function (group) {
      group.id = "group-" + slug(group.name);
      var a = make("a", "", group.name);
      a.href = location.pathname + "#" + group.id;
      groupRow.append(a);
      a.addEventListener("click", function (event) {
        if (!field.value.trim() || event.button || event.metaKey || event.ctrlKey ||
            event.shiftKey || event.altKey) return;
        try { history.pushState(null, "", a.href); } catch (error) { return; }
        event.preventDefault();
        show(true);
        var title = group.card.querySelector(".ld-sechead");
        title.tabIndex = -1;
        title.focus({ preventScroll: true });
        group.card.scrollIntoView();
      });
    });

    var showIndex = function (visible) {
      if (visible && !indexCards) {
        indexCards = groups.map(function (group) {
          group.card = listCard(group.name, group.pages);
          group.card.id = group.id;
          return group.card;
        });
        keep = keep.concat(indexCards);
      }
      (indexCards || []).forEach(function (card) { setHidden(card, !visible); });
    };
    var showGroups = function (at, typed) {
      if (!at.page && at.words && typed) return;
      setHidden(groupNav, !!at.page);
    };

    var showSearch = function (text) {
      var result = find(text);
      var rest = function (page) { return page !== result.full; };
      var more = result.functions.filter(rest);
      var moreGuides = result.guides.filter(rest);
      var entries = (Array.isArray(data.log) ? data.log : []).filter(function (entry) {
        return hasAll(norm(entry.version + " " + (entry.label || "")), result.words);
      });
      entries.forEach(function (entry) {
        var card = renderCard(logTitle(entry), noteBlocks(entry.notes), opts);
        if (result.full) left.append(card);
      });
      if (result.full) {
        place(result.full.guide ? guideGroup(result.full) : functionGroup(result.full, result.words));
      }
      if (more.length) listCard(result.full ? "More functions" : "Functions", more, reasonFor(result.words));
      if (moreGuides.length) listCard("Guides", moreGuides);
      if (!result.full && !more.length && !moreGuides.length && !entries.length) {
        LimeDOM.begin("No results");
        LimeDOM.add.note("Nothing matches the search. Clear the field to see everything again.");
        LimeDOM.end();
      }
      search.status.textContent = (result.full ? result.full.title + " is shown in full. Also found: " : "Found: ") +
        counted(more) + ", " + plural(moreGuides.length, "guide") + ", " +
        plural(entries.length, "log entry", "log entries") + ".";
    };

    var show = function (moved, typed) {
      var at = pageAt();
      if (at.key === current) return;
      var shown = null;
      current = at.key;
      clearView();
      if (!typed) {
        field.value = at.words || "";
        stack.style.minHeight = "";
      }
      showIndex(!at.words && !at.page);
      showGroups(at, typed);
      setHidden(home, !at.words && !at.page);
      if (at.words) showSearch(at.words);
      else if (at.page) {
        opened = at.page.id;
        shown = place(at.page.guide ? guideGroup(at.page) : functionGroup(at.page));
        search.status.textContent = "";
      } else {
        search.status.textContent = (at.missing ? "There is no function named " + at.missing + ". " : "") +
          counted(pages) + " and " + plural(guides.length, "guide") + ".";
      }
      document.title = at.page ? at.page.title + " \u00b7 " + baseTitle : baseTitle;
      if (typed) settleTimer = setTimeout(function () { host.offer(pending); }, 300);
      else if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { host.offer(pending); }, { once: true });
      } else host.offer(pending);
      if (moved && shown) {
        var title = shown.querySelector(".ld-sechead");
        title.tabIndex = -1;
        title.focus({ preventScroll: true });
        window.scrollTo(0, 0);
        if (shown.getBoundingClientRect().top > window.innerHeight / 2) {
          shown.style.scrollMarginTop = "80px";
          shown.scrollIntoView();
        }
      } else if (moved) {
        window.scrollTo(0, 0);
      } else if (!at.words && !at.page && opened) {
        var link = stack.querySelector('[data-page="' + CSS.escape(opened) + '"]');
        if (link && document.activeElement === document.body) link.focus({ preventScroll: true });
      }
    };

    var typeSearch = function () {
      var text = field.value.trim();
      var url = location.pathname + (text ? "?q=" + encodeURIComponent(text) : "");
      try {
        if (pageAt().page) history.pushState(null, "", url);
        else history.replaceState(null, "", url);
      } catch (error) {
        return showTyped(text);
      }
      show(false, true);
    };
    var showTyped = function (text) {
      current = null;
      clearView();
      showIndex(!text);
      showGroups({ words: text }, true);
      setHidden(home, !text);
      if (text) showSearch(text);
      else search.status.textContent = counted(pages) + " and " + plural(guides.length, "guide") + ".";
      settleTimer = setTimeout(function () { host.offer(pending); }, 300);
    };
    stack.style.alignContent = "start";
    var typed = function () {
      var before = field.getBoundingClientRect().top;
      stack.style.minHeight = Math.ceil(window.scrollY + window.innerHeight -
        document.documentElement.scrollHeight + stack.offsetHeight + (window.scrollY ? 1 : 0)) + "px";
      typeSearch();
      if (!field.value.trim()) stack.style.minHeight = "";
      var moved = field.getBoundingClientRect().top - before;
      if (moved) window.scrollBy({ top: moved, behavior: "instant" });
    };
    field.addEventListener("input", typed);
    field.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && field.value) { field.value = ""; typed(); }
    });
    window.addEventListener("popstate", function () {
      var at = pageAt();
      if (location.hash && !at.key && !at.group && current) return;
      show(false);
    });
    show(false);
    window.addEventListener("load", function () {
      var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (!target || !stack.contains(target)) return;
      if (target.getBoundingClientRect().top <= search.searchCard.getBoundingClientRect().top) {
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      target.style.scrollMarginTop = "80px";
      target.scrollIntoView();
    });
  };

  var docs = function (data, opts) {
    var entries = data && Array.isArray(data.docs) ? data.docs : null;
    if (!entries) { unavailable(); return; }
    docsPages(data, opts, resolveShared(data));
  };

  var log = function (data, opts) {
    var entries = data && Array.isArray(data.log) ? data.log : null;
    if (!entries) { unavailable(); return; }
    topicStyles();
    var search = beginSearch();
    var items = entries.map(function (entry) {
      var el = renderCard(logTitle(entry), noteBlocks(entry.notes), opts);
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
    var topics = buildTopics(data && data.docs, byId,
      logsByTopicOf(data, byId), resolveShared(data));
    if (topics.length) finishTopicSearch(search, items, topics, opts);
    else finishSearch(search, items);
  };

  var homeNews = function (data, opts) {
    var home = data && data.home && typeof data.home === "object" ? data.home : null;
    if (!home || !Array.isArray(home.cards)) { unavailable(); return; }
    topicStyles();
    var latest = Array.isArray(data.log) ? data.log[0] : null;
    var placed = false;
    var news = function () {
      if (!latest || placed) return;
      placed = true;
      renderCard("Latest update", [{ type: "note", text: logTitle(latest) }]
        .concat(noteBlocks(latest.notes))
        .concat({ type: "link", label: "See all updates", url: "log.html", server: "/log" }), opts);
    };
    (home.cards || []).forEach(function (card) {
      renderCard(card.title, card.blocks, opts);
      if (/^key features$/i.test(String(card.title || "").trim())) news();
    });
    news();
    (home.links || []).forEach(function (link) {
      LimeDOM.add.webpage(link && link.url || link, link);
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

  return { docs: docs, demos: demos, log: log, homeNews: homeNews, demo: demo };
})();
