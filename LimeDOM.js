;(() => {
  const v = "0.6.4.1";
  try { window.LimeDOMVersion = v; } catch {}
  try { document.documentElement.setAttribute("data-limedom", v); } catch {}
})();

(() => {
  const q = (sel, root=document) => root.querySelector(sel);
  const h = (tag, props={}, ...kids) => {
    const n=document.createElement(tag);
    for (const [k,v] of Object.entries(props)) {
      if (k==='class') n.className=v;
      else if (k==='style' && v && typeof v==='object') Object.assign(n.style,v);
      else if (k.startsWith('on') && typeof v==='function') n.addEventListener(k.slice(2).toLowerCase(),v);
      else if (k==='text') n.textContent=v;
      else n.setAttribute(k,v);
    }
    for (const c of kids.flat()) if (c!=null && c!==false) n.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    return n;
  };
  const isHex = s => typeof s==='string' && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s.trim());
  const copy = v => navigator.clipboard.writeText(String(v));
const toHttpUrl = (u) => {
  try {
    if (!u) return null;
    const s = String(u).trim();
    if (/^\/\//.test(s)) return new URL('https:' + s);

    if (/^https?:\/\//i.test(s)) return new URL(s);

	if (/^(mailto|tel|ftp):/i.test(s)) return new URL(s);

    if (/^(\/|\.\.?\/)/.test(s)) return null;

    const looksFileLike = /\.(html?|php|jsx?|tsx?|css|json|csv|tsv|txt|md|png|jpe?g|webp|gif|svgz?|avif|pdf|ico)$/i.test(s)
                       || /\/$/.test(s);
    if (looksFileLike) return null;

const domainWithOptPath = /^([a-z0-9-]+(\.[a-z0-9-]+)+)(?::\d+)?(\/[^\s]*)?$/i;
if (domainWithOptPath.test(s)) {
  const hostPart = s.split('/')[0];
  const tld = hostPart.split('.').pop() || '';
  if (/^[a-z]{2,24}$/.test(tld)) return new URL('https://' + s);
}

    return null;
  } catch {
    return null;
  }
};

  const isSafeLocal = s => {
    try {
      const base = new URL(document.baseURI), to = new URL(s, base);
      return ['http:','https:',location.protocol].includes(to.protocol) && to.origin === base.origin && to.host === base.host;
    }
    catch { return false; }
  };
  const safeHref = address => {
    const s = String(address ?? '').trim();
    if (!/[^\s\p{Cc}\p{Cf}]/u.test(s)) return null;
    return toHttpUrl(s)?.href ?? (s && isSafeLocal(s) ? s : null);
  };
  const favicon = host => `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`;
  const noIcon = new Set();
  const iconFailed = host => { noIcon.add(host); if (noIcon.size > 200) noIcon.delete(noIcon.values().next().value); };
  addEventListener('online', () => noIcon.clear());
  const thumb = host => noIcon.has(host) ? '' : h('img', {class:'ld-thumb', src:favicon(host), alt:'', onerror(){ iconFailed(host); this.remove(); }});
  const stripWWW = host => String(host||'').replace(/^www\./i,'');
  const fileAlt = (src) => (String(src||'').split(/[?#]/)[0].split('/').pop()||'').replace(/\.[^.]+$/,'')||'image';

  const fetchMeta = async url => {
    const r = await fetch(`https://api.microlink.io?url=${encodeURIComponent(url)}&meta=true&screenshot=false`, {mode:'cors'});
    if (!r.ok) throw new Error('meta fetch failed');
    const d = (await r.json()).data || {};
    return {
      title: d.title || '',
      description: d.description || '',
      image: (d.logo && (d.logo.url||d.logo)) || ''
    };
  };

  const parseDelimited = (text, delim=',') => {
    const rows=[]; let row=[], field='', inQ=false;
    for (let i=0;i<text.length;i++){
      const ch=text[i], next=text[i+1];
      if (ch === '"'){ if (inQ && next === '"'){ field+='"'; i++; } else inQ=!inQ; }
      else if (ch === delim && !inQ){ row.push(field); field=''; }
      else if ((ch === '\n' || ch === '\r') && !inQ){
        if (field.length || row.length){ row.push(field); rows.push(row); row=[]; field=''; }
        if (ch === '\r' && next === '\n') i++;
      } else field += ch;
    }
    if (field.length || row.length){ row.push(field); rows.push(row); }
    return rows;
  };
  const looksLikeHeader = (arr=[]) =>
    arr.length && arr.every(x => typeof x === 'string'
      && /^[\w .\-\(\)#]+$/i.test(x) && !Number.isFinite(Number(x)));

  const root  = h('div',{class:'ld-wrap'});
  const header= h('div',{class:'ld-header'}, h('h1',{text:''}), h('p',{text:''}));
  let stack = h('div',{class:'ld-stack','data-layout':'columns'});
  root.append(header,stack);
  const placeRoot = () => {
    const main = document.getElementById('main') || document.body;
    let next = root.nextElementSibling;
    while (next?.matches('script,style,link,template,noscript,dialog,.ld-toasts')) next = next.nextElementSibling;
    if (main && (next || root.parentElement !== main)) main.appendChild(root);
  };
  document.addEventListener('DOMContentLoaded', placeRoot);

  const h1=q('h1',header), p=q('p',header);
  const setFavicon=href=>{
    if(!href) return;
    const types={svg:'image/svg+xml',png:'image/png',ico:'image/x-icon'};
    const ext=(href.split('.').pop()||'').toLowerCase();
    const type=types[ext]||'';
    let link=q('link[rel="icon"]',document.head)||q('link[rel*="icon"]',document.head);
    if(!link){link=document.createElement('link');link.rel='icon';document.head.appendChild(link);}
    link.href=href; if(type) link.type=type;
  };

  const ENGLISH = {
    'ld.accordion.section':'Section {number}',
    'ld.action.add':'Add another', 'ld.action.clear':'Clear', 'ld.action.duplicate':'Duplicate', 'ld.action.hide':'Hide',
    'ld.action.moveDown':'Move down', 'ld.action.moveUp':'Move up', 'ld.action.named':'{action} {name}', 'ld.action.remove':'Remove', 'ld.action.show':'Show',
    'ld.chart.bar':'Bar chart', 'ld.chart.line':'Line chart', 'ld.chart.noValue':'no value', 'ld.chart.pie':'Pie chart', 'ld.chart.points':'{count} points in total',
    'ld.chartfile.empty':'Empty file', 'ld.chartfile.failed':'chartfile: {reason}', 'ld.chartfile.item':'item {number}', 'ld.chartfile.noRows':'No data rows',
    'ld.chartfile.number':'Expected a number at {place}', 'ld.chartfile.row':'row {number}', 'ld.chartfile.shape':'Expected a nonempty JSON array or object',
    'ld.check.available':'Please select an available option.', 'ld.check.field':'Please check this field.', 'ld.check.fileSize':'A file is too large.',
    'ld.check.fileType':'Unsupported file type.', 'ld.check.files':'Too many files.', 'ld.check.match':'Values do not match.', 'ld.check.max':'Select at most {count}.',
    'ld.check.min':'Select at least {count}.', 'ld.check.option':'Please select an option.', 'ld.check.selection':'Invalid selection.',
    'ld.check.totalSize':'Combined file size is too large.', 'ld.check.value':'Invalid value.',
    'ld.combobox.choose':'Choose an option from the list.', 'ld.combobox.count':{one:'{count} option', other:'{count} options'},
    'ld.combobox.failed':'Could not load options. Tap the field or press the down arrow to try again.', 'ld.combobox.least':'Type at least {count} characters.',
    'ld.combobox.name':'Options', 'ld.combobox.none':'No matching options', 'ld.combobox.searching':'Searching…', 'ld.combobox.type':'Type to search.',
    'ld.confirm.cancel':'Cancel', 'ld.confirm.ok':'Confirm', 'ld.confirm.title':'Please confirm',
    'ld.copy.done':'Copied!',
    'ld.countdown.days':'days', 'ld.countdown.done':'Done', 'ld.countdown.hours':'hours', 'ld.countdown.invalid':'Invalid countdown target',
    'ld.countdown.minutes':'mins', 'ld.countdown.seconds':'secs',
    'ld.dialog.name':'Dialog',
    'ld.fetch.cancelled':'The request was cancelled.', 'ld.fetch.offline':'Could not reach the server.', 'ld.fetch.status':'The server answered {status}.',
    'ld.fetch.timeout':'The server took too long to answer.', 'ld.fetch.unreadable':'The server sent an unreadable response.',
    'ld.file.browse':'Click or press Enter to browse', 'ld.file.count':'{count} files selected', 'ld.file.drop':'Drop a file here', 'ld.file.dropMany':'Drop files here', 'ld.file.none':'No files selected',
    'ld.filepicker.chart':'Chart', 'ld.filepicker.failed':'Could not load file. See console for details.', 'ld.filepicker.hint':'JSON/CSV/TSV → chart · Ping-Check .txt → ping averages',
    'ld.filepicker.ping':'Ping averages', 'ld.filepicker.title':'Drop a file or click to browse',
    'ld.form.button':'Button', 'ld.form.checking':'Checking…', 'ld.form.failed':'Could not submit form.', 'ld.form.field':'Field', 'ld.form.filter':'Filter options',
    'ld.form.filterNamed':'Filter {name}', 'ld.form.invalid':'Please fix the highlighted fields.', 'ld.form.notChecked':'Could not check these values. Try again.',
    'ld.form.remaining':'{count} remaining', 'ld.form.reset':'Reset', 'ld.form.review':'Fields to review', 'ld.form.saved':'Saved.', 'ld.form.showPassword':'Show password',
    'ld.form.submit':'Submit', 'ld.form.submitting':'Submitting…', 'ld.form.uploading':'Uploading', 'ld.form.validationFailed':'Validation failed.',
    'ld.image.close':'Close image', 'ld.image.open':'Open image {number} of {total}, {name}', 'ld.image.viewer':'Image viewer',
    'ld.link.open':'Open {name}', 'ld.link.openTab':'Open {name} (opens in new tab)',
    'ld.load.away':'The answer came while the region was off the page.', 'ld.load.earlier':'Showing earlier data.', 'ld.load.empty':'Nothing to show yet.',
    'ld.load.failed':'Could not load this.', 'ld.load.failedNamed':'Could not load {name}.', 'ld.load.loaded':'Loaded', 'ld.load.loadedNamed':'Loaded {name}',
    'ld.load.loading':'Loading', 'ld.load.loadingNamed':'Loading {name}', 'ld.load.refresh':'Could not refresh.', 'ld.load.refreshNamed':'Could not refresh {name}.', 'ld.load.retry':'Retry',
    'ld.pinglog.empty':'empty log', 'ld.pinglog.failed':'pinglog: {reason}', 'ld.pinglog.none':'no host:value pairs found', 'ld.pinglog.title':'Ping Averages',
    'ld.progress.name':'Progress',
    'ld.router.broken':'This page could not be shown', 'ld.router.brokenText':'Something went wrong. Please try another page.',
    'ld.router.missing':'Page not found', 'ld.router.missingText':'There is nothing at this address.',
    'ld.table.column':'Col {number}', 'ld.table.empty':'No rows yet.', 'ld.table.export':'Export CSV', 'ld.table.filter':'Filter rows', 'ld.table.filtered':'{rows} (filtered from {total})',
    'ld.table.filterNamed':'Filter {name}', 'ld.table.key':'Key', 'ld.table.name':'Data table', 'ld.table.next':'Next', 'ld.table.noMatches':'No matching rows.', 'ld.table.page':'Page {number} of {total}',
    'ld.table.previous':'Previous', 'ld.table.range':'Rows {from} to {to} of {count}', 'ld.table.rows':{one:'{count} row', other:'{count} rows'}, 'ld.table.value':'Value',
    'ld.tabs.name':'Sections', 'ld.tabs.tab':'Tab {number}',
    'ld.tags.add':'Add tag', 'ld.tags.name':'New tag', 'ld.tags.type':'Type a tag and press Enter',
    'ld.theme.toggle':'Toggle theme',
    'ld.toast.area':'Notifications', 'ld.toast.dismiss':'Dismiss notification',
    'ld.upload.cancelled':'The upload was cancelled.', 'ld.upload.offline':'The upload could not reach the server.', 'ld.upload.timeout':'The upload timed out.',
    'ld.valid.badInput':null, 'ld.valid.email':null, 'ld.valid.patternMismatch':null, 'ld.valid.rangeOverflow':null, 'ld.valid.rangeUnderflow':null,
    'ld.valid.stepMismatch':null, 'ld.valid.tooLong':null, 'ld.valid.tooShort':null, 'ld.valid.url':null, 'ld.valid.valueMissing':null
  };
  Object.values(ENGLISH).forEach(Object.freeze);
  Object.freeze(ENGLISH);
  const FORMS = ['zero', 'one', 'two', 'few', 'many', 'other'];
  const readMessages = given => {
    if (!given || typeof given !== 'object' || Array.isArray(given)) throw new TypeError('Provide an object with messages.');
    const all = new Map(), unknown = [];
    for (const [key, message] of Object.entries(given)) {
      if (key.startsWith('ld.') && !Object.hasOwn(ENGLISH, key)) unknown.push(key);
      if (message == null || message === '') continue;
      if (typeof message === 'string') { all.set(key, message); continue; }
      const forms = typeof message === 'object' && !Array.isArray(message) ? Object.entries(message) : [];
      if (!Object.hasOwn(message, 'other') || !forms.every(([form, text]) => FORMS.includes(form) && typeof text === 'string'))
        throw new TypeError('The message '+key+' needs to be text, or plural forms with at least other.');
      if (message.other) all.set(key, new Map(forms));
    }
    if (unknown.length) console.warn('[LimeDOM.language] unknown built-in keys: '+unknown.join(', '));
    return all;
  };
  const unwritten = new Set();
  const makeLanguage = (locale='', messages=new Map(), fallback=new Map()) => {
    const locales = locale ? [locale, 'en'] : undefined, made = new Map();
    const intl = (Kind, options) => {
      const plain = options === undefined || options !== null && typeof options === 'object' && Object.getPrototypeOf(options) === Object.prototype
        && Object.values(options).every(v => v === undefined || typeof v === 'string' || typeof v === 'boolean' || Number.isFinite(v));
      if (!plain) return new Kind(locales, options);
      const key = Kind.name+JSON.stringify(options);
      if (made.has(key)) return made.get(key);
      if (made.size >= 100) made.clear();
      const format = new Kind(locales, options);
      made.set(key, format);
      return format;
    };
    const number = (value, options) => {
      if (value == null || value === '') return '';
      const n = typeof value === 'bigint' ? value : Number(value);
      return Number.isNaN(n) ? String(value) : intl(Intl.NumberFormat, options).format(n);
    };
    const date = (value, options) => {
      if (value == null || value === '') return '';
      const d = new Date(typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value) ? value+'T00:00' : value);
      return Number.isNaN(+d) ? String(value) : intl(Intl.DateTimeFormat, options).format(d);
    };
    const show = value => typeof value === 'number' || typeof value === 'bigint' ? locale ? number(value) : String(value) : value instanceof Date ? date(value) : String(value);
    const given = key => messages.has(key) || fallback.has(key);
    const text = (key, values) => {
      const translated = messages.get(key);
      let message = translated ?? fallback.get(key) ?? (Object.hasOwn(ENGLISH, key) ? ENGLISH[key] : null);
      if (message == null) {
        if (!unwritten.has(key) && unwritten.size < 100) { unwritten.add(key); console.warn('[LimeDOM.language] no text for '+String(key)); }
        return String(key);
      }
      if (typeof message === 'object') {
        const count = values?.count == null ? NaN : Number(values.count);
        const form = translated ? intl(Intl.PluralRules).select(count) : count === 1 ? 'one' : 'other';
        message = message instanceof Map ? message.get(form) || message.get('other') : message[form];
      }
      return message.replace(/\{(\w+)\}/g, (all, name) => values && Object.hasOwn(values, name) && values[name] != null ? show(values[name]) : all);
    };
    return {locale, locales, text, number, date, show, given,
      percent:part => locale ? number(Math.floor(part*100)/100, {style:'percent'}) : Math.floor(part*100)+'%',
      sorting:() => intl(Intl.Collator, {numeric:true, sensitivity:'base'})};
  };
  const builtIn = makeLanguage();
  let language = builtIn, pageLanguage;
  const word = (key, values) => language.text(key, values);
  const setLanguage = (locale, messages={}, {fallback={}}={}) => {
    let tag;
    try { if (typeof locale === 'string') [tag] = Intl.getCanonicalLocales(locale); } catch {}
    if (!tag) throw new TypeError('Use a language tag such as "en-GB".');
    const next = makeLanguage(tag, readMessages(messages), readMessages(fallback)), page = document.documentElement;
    if (language === builtIn) pageLanguage = page.getAttribute('lang');
    language = next;
    page.lang = tag;
  };
  const resetLanguage = () => {
    if (language === builtIn) return;
    language = builtIn;
    if (pageLanguage == null) document.documentElement.removeAttribute('lang');
    else document.documentElement.lang = pageLanguage;
  };

  let GLOBAL_PALETTE = [
    "#1db954", "#17a2b8", "#6f42c1", "#fd7e14",
    "#0d6efd", "#dc3545", "#20c997", "#ffc107",
    "#6610f2", "#198754", "#e83e8c", "#6c757d"
  ];
  const getPalette = (opts) => {
    const p = opts && Array.isArray(opts.palette) && opts.palette.length ? opts.palette : GLOBAL_PALETTE;
    return p;
  };

  const closeButton = h('button', { type:'button', class:'ld-close', text:'×',
    'aria-label':word('ld.image.close'), onclick:()=>overlay.close() });
  const overlay = h('dialog', { class:'ld-overlay', 'aria-label':word('ld.image.viewer') },
    closeButton, h('img', { alt:'' })
  );
  overlay.addEventListener('close', () => overlay.classList.remove('show'));
  let gallery = { items: [], index: 0 };
  const setOverlay = () => { const im=q('img',overlay); const it=gallery.items[gallery.index]; if(!it) return; im.src=it.src; im.alt=it.alt||fileAlt(it.src); };
  const openOverlay = (items,start=0)=>{ gallery.items=items.slice(); gallery.index=Math.max(0,Math.min(start,items.length-1)); setOverlay(); overlay.setAttribute('aria-label',word('ld.image.viewer')); closeButton.setAttribute('aria-label',word('ld.image.close')); overlay.classList.add('show'); overlay.showModal(); };
  const nav = dir => { if (dir<0 && gallery.index>0){gallery.index--;setOverlay();} else if (dir>0 && gallery.index<gallery.items.length-1){gallery.index++;setOverlay();} };
  document.addEventListener('DOMContentLoaded',()=>{
  (document.getElementById('main') || document.body).appendChild(overlay);
  });
  overlay.addEventListener('click', e=>{ if (e.target===overlay) overlay.close(); });
  overlay.addEventListener('keydown', e=>{
    if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
      e.preventDefault();
      nav(e.key==='ArrowLeft' ? -1 : 1);
    }
  });
  document.addEventListener('DOMContentLoaded',()=>{
    const im=q('img',overlay);
    im.addEventListener('click',e=>{
      const rect=im.getBoundingClientRect();
      if (e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) return;
      const x=e.clientX-rect.left, isLeft=x<rect.width/2;
      const hasPrev=gallery.index>0, hasNext=gallery.index<gallery.items.length-1;
      if(isLeft && hasPrev) nav(-1); else if(!isLeft && hasNext) nav(1);
      e.stopPropagation();
    });
    im.addEventListener('mousemove',e=>{
      const rect=im.getBoundingClientRect(); const x=e.clientX-rect.left; const isLeft=x<rect.width/2;
      const hasPrev=gallery.index>0, hasNext=gallery.index<gallery.items.length-1;
      if (gallery.items.length<=1) { im.style.cursor='default'; return; }
      im.style.cursor = isLeft ? (hasPrev?'pointer':'default') : (hasNext?'pointer':'default');
    });
    im.addEventListener('mouseleave',()=>{ im.style.cursor='default'; });
  });

  let currentContainer = stack;
  const beginSection = (title) => {
    if (currentContainer.closest('.ld-live, .ld-load, .ld-component')) throw new Error('Start sections outside live(), load() and components.');
	const card = h('div',{class:'ld-card'});
	card.append(h('h2',{class:'ld-sechead',text:title||''}), h('div',{class:'ld-secbody'}));
    const body = q('.ld-secbody',card);
    stack.appendChild(card);
    currentContainer = body;
    return body;
  };
  const endSection = () => { currentContainer = stack; };

  const own = (o, k) => Object.hasOwn(o, k) ? o[k] : undefined;
  const toRows = (values, lang=builtIn) => {
    if (values && typeof values === 'object' && !Array.isArray(values)) {
      const headers = [lang.text('ld.table.key'),lang.text('ld.table.value')];
      const rows = Object.entries(values).map(([k,v])=>[String(k), String(v)]);
      return {headers, rows};
    }
    if (Array.isArray(values) && values.length>0) {
      if (typeof values[0] === 'object' && !Array.isArray(values[0])) {
        const keys = Array.from(values.reduce((set,row)=>{Object.keys(row).forEach(k=>set.add(k));return set;}, new Set()));
        const headers = keys;
        const rows = values.map(o=>keys.map(k=>own(o,k)!==undefined?String(own(o,k)):''));
        return {headers, rows};
      }
      if (Array.isArray(values[0])) {
        const first = values[0];
        const headerish = first.every(x=>typeof x==='string');
        const headers = headerish ? first : first.map((_,i)=>lang.text('ld.table.column', {number:i+1}));
        const data = headerish ? values.slice(1) : values;
        const rows = data.map(r=>r.map(x=>String(x)));
        return {headers, rows};
      }
      if (typeof values[0] === 'number' || typeof values[0] === 'string') {
        const headers = [lang.text('ld.table.value')];
        const rows = values.map(v=>[String(v)]);
        return {headers, rows};
      }
    }
    return {headers:[], rows:[]};
  };
  const cell = (tag, text) => h(tag, /\S{25}/.test(text) ? {class:'ld-long', text} : {text});
  const renderTable = (values) => {
    const {headers, rows} = toRows(values, language);
    const t=h('table',{class:'ld-table'});
    if (headers.length){ const tr=h('tr',{}, ...headers.map(th=>cell('th',String(th)))); t.appendChild(tr); }
    rows.forEach(r=>{ const tr=h('tr',{}, ...r.map(text=>cell('td',text))); t.appendChild(tr); });
    return t;
  };

  const normalizeSeries = (values) => {
    if (!values) return {labels:[], data:[]};
    if (Array.isArray(values)) {
      if (values.length && typeof values[0] === 'object' && !Array.isArray(values[0])) {
        return {labels: values.map(x=>String(x.label ?? '')), data: values.map(x=>Number(x.value ?? 0))};
      }
      if (values.length && (typeof values[0] === 'number')) {
        return {labels: values.map((_,i)=>String(i+1)), data: values.map(Number)};
      }
      if (values.length && (typeof values[0] === 'string')) {
        const counts = values.reduce((m,s)=>{m[s]=(m[s]||0)+1;return m;}, Object.create(null));
        return {labels:Object.keys(counts), data:Object.values(counts)};
      }
    }
    if (typeof values === 'object') {
      const labels = Object.keys(values).map(String);
      const data = Object.values(values).map(Number);
      return {labels, data};
    }
    return {labels:[], data:[]};
  };

const chartColors = () => {
  const s = getComputedStyle(document.documentElement);
  return {
    bg:   (s.getPropertyValue('--chart-bg')   || '#1a1a1a').trim(),
    axis: (s.getPropertyValue('--chart-axis') || 'rgba(255,255,255,.12)').trim(),
    text: (s.getPropertyValue('--chart-text') || '#ffffff').trim()
  };
};

  const drawBarChart = (canvas, series, opts={}) => {
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const styleH = Math.max(120, Number(opts.height||180));
    const width  = canvas.clientWidth || 300;
    const height = styleH;
    canvas.width  = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.height = `${styleH}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const labels = series.labels;
    const data   = series.data;
    const maxVal = (opts.max!=null? Number(opts.max): Math.max(1, ...data));
    const minVal = Math.min(0, ...data.filter(Number.isFinite)), span = maxVal-minVal;
    const pad = { t: opts.paddingTop ?? 36, r: 12, b: 28, l: 28 };
    const w = width - pad.l - pad.r;
    const h = height - pad.t - pad.b;
    const n = Math.max(1, data.length);
    const gap = 8;
    const barW = Math.max(4, (w - (n-1)*gap) / n);
    const pal = getPalette(opts);
    ctx.fillStyle = chartColors().bg; ctx.fillRect(0,0,width,height);
    ctx.strokeStyle = chartColors().axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad.l, pad.t + h*maxVal/span); ctx.lineTo(pad.l + w, pad.t + h*maxVal/span); ctx.stroke();
    for (let i=0;i<n;i++){
      const x = pad.l + i*(barW+gap);
      const val = data[i]||0;
      const bh = (Math.abs(val)/span)*h;
      const y = pad.t + h*maxVal/span - (val<0 ? 0 : bh);
      ctx.fillStyle = pal[i % pal.length]; ctx.fillRect(x, y, barW, bh);
      if (opts.showValues !== false){
        ctx.fillStyle = chartColors().text; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(String(val), x + barW/2, Math.max(12, y - 4));
      }
      ctx.fillStyle = chartColors().text; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(String(labels[i] ?? ''), x + barW/2, pad.t + h + 14);
    }
    if (opts.title){ ctx.fillStyle=chartColors().text; ctx.font='13px system-ui, sans-serif'; ctx.textAlign='left'; ctx.textBaseline='alphabetic'; ctx.fillText(String(opts.title), 6, 14); }
  };

  const drawPieChart = (canvas, series, opts = {}) => {
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const styleH = Math.max(160, Number(opts.height || 220));
    const width  = canvas.clientWidth || 320;
    const height = styleH;
    canvas.width  = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.height = `${styleH}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.fillStyle = chartColors().bg; ctx.fillRect(0,0,width,height);
    const padT = opts.paddingTop ?? 30;
    const cx = width/2, cy = padT + (height - padT)/2;
    const r  = Math.max(40, Math.min(width, height - padT) * 0.35);
    const data   = series.data.map(v => Math.max(0, Number(v)||0));
    const labels = series.labels.map(s => String(s ?? ''));
    const total  = data.reduce((a,b)=>a+b,0) || 1;
    const pal    = getPalette(opts);
    let start = -Math.PI/2; const arcs=[];
    for (let i=0;i<data.length;i++){
      const val=data[i]; const angle=(val/total)*Math.PI*2; const end=start+angle;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,start,end); ctx.closePath(); ctx.fillStyle=pal[i%pal.length]; ctx.fill();
      arcs.push({i,val,angle,start,end}); start=end;
    }
    if (opts.showLabels !== false) {
      ctx.font='12px system-ui, sans-serif'; ctx.fillStyle=chartColors().text; ctx.strokeStyle=chartColors().axis; ctx.lineWidth=1;
      for (const a of arcs){
        if (a.angle <= 0.005) continue;
        const mid=(a.start+a.end)/2;
        const elbowR=r*.92, endR=r*1.06;
        const ex=cx+Math.cos(mid)*elbowR, ey=cy+Math.sin(mid)*elbowR;
        const isRight=Math.cos(mid)>=0;
        const tx=cx+Math.cos(mid)*endR + (isRight?8:-8), ty=cy+Math.sin(mid)*endR;
        ctx.beginPath(); ctx.moveTo(ex,ey); ctx.lineTo(tx+(isRight?-6:6),ty); ctx.stroke();
        const name=labels[a.i]??''; ctx.textAlign=isRight?'left':'right'; ctx.textBaseline='middle'; ctx.fillText(name, tx, ty);
      }
    }
    if (opts.showValues !== false) {
      for (const a of arcs){
        if (a.angle <= 0.02) continue;
        const mid=(a.start+a.end)/2; const rx=cx+Math.cos(mid)*r*.62; const ry=cy+Math.sin(mid)*r*.62;
        const frac=a.val/total; const valText= (opts.valueFormat ? String(opts.valueFormat(a.val, frac)) : String(a.val));
        ctx.fillStyle=chartColors().text; ctx.font='12px system-ui, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(valText, rx, ry);
      }
    }
    if (opts.title){ ctx.fillStyle=chartColors().text; ctx.font='13px system-ui, sans-serif'; ctx.textAlign='left'; ctx.textBaseline='alphabetic'; ctx.fillText(String(opts.title), 6, 14); }
  };

  const normalizeLines = values => {
    if (values && Array.isArray(values.labels) && values.series && typeof values.series === 'object')
      return {labels:values.labels.map(String), lines:Object.entries(values.series).map(([name, data]) => ({name, data:Array.from(data, v => v == null || v === '' ? NaN : Number(v))}))};
    const s = normalizeSeries(values);
    return {labels:s.labels, lines:[{name:'', data:s.data}]};
  };
  const drawLineChart = (canvas, chart, opts={}) => {
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const width = canvas.clientWidth || 300, height = Math.max(140, Number(opts.height || 200));
    canvas.width = Math.floor(width*dpr); canvas.height = Math.floor(height*dpr);
    canvas.style.height = height+'px';
    const ctx = canvas.getContext('2d'), colors = chartColors(), pal = getPalette(opts);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.fillStyle = colors.bg; ctx.fillRect(0,0,width,height);
    ctx.font = '12px system-ui, sans-serif';
    const all = chart.lines.flatMap(l => l.data).filter(Number.isFinite);
    let min = Number(opts.min ?? all.reduce((a, b) => Math.min(a, b), 0)), max = Number(opts.max ?? all.reduce((a, b) => Math.max(a, b), min));
    if (!(max > min)) max = min+1;
    const rough = (max-min)/4, power = 10 ** Math.floor(Math.log10(rough));
    const step = [1,2,5,10].find(m => m*power >= rough*.999)*power;
    if (opts.min == null) min = Math.floor(min/step)*step;
    if (opts.max == null) max = Math.ceil(max/step)*step;
    const ticks = [];
    const first = Math.ceil(min/step-1e-9);
    for (let i=0; i<=12; i++) {
      const v = (first+i)*step;
      if (!(v <= max+step*1e-9)) break;
      if (v !== ticks.at(-1)) ticks.push(v);
    }
    if (!ticks.length) ticks.push(min);
    const tick = v => String(Number(v.toPrecision(6)));
    const pad = {t:opts.title ? 30 : 12, r:12, b:chart.lines.length > 1 ? 42 : 24, l:10+Math.max(...ticks.map(v => ctx.measureText(tick(v)).width))};
    const w = width-pad.l-pad.r, hh = height-pad.t-pad.b, n = chart.labels.length;
    const X = i => pad.l + (n > 1 ? i*w/(n-1) : w/2), Y = v => pad.t + hh - (v-min)/(max-min)*hh;
    ctx.lineWidth = 1; ctx.textBaseline = 'middle'; ctx.textAlign = 'right';
    for (const v of ticks) {
      ctx.globalAlpha = .18; ctx.strokeStyle = colors.text;
      ctx.beginPath(); ctx.moveTo(pad.l,Y(v)); ctx.lineTo(pad.l+w,Y(v)); ctx.stroke();
      ctx.globalAlpha = 1; ctx.fillStyle = colors.text; ctx.fillText(tick(v), pad.l-6, Y(v));
    }
    ctx.textBaseline = 'alphabetic';
    let clear = -Infinity;
    chart.labels.forEach((label, i) => {
      const half = ctx.measureText(label).width/2, x = Math.min(width-half-2, Math.max(half+2, X(i)));
      if (x-half < clear) return;
      ctx.textAlign = 'center'; ctx.fillText(label, x, pad.t+hh+16); clear = x+half+8;
    });
    let legend = pad.l;
    chart.lines.forEach((line, k) => {
      const colour = pal[k % pal.length];
      ctx.strokeStyle = ctx.fillStyle = colour; ctx.lineWidth = 2; ctx.lineJoin = 'round';
      ctx.setLineDash([[], [6,4], [2,3], [10,4,2,4]][k % 4]);
      ctx.beginPath();
      let gap = true;
      line.data.slice(0,n).forEach((v, i) => {
        if (!Number.isFinite(v)) { gap = true; return; }
        if (gap) ctx.moveTo(X(i),Y(v)); else ctx.lineTo(X(i),Y(v));
        gap = false;
      });
      ctx.stroke();
      if (chart.lines.length > 1) {
        ctx.beginPath(); ctx.moveTo(legend, height-9); ctx.lineTo(legend+22, height-9); ctx.stroke();
        ctx.fillStyle = colors.text; ctx.textAlign = 'left'; ctx.fillText(line.name, legend+28, height-5);
        legend += 44+ctx.measureText(line.name).width;
      }
      ctx.setLineDash([]); ctx.fillStyle = colour;
      if (n <= 40) line.data.slice(0,n).forEach((v, i) => { if (Number.isFinite(v)) { ctx.beginPath(); ctx.arc(X(i),Y(v),3,0,Math.PI*2); ctx.fill(); } });
    });
    if (opts.title) { ctx.fillStyle = colors.text; ctx.font = '13px system-ui, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(String(opts.title), 6, 14); }
  };
  const describeChart = (canvas, kind, labels, lines, opts={}) => {
    const parts = lines.map(l => (l.name ? l.name+': ' : '') + labels.slice(0,30).map((label, i) => label+' '+(Number.isFinite(l.data[i]) ? l.data[i] : word('ld.chart.noValue'))).join(', '));
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', String(opts.ariaLabel ?? [opts.title || kind, ...parts, labels.length > 30 ? word('ld.chart.points', {count:labels.length}) : ''].filter(Boolean).join('. ')));
  };

  let ldIdSeq = 0;
  const nextId = (p='ld') => {
    let id;
    do { id = p + '-' + (++ldIdSeq); } while (document.getElementById(id));
    return id;
  };
  const asArray = (v) => Array.isArray(v) ? v : (v == null ? [] : [v]);
  const fieldId = id => id && !document.getElementById(id) ? String(id) : nextId('ldf');
  const collectOptions = (opts) => (opts||[]).map(o => (typeof o === 'string' || typeof o === 'number') ? {label:String(o), value:String(o)} : {label:String(o.label ?? o.value ?? ''), value:String(o.value ?? o.label ?? ''), disabled:!!o.disabled, selected:!!o.selected});
  const fieldLabel = (text, forId, required) => {
    const lab = h('label', {class:'ld-field-label'});
    if (forId) lab.setAttribute('for', forId);
    lab.append(document.createTextNode(String(text ?? '')));
    if (required) lab.append(h('span',{class:'ld-field-req','aria-hidden':'true',text:'*'}));
    return lab;
  };
  const wireDescribedBy = (ctrl, ids) => {
    const list = ids.filter(Boolean);
    if (list.length) ctrl.setAttribute('aria-describedby', list.join(' '));
    else ctrl.removeAttribute('aria-describedby');
  };
  const mountField = (container, node) => {
    const host = container || currentContainer || stack;
    settleIn(node, host);
    if (host === stack) { const card=h('div',{class:'ld-card'}); card.appendChild(node); stack.appendChild(card); return {mounted:card, host}; }
    host.appendChild(node); return {mounted:node, host};
  };
  const cleanups = new WeakMap();
  const dropped = new FinalizationRegistry(stop => stop());
  let running = null;
  const homes = new WeakMap();
  const passedIn = new WeakMap();
  const homeOf = place => {
    for (let el = place; el; el = el.parentElement) {
      if (el.matches('.ld-dialog')) return passedIn.get(el)?.some(part => part.contains(place)) ? undefined : running?.home;
      if (homes.has(el)) return homes.get(el);
    }
  };
  const settleIn = (el, place) => {
    const home = running && homeOf(place);
    if (home) homes.set(el, home);
  };
  const track = (el, place = currentContainer) => { cleanups.set(el, new Map()); settleIn(el, place); };
  const lend = (dialog, content) => {
    const nodes = content instanceof DocumentFragment ? [...content.childNodes] : [content];
    passedIn.set(dialog, nodes);
    const home = running?.home;
    if (home) for (const el of nodes) {
      if (!(el instanceof Element)) continue;
      const parts = [el, ...el.querySelectorAll('*')];
      if (el.isConnected && !el.closest('.ld-view,.ld-dialog')) for (const part of parts) { homes.delete(part); home.delete(part); }
      else if (homeOf(el) === home) { homes.set(el, home); home.add(el); }
      else for (const part of parts) if (homes.get(part) === home) home.add(part);
    }
  };
  const onDispose = (el, stop, work) => {
    if (!cleanups.has(el)) track(el);
    cleanups.get(el).set(stop, work);
  };
  const weakCall = work => { const ref = new WeakRef(work); return (...args) => ref.deref()?.(...args); };
  const onTheme = run => api.theme.onChange(run);
  const onTick = (run, ms) => { const id = setInterval(run, ms); return () => clearInterval(id); };
  const whileKept = (el, work, start, ...args) => {
    const stop = start(weakCall(work), ...args);
    onDispose(el, stop, work);
    dropped.register(el, stop);
    return stop;
  };
  const liveChart = (canvas, draw) => {
    const sizes = new ResizeObserver(weakCall(draw));
    onDispose(canvas, () => sizes.disconnect(), draw);
    whileKept(canvas, () => {
      draw();
      if (canvas.clientWidth < 10) { sizes.unobserve(canvas); sizes.observe(canvas); }
    }, onTheme);
    return () => { if (!cleanups.has(canvas)) return false; sizes.observe(canvas); return true; };
  };
  const runCleanups = own => {
    const stops = [...own?.keys() || []];
    own?.clear();
    for (const stop of stops) try { stop(); } catch (err) { console.error('[LimeDOM] cleanup failed:', err); }
  };
  const components = new WeakMap();
  const take = node => {
    const own = cleanups.get(node);
    cleanups.delete(node);
    homes.get(node)?.delete(node);
    return () => { components.get(node)?.(); runCleanups(own); };
  };
  const end = (el, kept = []) => [el, ...el.querySelectorAll('*')].filter(node => !kept.some(part => part.contains(node))).map(take).forEach(finish => finish());
  const dispose = el => {
    if (!(el instanceof Element)) throw new TypeError('Only an element can be disposed.');
    end(el);
    el.remove();
  };
  let nested = 0;
  const buildInto = (el, build, ...args) => {
    const previous = currentContainer;
    currentContainer = el; nested++;
    try { return build(...args); } finally { currentContainer = previous; nested--; }
  };
  const fill = (el, content, ...args) => {
    if (typeof content === 'function') buildInto(el, content, ...args);
    else if (content instanceof Node) el.append(content);
    else if (content != null) el.append(h('p', {class:'ld-note', text:String(content)}));
  };
  const stores = new WeakMap();
  const storeOf = shared => {
    if (!stores.has(shared)) throw new TypeError('Expected a LimeDOM.state().');
    return stores.get(shared);
  };
  const onState = (run, subs) => { const ref = new WeakRef(subs); subs.add(run); return () => ref.deref()?.delete(run); };
  let telling = false;
  const links = new WeakMap();
  const unlink = el => {
    const taken = [];
    for (const node of el.querySelectorAll('*')) if (components.has(node)) taken.push(take(node)); else links.get(node)?.();
    taken.forEach(finish => finish());
  };
  const createState = (first = {}) => {
    const copy = from => Object.assign(Object.create(null), from);
    const named = values => {
      if (!values || typeof values !== 'object' || Array.isArray(values)) throw new TypeError('Provide an object with named values.');
      return copy(values);
    };
    const initial = named(first), data = copy(initial), subs = new Set(), missing = {};
    const at = key => key in data ? data[key] : missing;
    let before = new Map(), queued = false, rounds = 0, depth = 0;
    const tell = () => {
      if (!queued) return;
      const old = before, now = copy(data), touched = [...old.keys()];
      const keys = touched.filter(key => !Object.is(old.get(key), at(key)));
      before = new Map(); queued = false; depth++;
      telling = true;
      for (const run of [...subs]) {
        if (subs.has(run)) try { run(touched, now, old, keys); } catch (err) { console.error('[LimeDOM.state] watcher failed:', err); }
      }
      telling = false;
    };
    const change = (next, keys = Object.keys(next)) => {
      const changed = keys.filter(key => !Object.is(key in next ? next[key] : missing, at(key)));
      if (!changed.length) return;
      if (!telling) depth = 0;
      else if (depth >= 100) throw new Error('A watcher keeps changing the state it watches. The last change was ignored: ' + changed.join(', '));
      for (const key of changed) {
        if (!before.has(key)) before.set(key, at(key));
        if (key in next) data[key] = next[key]; else delete data[key];
      }
      if (queued) return;
      queued = true;
      if (!rounds++) setTimeout(() => { rounds = depth = 0; }, 0);
      if (rounds > 100) setTimeout(tell, 0); else queueMicrotask(tell);
    };
    const shared = {
      get: key => key === undefined ? copy(data) : data[key],
      set(patch, value) { change(typeof patch === 'string' ? Object.defineProperty(copy(), patch, {value, enumerable:true}) : named(patch)); },
      reset() { change(initial, Object.keys({...data, ...initial})); },
      watch(key, fn) {
        const all = typeof key === 'function', name = String(key);
        if (!all && typeof fn !== 'function') throw new TypeError('Provide a function to call.');
        const run = (touched, now, old, keys) => {
          if (all) { if (keys.length) key(copy(now), [...keys]); }
          else if (keys.includes(name)) fn(now[name], old.get(name) === missing ? undefined : old.get(name));
        };
        subs.add(run);
        return () => { subs.delete(run); };
      }
    };
    const flush = () => { while (queued && !telling) tell(); };
    stores.set(shared, {data, subs, change, copy, flush, adopt(patch) { Object.assign(initial, patch); change(patch); }});
    return shared;
  };
  const keepPlace = el => {
    const old = document.activeElement, can = 'button, a[href]';
    if (!old?.matches(can) || !el.contains(old)) return () => {};
    const nameOf = x => x.getAttribute('aria-label') || x.textContent.trim();
    const {id, localName} = old, name = nameOf(old);
    const all = () => [...el.querySelectorAll(can)];
    const alike = () => all().filter(x => name && x.localName === localName && nameOf(x) === name);
    const index = alike().indexOf(old);
    return () => {
      if (document.activeElement && document.activeElement !== document.body) return;
      const next = id && all().find(x => x.id === id) || alike()[index];
      if (next && !next.matches(':disabled')) next.focus({preventScroll:true});
    };
  };
  const rebuild = (el, build) => {
    const restore = keepPlace(el);
    const clear = () => { while (el.firstElementChild) dispose(el.firstElementChild); el.replaceChildren(); };
    try {
      clear();
      if (!cleanups.has(el)) return;
      buildInto(el, () => {
        build();
        if (currentContainer !== el) throw new Error('Start sections outside live(), load() and components.');
      });
      restore();
    } catch (err) { clear(); throw err; }
    if (!cleanups.has(el)) clear();
  };
  const buildLive = (shared, build) => {
    const {data, subs, copy} = storeOf(shared);
    if (typeof build !== 'function') throw new TypeError('Provide a function that builds the region.');
    const el = h('div', {class:'ld-live ld-secbody'});
    let used = new Set(), shown = {}, everything = false, building = false, stopped = false;
    const run = () => {
      const before = used, all = everything, keys = used = new Set();
      everything = false; building = true;
      const note = key => { if (building && used === keys) keys.add(key); };
      shown = Object.freeze(copy(data));
      const values = new Proxy(shown, {
        get(from, key) { note(key); return from[key]; },
        has(from, key) { note(key); return key in from; },
        getOwnPropertyDescriptor(from, key) { note(key); return Object.getOwnPropertyDescriptor(from, key); },
        ownKeys(from) { if (building && used === keys) everything = true; return Reflect.ownKeys(from); }
      });
      try { rebuild(el, () => build(values)); }
      catch (err) {
        for (const key of before) keys.add(key);
        everything ||= all;
        throw err;
      } finally { building = false; }
    };
    const update = () => {
      if (stopped || building || !cleanups.has(el)) return;
      try { run(); } catch (err) { console.error('[LimeDOM.live] rebuild failed:', err); }
    };
    const stale = key => (everything || used.has(key)) && (key in shown !== key in data || !Object.is(shown[key], data[key]));
    const off = whileKept(el, keys => { if (keys.some(stale)) update(); }, onState, subs);
    const {mounted} = mountField(currentContainer, el);
    try { run(); } catch (err) { dispose(mounted); throw err; }
    const stop = () => { stopped = true; off(); };
    links.set(el, stop);
    return {el, update, stop};
  };
  const removeTool = (el, current = () => true) => fn => {
    if (typeof fn !== 'function') throw new TypeError('Provide a function to call.');
    if (current() && cleanups.has(el)) onDispose(el, () => fn()); else fn();
  };
  const buildComponent = (name, build, props = {}) => {
    const el = h('div', {class:'ld-component ld-secbody', 'data-component':name});
    track(el);
    let turn = 0, building = false, added = [];
    const dropMethods = () => { for (const key of added) delete component[key]; added = []; };
    components.set(el, dropMethods);
    const run = () => {
      const mine = ++turn;
      dropMethods();
      const tools = {onRemove: removeTool(el, () => mine === turn)};
      building = true;
      try {
        runCleanups(cleanups.get(el));
        rebuild(el, () => {
          const result = build(props, tools);
          if (typeof result?.then === 'function') throw new TypeError('A component must build without waiting. Load the data first, then call update().');
          if (!result || typeof result !== 'object' || result instanceof Node || Array.isArray(result)) return;
          const keys = Object.keys(result), taken = ['el','update','remove'].find(key => keys.includes(key));
          if (taken) throw new TypeError('A component cannot return its own '+taken+'. Use another name.');
          if (!cleanups.has(el)) return;
          for (const key of keys) Object.defineProperty(component, key, {...Object.getOwnPropertyDescriptor(result, key), configurable:true});
          added = keys;
        });
      } catch (err) { turn++; runCleanups(cleanups.get(el)); throw err; }
      finally { building = false; }
    };
    const component = {el,
      update(next = props) {
        if (building || !cleanups.has(el)) return;
        props = next;
        try { run(); } catch (err) { console.error('[LimeDOM.component] '+name+' failed to update:', err); }
      },
      remove() { dispose(el); if (mounted !== el && !mounted.childNodes.length) mounted.remove(); }
    };
    const {mounted} = mountField(currentContainer, el);
    try { run(); } catch (err) { dispose(mounted); throw err; }
    return component;
  };
  const addComponent = (name, build) => {
    if (typeof name !== 'string' || !/^[a-z][\w$]*$/i.test(name)) throw new TypeError('A component name needs to start with a letter and use only letters, numbers, _ and $.');
    if (name === 'then') throw new TypeError('A component cannot have the name then, because LimeDOM.add would look like a promise.');
    if (name in api.add) throw new Error('LimeDOM.add.'+name+' already exists. Choose another component name.');
    if (typeof build !== 'function') throw new TypeError('Provide a function that builds the component.');
    api.add[name] = props => buildComponent(name, build, props);
  };
  const headings = 'h1,h2,h3,h4,h5,h6';
  const decodePart = text => { try { return decodeURIComponent(text); } catch { return text; } };
  const encodePart = text => encodeURIComponent(text.replace(/[\uD800-\uDFFF]/gu, '\uFFFD'));
  const splitPath = path => {
    const parts = path.split('/').slice(1);
    while (parts.length && !parts.at(-1)) parts.pop();
    return parts;
  };
  const readAddress = text => {
    const [, path, search = ''] = /^([^?]*)(?:\?(.*))?$/s.exec(text), parts = splitPath(path).map(decodePart);
    const query = Object.create(null);
    for (const [key, value] of new URLSearchParams(search)) if (!(key in query)) query[key] = value;
    const clean = '/' + parts.map(encodePart).join('/'), rest = new URLSearchParams(Object.entries(query)).toString();
    return {parts, query, path: clean, address: clean + (rest && '?' + rest)};
  };
  const makeAddress = (path, {params = {}, query = {}} = {}) => {
    if (typeof path !== 'string' || !/^#?\//.test(path)) throw new TypeError('A page address needs to start with /.');
    const plain = (value, key) => {
      if (value !== null && typeof value === 'object' || typeof value === 'function') throw new TypeError(key+' needs to be text or a number.');
      return String(value);
    };
    const [, start, search = ''] = /^#?([^?]*)(?:\?(.*))?$/s.exec(path);
    const filled = start.split('/').map(part => {
      if (part[0] !== ':') return part;
      const key = part.slice(1), value = own(params, key);
      if (value == null || value === '') throw new TypeError('The address '+path+' needs a value for '+key+'.');
      return encodePart(plain(value, key));
    }).join('/');
    const all = new URLSearchParams(search);
    for (const [key, value] of Object.entries(query)) if (value != null) all.set(key, plain(value, key)); else all.delete(key);
    return readAddress(filled + '?' + all);
  };

  const made = new Set();
  const keepLink = a => { const ref = new WeakRef(a); made.add(ref); dropped.register(a, () => made.delete(ref)); };
  const pageOf = a => a.hash.startsWith('#/') && a.href.split('#')[0] === location.href.split('#')[0] ? readAddress(a.hash.slice(1)).path : null;
  const setCurrent = (a, value) => {
    if (a.getAttribute('aria-current') === value) return;
    if (value) a.setAttribute('aria-current', value); else a.removeAttribute('aria-current');
  };
  const markLink = a => { const path = pageOf(a); if (path !== null) setCurrent(a, path === running?.path ? 'page' : null); };
  const markLinks = () => {
    const bars = new Map(), here = running?.path;
    for (const a of new Set([...Array.from(made, ref => ref.deref()).filter(Boolean), ...document.querySelectorAll('a:is(.ld-link,.ld-navlink)[href]')])) {
      if (!a.matches('.ld-navlink')) { markLink(a); continue; }
      const path = pageOf(a), bar = a.closest('.ld-navbar');
      if (path !== null) { if (!bars.has(bar)) bars.set(bar, []); bars.get(bar).push([a, path]); }
    }
    for (const items of bars.values()) {
      const above = items.map(([, path]) => path).filter(path => path !== '/' && here?.startsWith(path + '/')).sort((a, b) => b.length - a.length)[0];
      const exact = items.some(([, path]) => path === here);
      for (const [a, path] of items) setCurrent(a, path === here ? 'page' : !exact && path === above ? 'true' : null);
    }
  };
  const startRouter = (routes, {title} = {}) => {
    if (running) throw new Error('The router is already running. Call LimeDOM.router.stop() first.');
    if (currentContainer !== stack) throw new Error('Start the router outside sections, live() and components.');
    if (title !== undefined && typeof title !== 'function') throw new TypeError('The title option needs to be a function.');
    const table = [];
    for (const [pattern, view] of Object.entries(routes)) {
      if (pattern !== '*' && !/^\/[^*?#]*$/.test(pattern)) throw new TypeError('The route '+pattern+' needs to start with /, or be * on its own.');
      if (typeof view !== 'function') throw new TypeError('The route '+pattern+' needs a function that builds the page.');
      if (pattern !== '*') table.push({parts: splitPath(pattern), view});
    }
    const rank = route => route.parts.map(part => part[0] === ':' ? 1 : 0).join('');
    table.sort((a, b) => rank(a) < rank(b) ? -1 : rank(a) > rank(b) ? 1 : 0);
    const match = page => {
      const fits = route => route.parts.length === page.parts.length
        && route.parts.every((part, i) => part[0] === ':' ? page.parts[i] : part === page.parts[i]);
      const found = table.find(fits), params = Object.create(null);
      found?.parts.forEach((part, i) => { if (part[0] === ':') params[part.slice(1)] = page.parts[i]; });
      return {params, view: found?.view || own(routes, '*') || (() => message(word('ld.router.missing'), word('ld.router.missingText')))};
    };
    const message = (heading, text) => { beginSection(heading); api.add.note(text); endSection(); };

    const outside = stack, siteTitle = document.title;
    let el = null, target = null, now = null, waiting = false, busy = false, asked = null;
    const on = () => running === self;
    const clear = () => {
      const old = el, home = homes.get(old);
      el = null;
      if (!old) return;
      for (const dialog of document.querySelectorAll('.ld-dialog')) { end(dialog, passedIn.get(dialog)); dialog.remove(); }
      if (overlay.open) overlay.close();
      dispose(old);
      for (const part of [...home]) if (!part.isConnected || part.closest('.ld-dialog')) end(part);
      home.clear();
    };
    const build = (page, view, params, name) => {
      clear();
      if (!on() || waiting) return;
      el = h('div', {class:'ld-stack ld-view', 'data-layout':api.layout.mode});
      cleanups.set(el, new Map());
      homes.set(el, new Set());
      root.append(el);
      currentContainer = stack = el;
      document.title = siteTitle;
      const route = {params, query: page.query, path: page.path, onRemove: removeTool(el)};
      try {
        if (typeof view(route)?.then === 'function') throw new TypeError('A page must build without waiting.');
      } finally { if (on()) currentContainer = stack; }
      if (!on() || waiting) return;
      let text;
      try { text = name?.(route); } catch (err) { console.error('[LimeDOM.router] title failed:', err); }
      if (!on() || waiting) return;
      const heading = q(headings, el)?.textContent.trim();
      if (text != null) document.title = String(text);
      else if (document.title === siteTitle) document.title = [...new Set([heading, siteTitle])].filter(Boolean).join(' - ');
    };
    const show = () => {
      busy = true;
      try {
        for (let turns = 1; waiting && on(); turns++) {
          waiting = false;
          const page = now = target;
          try {
            if (turns > 10) throw new Error('Pages keep sending the visitor on to each other.');
            const {view, params} = match(page);
            build(page, view, params, title);
          } catch (err) {
            console.error('[LimeDOM.router] could not show '+page.address+':', err);
            if (on() && (turns > 10 || !waiting)) { waiting = false; build(page, () => message(word('ld.router.broken'), word('ld.router.brokenText')), {}); }
          }
        }
      } finally { busy = false; markLinks(); }
    };
    const focusView = () => {
      if (el.contains(document.activeElement)) return;
      const place = q(headings, el) || el;
      if (!place.hasAttribute('tabindex')) place.tabIndex = -1;
      place.focus({preventScroll:true});
    };
    const scrollToView = () => {
      scrollTo({top:0, behavior:'instant'});
      const start = el.getBoundingClientRect().top;
      if (start < innerHeight) return;
      scrollTo({top:start, behavior:'instant'});
      const taken = Math.max(0, ...Array.from(document.querySelectorAll('.ld-navbar'), bar => bar.getBoundingClientRect().bottom));
      if (taken) scrollBy({top:-taken, behavior:'instant'});
    };
    const saved = () => { const mark = history.state?.ldPage; return typeof mark === 'string' ? mark : null; };
    const mark = () => {
      const state = history.state, plain = state === null || [Object.prototype, null].includes(Object.getPrototypeOf(Object(state)));
      if (!plain || saved() === target.address) return;
      try { history.replaceState({...state, ldPage: target.address}, ''); } catch {}
    };
    const here = () => readAddress(location.hash.startsWith('#/') ? location.hash.slice(1)
      : saved() ?? (target && location.href.includes('#') ? target.address : '/'));
    const aim = page => { target = page; waiting = !(busy && page.address === now.address); };
    const onMove = () => {
      if (nested && !busy) { queueMicrotask(() => { if (on()) onMove(); }); return; }
      const visited = saved() !== null, page = here();
      if (page.address !== target.address) {
        aim(page);
        if (busy) return;
        show();
        if (!on()) return;
        mark();
        const shown = el;
        focusView();
        if (!visited && el === shown) scrollToView();
      } else if (!busy) mark();
    };
    const self = {
      get path() { return target.path; },
      get home() { return homes.get(el); },
      go(page, replace) {
        if (!asked && page.address === target.address) return;
        if (asked) replace &&= asked.replace;
        asked = null;
        if (nested && !busy) {
          const mine = asked = {replace};
          queueMicrotask(() => { if (on() && asked === mine) self.go(page, replace); });
          return;
        }
        if (page.address === target.address) return;
        if (busy) { aim(page); replace = true; }
        if (replace) location.replace(location.href.split('#')[0] + '#' + page.address);
        else location.hash = page.address;
      },
      stop() {
        running = null;
        removeEventListener('popstate', onMove);
        currentContainer = stack = outside;
        document.title = siteTitle;
        clear();
        markLinks();
      }
    };
    if (!root.isConnected) placeRoot();
    running = self;
    addEventListener('popstate', onMove);
    aim(here());
    show();
    if (on()) mark();
    return router;
  };
  const router = Object.defineProperties((routes, options) => startRouter(routes, options), Object.getOwnPropertyDescriptors({
    get path() { return running ? running.path : null; },
    link(path, options) { return '#' + makeAddress(path, options).address; },
    go(path, options) {
      if (!running) throw new Error('Start LimeDOM.router() before calling go().');
      running.go(makeAddress(path, options), !!options?.replace);
    },
    stop() { running?.stop(); }
  }));
  const textButton = (label, fn, cls='') => {
    const b = h('button', {type:'button', class:('ld-btn '+cls).trim(), text:String(label)});
    b.addEventListener('click', fn);
    return b;
  };
  const makeProgress = (label, value=null, lang=language) => {
    const caption = h('span', {class:'ld-progress-label'});
    const amount = h('span', {class:'ld-progress-value'});
    const bar = h('div', {class:'ld-progress', role:'progressbar', 'aria-valuemin':'0', 'aria-valuemax':'100'}, h('span'));
    const el = h('div', {class:'ld-progress-box'}, h('div', {class:'ld-progress-head'}, caption, amount), bar);
    const set = (next, text) => {
      if (text != null) caption.textContent = String(text);
      bar.setAttribute('aria-label', caption.textContent || lang.text('ld.progress.name'));
      const known = typeof next === 'number' && Number.isFinite(next);
      const p = known ? Math.min(1, Math.max(0, next)) : 0;
      const percent = Math.floor(p*100);
      bar.classList.toggle('ld-progress-busy', !known);
      bar.firstElementChild.style.setProperty('--p', String(p));
      if (known) bar.setAttribute('aria-valuenow', String(percent));
      else bar.removeAttribute('aria-valuenow');
      amount.textContent = known ? lang.percent(p) : '';
    };
    set(value, label ?? '');
    return {el, set};
  };

  const openDialog = (o={}) => {
    const el = h('dialog', {class:'ld-dialog'});
    const body = h('div', {class:'ld-dialog-body ld-secbody'});
    if (o.title != null) {
      const head = h('h2', {class:'ld-dialog-title', id:nextId('ld-dialog'), text:String(o.title)});
      el.setAttribute('aria-labelledby', head.id);
      el.append(head);
    } else el.setAttribute('aria-label', String(o.ariaLabel || word('ld.dialog.name')));
    if (o.role) el.setAttribute('role', o.role);
    el.append(body);
    let settle, value;
    const result = new Promise(resolve => { settle = resolve; });
    const dialog = {el, body, result, close(next){ if (el.open) { value = next; el.close(); } return dialog; }};
    if (o.content instanceof Node) lend(el, o.content);
    fill(body, o.content, dialog);
    if (o.actions?.length) {
      const row = h('div', {class:'ld-actions ld-dialog-actions'});
      for (const a of o.actions) {
        const b = textButton(a.label, async () => {
          if (typeof a.onClick === 'function') {
            b.disabled = true;
            try { if (await a.onClick(dialog) === false) return; }
            catch (err) { console.error('[LimeDOM.ui.dialog] action failed:', err); return; }
            finally { b.disabled = false; }
          }
          dialog.close(a.value);
        }, a.danger ? 'ld-btn-danger' : a.primary ? 'ld-btn-primary' : '');
        if (a.focus) b.autofocus = true;
        row.append(b);
      }
      el.append(row);
    }
    const dismissible = o.dismissible !== false;
    el.addEventListener('cancel', e => { if (e.target === el && !dismissible) e.preventDefault(); });
    el.addEventListener('keydown', e => { if (e.key === 'Escape' && !dismissible) e.preventDefault(); });
    let pressed = false;
    el.addEventListener('pointerdown', e => { pressed = e.target === el; });
    el.addEventListener('click', e => { if (e.target === el && pressed && dismissible) dialog.close(); pressed = false; });
    el.addEventListener('close', () => {
      el.remove();
      if (!(o.content instanceof Node)) unlink(el);
      try { o.onClose?.(value); } finally { settle(value); }
    });
    document.body.append(el);
    el.showModal();
    onDispose(el, () => dialog.close());
    return dialog;
  };
  const askConfirm = (message, o={}) => openDialog({
    title:o.title ?? word('ld.confirm.title'), content:message, role:'alertdialog', dismissible:o.dismissible,
    actions:[{label:o.cancel ?? word('ld.confirm.cancel'), value:false, focus:!!o.danger},
      {label:o.confirm ?? word('ld.confirm.ok'), value:true, primary:!o.danger, danger:!!o.danger, focus:!o.danger}]
  }).result.then(answer => answer === true);

  let toastArea = null;
  const showToast = (message, o={}) => {
    if (!toastArea) {
      toastArea = h('div', {class:'ld-toasts', role:'region'});
      if (toastArea.showPopover) toastArea.popover = 'manual';
    }
    toastArea.setAttribute('aria-label', word('ld.toast.area'));
    if (!toastArea.isConnected) document.body.append(toastArea);
    if (toastArea.popover) { if (toastArea.matches(':popover-open')) toastArea.hidePopover(); toastArea.showPopover(); }
    const kind = ['success','error'].includes(o.kind) ? o.kind : 'info';
    const text = h('span', {class:'ld-toast-text', role:kind==='error' ? 'alert' : 'status'});
    const el = h('div', {class:'ld-toast', 'data-kind':kind}, text);
    let timer;
    const toast = {el, close(){
      if (!el.isConnected) return false;
      clearTimeout(timer); el.remove();
      if (toastArea.popover && !toastArea.children.length) toastArea.hidePopover();
      o.onClose?.();
      return true;
    }};
    if (o.action) el.append(textButton(o.action.label, () => { toast.close(); o.action.onClick?.(); }));
    const dismiss = textButton('×', () => toast.close(), 'ld-toast-close');
    dismiss.setAttribute('aria-label', word('ld.toast.dismiss'));
    el.append(dismiss);
    toastArea.append(el);
    text.textContent = String(message ?? '');
    const duration = o.duration ?? (kind === 'error' || o.action ? 0 : 5000);
    const start = () => { clearTimeout(timer); if (duration > 0) timer = setTimeout(toast.close, duration); };
    const hold = () => clearTimeout(timer);
    el.addEventListener('pointerenter', hold); el.addEventListener('pointerleave', start);
    el.addEventListener('focusin', hold); el.addEventListener('focusout', start);
    start();
    return toast;
  };

  const addTooltip = (target, text) => {
    if (!(target instanceof Element)) throw new TypeError('A tooltip needs an element.');
    const tip = h('div', {class:'ld-tooltip', role:'tooltip', id:nextId('ld-tip'), text:String(text ?? '')});
    if (tip.showPopover) tip.popover = 'manual'; else tip.hidden = true;
    const events = new AbortController(), on = {signal:events.signal};
    let timer;
    const describe = add => {
      const ids = (target.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== tip.id);
      if (add) ids.push(tip.id);
      wireDescribedBy(target, ids);
    };
    const hide = () => { clearTimeout(timer); if (tip.isConnected) { describe(false); tip.remove(); } };
    const show = () => {
      clearTimeout(timer);
      if (tip.isConnected || !target.isConnected) return;
      (target.closest('dialog[open]') || document.body).append(tip);
      if (tip.popover) tip.showPopover(); else tip.hidden = false;
      describe(true);
      const at = target.getBoundingClientRect(), box = tip.getBoundingClientRect();
      const left = Math.max(8, Math.min(at.left + at.width/2 - box.width/2, document.documentElement.clientWidth - box.width - 8));
      tip.style.left = left + 'px';
      tip.style.top = (at.top - box.height - 6 >= 0 ? at.top - box.height - 6 : at.bottom + 6) + 'px';
    };
    const leave = () => { clearTimeout(timer); timer = setTimeout(() => { if (!target.matches(':focus-visible')) hide(); }, 120); };
    target.addEventListener('pointerenter', show, on); target.addEventListener('pointerleave', leave, on);
    target.addEventListener('focus', show, on); target.addEventListener('blur', hide, on);
    tip.addEventListener('pointerenter', () => clearTimeout(timer)); tip.addEventListener('pointerleave', leave);
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !tip.isConnected) return;
      e.preventDefault(); hide();
    }, {...on, capture:true});
    window.addEventListener('scroll', hide, {...on, capture:true, passive:true});
    const destroy = () => { cleanups.get(target)?.delete(destroy); events.abort(); hide(); };
    if (!cleanups.has(target)) track(target, target);
    onDispose(target, destroy);
    return {el:tip, set(next){ tip.textContent = String(next ?? ''); }, destroy};
  };

  const buildTabs = (items=[], o={}) => {
    if (!Array.isArray(items) || !items.length) throw new TypeError('Tabs need at least one item.');
    const list = h('div', {class:'ld-tablist', role:'tablist', 'aria-label':String(o.label || word('ld.tabs.name'))});
    const el = h('div', {class:'ld-tabs'}, list);
    let current = -1;
    const tabs = items.map((item, i) => {
      const tab = h('button', {type:'button', class:'ld-tab', role:'tab', id:nextId('ld-tab'), text:String(item.label ?? word('ld.tabs.tab', {number:i+1}))});
      const panel = h('div', {class:'ld-tabpanel ld-secbody', role:'tabpanel', id:nextId('ld-panel'), 'aria-labelledby':tab.id, tabindex:'0'});
      tab.setAttribute('aria-controls', panel.id);
      tab.disabled = !!item.disabled;
      tab.addEventListener('click', () => select(i));
      list.append(tab); el.append(panel);
      return {tab, panel, item, built:false};
    });
    const select = i => {
      const next = tabs[i];
      if (!next || next.tab.disabled) return false;
      const changed = i !== current;
      current = i;
      tabs.forEach((t, j) => {
        t.tab.setAttribute('aria-selected', String(j===i));
        t.tab.tabIndex = j===i ? 0 : -1;
        t.panel.hidden = j!==i;
      });
      if (!next.built) { next.built = true; fill(next.panel, next.item.content); }
      if (changed) o.onChange?.(i);
      return true;
    };
    list.addEventListener('keydown', e => {
      const open = tabs.map((t, i) => i).filter(i => !tabs[i].tab.disabled);
      const at = open.indexOf(current), rtl = getComputedStyle(list).direction === 'rtl' ? -1 : 1;
      const to = {ArrowRight:at+rtl, ArrowLeft:at-rtl, Home:0, End:open.length-1}[e.key];
      if (to === undefined || !open.length) return;
      e.preventDefault();
      const i = open[(to + open.length) % open.length];
      select(i); tabs[i].tab.focus();
    });
    const first = tabs[o.selected ?? 0]?.tab.disabled === false ? o.selected ?? 0 : tabs.findIndex(t => !t.tab.disabled);
    select(first);
    return {el, select, get index(){ return current; }, panels:tabs.map(t => t.panel)};
  };
  const buildAccordion = (items=[], o={}) => {
    if (!Array.isArray(items) || !items.length) throw new TypeError('An accordion needs at least one item.');
    const el = h('div', {class:'ld-accordion'});
    const rows = items.map((item, i) => {
      const body = h('div', {class:'ld-accordion-body ld-secbody'});
      const row = h('details', {class:'ld-accordion-item'}, h('summary', {text:String(item.title ?? word('ld.accordion.section', {number:i+1}))}), body);
      fill(body, item.content);
      el.append(row);
      return row;
    });
    const only = row => { if (o.single) for (const other of rows) if (other !== row) other.open = false; };
    rows.forEach((row, i) => {
      if (items[i].open) { only(row); row.open = true; }
      row.addEventListener('toggle', () => { if (row.open) only(row); });
    });
    const set = (i, open) => { if (!rows[i]) return false; if (open) only(rows[i]); rows[i].open = open; return true; };
    return {el, open:i => set(i, true), close:i => set(i, false)};
  };
  const buildPlaceholder = (o={}) => {
    const el = h('div', {class:'ld-placeholder'}, h('span', {class:'ld-sronly', role:'status', text:String(o.label ?? word('ld.load.loading'))}));
    const lines = Math.min(20, Math.max(1, Math.floor(Number(o.lines ?? 3)) || 1));
    for (let i=0;i<lines;i++) el.append(h('span', {class:'ld-placeholder-line', 'aria-hidden':'true'}));
    return {el, replace(content){
      if (!el.isConnected) return null;
      const box = h('div', {class:'ld-secbody'});
      fill(box, content);
      el.replaceWith(box);
      return box;
    }, remove(){ el.remove(); }};
  };

  const parseCSV = (text, o={}) => {
    const source = String(text ?? '').replace(/^\uFEFF/, '');
    const [head=[], ...rows] = parseDelimited(source, o.delimiter ?? ',');
    if (o.header === false) return head.length ? [head, ...rows] : [];
    const seen = new Set(), next = new Map();
    const names = head.map((name, i) => {
      const base = name.trim() || 'Column '+(i+1);
      let unique = base, n = next.get(base) || 2;
      while (seen.has(unique)) unique = base+' ('+(n++)+')';
      next.set(base, n); seen.add(unique);
      return unique;
    });
    return rows.map(r => Object.fromEntries(names.map((name, i) => [name, r[i] ?? ''])));
  };
  const toCSV = (rows=[], o={}) => {
    const columns = (o.columns || Array.from(new Set(rows.flatMap(r => Object.keys(r))))).map(c => typeof c === 'object' ? c : {key:c});
    const cell = v => {
      let s = v == null ? '' : v instanceof Date ? v.toISOString() : String(v);
      if (o.escapeFormulas && /^[\t\r\n]|^\s*[=+\-@]/.test(s) && !Number.isFinite(Number(s))) s = "'" + s;
      return /["\r\n]/.test(s) || s.includes(o.delimiter ?? ',') || /^\s|\s$/.test(s) ? '"' + s.replaceAll('"','""') + '"' : s;
    };
    const line = list => list.map(cell).join(o.delimiter ?? ',');
    return [line(columns.map(c => String(c.label ?? c.key))), ...rows.map(r => line(columns.map(c => own(r, c.key))))].join('\r\n');
  };
  const downloadText = (name, text, type='text/csv;charset=utf-8') => {
    const url = URL.createObjectURL(new Blob([/csv/.test(type) ? '\uFEFF' : '', text], {type}));
    const link = h('a', {href:url, download:String(name)});
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const isBlank = v => v == null || v === '' || Number.isNaN(v);
  const compareValues = collator => (a, b) => {
    const x = a instanceof Date ? +a : a, y = b instanceof Date ? +b : b;
    const nx = typeof x === 'boolean' ? NaN : Number(x), ny = typeof y === 'boolean' ? NaN : Number(y);
    return Number.isFinite(nx) && Number.isFinite(ny) ? nx - ny : collator.compare(String(x), String(y));
  };
  const buildDataTable = (values=[], o={}) => {
    let records, columns, view = [], page = 0, query = '', order = null;
    const lang = language, byValue = compareValues(lang.sorting());
    const load = next => {
      if (!Array.isArray(next)) throw new TypeError('A data table needs an array of rows.');
      const objects = next.every(r => r && typeof r === 'object' && !Array.isArray(r));
      if (!objects) {
        const t = toRows(next);
        next = t.rows.map(r => Object.fromEntries(t.headers.map((name, i) => [name, r[i]])));
      }
      records = next.slice();
      const known = o.columns || Array.from(new Set(records.flatMap(r => Object.keys(r))));
      columns = known.map(c => typeof c === 'object' ? {...c, label:c.label ?? c.key} : {key:String(c), label:String(c)});
    };
    load(values);
    const show = (c, r) => typeof c.format === 'function' ? String(c.format(own(r, c.key), r) ?? '') : own(r, c.key) instanceof Date ? r[c.key].toLocaleString(lang.locales) : String(own(r, c.key) ?? '');
    const size = Number.isInteger(o.pageSize) && o.pageSize > 0 ? o.pageSize : Infinity;
    const table = h('table', {class:'ld-table ld-datatable', role:'table'});
    const thead = h('thead', {role:'rowgroup'}), tbody = h('tbody', {role:'rowgroup'});
    if (o.caption != null) table.append(h('caption', {text:String(o.caption)}));
    table.append(thead, tbody);
    const name = String(o.caption ?? o.label ?? lang.text('ld.table.name'));
    const scroller = h('div', {class:'ld-table-scroll', role:'region', 'aria-label':name, tabindex:'0'}, table);
    const status = h('div', {class:'ld-table-status', role:'status'});
    const el = h('div', {class:'ld-datatable-box' + (o.stack ? ' ld-table-stack' : '')});
    const tools = h('div', {class:'ld-table-tools'});
    let filterInput = null;
    if (o.filter) {
      filterInput = h('input', {type:'search', class:'ld-input', placeholder:lang.text('ld.table.filter'), 'aria-label':lang.text('ld.table.filterNamed', {name})});
      filterInput.addEventListener('input', () => { query = filterInput.value; page = 0; refresh(); });
      tools.append(filterInput);
    }
    if (o.exportName) tools.append(textButton(lang.text('ld.table.export'), () => api.exportCSV()));
    if (tools.children.length) el.append(tools);
    el.append(scroller);
    const move = by => { api.page += by; };
    const back = textButton(lang.text('ld.table.previous'), () => move(-1)), next = textButton(lang.text('ld.table.next'), () => move(1));
    const pages = h('span', {class:'ld-table-page'});
    const pager = h('div', {class:'ld-table-pager'}, back, pages, next);
    el.append(h('div', {class:'ld-table-foot'}, status, pager));
    const sortable = c => !!o.sortable && c.sortable !== false;
    const drawHead = () => {
      thead.replaceChildren(h('tr', {role:'row'}, ...columns.map(c => {
        const th = h('th', {scope:'col', role:'columnheader'});
        if (c.align) th.style.textAlign = c.align;
        if (!sortable(c)) { th.textContent = c.label; return th; }
        const b = h('button', {type:'button', class:'ld-sort', text:String(c.label)});
        b.addEventListener('click', () => {
          const down = order?.key === c.key && !order.descending;
          api.sort(order?.key === c.key && order.descending ? null : c.key, down);
        });
        th.append(b);
        return th;
      })));
    };
    const refresh = () => {
      const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
      view = !words.length ? records.slice() : records.filter(r => {
        const text = columns.map(c => show(c, r)).join('\n').toLowerCase();
        return words.every(w => text.includes(w));
      });
      if (order) {
        const compare = columns.find(c => c.key === order.key)?.compare || byValue;
        view.sort((a, b) => {
          const x = own(a, order.key), y = own(b, order.key);
          if (isBlank(x) || isBlank(y)) return isBlank(x) - isBlank(y);
          return compare(x, y) * (order.descending ? -1 : 1);
        });
      }
      const count = Math.max(1, Math.ceil(view.length / size));
      page = Math.min(Math.max(0, page), count-1);
      const from = size === Infinity ? 0 : page*size;
      const rows = view.slice(from, size === Infinity ? undefined : from+size);
      columns.forEach((c, i) => {
        const th = thead.rows[0]?.cells[i];
        if (!th || !sortable(c)) return;
        if (order?.key === c.key) th.setAttribute('aria-sort', order.descending ? 'descending' : 'ascending');
        else th.removeAttribute('aria-sort');
      });
      tbody.replaceChildren(fragmentOf(rows.map(r => h('tr', {role:'row'}, ...columns.map(c => {
        const td = h('td', {role:'cell', 'data-label':String(c.label), text:show(c, r)});
        if (c.align) td.style.textAlign = c.align;
        return td;
      })))));
      if (!rows.length) tbody.append(h('tr', {role:'row'}, h('td', {role:'cell', class:'ld-table-empty', colspan:String(columns.length || 1),
        text:String(records.length ? o.noMatches ?? lang.text('ld.table.noMatches') : o.empty ?? lang.text('ld.table.empty'))})));
      const total = view.length, text = count > 1 ? lang.text('ld.table.range', {from:from+1, to:from+rows.length, count:total}) : lang.text('ld.table.rows', {count:total});
      status.textContent = total === records.length ? text : lang.text('ld.table.filtered', {rows:text, total:records.length});
      pager.hidden = count < 2;
      pages.textContent = lang.text('ld.table.page', {number:page+1, total:count});
      const active = document.activeElement;
      back.disabled = page === 0; next.disabled = page === count-1;
      if (active === back && back.disabled && !next.disabled) next.focus();
      if (active === next && next.disabled && !back.disabled) back.focus();
    };
    const api = {
      el,
      get rows(){ return view.slice(); },
      get page(){ return page+1; },
      set page(n){ page = (Math.floor(Number(n)) || 1) - 1; refresh(); },
      sort(key, descending=false){
        if (key != null && !columns.some(c => c.key === key)) return false;
        order = key == null ? null : {key, descending:!!descending};
        page = 0; refresh(); return true;
      },
      filter(text=''){ query = String(text ?? ''); if (filterInput) filterInput.value = query; page = 0; refresh(); return view.length; },
      setData(rows){
        load(rows);
        if (order && !columns.some(c => c.key === order.key)) order = null;
        drawHead(); refresh(); return api;
      },
      toCSV:(options={}) => toCSV(view, {columns, ...options}),
      exportCSV(file){ downloadText(file || (typeof o.exportName === 'string' ? o.exportName : 'table.csv'), api.toCSV({escapeFormulas:true})); return api; }
    };
    drawHead();
    if (!o.sort || !api.sort(o.sort.key ?? o.sort, o.sort.descending)) refresh();
    return api;
  };

  const buildLoad = (source, build, o={}) => {
    const byUrl = typeof source === 'string' || source instanceof URL;
    if (!byUrl && typeof source !== 'function') throw new TypeError('Provide an address, or a function that gets the data.');
    if (typeof build !== 'function') throw new TypeError('Provide a function that builds the content.');
    const name = o.label == null ? '' : ' ' + o.label;
    const lang = language, about = key => o.label == null ? lang.text('ld.load.'+key) : lang.text('ld.load.'+key+'Named', {name:String(o.label)});
    const words = {loading:about('loading'), loaded:about('loaded'), retry:lang.text('ld.load.retry'), refresh:about('refresh'), earlier:lang.text('ld.load.earlier'), ...o.text};
    const status = h('span', {class:'ld-sronly', role:'status'}), body = h('div', {class:'ld-secbody'});
    const el = h('div', {class:'ld-load ld-secbody'}, status, body);
    let request = null, timer, line = null, shown = false, busy = false, stopped = false, seen = false, loud = false, runs = 0, retryButton = null, pressed = false;
    const say = text => { status.textContent = text; };
    const stop = () => { const old = request; request = null; clearTimeout(timer); old?.abort(); };
    const keepFocus = work => {
      const active = document.activeElement, inside = active !== el && el.contains(active);
      try { work(); } finally {
        if (inside && el.isConnected && (!document.activeElement || document.activeElement === document.body)) {
          el.tabIndex = -1; el.focus({preventScroll:true});
          el.addEventListener('blur', () => el.removeAttribute('tabindex'), {once:true});
        }
      }
    };
    const dropLine = () => { if (line) keepFocus(() => { line.remove(); line = null; }); };
    const now = work => {
      if (typeof work()?.then === 'function') throw new TypeError('Loaded content must be built without waiting. Get everything in the source.');
    };
    const draw = work => {
      dropLine();
      busy = true;
      try { keepFocus(() => rebuild(body, () => now(work))); } finally { busy = false; }
    };
    const message = text => {
      const line1 = h('p', {id:nextId('ld-load'), text}), retry = h('button', {type:'button', class:'ld-btn', text:words.retry, 'aria-describedby':line1.id});
      retry.addEventListener('click', () => again(true));
      retryButton = retry;
      return h('div', {class:'ld-load-note'}, line1, retry);
    };
    const fail = (err, quiet) => {
      if (!quiet) console.error('[LimeDOM.load] could not show'+(name || ' the data')+':', err);
      if ([401, 403].includes(Number(err?.status))) shown = false;
      let text = o.error;
      if (typeof text === 'function') try { text = text(err); } catch (wrong) { text = null; console.error('[LimeDOM.load] error text failed:', wrong); }
      if (shown) {
        text = (text ?? words.refresh) + ' ' + words.earlier;
        dropLine();
        body.before(line = message(text));
      } else {
        text = String(text ?? about('failed'));
        draw(() => { body.append(message(text)); });
      }
      say(text);
      if (pressed && document.activeElement === el) retryButton.focus({preventScroll:true});
    };
    const show = data => {
      try {
        if (o.isEmpty ? o.isEmpty(data) : data == null || data === '' || Array.isArray(data) && !data.length) {
          shown = false;
          const text = o.empty ?? lang.text('ld.load.empty');
          draw(() => typeof text === 'function' ? text() : fill(body, text));
          say(typeof text === 'string' ? text : lang.text('ld.load.empty'));
          return;
        }
        if (shown && o.update) {
          busy = true;
          try { buildInto(body, () => now(() => o.update(data))); } finally { busy = false; }
          dropLine();
        } else { shown = false; draw(() => build(data)); shown = true; }
        say(loud ? words.loaded : '');
      } catch (err) { shown = false; fail(err); }
    };
    const run = asked => {
      stop();
      const mine = request = new AbortController(), {signal} = mine;
      seen = el.isConnected; loud = !!asked;
      el.setAttribute('aria-busy', 'true');
      say('');
      if (!shown) draw(() => {
        const lines = buildPlaceholder({lines:o.lines}).el;
        lines.firstChild.remove();
        body.append(lines);
      });
      else if (line) keepFocus(() => line.replaceChildren(h('p', {text:words.loading})));
      pressed = !!asked && document.activeElement === el;
      timer = setTimeout(() => { loud = true; say(words.loading); }, 1000);
      const settle = next => value => {
        if (request !== mine) return;
        clearTimeout(timer);
        request = null;
        el.removeAttribute('aria-busy');
        if (seen && !el.isConnected) return fail(next === fail ? value : new DOMException(lang.text('ld.load.away'), 'AbortError'), true);
        next(value);
      };
      busy = true;
      new Promise(done => done(byUrl ? fetchData(source, {signal, timeout:o.timeout ?? 30000, ...(runs++ && {cache:'no-cache'})}) : source({signal})))
        .then(settle(show), settle(fail));
      busy = false;
    };
    const again = asked => { if (!busy && !stopped && cleanups.has(el)) run(asked); };
    onDispose(el, stop);
    track(body);
    links.set(el, () => { stopped = true; stop(); });
    const {mounted} = mountField(currentContainer, el);
    run();
    return {el,
      reload() { again(); },
      remove() { dispose(el); if (mounted !== el && !mounted.childNodes.length) mounted.remove(); }
    };
  };

  const upload = (url, o={}) => new Promise((resolve, reject) => {
    const {signal} = o;
    const stopped = () => new DOMException(word('ld.upload.cancelled'), 'AbortError');
    if (signal?.aborted) return reject(stopped());
    const xhr = new XMLHttpRequest();
    xhr.open(o.method || 'POST', url);
    for (const [name, value] of Object.entries(o.headers || {})) xhr.setRequestHeader(name, value);
    xhr.withCredentials = !!o.withCredentials;
    if (o.timeout > 0) xhr.timeout = o.timeout;
    const abort = () => xhr.abort();
    signal?.addEventListener('abort', abort, {once:true});
    if (typeof o.onProgress === 'function') xhr.upload.addEventListener('progress', e =>
      o.onProgress(e.lengthComputable && e.total ? e.loaded/e.total : null, {loaded:e.loaded, total:e.lengthComputable ? e.total : null}));
    xhr.addEventListener('loadend', () => signal?.removeEventListener('abort', abort));
    xhr.addEventListener('abort', () => reject(stopped()));
    xhr.addEventListener('timeout', () => reject(new Error(word('ld.upload.timeout'))));
    xhr.addEventListener('error', () => reject(new Error(word('ld.upload.offline'))));
    xhr.addEventListener('load', () => {
      let data = xhr.responseText;
      if (/\bjson\b/i.test(xhr.getResponseHeader('Content-Type') || '')) {
        try { data = JSON.parse(data); } catch { return reject(new Error(word('ld.fetch.unreadable'))); }
      }
      resolve({ok:xhr.status >= 200 && xhr.status < 300, status:xhr.status, data});
    });
    xhr.send(o.data ?? null);
  });
  const fetchData = async (url, {as = 'json', timeout, signal, ...options} = {}) => {
    if (as !== 'json' && as !== 'text') throw new TypeError('An answer can be read as "json" or "text".');
    const request = new AbortController(), stop = () => request.abort();
    let late = false, timer, res, text;
    if (signal?.aborted) stop();
    signal?.addEventListener('abort', stop, {once:true});
    if (timeout > 0 && timeout < 2**31) timer = setTimeout(() => { late = !request.signal.aborted; stop(); }, timeout);
    try {
      res = await fetch(url, {...options, signal:request.signal});
      text = await res.text();
    } catch (cause) {
      if (late) throw new DOMException(word('ld.fetch.timeout'), 'TimeoutError');
      if (request.signal.aborted) throw new DOMException(word('ld.fetch.cancelled'), 'AbortError');
      throw new Error(word('ld.fetch.offline'), {cause});
    } finally { clearTimeout(timer); signal?.removeEventListener('abort', stop); }
    let data = text, bad = false;
    if (as === 'json' || !res.ok) try { data = text.trim() ? JSON.parse(text) : as === 'json' ? null : ''; } catch { bad = true; }
    if (!res.ok) throw Object.assign(new Error(word('ld.fetch.status', {status:String(res.status)})), {name:'HttpError', status:res.status, data});
    if (bad) throw new Error(word('ld.fetch.unreadable'));
    return data;
  };

  const elementsOf = Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, 'elements').get;
  const groupedControls = formEl => {
    const groups = new Map();
    for (const c of elementsOf.call(formEl)) {
      if (!c.name || !c.matches('input, textarea, select') ||
          ['submit','button','reset','image'].includes(c.type)) continue;
      if (!groups.has(c.name)) groups.set(c.name, []);
      groups.get(c.name).push(c);
    }
    return groups;
  };
  const readControlValue = (el) => {
    if (el.type === 'checkbox') return !!el.checked;
    if (el.type === 'radio') return el.checked ? el.value : undefined;
    if (el.tagName === 'SELECT' && el.multiple) return Array.from(el.selectedOptions).filter(o=>!o.matches(':disabled')).map(o=>o.value);
    if (el.type === 'file') return el.multiple ? Array.from(el.files||[]) : (el.files && el.files[0] ? el.files[0] : null);
    if (el.tagName === 'SELECT' && el.selectedOptions[0]?.matches(':disabled')) return '';
    return el.value;
  };
  const formValuesFromEl = (formEl, unconditional = false) => {
    const out = Object.create(null);
    for (const [name, all] of groupedControls(formEl)) {
      const controls = all.filter(c => !c.matches(':disabled') && !(unconditional && c.closest('[data-ld-condition]')));
      if (!controls.length) continue;
      if (all.every(c => c.type === 'radio')) {
        out[name] = controls.find(c => c.checked)?.value ?? '';
      } else if ((all.length > 1 || all[0]._ldField?.checkboxGroup) && all.every(c => c.type === 'checkbox')) {
        out[name] = controls.filter(c => c.checked).map(c => c.value);
      } else {
        const values = controls.map(readControlValue);
        out[name] = all.length === 1 && !controls[0]._ldField?.repeat ? values[0] : values;
      }
    }
    return out;
  };
  const setControlValue = (nodes = [], value) => {
    if (!nodes.length) return;
    const first = nodes[0];
    if (first.type === 'radio') { nodes.forEach(r => { r.checked = String(r.value) === String(value ?? ''); }); return; }
    if (first.type === 'checkbox') {
      if (nodes.length > 1 || first._ldField?.checkboxGroup) { const wanted = new Set(asArray(value).map(String)); nodes.forEach(c => { c.checked = wanted.has(String(c.value)); }); }
      else { first.checked = typeof value === 'boolean' ? value : String(value) === String(first.value || 'on'); }
      return;
    }
    if (first.tagName === 'SELECT' && first.multiple) { const wanted = new Set(asArray(value).map(String)); Array.from(first.options).forEach(o => { o.selected = wanted.has(String(o.value)); }); return; }
    if (first.type === 'file') {
      if (value == null || value === '') first.value = '';
      return;
    }
    nodes.forEach((el, idx) => {
      if (Array.isArray(value)) { if (value[idx] !== undefined) el.value = String(value[idx] ?? ''); }
      else if (idx === 0) el.value = value == null ? '' : String(value);
    });
  };
  const clearFieldError = (field) => {
    if (!field) return;
    if (field.errorEl) { field.errorEl.textContent = ''; }
    const target = field.ariaEl || field.groupEl || field.control;
    if (target) { target.removeAttribute('aria-invalid'); wireDescribedBy(target, [field.dropHintId,field.helpEl && field.helpEl.textContent ? field.helpEl.id : null].filter(Boolean)); }
    field.wrap && field.wrap.classList.remove('ld-field-has-error');
  };
  const showFieldError = (field, msg) => {
    if (!field) return;
    if (field.errorEl) field.errorEl.textContent = msg || '';
    const target = field.ariaEl || field.groupEl || field.control;
    if (target) { target.setAttribute('aria-invalid', 'true'); wireDescribedBy(target, [field.dropHintId,field.helpEl && field.helpEl.textContent ? field.helpEl.id : null, field.errorEl && field.errorEl.id].filter(Boolean)); }
    field.wrap && field.wrap.classList.toggle('ld-field-has-error', !!msg);
  };
  const CHECKS = ['badInput','valueMissing','typeMismatch','patternMismatch','tooLong','tooShort','rangeUnderflow','rangeOverflow','stepMismatch'];
  const defaultFieldMessage = (el, lang) => {
    const failed = CHECKS.find(k => el.validity?.[k]), key = 'ld.valid.'+(failed === 'typeMismatch' ? el.type : failed);
    if (!failed || !lang.given(key)) return el.validationMessage || lang.text('ld.check.field');
    const limit = v => !v ? undefined : ['number','range'].includes(el.type) ? Number(v) : el.type === 'date' ? new Date(v+'T00:00') : v;
    return lang.text(key, {min:limit(el.min), max:limit(el.max), step:Number(el.step) || undefined, length:el.value.length, count:failed === 'tooShort' ? el.minLength : failed === 'tooLong' ? el.maxLength : undefined});
  };
  const makeFieldWrap = (opts, control, kind) => {
    const wrap = h('div', {class:'ld-field ld-field-' + (kind||'input')});
    const id = fieldId(control.id || opts.id);
    control.id = id;
    if (opts.name != null) control.setAttribute('name', String(opts.name));
    if (opts.disabled === true) control.disabled = true;
    if (opts.readOnly === true || opts.readonly === true) control.readOnly = true;
    if (opts.required === true) control.required = true;
    if (opts.autocomplete != null) control.setAttribute('autocomplete', String(opts.autocomplete));
    if (opts.placeholder != null && ('placeholder' in control)) control.placeholder = String(opts.placeholder);
    if (opts.min != null) control.setAttribute('min', String(opts.min));
    if (opts.max != null) control.setAttribute('max', String(opts.max));
    if (opts.step != null) control.setAttribute('step', String(opts.step));
    if (opts.minLength != null) control.setAttribute('minlength', String(opts.minLength));
    if (opts.maxLength != null) control.setAttribute('maxlength', String(opts.maxLength));
    if (opts.pattern != null) control.setAttribute('pattern', String(opts.pattern));
    if (opts.accept != null) control.setAttribute('accept', String(opts.accept));
    if (opts.multiple === true) control.multiple = true;
    if (opts.rows != null) control.setAttribute('rows', String(opts.rows));
    if (opts.inputMode != null) control.setAttribute('inputmode', String(opts.inputMode));
    if (opts.ariaLabel != null) control.setAttribute('aria-label', String(opts.ariaLabel));
    const label = opts.label != null ? fieldLabel(opts.label, id, opts.required === true) : null;
    const help = opts.help != null ? h('div', {class:'ld-field-help', id: nextId('ldh'), text:String(opts.help)}) : null;
    const error = h('div', {class:'ld-field-error', id: nextId('lde'), 'aria-live':'polite'});
    if (help) wireDescribedBy(control, [help.id]);
    if (label) wrap.appendChild(label);
    wrap.appendChild(control);
    if (help) wrap.appendChild(help);
    wrap.appendChild(error);
    const field = {wrap, control, labelEl:label, helpEl:help, errorEl:error, opts, kind, name:opts.name!=null?String(opts.name):''};
    const emit = (type) => { const fn = type === 'input' ? opts.onInput : opts.onChange; if (typeof fn === 'function') fn(readControlValue(control), {field, control, form: field._form || null}); };
    control.addEventListener('input', ()=>{ if (field.disposed) return; clearFieldError(field); emit('input'); });
    control.addEventListener('change', ()=>{ if (field.disposed) return; if (!field._form) clearFieldError(field); emit('change'); });

    control._ldField = field;
    return field;
  };
  const buildInputField = (opts={}) => {
    const type = String(opts.type || 'text').toLowerCase();
    const ctrl = h('input', {class:'ld-input', type});
    if (type !== 'file') {
      ctrl.defaultValue = String(opts.defaultValue ?? opts.value ?? '');
      if (opts.value != null) ctrl.value = String(opts.value);
    }
    if (type === 'hidden') {
      const wrap = h('div', {class:'ld-field ld-field-hidden', style:'display:none'});
      ctrl.disabled = !!opts.disabled;
      if (opts.name != null) ctrl.name = String(opts.name);
      if (opts.id) ctrl.id = fieldId(opts.id);
      wrap.appendChild(ctrl);
      const field = {wrap, control:ctrl, labelEl:null, helpEl:null, errorEl:null, opts, kind:'hidden', name:opts.name!=null?String(opts.name):''};
      ctrl._ldField = field;
      return field;
    }
    const field = makeFieldWrap(opts, ctrl, type === 'file' ? 'file' : 'input');
    if (Array.isArray(opts.list) && ctrl.type !== 'file') {
      const list = h('datalist', {id:nextId('ld-list')});
      for (const o of collectOptions(opts.list)) list.append(h('option', {value:o.value, label:o.label}));
      ctrl.setAttribute('list', list.id);
      field.wrap.append(list);
    }
    return field;
  };
  const buildTextareaField = (opts={}) => {
    const ctrl = h('textarea', {class:'ld-textarea'});
    const val = opts.value != null ? opts.value : opts.defaultValue;
    if (val != null) { ctrl.value = String(val); }
    ctrl.defaultValue = String(opts.defaultValue ?? opts.value ?? '');
    return makeFieldWrap(opts, ctrl, 'textarea');
  };
  const buildSelectField = (opts={}) => {
    const ctrl = h('select', {class:'ld-select'});
    if (opts.multiple) ctrl.multiple = true;
    if (opts.placeholder != null && !opts.multiple) {
      const ph = h('option', {value:'', text:String(opts.placeholder)});
      ph.disabled = !!opts.required; ph.selected = opts.value == null && opts.defaultValue == null;
      ctrl.appendChild(ph);
    }
    const choices = [];
    const parents = new Map();
    for (const item of opts.options || []) {
      if (Array.isArray(item?.options)) {
        const group = h('optgroup', {label:String(item.label ?? '')});
        group.disabled = !!item.disabled;
        for (const o of collectOptions(item.options)) { choices.push(o); parents.set(o,group); }
      } else {
        const o = collectOptions([item])[0];
        choices.push(o);
        parents.set(o,ctrl);
      }
    }
    const defaults = opts.defaultValue ?? opts.value;
    const selected = new Set(asArray(defaults).map(String));
    for (const o of choices) {
      const opt = h('option', {value:o.value, text:o.label});
      opt.disabled = !!o.disabled;
      opt.defaultSelected = defaults == null ? !!o.selected : selected.has(o.value);
      const parent = parents.get(o);
      if (parent === ctrl) ctrl.append(opt);
      else { parent.append(opt); ctrl.append(parent); }
    }
    if (!ctrl.multiple && opts.placeholder != null) {
      ctrl.options[0].defaultSelected = defaults == null ? !choices.some(o => o.selected) : defaults === '';
    }
    if (opts.value != null) {
      if (ctrl.multiple) {
        const wanted = new Set(asArray(opts.value).map(String));
        for (const o of ctrl.options) o.selected = wanted.has(o.value);
      } else ctrl.value = String(opts.value);
    }
    return makeFieldWrap(opts, ctrl, 'select');
  };
  const buildCheckboxField = (opts={}) => {
    const ctrl = h('input', {class:'ld-check-input', type:'checkbox'});
    ctrl.value = opts.value != null ? String(opts.value) : 'on';
    const checked = !!(opts.checked ?? opts.defaultChecked ?? false);
    ctrl.defaultChecked = !!(opts.defaultChecked ?? checked);
    ctrl.checked = checked;
    ctrl.indeterminate = !!opts.indeterminate;
    if (opts.ariaLabel != null) ctrl.setAttribute('aria-label', String(opts.ariaLabel));
    const wrap = h('div', {class:'ld-field ld-field-checkbox'});
    const id = fieldId(opts.id); ctrl.id = id;
    if (opts.name != null) ctrl.name = String(opts.name);
    if (opts.required === true) ctrl.required = true;
    if (opts.disabled === true) ctrl.disabled = true;
    const row = h('div', {class:'ld-check-row'});
    const label = opts.label != null ? fieldLabel(opts.label, id, opts.required === true) : null;
    const help = opts.help != null ? h('div', {class:'ld-field-help', id: nextId('ldh'), text:String(opts.help)}) : null;
    const error = h('div', {class:'ld-field-error', id: nextId('lde'), 'aria-live':'polite'});
    row.append(ctrl); if (label) row.append(label); wrap.append(row);
    if (help) { wireDescribedBy(ctrl, [help.id]); wrap.append(help); } wrap.append(error);
    const field = {wrap, control:ctrl, labelEl:label, helpEl:help, errorEl:error, opts, kind:'checkbox', name:opts.name!=null?String(opts.name):''};
    ctrl.addEventListener('change', ()=>{ if (field.disposed) return; if (!field._form) clearFieldError(field); if (typeof opts.onChange==='function') opts.onChange(readControlValue(ctrl), {field, control:ctrl, form:field._form||null}); });
    ctrl.addEventListener('input', ()=>{ if (field.disposed) return; clearFieldError(field); if (typeof opts.onInput==='function') opts.onInput(readControlValue(ctrl), {field, control:ctrl, form:field._form||null}); });
    ctrl._ldField = field; return field;
  };
  const buildActions = (opts={}) => {
    const wrap = h('div', {class:'ld-actions'});
    const button = (spec, type, fallback, primary = false) => {
      if (!spec) return;
      const b = typeof spec === 'object' ? spec : {label:spec === true ? fallback : spec};
      const btn = h('button', {
        type, text:String(b.label ?? fallback),
        class:'ld-btn' + ((b.primary ?? primary) ? ' ld-btn-primary' : '')
      });
      if (b.name != null) btn.name = String(b.name);
      if (b.value != null) btn.value = String(b.value);
      btn.disabled = !!b.disabled;
      if (typeof b.onClick === 'function') btn.addEventListener('click', b.onClick);
      wrap.append(btn);
    };
    button(opts.submit ?? opts.submitLabel ?? word('ld.form.submit'), 'submit', word('ld.form.submit'), true);
    button(opts.reset ?? opts.resetLabel, 'reset', word('ld.form.reset'));
    for (const b of asArray(opts.buttons)) button(b, b.type || 'button', word('ld.form.button'));
    return {wrap, control:wrap, kind:'actions', name:''};
  };

  const buildRadioGroupField = (opts={}) => {
    const wrap = h('div', {class:'ld-field ld-field-radio-group'});
    const gid = fieldId(opts.id);
    const legend = opts.label != null ? h('div', {class:'ld-field-label', id: gid + '-label', text:String(opts.label)}) : null;
    if (legend && opts.required === true) legend.append(h('span',{class:'ld-field-req','aria-hidden':'true',text:'*'}));
    const group = h('div', {class:'ld-radio-group', role:'radiogroup', id:gid});
    if (opts.required) group.setAttribute('aria-required', 'true');
    if (legend) group.setAttribute('aria-labelledby', legend.id);
    if (opts.ariaLabel != null) group.setAttribute('aria-label', String(opts.ariaLabel));
    const name = opts.name != null ? String(opts.name) : nextId('ldr');
    const options = collectOptions(opts.options);
    const val = opts.value != null ? String(opts.value) : (opts.defaultValue != null ? String(opts.defaultValue) : '');
    const radios = [];
    options.forEach((o, i) => {
      const row = h('label', {class:'ld-check-row ld-field-option'});
      const r = h('input', {class:'ld-field-radio', type:'radio', name, value:o.value});
      r.disabled = !!(opts.disabled || o.disabled);
      r.required = !!opts.required && !r.disabled;
      const baseline = opts.defaultValue ?? opts.value;
      r.defaultChecked = baseline == null ? !!o.selected : String(baseline) === o.value;
      r.checked = opts.value == null ? r.defaultChecked : val === o.value;
      const txt = h('span', {class:'ld-option-label', text:o.label});
      row.append(r, txt);
      group.appendChild(row);
      radios.push(r);
    });
    const help = opts.help != null ? h('div', {class:'ld-field-help', id: nextId('ldh'), text:String(opts.help)}) : null;
    const error = h('div', {class:'ld-field-error', id: nextId('lde'), 'aria-live':'polite'});
    if (legend) wrap.appendChild(legend);
    wrap.appendChild(group);
    if (help) { group.setAttribute('aria-describedby', help.id); wrap.appendChild(help); }
    wrap.appendChild(error);
    const first = radios.find(r => !r.disabled) || radios[0] || group;
    const field = {wrap, control:first, controls:radios, groupEl:group, labelEl:legend, helpEl:help, errorEl:error, opts, kind:'radio-group', name};
    radios.forEach(r => {
      r.addEventListener('change', ()=>{ if (field.disposed) return; if (!field._form) clearFieldError(field); if (typeof opts.onChange==='function') opts.onChange(readControlValue(group.querySelector('input[type="radio"]:checked')||r), {field, control:r, form:field._form||null}); });
      r._ldField = field;
    });
    field._isRadioGroup = true;
    return field;
  };

  const buildRangeField = (opts={}) => {
    const ctrl = h('input', {class:'ld-range', type:'range'});
    if (opts.min != null) ctrl.min = String(opts.min);
    if (opts.max != null) ctrl.max = String(opts.max);
    if (opts.step != null) ctrl.step = String(opts.step);
    const val = opts.value != null ? opts.value : opts.defaultValue;
    if (val != null) ctrl.defaultValue = String(opts.defaultValue ?? val);
    ctrl.value = val == null ? '' : String(val);
    const wrap = makeFieldWrap(opts, ctrl, 'range');
    if (opts.showValue) {
      const out = h('div', {class:'ld-field-help ld-range-value', text:String(ctrl.value)});
      wrap.syncOutput = () => { out.textContent = ctrl.value; };
      ctrl.addEventListener('input', wrap.syncOutput);
      wrap.wrap.insertBefore(out, wrap.errorEl);
    }
    return wrap;
  };

  const buildSwitchField = opts => {
    const field = buildCheckboxField(opts);
    field.control.setAttribute('role','switch');
    field.control.classList.add('ld-switch');
    return field;
  };
  const buildOutputField = opts => {
    const output = h('output', {class:'ld-output'});
    if (opts.for) output.setAttribute('for', asArray(opts.for).join(' '));
    output.defaultValue = String(opts.defaultValue ?? opts.value ?? '');
    output.value = String(opts.value ?? output.defaultValue);
    return makeFieldWrap(opts, output, 'output');
  };
  const buildCheckboxGroup = (opts={}) => {
    const field = buildRadioGroupField({...opts,required:false,onChange:null,value:null,defaultValue:null});
    field.opts = opts;
    field.kind = 'checkbox-group';
    field.checkboxGroup = true;
    field._isRadioGroup = false;
    field.groupEl.setAttribute('role','group');
    field.groupEl.className = 'ld-checkbox-group';
    const choices = collectOptions(opts.options);
    const defaults = asArray(opts.defaultValue ?? opts.value ?? choices.filter(o=>o.selected).map(o=>o.value)).map(String);
    const current = asArray(opts.value ?? defaults).map(String);
    field.controls.forEach((c,i)=>{
      c.type = 'checkbox';
      c.className = 'ld-check-input';
      c.defaultChecked = defaults.includes(c.value);
      c.checked = current.includes(c.value);
      for (const event of ['input','change']) c.addEventListener(event,()=>{
        if (field.disposed) return;
        const selected = field.controls.filter(x=>x.checked && !x.matches(':disabled')).map(x=>x.value);
        opts[event === 'input' ? 'onInput' : 'onChange']?.(selected,{field,control:c,form:field._form});
      });
    });
    return field;
  };
  const fragmentOf = nodes => {
    const all = document.createDocumentFragment();
    for (const node of Array.from(nodes)) all.append(node);
    return all;
  };
  const optionOff = option => option.disabled || !!option.closest('optgroup[disabled]');
  const foldText = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const buildComboboxField = (opts={}) => {
    if (opts.multiple) throw new TypeError('A combobox holds one value.');
    const o = {...opts, placeholder:opts.placeholder ?? '', searchable:false, counter:false};
    let search = typeof opts.options === 'function' ? opts.options : null;
    if (search) {
      const known = [...opts.known || []], values = new Set(known.flatMap(x => collectOptions(Array.isArray(x?.options) ? x.options : [x])).map(x => x.value));
      const unknown = [...new Set([opts.defaultValue, opts.value].filter(v => v != null && v !== '').map(String))].filter(v => !values.has(v));
      o.options = [...known, ...unknown];
      o.values = values;
    }
    const field = buildSelectField(o), {wrap, control:c, labelEl, helpEl} = field;
    const lang = language, resultText = o.resultText || (n => n ? lang.text('ld.combobox.count', {count:n}) : lang.text('ld.combobox.none'));
    if (!Array.from(c.options).some(x => x.defaultSelected)) {
      const start = o.value == null ? 0 : Math.max(0, c.selectedIndex);
      c.options[0].defaultSelected = true;
      c.selectedIndex = start;
    }
    const input = h('input', {class:'ld-input ld-combobox-input', type:'text', id:nextId('ld-combo'), role:'combobox', autocomplete:'off',
      autocapitalize:'none', spellcheck:'false', placeholder:o.placeholder, 'aria-autocomplete':'list', 'aria-expanded':'false'});
    const list = h('div', {class:'ld-combobox-list', role:'listbox', id:nextId('ld-options')});
    const empty = h('div', {class:'ld-combobox-empty', 'aria-hidden':'true'});
    const popup = h('div', {class:'ld-combobox-popup'}, list, empty);
    const count = h('span', {class:'ld-sronly', role:'status'});
    if (popup.showPopover) popup.popover = 'manual'; else popup.hidden = true;
    input.setAttribute('aria-controls', list.id);
    if (labelEl) { labelEl.htmlFor = input.id; labelEl.id = nextId('ld-label'); list.setAttribute('aria-labelledby', labelEl.id); }
    else list.setAttribute('aria-label', String(o.ariaLabel || o.name || lang.text('ld.combobox.name')));
    if (o.ariaLabel != null) input.setAttribute('aria-label', String(o.ariaLabel));
    wireDescribedBy(input, [helpEl?.id]);
    c.classList.add('ld-sronly'); c.tabIndex = -1; c.setAttribute('aria-hidden', 'true');
    const box = h('div', {class:'ld-combobox'});
    c.before(box); box.append(input, c, popup, count);
    wrap.classList.add('ld-field-combobox');
    Object.assign(field, {kind:'combobox', opts:o, box, ariaEl:input});

    let opened = null, typing = false, shown = null, active = null, rows = [];
    let phase = 'idle', asked = null, found = null, request = null, delay, slow, slowly = false, composing = false, held = false;
    const number = (value, normal) => value != null && value !== '' && Number(value) >= 0 ? Number(value) : normal;
    const least = number(o.searchMin, 1);
    const words = {more:n => n === 1 ? lang.text('ld.combobox.type') : lang.text('ld.combobox.least', {count:n}), searching:lang.text('ld.combobox.searching'),
      failed:lang.text('ld.combobox.failed'), choose:lang.text('ld.combobox.choose'), ...o.searchText};
    const halt = () => {
      const old = request;
      request = found = asked = null; phase = 'idle'; slowly = false;
      clearTimeout(delay); clearTimeout(slow);
      old?.abort();
    };
    const native = key => Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, key);
    const usable = option => (c.contains(option) || !!found?.contains(option)) && !optionOff(option);
    const labelOf = option => !option || option === c.options[0] || !usable(option) ? '' : option.text;
    const highlight = el => {
      active?.classList.remove('ld-active');
      active = el || null;
      if (!active) { input.removeAttribute('aria-activedescendant'); return; }
      active.classList.add('ld-active');
      input.setAttribute('aria-activedescendant', active.id);
      active.scrollIntoView({block:'nearest'});
    };
    const render = () => {
      const query = typing ? foldText(input.value) : '', keep = active?._ldOption;
      const fits = !search ? x => !query || foldText(x.text).includes(query) : found ? () => true : x => !query && (x._ldKnown || x.selected);
      const chosen = x => search ? c.selectedIndex > 0 && x.value === c.value : x.selected;
      let id = 0;
      rows = [];
      const row = option => {
        const el = h('div', {class:'ld-combobox-option', role:'option', id:list.id + '-' + id++, 'aria-selected':String(chosen(option)), text:option.text});
        if (option.matches(':disabled')) el.setAttribute('aria-disabled', 'true'); else rows.push(el);
        el._ldOption = option;
        return el;
      };
      const parts = (found ? Array.from(found.children) : Array.from(c.children).slice(1)).map(child => {
        const group = child.tagName === 'OPTGROUP';
        const found = Array.from(group ? child.children : [child]).filter(fits).map(row);
        if (!group || !found.length) return found;
        const name = h('div', {class:'ld-combobox-group', role:'presentation', id:list.id + '-group-' + id++, text:child.label});
        return h('div', {role:'group', 'aria-labelledby':name.id}, name, found);
      });
      list.replaceChildren(fragmentOf(parts.flat()));
      list.hidden = !id;
      if (search) report();
      else {
        empty.textContent = id ? '' : resultText(0);
        count.textContent = typing ? resultText(list.querySelectorAll('[role=option]').length) : '';
      }
      input.setAttribute('aria-expanded', String(!!id));
      place();
      highlight(rows.find(el => el._ldOption === keep || search && keep && el._ldOption.value === keep.value));
    };
    const report = () => {
      const n = list.querySelectorAll('[role=option]').length, wait = phase === 'wait';
      const text = String(phase === 'failed' ? words.failed : phase === 'idle' ? typeof words.more === 'function' ? words.more(least) : words.more :
        wait ? composing ? '' : words.searching : n ? '' : resultText(0));
      const aloud = phase === 'done' ? String(resultText(n)) : wait && !slowly ? '' : text;
      empty.textContent = text;
      if (count.textContent !== aloud) count.textContent = aloud;
      list.setAttribute('aria-busy', String(wait));
    };
    const ask = again => {
      const text = typing ? input.value.trim() : '';
      if (!again && !composing && text === asked && (phase === 'wait' || phase === 'done')) { render(); return; }
      halt();
      if (composing) phase = 'wait';
      else if ([...text].length >= least) {
        phase = 'wait'; asked = text;
        slow = setTimeout(() => { slowly = true; if (opened) report(); }, 1000);
        delay = setTimeout(() => {
          if (!input.getClientRects().length || input.matches(':disabled')) { close(); return; }
          const mine = request = new AbortController();
          const finish = work => value => {
            if (request !== mine) return;
            try { work(value); } catch (err) { fail(err); }
            request = null; clearTimeout(slow);
            if (!opened || !input.getClientRects().length || input.matches(':disabled')) close(); else render();
          };
          const fail = err => { phase = 'failed'; found = null; highlight(null); console.error('[LimeDOM.combobox] search failed:', err); };
          new Promise(done => done(search(text, {signal:mine.signal}))).then(finish(answer => {
            if (!Array.isArray(answer)) throw new TypeError('A combobox search needs an array of options.');
            found = buildSelectField({options:answer}).control; phase = 'done';
            for (const option of c.options) if (option._ldRaw) {
              const same = Array.from(found.options).find(x => x.value === option.value);
              if (same) { option.text = same.text; option._ldRaw = false; }
            }
          }), finish(fail));
        }, typing && !again ? number(o.searchDelay, 250) : 0);
      }
      render();
    };
    const ensure = value => {
      const text = String(value ?? '');
      if (!search || !text || Array.from(c.options).some(x => x.value === text)) return;
      const option = h('option', {value:text, text:field.labels.get(text) ?? text});
      option._ldRaw = !field.labels.has(text);
      c.append(option);
    };
    const adopt = option => {
      if (c.contains(option)) return option;
      let own = Array.from(c.options).find(x => x.value === option.value && (!x.index || !optionOff(x)));
      if (!own) c.append(own = h('option', {value:option.value}));
      if (own !== c.options[0]) { own.text = option.text; own._ldRaw = false; }
      return own;
    };
    const hold = () => { close(true); held = true; showFieldError(field, field.unfinished()); field.noted?.(); };
    const release = () => {
      if (!held) return;
      held = false;
      if (field.disposed) return;
      clearFieldError(field);
      if (field._touched && !input.matches(':disabled')) field._form?._validateField(field, field._form.values());
      field.noted?.();
    };
    const place = () => {
      const view = document.documentElement, at = input.getBoundingClientRect();
      const below = view.clientHeight - at.bottom - 12, above = at.top - 12, scrolled = popup.scrollTop;
      popup.style.maxHeight = 'none';
      const up = below < Math.min(popup.scrollHeight, 200) && above > below;
      Object.assign(popup.style, {maxHeight:Math.max(80, Math.min(320, up ? above : below)) + 'px', width:at.width + 'px', left:at.left + 'px',
        top:up ? 'auto' : at.bottom + 4 + 'px', bottom:up ? view.clientHeight - at.top + 4 + 'px' : 'auto'});
      popup.scrollTop = scrolled;
    };
    const sync = () => {
      if (search && (typing && c.value !== shown || (typing || opened) && c.matches(':disabled'))) { close(); return; }
      if (c.selectedIndex && !usable(c.selectedOptions[0] || null)) native('selectedIndex').set.call(c, 0);
      if (!typing || c.value !== shown) { typing = false; input.value = labelOf(c.selectedOptions[0]); }
      shown = c.value;
      input.defaultValue = labelOf(Array.from(c.options).filter(x => x.defaultSelected).pop());
      input.disabled = c.disabled;
      input.setAttribute('aria-required', String(c.required));
      if (search) for (const x of c.options) if (x.index && (x.selected || x.defaultSelected) && !x._ldRaw) field.labels.set(x.value, x.text);
      if (opened) render();
    };
    const close = keep => {
      if (opened) {
        opened.abort(); opened = null;
        if (popup.popover) { if (popup.matches(':popover-open')) popup.hidePopover(); } else popup.hidden = true;
        input.setAttribute('aria-expanded', 'false');
        highlight(null); count.textContent = '';
      }
      halt();
      if (keep !== true) typing = false;
      sync();
      if (keep !== true) release();
    };
    const open = () => {
      if (opened || field.disposed || input.readOnly || input.matches(':disabled') || !input.isConnected) return;
      opened = new AbortController();
      const on = {signal:opened.signal, capture:true, passive:true};
      const follow = e => {
        if (!input.getClientRects().length || input.matches(':disabled')) close();
        else if (e.type === 'pointerdown') { if (!e.composedPath().includes(box)) leave(); }
        else if (e.target !== popup) place();
      };
      window.addEventListener('scroll', follow, on); window.addEventListener('resize', follow, on);
      document.addEventListener('pointerdown', follow, on);
      if (popup.popover) popup.showPopover(); else popup.hidden = false;
      if (search) { release(); ask(); } else render();
      if (!typing) highlight(rows.find(el => el._ldOption.selected));
    };
    const choose = option => {
      const stale = option !== c.options[0] && !usable(option);
      if (stale || field.disposed || input.readOnly || input.matches(':disabled')) { close(); return; }
      if (search) option = adopt(option);
      const changed = c.selectedOptions[0] !== option;
      if (changed) native('selectedIndex').set.call(c, option.index);
      close();
      if (!changed) return;
      c.dispatchEvent(new Event('input', {bubbles:true}));
      if (!field.disposed) c.dispatchEvent(new Event('change', {bubbles:true}));
    };
    const leave = (single=false) => {
      if (held) return;
      if (search && c.matches(':disabled')) { close(); return; }
      const query = foldText(input.value);
      if (search && typing && query && (phase === 'wait' || phase === 'failed') && foldText(labelOf(c.selectedOptions[0])) !== query) { hold(); return; }
      const all = !typing || !query ? [] : search ? Array.from(found?.options || []).filter(usable) :
        Array.from(c.options).slice(1).filter(x => usable(x) && foldText(x.text).includes(query));
      const exact = all.filter(x => foldText(x.text) === query);
      const match = !typing ? null : !query ? c.options[0] : exact.length === 1 ? exact[0] : single && all.length === 1 ? all[0] : null;
      if (match) choose(match); else close();
    };
    const move = (step, from) => {
      if (rows.length) highlight(rows[(from + step + rows.length) % rows.length]);
    };
    input.addEventListener('keydown', e => {
      if (e.isComposing || e.ctrlKey || e.metaKey) return;
      const at = rows.indexOf(active);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const down = e.key === 'ArrowDown';
        e.preventDefault();
        if (e.altKey) { if (down) open(); else close(); return; }
        if (opened && down && !active && phase === 'failed') { ask(true); return; }
        if (opened) { move(down ? 1 : -1, at < 0 && !down ? 0 : at); return; }
        open();
        if (!active) move(down ? 0 : -1, 0);
      } else if (!opened && !(held && e.key === 'Escape')) return;
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (active) choose(active._ldOption);
        else if (typing && input.value.trim() && phase === 'failed') ask(true);
        else if (!typing || !input.value.trim() || phase !== 'wait') leave(true);
      }
      else if (e.key === 'Tab' && active) choose(active._ldOption);
    });
    input.addEventListener('input', e => {
      e.stopPropagation(); typing = true; composing = e.isComposing; highlight(null);
      if (!opened) open(); else if (search) ask(); else render();
    });
    if (search) input.addEventListener('compositionend', () => { composing = false; if (opened && typing) ask(); });
    input.addEventListener('change', e => e.stopPropagation());
    input.addEventListener('mousedown', e => { if (!opened && !e.button) input.setSelectionRange(0, 0); });
    input.addEventListener('click', () => { if (!opened) { open(); if (opened) input.select(); } else if (phase === 'failed') ask(true); });
    input.addEventListener('focusin', () => { if (opened && popup.popover && !popup.matches(':popover-open')) close(); });
    input.addEventListener('focusout', () => { if (!input.matches(':focus')) leave(); });
    popup.addEventListener('mousedown', e => e.preventDefault());
    list.addEventListener('click', e => {
      const el = e.target.closest('[role=option]');
      if (el && el.getAttribute('aria-disabled') !== 'true') choose(el._ldOption);
    });
    c.addEventListener('input', sync); c.addEventListener('change', sync);
    c.focus = options => input.focus(options);
    c.addEventListener('focus', () => input.focus());
    for (const key of ['value','selectedIndex','disabled','required']) {
      const {get, set} = native(key);
      Object.defineProperty(c, key, {configurable:true, enumerable:true, get(){ return get.call(c); }, set(v){
        const old = get.call(c);
        if (key === 'value') ensure(v);
        set.call(c, v);
        if (key === 'value' && search && (typing || phase === 'wait')) close();
        else if (get.call(c) !== old) sync();
      }});
    }
    Object.defineProperty(c, 'readOnly', {configurable:true, get(){ return input.readOnly; }, set(v){ input.readOnly = !!v; if (search && v) close(); }});
    if (search) {
      field.labels = new Map();
      for (const x of c.options) if (x.index) x[o.values.has(x.value) ? '_ldKnown' : '_ldRaw'] = true;
      field.unfinished = () => held && String(words.choose || lang.text('ld.combobox.choose'));
      field.share = labels => {
        for (const [value, text] of field.labels) labels.set(value, text);
        field.labels = labels;
        for (const x of c.options) if (x._ldRaw && labels.has(x.value)) { x.text = labels.get(x.value); x._ldRaw = false; }
        sync();
      };
      field.setOptions = options => {
        const next = typeof options === 'function' ? null : buildSelectField({options}).control;
        close();
        if (!next) { search = options; return; }
        const old = Array.from(c.options).slice(1), fresh = Array.from(next.options), value = c.value;
        for (const x of fresh) { x._ldKnown = true; x.defaultSelected = old.some(y => y.defaultSelected && y.value === x.value); }
        const kept = old.filter(x => (x.selected || x.defaultSelected) && !fresh.some(y => y.value === x.value));
        for (const x of kept) x._ldKnown = false;
        c.replaceChildren(c.options[0], fragmentOf([...next.childNodes, ...kept]));
        native('selectedIndex').set.call(c, value ? Array.from(c.options).find(x => x.value === value && !optionOff(x))?.index ?? 0 : 0);
        sync();
      };
    }
    c.readOnly = o.readOnly === true || o.readonly === true;
    field.syncOutput = sync;
    field.mask = close;
    field.settle = () => { if (opened) leave(); else sync(); };
    const edits = new MutationObserver(sync);
    edits.observe(c, {childList:true, subtree:true, attributeFilter:['disabled']});
    track(c, null);
    onDispose(c, () => { field.disposed = true; edits.disconnect(); close(); });
    sync();
    return field;
  };
  const fieldBuilders = {
    combobox:buildComboboxField,
    checkboxGroup:buildCheckboxGroup,
    input:buildInputField, textarea:buildTextareaField, select:buildSelectField,
    checkbox:buildCheckboxField, switch:buildSwitchField, radioGroup:buildRadioGroupField,
    range:buildRangeField, file:opts => buildInputField({...opts, type:'file'}), output:buildOutputField
  };
  const bindFields = mount => Object.fromEntries(Object.entries(fieldBuilders).map(([key, build]) =>
    [key, (options = {}) => mount(build(options))]));
  const bindFileSelection = (field,listeners) => {
    const {control:c,opts:o}=field;
    let previous=[], pendingInput=null, writing=false;
    const assign=files=>{
      const transfer=new DataTransfer();
      for (const file of files) transfer.items.add(file);
      c.files=transfer.files;
    };
    const merge=(incoming,base)=>{
      if (!c.multiple) return incoming.slice(0,1);
      const files=o.append ? [...base,...incoming] : incoming;
      if (o.duplicates!==false) return files;
      const seen=new Set();
      return files.filter(file=>{
        const key=JSON.stringify([file.name,file.size,file.lastModified]);
        if (seen.has(key)) return false;
        seen.add(key); return true;
      });
    };
    const replace=files=>{
      if (field.disposed || c.matches(':disabled')) return;
      assign(files);
      writing=true;
      try {
        c.dispatchEvent(new Event('input',{bubbles:true}));
        if (!field.disposed) c.dispatchEvent(new Event('change',{bubbles:true}));
      } finally { writing=false; }
    };
    const browse=e=>{
      if (writing || !c.multiple || (!o.append && o.duplicates!==false)) return;
      const paired=e.type==='change' && pendingInput===c.files;
      pendingInput=null;
      if (paired || !c.files.length) return;
      const next=merge(Array.from(c.files),previous);
      if (next.length!==c.files.length || next.some((f,i)=>f!==c.files[i])) assign(next);
      if (e.type==='input') pendingInput=c.files;
    };
    let initial=true;
    const lang=language;
    const sync=()=>{
      const next=Array.from(c.files);
      if (!initial && next.length===previous.length && next.every((f,i)=>f===previous[i])) return false;
      initial=false;
      previous=next;
      if (count) count.textContent=previous.length===1 ? previous[0].name :
        previous.length ? lang.text('ld.file.count',{count:previous.length}) : lang.text('ld.file.none');
      return true;
    };
    let count=null;
    listeners.signal.addEventListener('abort',()=>{previous=[];pendingInput=null;},{once:true});
    if (typeof DataTransfer!=='function') return {sync,replace:null};
    for (const type of ['input','change']) c.addEventListener(type,browse,{...listeners,capture:true});
    if (o.dragDrop) {
      const zone=h('div',{class:'ld-file-drop'});
      const title=h('strong',{text:o.dropTitle ?? lang.text(c.multiple?'ld.file.dropMany':'ld.file.drop')});
      const hint=h('small',{text:o.dropHint ?? lang.text('ld.file.browse')});
      count=h('span',{class:'ld-file-count','aria-live':'polite'});
      if (!field.labelEl && !o.ariaLabel) c.setAttribute('aria-label',title.textContent);
      if (o.dropHint) {
        hint.id=nextId('ld-drop-hint');
        field.dropHintId=hint.id;
        wireDescribedBy(c,[field.helpEl?.id,hint.id].filter(Boolean));
      }
      c.before(zone);
      zone.append(title,hint,count,c);
      const over=e=>{
        e.preventDefault();
        const allow=!c.matches(':disabled') && Array.from(e.dataTransfer?.types || []).includes('Files');
        if (e.dataTransfer) e.dataTransfer.dropEffect=allow?'copy':'none';
        zone.classList.toggle('drag',allow);
      };
      zone.addEventListener('dragenter',over,listeners);
      zone.addEventListener('dragover',over,listeners);
      zone.addEventListener('dragleave',e=>{
        if (!(e.relatedTarget instanceof Node) || !zone.contains(e.relatedTarget)) zone.classList.remove('drag');
      },listeners);
      zone.addEventListener('drop',e=>{
        e.preventDefault();
        zone.classList.remove('drag');
        const files=Array.from(e.dataTransfer?.files || []);
        if (!files.length || c.matches(':disabled')) return;
        replace(merge(files,Array.from(c.files)));
      },listeners);
    }
    return {sync,replace};
  };
  const createFormApi = (opts={}, ownedCard=null) => {
    let destroyed=false, resetTimer;
    const lifetime=new AbortController();
    const releaseField=f=>{
      f.disposed=true;
      f._form=null;
      f.events?.abort();
      f.mask?.();
      f.releasePreview?.();
      f.savedFiles=null;
    };
    const formEl = h('form', {class:'ld-form'});
    formEl.noValidate = true;
    for (const attr of ['action','method','enctype','target','name']) {
      if (opts[attr] != null) formEl.setAttribute(attr, String(opts[attr]));
    }
    if (opts.id) formEl.id = fieldId(opts.id);
    if (opts.ariaLabel) formEl.setAttribute('aria-label', String(opts.ariaLabel));
    if (opts.autocomplete) formEl.setAttribute('autocomplete', String(opts.autocomplete));
    const fieldsWrap = h('div', {class:'ld-form-fields'});
    const status = h('div', {class:'ld-form-status', 'aria-live':'polite'});
    formEl.append(fieldsWrap, status);
    let meter = null;
    const lang = language, titled = (action, name) => lang.text('ld.action.named', {action, name:String(name)});
    const setProgress = (value, label) => {
      if (value === false) { meter?.el.remove(); meter = null; return; }
      if (!meter) { meter = makeProgress(opts.progressLabel ?? lang.text('ld.form.uploading'), null, lang); status.before(meter.el); }
      meter.set(value, typeof label === 'string' ? label : null);
    };
    const fields = [];
    let revision = 0;
    const repeats = new Map();
    const containers = new Map(), watchers = new Set(), groups = new Map(), connected = new Map(), labels = new Map();
    const condition = (el, options) => {
      if (options.when || options.disabledWhen) {
        el.dataset.ldCondition = '';
        containers.set(el,{gate:el,opts:options});
      }
    };
    const summary = opts.errorSummary ? h('div', {class:'ld-error-summary', role:'group'}) : null;
    if (summary) {
      summary.hidden = true;
      summary.setAttribute('aria-label', lang.text('ld.form.review'));
      formEl.prepend(summary);
    }
    const refreshSummary = () => {
      if (!summary) return;
      const invalid = fields.filter(f => f.errorEl?.textContent && !f.control.matches(':disabled'));
      summary.hidden = !invalid.length;
      const links = invalid.map(f => {
        if (!f.errorLink) {
          f.errorLink = h('button', {type:'button'});
          f.errorLink.addEventListener('click', () => f.control.focus());
        }
        const label = f.labelEl?.firstChild?.textContent || f.opts.ariaLabel || f.name || lang.text('ld.form.field');
        f.errorLink.textContent = label + ' · ' + f.errorEl.textContent;
        return f.errorLink;
      });
      summary.replaceChildren(...links);
    };
    const messageFor = (f, errors) => {
      if (!f.name || !errors || !Object.hasOwn(errors,f.name)) return '';
      const message = errors[f.name];
      if (!f.repeat || !Array.isArray(message)) return message;
      return message[repeats.get(f.name).rows.findIndex(row => row.field === f)];
    };

    let validationRun, submissionRun, submitResult, validationTimer;
    const syncGate = (state, source) => {
      const {gate,opts:o} = state;
      gate.hidden = state.hiddenOverride ?? (!!o.when && !o.when(source));
      gate.disabled = gate.hidden || (state.disabledOverride ?? (!!o.disabled || !!o.disabledWhen?.(source)));
    };
    const syncConditions = () => {
      const gated = fields.filter(f => f.gate || f.opts.requiredWhen || f.opts.disabledWhen || f.opts.readOnlyWhen);
      if (!gated.length && !containers.size) return;
      const gates = [...containers.values(), ...gated.filter(f => f.gate)];
      for (const state of gates) if (!state.opts.when && !state.opts.disabledWhen) syncGate(state);
      const source = formValuesFromEl(formEl, true);
      for (const state of gates) if (state.opts.when || state.opts.disabledWhen) syncGate(state,source);
      for (const f of gated) {
        const o = f.opts;
        if (f.controls) {
          f.control = f.controls.find(c => !c.disabled) || f.controls[0] || f.groupEl;
        }
        const required = o.requiredWhen && !f.checkboxGroup ? !!o.requiredWhen(source) : !!o.required;
        if (f._isRadioGroup) f.groupEl.setAttribute('aria-required', String(required));
        for (const c of f.controls || [f.control]) {
          if (f._isRadioGroup) c.required = required && !c.disabled;
          else if (o.requiredWhen && !f.checkboxGroup) c.required = required;
          if (o.readOnlyWhen) c.readOnly = !!o.readOnlyWhen(source);
        }
      }
      for (const f of fields) {
        if (f.control.matches(':disabled')) {
          f._touched = false;
          f.serverError = f.asyncError = '';
          if (f.unfinished) f.mask();
          clearFieldError(f);
        }
      }
    };
    const invalidate = () => {
      revision++;
      clearChecks();
      if (status.dataset.kind !== 'pending') setStatus('', null);
    };
    const pullAll = () => { for (const pull of [...connected.keys()]) pull(); };
    const notify = name => {
      pullAll();
      if (!watchers.size && !opts.onChange) return;
      const state = values();
      opts.onChange?.(state,name,apiObj);
      for (const fn of watchers) fn(state,name,apiObj);
    };
    const changed = (field, event) => {
      if (destroyed || field?.disposed) return;
      invalidate();
      const snapshot = values();
      for (const f of fields) {
        if (field && (f === field || (!field.repeat && field.name && f.name === field.name))) f.serverError = '';
        const mode = f.opts.validateOn || opts.validateOn;
        if (field === f && mode === event && event) f._touched = true;
        if (f._touched && (!mode || !event || mode === event)) validateField(f, snapshot);
      }
      refreshSummary();
      if (event !== 'change' || !field || !field.sawInput) notify(field?.groupName ?? field?.name);
      if (field) field.sawInput = event === 'input';
      const delay = field?.opts.debounce ?? opts.debounce;
      if (event && Number.isFinite(delay) && delay >= 0 && hasAsyncChecks()) {
        validationTimer = setTimeout(()=>validateAsync().catch(()=>setStatus(lang.text('ld.form.validationFailed'),'error')),delay);
      }
    };

    const settle = (list = fields) => { for (const f of [...list]) f.settle?.(); };
    const settleAll = () => { settle(); for (const {flush} of [...connected.values()]) flush(); };
    const matchesName = (f, name) => name == null || f.name === name || f.groupName === name;
    const isTouched = name => fields.some(f => matchesName(f, name) && f._touched);
    const isDirty = name => Array.from(groups.values()).some(g=>g.dirty(name)) || Array.from(repeats).some(([key,r]) =>
      (name == null || name === key) && r.rows.length !== r.defaults.length) || fields.some(f => {
      if (!matchesName(f, name) || f.kind === 'output' || f.groupName) return false;
      return (f.controls || [f.control]).some(c => {
        if (c.type === 'file') return c.files.length !== (f.savedFiles?.length || 0) ||
          Array.from(c.files).some((file,i)=>file!==f.savedFiles?.[i]);
        if (c.type === 'radio' || c.type === 'checkbox') return c.checked !== c.defaultChecked;
        if (c.tagName === 'SELECT') {
          const options = Array.from(c.options);
          if (c.multiple) return options.some(o => o.selected !== o.defaultSelected);
          const baseline = options.filter(o => o.defaultSelected).pop() ||
            options.find(o => !o.disabled && !o.closest('optgroup[disabled]'));
          return (c.selectedOptions[0] || undefined) !== (f.box && baseline && optionOff(baseline) ? c.options[0] : baseline);
        }
        if (c.type === 'hidden') return c.value !== String(f.opts.defaultValue ?? f.opts.value ?? '');
        return c.value !== f.resetValue;
      });
    });

    const addField = (field, container) => {
      if (destroyed) throw new Error('Form has been destroyed.');
      field.events=new AbortController();
      const listeners={signal:field.events.signal};
      if (!field.repeat && (repeats.has(field.name) || groups.has(field.name))) throw new TypeError('Name reserved by a repeat.');
      field._form = apiObj;
      if (!field.controls && field.control.tagName !== 'SELECT') {
        const c = field.control;
        const baseline = c.cloneNode(false);
        if (c.type !== 'file') baseline.value = c.defaultValue;
        field.resetValue = baseline.value;
      }
      fields.push(field);
      const o = field.opts, c = field.control;
      field.noted = refreshSummary;
      if (field.share) {
        const key = JSON.stringify([field.groupName, o.name]);
        if (!labels.has(key)) labels.set(key, new Map());
        field.share(labels.get(key));
      }
      if (o.prefix != null || o.suffix != null || o.clearable || o.reveal || o.button) {
        const line = h('div',{class:'ld-input-group'}), body = field.box || c;
        body.before(line);
        if (o.prefix != null) line.append(h('span',{text:String(o.prefix)}));
        line.append(body);
        if (o.suffix != null) line.append(h('span',{text:String(o.suffix)}));
        const action = (label,fn) => {
          const b = h('button',{type:'button',class:'ld-btn',text:label});
          b.addEventListener('click',()=>fn(b,c),listeners); line.append(b);
        };
        if (o.clearable) action(lang.text('ld.action.clear'),()=>{
          if (c.disabled || c.readOnly) return;
          c.value=''; c.dispatchEvent(new Event('input',{bubbles:true})); c.focus();
        });
        if (o.clearable && (o.label || o.ariaLabel)) {
          line.lastElementChild.setAttribute('aria-label',titled(lang.text('ld.action.clear'),o.label || o.ariaLabel));
        }
        if (o.reveal && c.type==='password') {
          action(lang.text('ld.action.show'),b=>{
            c.type=c.type==='password'?'text':'password';
            b.textContent=lang.text(c.type==='password'?'ld.action.show':'ld.action.hide');
            b.setAttribute('aria-pressed',String(c.type==='text'));
          });
          const reveal=line.lastElementChild;
          reveal.setAttribute('aria-label',lang.text('ld.form.showPassword'));
          reveal.setAttribute('aria-controls',c.id);
          reveal.setAttribute('aria-pressed','false');
          field.mask=()=>{c.type='password';reveal.textContent=lang.text('ld.action.show');reveal.setAttribute('aria-pressed','false');};
        }
        if (o.button) action(o.button.label,o.button.onClick);
      }
      if (o.searchable && c.tagName==='SELECT') {
        const search=h('input',{type:'search',class:'ld-input',placeholder:lang.text('ld.form.filter')});
        search.setAttribute('aria-label',o.label || o.name ? lang.text('ld.form.filterNamed',{name:String(o.label || o.name)}) : lang.text('ld.form.filter'));
        search.setAttribute('aria-controls',c.id);
        const filter=()=>{
          const q=search.value.trim().toLowerCase();
          for (const opt of c.options) opt.hidden=!!q && !opt.text.toLowerCase().includes(q);
        };
        search.addEventListener('input',e=>{e.stopPropagation(); filter();});
        search.addEventListener('change',e=>e.stopPropagation());
        c.before(search); field.syncOutput=filter;
      }
      const selection=c.type==='file' && (o.dragDrop || o.append || o.duplicates===false || o.sortable || o.preview || o.counter)
        ? bindFileSelection(field,listeners) : null;
      if (o.counter || selection) {
        const info = h('div',{class:'ld-field-help','aria-live':'polite'});
        if (!selection || o.preview || o.sortable || o.counter) field.wrap.append(info);
        const previews=new Set();
        const revoke=url=>{ if (previews.delete(url)) URL.revokeObjectURL(url); };
        field.releasePreview=()=>previews.forEach(revoke);
        field.syncOutput = () => {
          if (field.disposed) return;
          if (c.type!=='file') {
            info.textContent=c.maxLength>=0 ? lang.text('ld.form.remaining',{count:c.maxLength-c.value.length}) : lang.show(c.value.length);
            return;
          }
          if (selection && !selection.sync()) return;
          if (!info.parentNode) return;
          field.releasePreview();
          info.replaceChildren();
          Array.from(c.files).forEach((file,i)=>{
            const item=h('div',{class:'ld-file-item'});
            if (o.preview && !(file.size>o.maxFileSize) && /^image\/(png|jpeg|gif|webp|avif)$/.test(file.type)) {
              const img=h('img',{alt:''}), url=URL.createObjectURL(file);
              previews.add(url);
              img.onload=img.onerror=()=>revoke(url);
              img.src=url; item.append(img);
            }
            item.append(h('span',{class:'ld-file-name',text:file.name}));
            const action=(label,offset)=>{
              const b=h('button',{type:'button',class:'ld-btn',text:label});
              b.setAttribute('aria-label',titled(label,file.name));
              b.disabled=!selection?.replace || (offset!==0 && !c.files[i+offset]);
              b.addEventListener('click',()=>{
                if (field.disposed || c.matches(':disabled') || c.files[i]!==file) return;
                const files=Array.from(c.files);
                files.splice(i,1);
                if (offset) files.splice(i+offset,0,file);
                selection.replace(files);
                const target=offset && info.children[i+offset]?.querySelectorAll('button')[offset<0?0:1];
                (target && !target.disabled ? target : c).focus();
              });
              item.append(b);
            };
            if (o.sortable && c.multiple) { action(lang.text('ld.action.moveUp'),-1); action(lang.text('ld.action.moveDown'),1); }
            action(lang.text('ld.action.remove'),0); info.append(item);
          });
        };
        c.addEventListener('input',field.syncOutput,listeners);
        c.addEventListener('change',field.syncOutput,listeners);
        field.syncOutput();
      }
      field.wrap.addEventListener('focusout', event => {
        if (field.wrap.contains(event.relatedTarget)) return;
        field._touched = true;
        const mode = field.opts.validateOn || opts.validateOn;
        if (!mode || mode === 'blur') validateField(field, values());
        refreshSummary();
      },listeners);
      const recheck = e => changed(field,e.type);
      field.wrap.addEventListener('input', recheck,listeners);
      field.wrap.addEventListener('change', recheck,listeners);
      if (field.opts.when || field.opts.disabledWhen) {
        field.gate = h('fieldset', {class:'ld-conditional'});
        field.gate.dataset.ldCondition = '';
        field.gate.append(field.wrap);
      }
      container.insertBefore(field.gate || field.wrap, container.querySelector(':scope > .ld-actions'));
      syncConditions();
      return field.groupEl || field.control;
    };
    const addRepeat = (container, options = {}) => {
      const {name, label, minItems = 1, maxItems = Infinity, value = [],
        type = 'text', addLabel = lang.text('ld.action.add'), removeLabel = lang.text('ld.action.remove'), when, disabledWhen, ...input} = options;
      if (!name || typeof name !== 'string' || groupedControls(formEl).has(name) || repeats.has(name) || groups.has(name))
        throw new TypeError('A repeat needs a unique field name.');
      if (!['text','email','tel','url','search','number','date','time','textarea'].includes(type))
        throw new TypeError('Unsupported repeat input type.');
      if (!Number.isInteger(minItems) || minItems < 0 || maxItems < minItems ||
          !(Number.isInteger(maxItems) || maxItems === Infinity))
        throw new RangeError('Invalid repeat bounds.');
      const normalize = list => {
        if (!Array.isArray(list) || list.length > maxItems)
          throw new RangeError('Provide an array within maxItems.');
        return Array.from({length:Math.max(minItems, list.length)}, (_,i) => String(list[i] ?? ''));
      };
      const defaults = normalize(value);
      const el = h('fieldset', {class:'ld-fieldset ld-repeat'});
      el.disabled = !!options.disabled;
      condition(el,options);
      const title = String(label || name);
      const plus = h('button', {type:'button', class:'ld-btn', text:String(addLabel)});
      el.append(h('legend', {text:title}), plus);
      container.insertBefore(el, container.querySelector(':scope > .ld-actions'));
      const rows = [];
      const update = () => {
        plus.disabled = rows.length >= maxItems;
        rows.forEach(({field,remove},i) => {
          const caption = title + ' ' + (i + 1);
          field.labelEl.firstChild.textContent = caption;
          const c = field.control;
          const baseline = defaults[i] ?? '';
          if (c.defaultValue !== baseline) {
            const live = c.value;
            c.defaultValue = baseline;
            c.value = live;
            const probe = c.cloneNode(false);
            probe.value = baseline;
            field.resetValue = probe.value;
          }
          remove.setAttribute('aria-label', titled(removeLabel, caption));
          remove.disabled = rows.length <= minItems;
        });
      };
      const detach = index => {
        const [row] = rows.splice(index,1);
        releaseField(row.field);
        fields.splice(fields.indexOf(row.field),1);
        row.el.remove();
      };
      const append = text => {
        const line = h('div', {class:'ld-repeat-row'});
        el.insertBefore(line, plus);
        const build = type === 'textarea' ? buildTextareaField : buildInputField;
        const field = build({...input, disabled:false, id:undefined, type, name, label:title,
          value:text, defaultValue:defaults[rows.length] ?? ''});
        field.repeat = true;
        const control = addField(field, line);
        const remove = h('button', {type:'button', class:'ld-btn', text:String(removeLabel)});
        line.append(remove);
        const row = {field, remove, el:line};
        rows.push(row);
        remove.addEventListener('click', () => {
          if (repeats.get(name)?.el!==el) return;
          const index = rows.indexOf(row);
          if (index < 0 || rows.length <= minItems) return;
          detach(index);
          update();
          changed();
          (rows[Math.min(index,rows.length-1)]?.field.control || plus).focus();
        });
        return control;
      };
      const replace = list => {
        while (rows.length > list.length) detach(rows.length-1);
        while (rows.length < list.length) append(list[rows.length]);
        rows.forEach(({field},i) => {
          if (field.control.value !== list[i]) field.serverError='';
          field.control.value = list[i];
        });
        update();
      };
      plus.addEventListener('click', () => {
        if (repeats.get(name)?.el!==el) return;
        if (rows.length >= maxItems) return;
        const control = append('');
        update();
        changed();
        control.focus();
      });
      repeats.set(name,{normalize,replace,defaults,rows,el});
      const commit=list=>{
        if (repeats.get(name)?.el!==el) return false;
        replace(normalize(list)); changed(); return el;
      };
      const list=()=>rows.map(row=>row.field.control.value);
      el.addRow=(value='')=>commit([...list(),value]);
      el.removeRow=i=>{
        if (repeats.get(name)?.el!==el || !rows[i] || rows.length<=minItems) return false;
        rows[i].remove.click(); return el;
      };
      el.updateRow=(i,value)=>{
        if (!rows[i]) return false;
        const data=list();data[i]=value;return commit(data);
      };
      el.moveRow=(i,j)=>{
        if (!rows[i] || !rows[j]) return false;
        const data=list();data.splice(j,0,data.splice(i,1)[0]);return commit(data);
      };
      el.duplicateRow=i=>rows[i] ? el.addRow(list()[i]) : false;
      replace(defaults);
      syncConditions();
      return el;
    };
    const isPrivate = f => f.kind === 'hidden' || f.kind === 'output' || f.control.type === 'file' ||
      f.control.type === 'password' || String(f.opts.type).toLowerCase() === 'password';
    const addRepeatGroup = (container,o={})=>{
      const {name,build,minItems=1,maxItems=Infinity,label=name}=o;
      if (!name || typeof build!=='function' || groups.has(name) || repeats.has(name) || groupedControls(formEl).has(name))
        throw new TypeError('Provide a unique group name and build callback.');
      if (!Number.isInteger(minItems) || minItems<0 || maxItems<minItems || !(Number.isInteger(maxItems)||maxItems===Infinity))
        throw new RangeError('Invalid group bounds.');
      const normalize = list=>{
        if (!Array.isArray(list) || list.length>maxItems || list.some(x=>!x || typeof x!=='object' || Array.isArray(x)))
          throw new RangeError('Provide an array of row objects within maxItems.');
        return Array.from({length:Math.max(minItems,list.length)},(_,i)=>({...list[i]}));
      };
      const defaults=normalize(o.value ?? []), rows=[];
      const el=h('fieldset',{class:'ld-fieldset ld-repeat-group'});
      el.disabled=!!o.disabled;
      condition(el,o);
      const button=(caption,fn)=>{
        const b=h('button',{type:'button',class:'ld-btn',text:caption});
        b.addEventListener('click',fn); return b;
      };
      const plus=button(o.addLabel || lang.text('ld.action.add'),()=>api.add());
      el.append(h('legend',{text:String(label)}),plus);
      container.insertBefore(el,container.querySelector(':scope > .ld-actions'));
      const update=()=>{
        plus.disabled=rows.length>=maxItems;
        rows.forEach((r,i)=>{
          r.title.textContent=label+' '+(i+1);
          for (const btn of [r.up,r.down,r.copy,r.remove]) {
            btn.setAttribute('aria-label',btn.textContent+' '+r.title.textContent);
          }
          r.up.disabled=i===0; r.down.disabled=i===rows.length-1;
          r.remove.disabled=rows.length<=minItems; r.copy.disabled=plus.disabled;
          for (const [key,f] of r.members) {
            f.name=name+'['+i+']['+key+']';
            for (const c of f.controls || [f.control]) c.name=f.name;
          }
        });
      };
      const assign=(r,data)=>{
        for (const [key,f] of r.members) if (Object.hasOwn(data,key)) {
          if (f.control.type!=='file' || data[key]==null) setControlValue(f.controls || [f.control],data[key]);
          f.serverError=''; f.syncOutput?.();
        }
      };
      const append=data=>{
        if (!data || typeof data!=='object' || Array.isArray(data)) throw new TypeError('Expected a row object.');
        const box=h('fieldset',{class:'ld-fieldset'}), title=h('legend'), members=new Map();
        const r={box,title,members};
        box.append(title); el.insertBefore(box,plus);
        const index=()=>rows.indexOf(r);
        rows.push(r);
        const add=bindFields(f=>{
          const key=f.name;
          if (!key || members.has(key)) throw new TypeError('Row fields need unique names.');
          members.set(key,f);
          f.groupName=name;
          f.name=name+'['+index()+']['+key+']';
          for (const c of f.controls || [f.control]) c.name=f.name;
          return addField(f,box);
        });
        try { build({el:box,add}); }
        catch (err) { detach(index()); throw err; }
        const actions=h('div',{class:'ld-actions'});
        r.up=button(lang.text('ld.action.moveUp'),()=>api.move(index(),index()-1));
        r.down=button(lang.text('ld.action.moveDown'),()=>api.move(index(),index()+1));
        r.copy=button(lang.text('ld.action.duplicate'),()=>api.duplicate(index()));
        r.remove=button(lang.text('ld.action.remove'),()=>api.remove(index()));
        actions.append(r.up,r.down,r.copy,r.remove); box.append(actions);
        assign(r,data);
        return r;
      };
      const detach=i=>{
        const [r]=rows.splice(i,1);
        for (const f of r.members.values()) {
          releaseField(f);
          const index=fields.indexOf(f);
          if (index>=0) fields.splice(index,1);
        }
        r.box.remove();
      };
      const replace=(list,keep)=>{
        const split=()=>read().map((record,i)=>{
          const own=[];
          for (const [key,f] of rows[i].members) if (isPrivate(f)) { own.push([key,f,record[key]]); delete record[key]; }
          return {own,text:JSON.stringify(record)};
        });
        const old=keep ? split() : [];
        while (rows.length) detach(rows.length-1);
        for (const data of list) append(data);
        update();
        if (!old.length) return;
        const next=split(), same=next.length===old.length && next.every((row,i)=>row.text===old[i].text);
        const sole=text=>[old,next].every(list=>list.filter(row=>row.text===text).length===1);
        const from=next.map((row,i)=>same ? i : sole(row.text) ? old.findIndex(x=>x.text===row.text) : -1);
        next.forEach(({own},i)=>{
          for (const [key,f] of own) {
            const was=old[from[i]]?.own.find(x=>x[0]===key);
            if (!was || f.kind==='output' || Object.hasOwn(list[i],key)) continue;
            if (f.control.type==='file') f.control.files=was[1].control.files;
            else f.control.value=was[2];
            f.syncOutput?.();
          }
        });
      };
      const collect=state=>{
        const result=rows.map(r=>{
          const record=Object.create(null);
          for (const [key,f] of r.members) if (Object.hasOwn(state,f.name)) {
            record[key]=state[f.name]; delete state[f.name];
          }
          return record;
        });
        if (!el.matches(':disabled')) state[name]=result;
        return result;
      };
      const read=()=>rows.map(r=>{
        const record=Object.create(null);
        for (const [key,f] of r.members) {
          if (f.kind==='output') continue;
          if (f._isRadioGroup) record[key]=f.controls.find(c=>c.checked)?.value ?? '';
          else if (f.checkboxGroup) record[key]=f.controls.filter(c=>c.checked).map(c=>c.value);
          else record[key]=readControlValue(f.control);
        }
        return record;
      });
      let baseline=[];
      const same=(a,b)=>a===b || (Array.isArray(a) && Array.isArray(b) && a.length===b.length && a.every((v,i)=>v===b[i]));
      const dirty=target=>{
        const all=target==null || target===name;
        if (all && rows.length!==baseline.length) return true;
        const current=read();
        return rows.some((r,i)=>Array.from(r.members).some(([key,f])=>
          (all || f.name===target) && !same(current[i][key],baseline[i]?.[key])));
      };
      const restore=f=>{
        for (const [i,r] of rows.entries()) for (const [key,member] of r.members) {
          if (f!==member || !Object.hasOwn(baseline[i] || {},key)) continue;
          assign(r,{[key]:f.control.type==='file' ? null : baseline[i][key]});
          return true;
        }
        return false;
      };
      const save=()=>{
        const data=read();
        defaults.splice(0,defaults.length,...data);
        baseline=data;
      };
      const finish=i=>{
        update(); changed();
        (rows[i]?.box.querySelector('input:not(:disabled):not([type=hidden]),select,textarea') || plus).focus();
        return api;
      };
      const active=()=>groups.get(name)?.el===el;
      const api={el,
        add(data={}){ if (!active() || rows.length>=maxItems) return false; append(data); return finish(rows.length-1); },
        remove(i){ if (!active() || !rows[i] || rows.length<=minItems) return false; detach(i); return finish(Math.min(i,rows.length-1)); },
        move(i,j){
          if (active() && rows[i] && rows[j]) settle(rows[i].members.values());
          if (!active() || !rows[i] || !rows[j]) return false;
          rows.splice(j,0,rows.splice(i,1)[0]);
          for (const r of rows) for (const f of r.members.values()) if (f._isRadioGroup) {
            const temp=nextId('ld-row'); f.controls.forEach(c=>c.name=temp);
          }
          el.insertBefore(rows[j].box,rows[j+1]?.box || plus);
          return finish(j);
        },
        duplicate(i){ return active() && rows[i] ? api.add(read()[i]) : false; },
        update(i,data){ if (!active() || !rows[i]) return false; assign(rows[i],data); changed(); return api; }
      };
      groups.set(name,{el,collect,normalize,replace,defaults,save,dirty,restore});
      try { replace(defaults); syncConditions(); baseline=read(); }
      catch (err) {
        while (rows.length) detach(rows.length-1);
        groups.delete(name); containers.delete(el); el.remove(); throw err;
      }
      return api;
    };
    const bindContainer = container => {
      const add = bindFields(field => addField(field, container));
      add.row = ({columns=2}={})=>{
        const el = h('div',{class:'ld-form-row'});
        el.style.setProperty('--ld-columns',String(Math.min(6,Math.max(1,parseInt(columns)||2))));
        container.insertBefore(el,container.querySelector(':scope > .ld-actions'));
        return {el,add:bindContainer(el)};
      };
      add.repeat = options => addRepeat(container, options);
      add.repeatGroup = options => addRepeatGroup(container, options);
      add.tags = (options={})=>{
        const el=addRepeat(container,{...options,minItems:0,type:'text',addLabel:lang.text('ld.tags.add')});
        const editor=h('input',{class:'ld-input',type:'text',placeholder:lang.text('ld.tags.type')});
        editor.setAttribute('aria-label',options.label || lang.text('ld.tags.name'));
        const plus=el.lastElementChild;
        const insert=()=>{
          const value=editor.value.trim();
          if (!value || plus.disabled) return;
          const r=repeats.get(options.name);
          if (r?.el!==el) return;
          setValues({[options.name]:[...r.rows.map(x=>x.field.control.value),value]});
          editor.value=''; editor.focus();
        };
        editor.addEventListener('keydown',e=>{
          if (e.key==='Enter' && !e.isComposing) {e.preventDefault(); insert();}
        });
        plus.addEventListener('click',e=>{e.stopImmediatePropagation();insert();},true);
        el.insertBefore(editor,plus); return el;
      };
      add.actions = (options = {}) => {
        const row = buildActions(options).wrap;
        container.append(row);
        return row;
      };
      add.fieldset = (options = {}) => {
        const {legend, disabled = false, id} = options;
        const el = h('fieldset', {class:'ld-fieldset'});
        el.disabled = !!disabled;
        condition(el,options);
        if (id) el.id = fieldId(id);
        if (legend != null) el.append(h('legend', {text:String(legend)}));
        container.insertBefore(el, container.querySelector(':scope > .ld-actions'));
        syncConditions();
        return {el, add:bindContainer(el)};
      };
      add.field = (o = {}) => {
        const type = o.kind || o.type || 'text';
        const key = ['radio', 'radiogroup'].includes(type) ? 'radioGroup' : type;
        return Object.hasOwn(fieldBuilders, key) ? add[key](o) : add.input(o);
      };
      return add;
    };
    const apiAdd = bindContainer(fieldsWrap);
    const setStatus = (msg, kind) => { status.textContent = msg || ''; if (kind) status.setAttribute('data-kind', kind); else status.removeAttribute('data-kind'); };
    const values = () => {
      syncConditions();
      const snapshot = formValuesFromEl(formEl);
      for (const [name,r] of repeats) if (!r.rows.length && !r.el.matches(':disabled')) snapshot[name] = [];
      for (const g of groups.values()) g.collect(snapshot);
      return snapshot;
    };
    const formData = submitter => {
      syncConditions();
      return new FormData(formEl, submitter ?? undefined);
    };
    const assignValues = (patch={}, keep) => {
      if (pendingReset && !pendingReset.eventPhase) finishReset(pendingReset);
      const changes = [];
      for (const [name,r] of [...repeats,...groups]) {
        if (Object.hasOwn(patch || {}, name)) changes.push([r,r.normalize(patch[name])]);
      }
      invalidate();
      for (const [r,list] of changes) r.replace(list,keep);
      const nodes = groupedControls(formEl);
      for (const f of fields) if (Object.hasOwn(patch || {}, f.name)) f.serverError = '';
      for (const [name, value] of Object.entries(patch || {})) {
        if (!repeats.has(name) && !groups.has(name)) setControlValue(nodes.get(name), value);
      }
      fields.forEach(f => f.syncOutput?.());
      const snapshot = values();
      fields.forEach(f => { if (f._touched || f.errorEl?.textContent) validateField(f, snapshot); });
      refreshSummary();
    };
    const setValues = (patch={}) => {
      assignValues(patch);
      notify(Object.keys(patch || {}).length===1 ? Object.keys(patch)[0] : undefined);
      return apiObj;
    };
    const disconnect = () => { for (const {stop} of [...connected.values()]) stop(); };
    const connect = (shared, only) => {
      const {data, subs, change, adopt, flush} = storeOf(shared);
      if (destroyed) throw new Error('Form has been destroyed.');
      const wanted = only == null ? null : new Set(asArray(only).map(String)), seen = new Map();
      const never = f => f.control.type === 'file' || f.kind === 'output';
      const linked = name => (!wanted || wanted.has(name)) && (repeats.has(name) || groups.has(name) ||
        fields.some(f => f.name === name) && !fields.some(f => f.name === name && (never(f) || !wanted && isPrivate(f))));
      const read = () => {
        const now = values();
        for (const f of fields) if (f.groupName && isPrivate(f)) for (const row of now[f.groupName] || []) delete row[f.opts.name];
        for (const name of Object.keys(now)) if (!linked(name)) delete now[name];
        return now;
      };
      const alike = (a, b) => { try { return typeof b === 'string' ? String(a ?? '') === b : JSON.stringify(a) === JSON.stringify(b); } catch { return false; } };
      const pull = () => {
        if (!connected.has(pull)) return;
        const now = read(), edited = Object.create(null), added = Object.create(null), late = [];
        for (const name of [...seen.keys()]) if (!linked(name)) seen.delete(name);
        for (const name of Object.keys(now)) {
          const text = JSON.stringify(now[name]);
          if (seen.get(name) === text) continue;
          if (!seen.has(name) && name in data) { late.push(name); continue; }
          if (seen.get(name) !== null) (seen.has(name) ? edited : added)[name] = now[name];
          seen.set(name, text);
        }
        adopt(added); change(edited);
        if (late.length) push(late);
      };
      const assign = (patch, names) => {
        try { assignValues(Object.assign(Object.create(null), ...names.map(name => ({[name]:patch[name]}))), true); return names; }
        catch (err) {
          if (!started) throw err;
          if (names.length > 1) return names.flatMap(name => assign(patch, [name]));
          console.error('[LimeDOM.form] could not show the new value of '+names[0]+':', err);
          return [];
        }
      };
      const push = names => {
        const now = read(), patch = Object.create(null);
        for (const name of names) {
          if (!linked(name)) continue;
          seen.delete(name);
          if (!(name in data)) seen.set(name, name in now ? JSON.stringify(now[name]) : null);
          else if (name in now && alike(data[name], now[name])) seen.set(name, JSON.stringify(now[name]));
          else patch[name] = data[name];
        }
        const sent = Object.keys(patch), shown = sent.length ? assign(patch, sent) : sent;
        const after = sent.length ? read() : now;
        for (const name of sent) if (name in after) seen.set(name, JSON.stringify(after[name]));
        if (!shown.length) return pull();
        notify(shown.length === 1 ? shown[0] : undefined);
      };
      let started = false;
      const off = whileKept(formEl, push, onState, subs);
      const stop = () => { off(); connected.delete(pull); cleanups.get(formEl)?.delete(off); };
      connected.set(pull, {stop, flush});
      links.set(formEl, disconnect);
      try { push(Object.keys(data)); started = true; } catch (err) { stop(); throw err; }
      return stop;
    };
    const validateField = (f, vals) => {
      const c=f.control; if(!c) return true;
      if (c.matches(':disabled') || c.type === 'hidden' || f.kind === 'output') { clearFieldError(f); return true; }
      const problem = f.unfinished?.() || f.serverError || f.asyncError;
      if (problem) { showFieldError(f, problem); return false; }
      if (f.checkboxGroup) {
        const selected = f.controls.filter(x=>x.checked && !x.matches(':disabled')).map(x=>x.value);
        const min = Math.max(f.opts.minSelected || 0,(f.opts.requiredWhen?.(vals) ?? f.opts.required) ? 1 : 0);
        const msg = selected.length<min ? lang.text('ld.check.min',{count:min}) :
          selected.length>f.opts.maxSelected ? lang.text('ld.check.max',{count:f.opts.maxSelected}) : f.opts.validate?.(selected,vals);
        if (msg===false || typeof msg==='string' && msg) { showFieldError(f,msg || lang.text('ld.check.selection')); return false; }
        clearFieldError(f); return true;
      }
      if (f._isRadioGroup) {
        clearFieldError(f);
        const radios = f.controls || [];
        const checked = radios.find(r=>r.checked && !r.matches(':disabled'));
        let msg = '';
        if (radios.some(r=>r.required) && !checked) msg = lang.text('ld.check.option');
        const v = checked ? checked.value : '';
        if (!msg && typeof f.opts?.validate === 'function') {
          const res = f.opts.validate(v, vals);
          if (res === false) msg = lang.text('ld.check.value');
          else if (typeof res === 'string' && res) msg = res;
        }
        if (msg) { showFieldError(f, msg); return false; }
        return true;
      }
      if (c.willValidate === false) { clearFieldError(f); return true; }
      if (typeof c.setCustomValidity === 'function') c.setCustomValidity('');
      clearFieldError(f);
      let msg = '';
      if (!c.checkValidity()) {
        const key = Object.keys(f.opts.messages || {}).find(k=>c.validity[k]);
        msg = f.opts.messages?.[key] || defaultFieldMessage(c, lang);
      }
      if (c.tagName === 'SELECT' && c.required && !Array.from(c.selectedOptions).some(o=>!o.matches(':disabled'))) msg = lang.text('ld.check.available');
      const v = readControlValue(c);
      if (!msg && f.opts.match && v !== vals[f.opts.match]) msg = f.opts.matchMessage || lang.text('ld.check.match');
      if (!msg && c.type==='file') {
        const files = Array.from(c.files), o=f.opts;
        const types = (o.fileTypes || '').toString().toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
        if (files.length > o.maxFiles) msg=lang.text('ld.check.files');
        else if (files.some(file=>file.size>o.maxFileSize)) msg=lang.text('ld.check.fileSize');
        else if (files.reduce((n,file)=>n+file.size,0)>o.maxTotalSize) msg=lang.text('ld.check.totalSize');
        else if (types.length && files.some(file=>!types.some(t=>t.startsWith('.') ? file.name.toLowerCase().endsWith(t) :
          t.endsWith('/*') ? file.type.startsWith(t.slice(0,-1)) : file.type===t))) msg=lang.text('ld.check.fileType');
      }
      if (!msg && typeof f.opts?.validate === 'function') {
        const res = f.opts.validate(v, vals);
        if (res === false) msg = lang.text('ld.check.value');
        else if (typeof res === 'string' && res) msg = res;
      }
      if (msg) { showFieldError(f, msg); return false; }
      return true;
    };
    const validate = (opts2={}) => {
      fields.sort((a,b) => a === b ? 0 : a.wrap.compareDocumentPosition(b.wrap) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
      let ok = true; let firstInvalid = null; const vals = values();
      fields.forEach(f => {
        if (f.control.matches(':disabled') || f.kind === 'output' || f.kind === 'hidden') return;
        f._touched = true;
        const valid = validateField(f, vals);
        if (!valid) { ok = false; if (!firstInvalid && f.control) firstInvalid = f.control; }
      });
      if (!ok && opts2.focus !== false && firstInvalid && typeof firstInvalid.focus === 'function') firstInvalid.focus();
      if (ok && typeof opts.validate === 'function') {
        return applyMessages(opts.validate(vals), opts2.focus !== false);
      }
      refreshSummary();
      return ok;
    };
    const setErrors = (errors = {}, {focus = true} = {}) => {
      if (validationRun) invalidate();
      const snapshot = values();
      let first;
      for (const f of fields) {
        const previous = f.serverError;
        const message = messageFor(f, errors);
        f.serverError = typeof message === 'string' && !f.control.matches(':disabled') &&
          f.kind !== 'output' && f.kind !== 'hidden' ? message : '';
        if (f.serverError) {
          f._touched = true;
          showFieldError(f, f.serverError);
          first ??= f.control;
        } else if (previous) validateField(f, snapshot);
      }
      refreshSummary();
      if (focus && first) first.focus();
      return apiObj;
    };
    const checkable = f => f.kind !== 'output' && f.kind !== 'hidden' &&
      !f.control.matches(':disabled') && f.control.willValidate !== false;
    const hasAsyncChecks = () => typeof opts.validateAsync === 'function' ||
      fields.some(f => checkable(f) && typeof f.opts.validateAsync === 'function');
    const clearChecks = () => {
      clearTimeout(validationTimer);
      validationRun?.abort();
      for (const f of fields) {
        if (f.asyncError) { f.asyncError = ''; if (!f.serverError) clearFieldError(f); }
      }
    };
    const applyMessages = (errors, focus) => {
      const invalid = [];
      for (const f of fields) {
        if (!checkable(f)) continue;
        const msg = messageFor(f, errors);
        if (typeof msg === 'string' && msg) f.asyncError ||= msg;
        if (!f.asyncError) continue;
        showFieldError(f, f.asyncError);
        invalid.push(f);
      }
      refreshSummary();
      if (focus) invalid[0]?.control.focus();
      return !invalid.length;
    };
    const runChecks = async (snapshot, focus) => {
      const run = new AbortController();
      validationRun = run;
      const {signal} = run;
      const pending = fields.filter(f => checkable(f) && typeof f.opts.validateAsync === 'function');
      const aborted = new Promise(resolve => signal.addEventListener('abort', () => resolve(null), {once:true}));
      const check = async f => {
        const value = f._isRadioGroup || f.checkboxGroup ? f.controls.filter(c=>c.checked && !c.matches(':disabled')).map(c=>c.value) : readControlValue(f.control);
        const result = await f.opts.validateAsync(f._isRadioGroup ? value[0] ?? '' : value, snapshot, {signal});
        return result === false ? lang.text('ld.check.value') : typeof result === 'string' ? result : '';
      };
      try {
        const work = Promise.all([Promise.all(pending.map(check)), opts.validateAsync?.(snapshot,{signal})]);
        const results = await Promise.race([work,aborted]);
        if (!results || signal.aborted) return false;
        const [messages,errors] = results;
        pending.forEach((f,i) => { f.asyncError = messages[i]; });
        return applyMessages(errors,focus);
      } catch {
        if (!signal.aborted) setStatus(opts.validationErrorMessage || lang.text('ld.form.notChecked'), 'error');
        return false;
      } finally {
        if (validationRun === run) validationRun = null;
      }
    };
    const validateAsync = async () => {
      if (destroyed || submitting) return false;
      clearChecks();
      setStatus('', null);
      if (!validate({focus:false})) return false;
      return !hasAsyncChecks() || runChecks(values(),false);
    };
    let submitting = false, resuming = false;
    const handleSubmit = async (e) => {
      if (resuming) return;
      const handler = opts.onSubmit;
      if (submitting) { e.preventDefault(); return; }
      settleAll();
      if (destroyed || submitting) { e.preventDefault(); return false; }
      clearChecks();
      setStatus('', null);
      const invalid = opts.invalidMessage || lang.text('ld.form.invalid');
      try {
        if (!validate({focus:true})) { setStatus(invalid, 'error'); e.preventDefault(); return false; }
      } catch (error) {
        e.preventDefault();
        setStatus(opts.validationErrorMessage || lang.text('ld.form.notChecked'), 'error');
        console.error('[LimeDOM.form] validation failed:', error);
        return;
      }
      const checkFirst = hasAsyncChecks();
      if (checkFirst || typeof handler === 'function') {
        e.preventDefault();
        const submittedRevision = revision;
        const snapshotValues = values();
        const submitter = e.submitter || null;
        const snapshotFormData = typeof handler === 'function' ? formData(submitter) : null;
        const submitBtns = Array.from(formEl.querySelectorAll('button[type="submit"], input[type="submit"]'));
        const prevDisabled = submitBtns.map(b => b.disabled);
        submitting = true;
        submissionRun = new AbortController();
        const {signal} = submissionRun;
        const progress = (value, label) => { if (submitting && submissionRun?.signal === signal && !signal.aborted) setProgress(value, label); };
        formEl.setAttribute('aria-busy', 'true');
        setStatus(checkFirst ? (opts.checkingMessage || lang.text('ld.form.checking')) : (opts.pendingMessage || lang.text('ld.form.submitting')), 'pending');
        submitBtns.forEach(b => { b.disabled = true; });
        try {
          if (checkFirst) {
            const ok = await runChecks(snapshotValues,true);
            if (revision !== submittedRevision) {
              if (status.dataset.kind === 'pending') setStatus('', null);
              return;
            }
            if (!ok) {
              if (status.dataset.kind === 'pending') setStatus(invalid, 'error');
              return;
            }
            if (typeof handler !== 'function') {
              setStatus('', null);
              submitBtns.forEach((b,i) => { b.disabled = prevDisabled[i]; });
              resuming = true;
              try { HTMLFormElement.prototype.requestSubmit.call(formEl, e.submitter || undefined); }
              finally { resuming = false; }
              return;
            }
            setStatus(opts.pendingMessage || lang.text('ld.form.submitting'), 'pending');
          }
          const stopped = new Promise(resolve=>signal.addEventListener('abort',()=>resolve(false),{once:true}));
          const res = await Promise.race([handler(snapshotValues, {form: apiObj, event: e, submitter, formData: snapshotFormData,signal,progress}),stopped]);
          if (revision !== submittedRevision) {
            if (status.dataset.kind === 'pending') setStatus('', null);
            return;
          }
          if (res?.errors && typeof res.errors === 'object' && Object.keys(res.errors).length) {
            setErrors(res.errors);
            setStatus(res.message || opts.invalidMessage || lang.text('ld.form.invalid'), 'error');
          } else if (res !== false && !fields.some(f => f.serverError)) setStatus(opts.successMessage || lang.text('ld.form.saved'), 'success');
          else if (status.dataset.kind === 'pending') setStatus('', null);
          return res;
        } catch (err) {
          if (revision !== submittedRevision) {
            if (status.dataset.kind === 'pending') setStatus('', null);
            return;
          }
          console.error('[LimeDOM.form] submit failed:', err);
          setStatus((err && err.message) ? err.message : (opts.errorMessage || lang.text('ld.form.failed')), 'error');
          return undefined;
        } finally {
          submitting = false;
          submissionRun = null;
          setProgress(false);
          formEl.removeAttribute('aria-busy');
          submitBtns.forEach((b,i) => { b.disabled = prevDisabled[i]; });
        }
      }
      return true;
    };
    formEl.addEventListener('submit', e=>{
      if (!resuming) submitResult = handleSubmit(e);
    },{signal:lifetime.signal});

    let pendingReset;
    const finishReset = event => {
      if (!event || pendingReset !== event) return;
      pendingReset = null;
      if (event.defaultPrevented) return;
      submissionRun?.abort();
      invalidate();
      for (const r of [...repeats.values(),...groups.values()]) r.replace(r.defaults);
      clearTimeout(resetTimer);
      resetTimer=setTimeout(() => {
        syncConditions();
        fields.forEach(f => f.syncOutput?.());
        pullAll();
      }, 0);
      for (const f of fields) {
        f.mask?.();
        f.savedFiles=null;
        f.serverError = '';
        clearFieldError(f);
        f._touched = false;
        f.control.setCustomValidity?.('');
        if (f.kind === 'hidden' && !f.groupName) f.control.value = String(f.opts.defaultValue ?? f.opts.value ?? '');
        if (f.control.type==='checkbox') f.control.indeterminate=!!f.opts.indeterminate;
        if (f.syncOutput) queueMicrotask(f.syncOutput);
      }
      refreshSummary();
      setStatus('', null);
      syncConditions();
      fields.forEach(f => f.syncOutput?.());
    };
    formEl.addEventListener('reset', event => {
      pendingReset = event;
      queueMicrotask(() => {
        if (event.eventPhase) setTimeout(() => finishReset(event),0);
        else finishReset(event);
      });
    },{signal:lifetime.signal});

    const named = name=>fields.filter(f=>matchesName(f,name));
    const removeField = name=>{
      if (destroyed || typeof name!=='string' || !name) return false;
      const list=repeats.get(name) || groups.get(name);
      const matches=fields.filter(f=>f.groupName ? f.groupName===name : f.name===name);
      if (!list && !matches.length) return false;
      for (const f of matches) {
        releaseField(f);
        fields.splice(fields.indexOf(f),1);
        if (!list) (f.gate || f.wrap).remove();
      }
      if (list) {
        containers.delete(list.el);
        repeats.delete(name); groups.delete(name);
        list.el.remove();
      }
      changed();
      return true;
    };
    const destroy=()=>{
      if (destroyed) return false;
      destroyed=true;
      pendingReset=null;
      clearTimeout(resetTimer);
      lifetime.abort();
      watchers.clear();
      disconnect();
      invalidate();
      submissionRun?.abort();
      fields.forEach(releaseField);
      fields.length=0;
      containers.clear(); repeats.clear(); groups.clear();
      formEl.replaceChildren();
      formEl.remove();
      if (ownedCard && !ownedCard.childNodes.length) ownedCard.remove();
      return true;
    };
    const toggle = (name,key,state)=>{
      const repeat = repeats.get(name) || groups.get(name);
      if (repeat) {
        const el = repeat.el;
        if (!containers.has(el)) containers.set(el,{gate:el,opts:{disabled:el.disabled}});
        containers.get(el)[key] = state;
      } else for (const f of named(name)) {
        if (!f.gate) f.settle?.();
        if (!f.gate) {
          f.gate=h('fieldset',{class:'ld-conditional'});
          f.wrap.before(f.gate); f.gate.append(f.wrap);
        }
        f[key]=state;
        if (key==='disabledOverride' && !state && f.opts.disabled) {
          (f.controls || [f.control]).forEach((c,i)=>c.disabled=!!(f.controls && f.opts.options?.[i]?.disabled));
        }
      }
      changed(); return apiObj;
    };
    const saveDefaults = ()=>{
      for (const f of fields) {
        const c=f.control;
        if (f.groupName) continue;
        if (f.controls || c.type==='checkbox') {
          for (const item of f.controls || [c]) item.defaultChecked=item.checked;
        } else if (c.tagName==='SELECT') {
          const selected=new Set(c.selectedOptions);
          for (const item of c.options) item.defaultSelected=selected.has(item);
        } else if (c.type==='file') f.savedFiles=Array.from(c.files);
        else {
          f.resetValue=c.defaultValue=c.value;
          if (c.type==='hidden') f.opts={...f.opts,defaultValue:c.value};
        }
      }
      for (const r of repeats.values()) r.defaults.splice(0,r.defaults.length,...r.rows.map(row=>row.field.control.value));
      for (const g of groups.values()) g.save();
      return apiObj;
    };
    const apiObj = {
      removeField, destroy, connect,
      getField:name=>named(name)[0]?.groupEl || named(name)[0]?.control || null,
      watch:fn=>{ watchers.add(fn); return ()=>watchers.delete(fn); },
      show:name=>toggle(name,'hiddenOverride',false), hide:name=>toggle(name,'hiddenOverride',true),
      enable:name=>toggle(name,'disabledOverride',false), disable:name=>toggle(name,'disabledOverride',true),
      setOptions(name,options){
        const f=named(name)[0];
        if (f?.control.tagName!=='SELECT') throw new TypeError('Expected a select.');
        if (f.setOptions) { f.setOptions(options); changed(f); return apiObj; }
        const c=f.control, old=asArray(readControlValue(c));
        f.opts={...f.opts,options,value:undefined,defaultValue:undefined};
        const next=buildSelectField(f.opts).control;
        const fallback=next.selectedIndex;
        c.replaceChildren(fragmentOf(next.childNodes));
        if (!f.box) f.syncOutput?.();
        const valid=Array.from(c.options).filter(x=>old.includes(x.value) && !x.matches(':disabled'));
        if (c.multiple) {
          if (valid.length) for (const item of c.options) item.selected=valid.includes(item);
        } else c.selectedIndex=valid[0]?.index ?? fallback;
        if (f.box) f.syncOutput();
        changed(f); return apiObj;
      },
      validateField(name){
        if (!submitting) { settle(named(name)); if (submitting) return false; }
        const state=values(), list=named(name);
        const results=list.map(f=>{ f._touched=true; return validateField(f,state); });
        refreshSummary(); return !!list.length && results.every(Boolean);
      },
      setError(name,message){
        if (validationRun) invalidate();
        if (name==null) { setStatus(message,'error'); return apiObj; }
        const state=values();
        for (const f of named(name)) { f.serverError=message; f._touched=true; validateField(f,state); }
        refreshSummary(); return apiObj;
      },
      clearErrors(name){
        for (const f of named(name)) { f.serverError=f.asyncError=''; clearFieldError(f); }
        if (name==null) setStatus('',null);
        refreshSummary(); return apiObj;
      },
      resetField(name){
        const r=repeats.get(name) || groups.get(name);
        if (r) r.replace(r.defaults);
        for (const f of named(name)) {
          f._touched=false;
          f.mask?.();
          f.savedFiles=null;
          if (f.groupName && (r || groups.get(f.groupName).restore(f))) continue;
          for (const c of f.controls || [f.control]) {
            if (c.type==='checkbox' || c.type==='radio') {
              c.checked=c.defaultChecked;
              if (c.type==='checkbox') c.indeterminate=!!f.opts.indeterminate;
            }
            else if (c.tagName==='SELECT') {
              c.selectedIndex=-1;
              for (const opt of c.options) opt.selected=opt.defaultSelected;
              if (!c.multiple && c.selectedIndex<0) c.selectedIndex=Array.from(c.options).findIndex(x=>!x.disabled && !x.closest('optgroup[disabled]'));
            } else c.value=c.type==='hidden' ? f.opts.defaultValue ?? f.opts.value ?? '' : f.resetValue ?? '';
          }
          f.syncOutput?.();
        }
        apiObj.clearErrors(name); changed(); return apiObj;
      },
      markSaved:saveDefaults,
      isSubmitting:()=>submitting, isValidating:()=>!!validationRun,
      cancelSubmit:()=>{ if (submitting) { invalidate(); submissionRun?.abort(); setStatus('',null); } },
      _validateField: validateField,
      el: formEl,
      add: apiAdd,
      values,
      formData,
      setValues,
      validate: () => {
        if (destroyed || submitting) return false;
        settleAll();
        if (destroyed || submitting) return false;
        clearChecks();
        return validate({focus:false});
      },
      validateAsync: () => { if (!submitting) settleAll(); return validateAsync(); },
      focus: name => {
        syncConditions();
        const target = fields.find(f => matchesName(f,name) && checkable(f));
        target?.control.focus();
        return !!target;
      },
      reset: () => { HTMLFormElement.prototype.reset.call(formEl); finishReset(pendingReset); pullAll(); return apiObj; },
      submit: async submitter => {
        if (destroyed || submitting || submitter?.matches?.(':disabled')) return false;
        submitResult = null;
        HTMLFormElement.prototype.requestSubmit.call(formEl, submitter ?? undefined);
        return submitResult ?? false;
      },
      setStatus, setErrors, isTouched, isDirty,
      fields
    };
    onDispose(formEl, destroy);
    return apiObj;
  };

  const api={
    get version(){ return window.LimeDOMVersion || "dev"; },
    get _version(){ return this.version; },
    get palette(){ return GLOBAL_PALETTE; },
    set palette(p){ if (Array.isArray(p) && p.length) GLOBAL_PALETTE = p.slice(); },
    page:{
      set title(v){h1.textContent=v??''; document.title=v??'';},
      get title(){return document.title;},
      set icon(href){setFavicon(href);},
      get icon(){const l=q('link[rel="icon"]',document.head)||q('link[rel*="icon"]',document.head);return l?l.href:'';}
    },
    state:createState,
    component:addComponent,
    router,
    begin(title){return beginSection(title);},
    end(){endSection();return true;},
    layout:{
      set columns(n){document.documentElement.style.setProperty('--cols',String(Math.max(1,Math.min(6,Number(n)||3))));},
      get columns(){const v=getComputedStyle(document.documentElement).getPropertyValue('--cols').trim();return Number(v||3);},
      set mode(m){for (const el of new Set([q('.ld-stack',root),stack])) el.setAttribute('data-layout',(m==='grid'?'grid':'columns'));},
      get mode(){return stack.getAttribute('data-layout')||'columns';}
    },
    add:{
      title(v){h1.textContent=v??'';},
      subtitle(v){p.textContent=v??'';},
      copy(a,b){
        const host=currentContainer||stack;
        const label=Array.isArray(a)?String(a[0]):(b===undefined?undefined:String(a));
        const value=Array.isArray(a)?String(a[1]):(b===undefined?String(a):String(b));
        const btn=h('button',{class:'ld-btn',ariaLabel:`Copy ${value} to clipboard`});
        if(isHex(value)) btn.appendChild(h('span',{class:'ld-swatch',style:{background:value}}));
        const mono=isHex(value)&&(!label||label===value);
        btn.append(h('span',{class:mono?'ld-label ld-mono':'ld-label',text:label||String(value)}));
        const status=h('span',{class:'ld-status',text:word('ld.copy.done')}); btn.appendChild(status);
        btn.addEventListener('click',async()=>{
          try{ await copy(value); status.classList.add('show'); btn.classList.add('ld-pulse');
               setTimeout(()=>{status.classList.remove('show'); btn.classList.remove('ld-pulse');},1100);}
          catch(e){ console.error(e); }
        });
        if(host===stack){const card=h('div',{class:'ld-card'});card.appendChild(btn);stack.appendChild(card);return card;}
        host.appendChild(btn);return btn;
      },
      webpage(urlLike){
        const http = toHttpUrl(urlLike);
        const mountTo = (currentContainer===stack?stack:currentContainer);
if (!http){
  const host = location.host || "local";
  const card = h('div', { class: 'ld-card' });

  const a = isSafeLocal(String(urlLike)) ? h('a', {
    class: 'ld-linkcard',
    href: String(urlLike),
    target: '_self',
    'aria-label': String(urlLike)
  }) : h('div', { class: 'ld-linkcard' });

  const img  = thumb(host);
  const meta = h('div', { class: 'ld-meta' },
    h('div', { class: 'ld-title', text: String(urlLike) }),
    h('div', { class: 'ld-desc',  text: '' }),
    h('div', { class: 'ld-host',  text: host })
  );

  a.append(img, meta);
  card.appendChild(a);
  mountTo.appendChild(card);
  return card;
}

        const final = http.href; const hostName = http.host; const bare = stripWWW(hostName);
        const card=h('div',{class:'ld-card'});
		const sameSite = (new URL(final)).origin === location.origin;
		const a=h('a',{
		class:'ld-linkcard',
		href:final,
		target: sameSite ? "_self" : "_blank",
		rel: sameSite ? "" : "noopener noreferrer",
		'aria-label': word(sameSite ? 'ld.link.open' : 'ld.link.openTab', {name:bare})
		});


        const img=thumb(hostName);
        const title=h('div',{class:'ld-title',text:bare});
        const desc=h('div',{class:'ld-desc',text:''});
        const meta=h('div',{class:'ld-meta'},title,desc,h('div',{class:'ld-host',text:hostName}));
        a.append(img,meta); card.appendChild(a); mountTo.appendChild(card);
        if (!sameSite && /^https?:$/.test(http.protocol)) fetchMeta(final).then(m=>{
          const looksBad = s => typeof s==='string' && /attention required|just a moment|cloudflare|access denied|forbidden|blocked|error\b|security check|verify you are human/i.test(s);
          if(!looksBad(m.title) && m.title) title.textContent = m.title;
          if(!looksBad(m.description) && m.description) desc.textContent = m.description;
        }).catch(()=>{});
        return card;
      },
      link(label, address, {newTab=false}={}){
        const href=safeHref(address), text=String(label??'').trim()||String(address??'');
        const el=h(href===null?'span':'a',{class:'ld-link',text});
        if(href===null) console.warn('LimeDOM: this link has no safe address, so it is shown as text: '+text);
        else { el.setAttribute('href',href); if(newTab){el.target='_blank';el.rel='noopener';} keepLink(el); markLink(el); }
        if(currentContainer===stack){const card=h('div',{class:'ld-card'},el);stack.appendChild(card);return card;}
        currentContainer.appendChild(el);return el;
      },
      note(text){ const el=h('p',{class:'ld-note',text:String(text??'')}); if(currentContainer===stack){const card=h('div',{class:'ld-card'});card.appendChild(el);stack.appendChild(card);return card;} currentContainer.appendChild(el);return el; },
      quote(text,author){
        const wrap=h('div',{class:'ld-quote'}, h('span',{text:String(text??'')}), author?h('small',{class:'ld-cite',text:`— ${author}`}):null );
        if(currentContainer===stack){const card=h('div',{class:'ld-card'});card.appendChild(wrap);stack.appendChild(card);return card;}
        currentContainer.appendChild(wrap);return wrap;
      },
		images(list, opts){
		const arr = Array.isArray(list) ? list : (list ? [list] : []);
		const items = arr.map(it => typeof it === 'string' ? { src: it, alt: fileAlt(it) } : { src: String(it.src), alt: it.alt || fileAlt(it.src) }).filter(x => x && x.src);
		if(!items.length) return null;

        const preview = (it, idx, className) => h('button', {
          type:'button', class:'ld-image-open', 'aria-haspopup':'dialog',
          'aria-label':word('ld.image.open', {number:idx+1, total:items.length, name:it.alt}),
          onclick:()=>openOverlay(items, idx)
        }, h('img', {class:className, src:it.src, alt:it.alt, loading:'lazy', decoding:'async'}));
		const wantGrid = !!(opts && opts.grid === true);

		if (!wantGrid || items.length === 1) {
            const fig = h('figure', {class:'ld-singleimg'}, preview(items[0], 0, 'ld-singleimg-img'));
			if(currentContainer===stack){const card=h('div',{class:'ld-card'});card.appendChild(fig);stack.appendChild(card);return card;}
			currentContainer.appendChild(fig);return fig;
		}

		const grid=h('div',{class:'ld-thumbgrid'});
        items.forEach((it,idx)=>grid.appendChild(preview(it,idx,'ld-thumbimg')));
		if(currentContainer===stack){const card=h('div',{class:'ld-card'});card.appendChild(grid);stack.appendChild(card);return card;}
		currentContainer.appendChild(grid);return grid;
		},


      countdown(target, opts = {}) {
        const host = currentContainer===stack ? (()=>{const card=h('div',{class:'ld-card'});stack.appendChild(card);return card;})() : currentContainer;
        const endDate = (target instanceof Date) ? target : new Date(target);
        if (!endDate || isNaN(endDate)) { const el = h('p',{class:'ld-note',text:word('ld.countdown.invalid')}); host.appendChild(el); return el; }
        const wrap = h('div',{class:'ld-countdown'}); if (opts.title) wrap.appendChild(h('div',{class:'ld-sub',text:opts.title}));
        const countwrap = h('div',{class:'ld-countwrap'}); const row = h('div',{class:'ld-countrow'});
        const lang = language, unit = (name, count) => lang.text('ld.countdown.'+name, {count});
        const seg = (name)=> h('div',{class:'ld-seg'}, h('div',{class:'ld-val',text:'00'}), h('div',{class:'ld-unit',text:unit(name, 0)}));
        const dSeg=seg('days'), hSeg=seg('hours'), mSeg=seg('minutes'), sSeg=seg('seconds'); const grid=h('div',{class:'ld-countgrid'}, dSeg,hSeg,mSeg,sSeg);
        row.append(grid); countwrap.append(row); wrap.append(countwrap);
        let startMs=null, bar=null; if (opts.start){ const s=(opts.start instanceof Date)?+opts.start:+new Date(opts.start); if (Number.isFinite(s)) startMs=s; }
        if (startMs){ bar=h('div',{class:'ld-progress'}, h('span',{style:'--p:0'})); wrap.appendChild(bar); }
        host.appendChild(wrap);
        const endText=opts.endText||lang.text('ld.countdown.done'); const interval=Math.max(200, opts.interval||1000); const hideZeroDays=opts.hideZeroDays !== false;
        let stop;
        function tick(){
          const now=Date.now(); let diff=endDate-now;
          if (diff<=0){ [dSeg,hSeg,mSeg,sSeg].forEach(seg=>{seg.querySelector('.ld-val').textContent='00';}); wrap.classList.add('ld-done'); sSeg.querySelector('.ld-unit').textContent=endText; if(bar) bar.firstElementChild.style.setProperty('--p','1'); wrap.classList.remove('ld-urgent'); stop?.(); return; }
          const s=Math.floor(diff/1000)%60, m=Math.floor(diff/60000)%60, h=Math.floor(diff/3600000)%24, d=Math.floor(diff/86400000);
          dSeg.querySelector('.ld-val').textContent=String(d).padStart(2,'0');
          hSeg.querySelector('.ld-val').textContent=String(h).padStart(2,'0');
          mSeg.querySelector('.ld-val').textContent=String(m).padStart(2,'0');
          sSeg.querySelector('.ld-val').textContent=String(s).padStart(2,'0');
          if (lang !== builtIn) [[dSeg,'days',d],[hSeg,'hours',h],[mSeg,'minutes',m],[sSeg,'seconds',s]].forEach(([el,name,count])=>{ el.querySelector('.ld-unit').textContent=unit(name,count); });
          dSeg.style.display=(hideZeroDays && d===0)?'none':'';
          if (startMs){ const total=Math.max(1, endDate-startMs); const p=Math.min(1, Math.max(0, (now-startMs)/total)); bar.firstElementChild.style.setProperty('--p', String(p)); }
          if (diff<10000) wrap.classList.add("ld-urgent"); else wrap.classList.remove("ld-urgent");
        }
        tick();
        if (!wrap.classList.contains('ld-done')) stop = whileKept(wrap, tick, onTick, interval);
        return wrap;
      },
      table(values){
        const tbl = renderTable(values);
        if(currentContainer===stack){const card=h('div',{class:'ld-card'});card.appendChild(tbl);stack.appendChild(card);return card;}
        currentContainer.appendChild(tbl);return tbl;
      },
      chart(values, opts){
        const series = normalizeSeries(values);
        const wrap = h('div',{}), canvas = h('canvas',{class:'ld-canvas'}); wrap.appendChild(canvas);
        describeChart(canvas, word('ld.chart.bar'), series.labels, [series], opts||{});
        const draw = () => { const w=canvas.clientWidth||0; if (w<10) return; try { drawBarChart(canvas, series, opts||{}); } catch(e){ console.error(e); } };
        const track = liveChart(canvas, draw), mount = () => { if (track()) draw(); };

        let card; if(currentContainer===stack){card=h('div',{class:'ld-card'});card.appendChild(wrap);stack.appendChild(card);} else { currentContainer.appendChild(wrap); }
        requestAnimationFrame(mount); return card || wrap;
      },
      pie(values, opts){
        const series = normalizeSeries(values);
        const wrap = h('div',{}), canvas = h('canvas',{class:'ld-canvas'}); wrap.appendChild(canvas);
        describeChart(canvas, word('ld.chart.pie'), series.labels, [series], opts||{});
        const draw = () => { const w=canvas.clientWidth||0; if (w<10) return; try { drawPieChart(canvas, series, opts||{}); } catch(e){ console.error(e); } };
        const track = liveChart(canvas, draw), mount = () => { if (track()) draw(); };

        let card; if(currentContainer===stack){card=h('div',{class:'ld-card'});card.appendChild(wrap);stack.appendChild(card);} else { currentContainer.appendChild(wrap); }
        requestAnimationFrame(mount); return card || wrap;
      },
      line(values, opts={}){
        const chart = normalizeLines(values);
        const canvas = h('canvas',{class:'ld-canvas'}), wrap = h('div',{},canvas);
        describeChart(canvas, word('ld.chart.line'), chart.labels, chart.lines, opts);
        const draw = () => { if (canvas.clientWidth < 10) return; try { drawLineChart(canvas, chart, opts); } catch(e){ console.error(e); } };
        const track = liveChart(canvas, draw);
        const {mounted} = mountField(currentContainer, wrap);
        track();
        return mounted;
      },
      async chartfile(input, opts){
        try{
          let source = input;
          let name = input.name || '';
          if (!(input instanceof Blob)) {
            const url = new URL(String(input), location.href);
            const res = await fetch(url, {cache:'no-store'});
            if (!res.ok) throw new Error('HTTP ' + res.status);
            name = url.pathname;
            source = await res.blob();
          }
          const ext = name.toLowerCase().match(/\.(csv|tsv|json)$/)?.[1];
          const mime = source.type.toLowerCase().split(';')[0];
          const format = ext || (mime.includes('json') ? 'json' :
            /tab-separated-values|tsv/.test(mime) ? 'tsv' : 'csv');
          const txt = (await source.text()).replace(/^\uFEFF/, '');
          const number = (value, label) => {
            if ((typeof value !== 'number' && typeof value !== 'string') ||
                String(value).trim() === '' || !Number.isFinite(Number(value))) {
              throw new Error(word('ld.chartfile.number', {place:label}));
            }
            return Number(value);
          };
          let values;
          if (format === 'json') {
            values = JSON.parse(txt);
            if (!values || typeof values !== 'object' || !Object.keys(values).length) {
              throw new Error(word('ld.chartfile.shape'));
            }
            if (Array.isArray(values)) {
              if (!values.every(v => typeof v === 'string')) {
                const records = typeof values[0] === 'object';
                values = values.map((v,i) => {
                  const row = word('ld.chartfile.item', {number:i+1});
                  return records ? {label:v?.label, value:number(v?.value,row)} : number(v,row);
                });
              }
            } else {
              for (const key of Object.keys(values)) values[key] = number(values[key], key);
            }
          } else {
            const rows = parseDelimited(txt, format==='tsv' ? '\t' : ',')
              .filter(row=>row.some(c=>c.trim()!==''));
            if (!rows.length) throw new Error(word('ld.chartfile.empty'));
            const headers = rows[0].map(s=>s.trim().toLowerCase());
            const li = headers.indexOf('label'), vi = headers.indexOf('value');
            const named = li >= 0 && vi >= 0;
            const offset = named || (rows.length > 1 && looksLikeHeader(rows[0])) ? 1 : 0;
            if (rows.length === offset) throw new Error(word('ld.chartfile.noRows'));
            values = rows.slice(offset).map((r,i)=>({
              label:r[named ? li : 0] ?? '',
              value:number(r[named ? vi : 1], word('ld.chartfile.row', {number:i+1+offset}))
            }));
          }
          return this.chart(values, opts||{});
        }catch(err){
          return this.note(word('ld.chartfile.failed', {reason:String(err.message||err)}));
        }
      },
      async chartfilePingLog(input, opts){
        try{
          const txt = input instanceof Blob ? await input.text() : await (await fetch(String(input), { cache:"no-store" })).text();
          const lines = txt.trim().split(/\r?\n/).filter(Boolean);
          if (!lines.length) throw new Error(word('ld.pinglog.empty'));
          const limit = opts?.limit ?? 20; const slice = lines.slice(-limit);
          const seriesByHost = Object.create(null);
          slice.forEach(line=>{
            const parts = line.split(/\s+/).slice(1);
            parts.forEach(p=>{
              const [host,val] = p.split(":"); if (!host || !val) return;
              const n = Number(val); if (Number.isFinite(n)) (seriesByHost[host] ??= []).push(n);
            });
          });
          if (!Object.keys(seriesByHost).length) throw new Error(word('ld.pinglog.none'));
          const values = Object.entries(seriesByHost).map(([host,arr])=>({ label: host, value: Math.round(arr.reduce((a,b)=>a+b,0)/arr.length) }));
          return this.chart(values, { title: opts?.title ?? word('ld.pinglog.title'), height: opts?.height ?? 180, paddingTop: opts?.paddingTop ?? 36 });
        }catch(err){
          console.error("[LimeDOM.add.chartfilePingLog] failed:", err);
          return this.note(word('ld.pinglog.failed', {reason:String(err.message||err)}));
        }
      },
      async _readFileText(file){ return await new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(String(r.result||'')); r.onerror=rej; r.readAsText(file); }); },
      dataTable(values, opts){ const t = buildDataTable(values, opts); mountField(currentContainer, t.el); return t; },
      tabs(items, opts){ const t = buildTabs(items, opts); mountField(currentContainer, t.el); return t; },
      accordion(items, opts){ const a = buildAccordion(items, opts); mountField(currentContainer, a.el); return a; },
      progress(o = {}){
        const bar = makeProgress(o.label, o.value);
        mountField(currentContainer, bar.el);
        return {el:bar.el, set:bar.set, remove(){ bar.el.remove(); }};
      },
      live: buildLive,
      load: buildLoad,
      placeholder(opts){ const p = buildPlaceholder(opts); mountField(currentContainer, p.el); return p; },
      form(opts = {}){
        const host = currentContainer===stack ? (()=>{const card=h('div',{class:'ld-card'});stack.appendChild(card);return card;})() : currentContainer;
        const f = createFormApi(opts,currentContainer===stack ? host : null);
        host.appendChild(f.el);
        return f;
      },
      ...bindFields(field => {
        mountField(currentContainer, field.wrap);
        return field.groupEl || field.control;
      }),
      actions(opts = {}){ const a = buildActions(opts); mountField(currentContainer, a.wrap); return a.wrap; },
      filepicker(opts = {}){
        const host = currentContainer===stack ? (()=>{const card=h('div',{class:'ld-card'});stack.appendChild(card);return card;})() : currentContainer;
        const title = opts.title ?? word('ld.filepicker.title'); const hint  = opts.hint  ?? word('ld.filepicker.hint');
        const box = h('button',{type:'button',class:'ld-drop'},
          h('strong',{text:title}), h('small',{text:hint}));
        const input = h('input',{type:'file',style:'display:none;',accept:opts.accept || ''});
        const setDrag = on => box.classList[on?'add':'remove']('drag');
        const handleFile = async (file) => {
          try{
            if (typeof opts.onfile === 'function') { const url = URL.createObjectURL(file); return void opts.onfile(file, url); }
            const name = (file.name||'').toLowerCase(); const mode = opts.mode;
            const chartIt = () => api.add.chartfile(file, {title: opts.title2 || opts.title || word('ld.filepicker.chart')});
            const pingIt  = () => api.add.chartfilePingLog(file, {title: opts.title2 || opts.title || word('ld.filepicker.ping'), limit: opts.limit || 30});
            if (mode === 'chart')    return chartIt();
            if (mode === 'pinglog')  return pingIt();
            if (mode === 'raw') { const txt = await api.add._readFileText(file); return api.add.note(txt.split(/\r?\n/).slice(0,10).join('\n')); }
            if (mode === 'table') { const txt = await api.add._readFileText(file); const rows = txt.trim().split(/\r?\n/).map(l=>l.split(',')); const headers = rows[0]||[]; const data = rows.slice(1).map(r=>Object.fromEntries(headers.map((k,i)=>[k,r[i]]))); return api.add.table(data); }
            if (name.endsWith('.json') || name.endsWith('.csv') || name.endsWith('.tsv')) return chartIt();
            if (name.endsWith('.txt')) { const txt = await api.add._readFileText(file); const looksPing = /\b\d{2}:\d{2}:\d{2}\s+\w+:\d+(?:\s+\w+:\d+)+/.test(txt); return looksPing ? pingIt() : api.add.note(txt.split(/\r?\n/).slice(0,10).join('\n')); }
            return chartIt();
          }catch(e){ console.error('[LimeDOM.add.filepicker] failed:', e); api.add.note(word('ld.filepicker.failed')); }
        };
        box.addEventListener('dragenter', e=>{e.preventDefault(); setDrag(true);});
        box.addEventListener('dragover',  e=>{e.preventDefault(); setDrag(true);});
        box.addEventListener('dragleave', ()=>setDrag(false));
        box.addEventListener('drop', async e=>{ e.preventDefault(); setDrag(false); const f=e.dataTransfer?.files?.[0]; if (f) await handleFile(f); });
        box.addEventListener('click', ()=> input.click());
        input.addEventListener('change', async e=>{ const f = e.target.files?.[0]; if (f) await handleFile(f); input.value=''; });
        host.append(box, input); return box;
      },
    },
    ui:{ dialog:openDialog, confirm:askConfirm, toast:showToast, tooltip:addTooltip, dispose },
    data:{ parseCSV, toCSV, download:downloadText, fetch:fetchData },
    language:{
      set:setLanguage, reset:resetLanguage,
      get locale(){ return language.locale; },
      get defaults(){ return ENGLISH; },
      text:word,
      number:(value, options) => language.number(value, options),
      date:(value, options) => language.date(value, options)
    },
    upload
  };
  Object.defineProperty(window,'LimeDOM',{value:api,writable:false,enumerable:true});

  (function(){
    const KEY='LimeDOM.theme'; const root=document.documentElement;
    function detectInitial(){ const saved=localStorage.getItem(KEY); if(saved==='light'||saved==='dark') return saved;
      return (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark'; }
    function apply(theme){ root.setAttribute('data-theme', theme); state.current=theme; try{localStorage.setItem(KEY,theme);}catch{} window.dispatchEvent(new CustomEvent('ld:themechange',{detail:{theme}})); }
    const state={ current: detectInitial() }; apply(state.current);
    const Theme={ get current(){return state.current;}, setTo(t){ if(t==='light'||t==='dark') apply(t); }, toggle(){ apply(state.current==='dark'?'light':'dark'); }, onChange(fn){ const run=e=>fn(e.detail.theme); window.addEventListener('ld:themechange', run); return ()=>window.removeEventListener('ld:themechange', run); } };
    api.theme = Theme;
  })();

  (function(){
    function svgSun(){ return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"></path></svg>`; }
    function svgMoon(){ return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.5A8.5 8.5 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5z"></path></svg>`; }
	function makeBtn(spec, invert = false) {
		const link = spec.href != null;
		const btn = document.createElement(link ? 'a' : 'button');
		btn.className = 'btn' + (link ? ' ld-navlink' : '') + (invert ? ' btn-invert' : '');
		if (link) {
			const href = safeHref(spec.href);
			if (href === null) console.warn('LimeDOM: a nav link has no safe address, so it leads nowhere: ' + (spec.label ?? spec.aria ?? spec.title ?? ''));
			else { btn.href = href; keepLink(btn); }
		}

		if (spec.title) btn.title = spec.title;
		if (spec.aria)  btn.setAttribute('aria-label', spec.aria);

		const hasIcon = spec.icon instanceof Element;
		if (spec.html != null) console.warn('LimeDOM: nav buttons no longer accept html. Use icon with an element, plus label or aria.');
		if (spec.icon != null && !hasIcon) console.warn('LimeDOM: a nav button icon must be an element.');
		if (hasIcon) {
			const icon = document.createElement('span');
			icon.className = 'icon';
			icon.setAttribute('aria-hidden', 'true');
			icon.append(spec.icon);
			btn.append(icon);
			if (![spec.label, spec.aria, spec.title].some(t => String(t ?? '').trim())) console.warn('LimeDOM: an icon-only nav button needs an aria name.');
		}
		const text = spec.label ?? (!hasIcon && (spec.html != null || spec.icon != null) ? spec.aria || spec.title : null);
		if (text != null) btn.append(String(text));

		if (spec.onClick) btn.addEventListener('click', e => {
			if (!btn.href || !(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) spec.onClick.call(btn, e);
		});
		return btn;
	}

	function themeToggleBtn() {
		const invert = true;
		const btn = makeBtn({}, invert);
		btn.setAttribute('aria-label', word('ld.theme.toggle'));

		btn.textContent = '';

		const icon = document.createElement('span');
		icon.className = 'icon';
		icon.innerHTML = (api.theme.current === 'dark')
			? svgSun()
			: svgMoon();

		const txt1 = document.createElement('span');
		const txt2 = document.createElement('span');

		if (api.theme.current === 'dark') {
			txt1.textContent = '';
			txt2.textContent = '';
		} else {
			txt1.textContent = '';
			txt2.textContent = '';
		}

		btn.append(txt1, icon, txt2);

		btn.addEventListener('click', () => api.theme.toggle());

		track(btn, btn);
		whileKept(btn, t => {
			icon.innerHTML = (t === 'dark') ? svgSun() : svgMoon();
			if (t === 'dark') {
				txt1.textContent = '';
				txt2.textContent = '';
			} else {
				txt1.textContent = '';
				txt2.textContent = '';
			}
		}, onTheme);

		return btn;
	}

    const measureNavs = gone => {
      const heights = Array.from(document.querySelectorAll('body > .ld-navbar')).filter(bar => bar !== gone).map(bar => bar.offsetHeight), root = document.documentElement.style;
      if (heights.length) root.setProperty('--ld-nav-height', Math.max(...heights) + 'px');
      else root.removeProperty('--ld-nav-height');
    };
    const Nav={
      begin(opts={}){
        const bar=document.createElement('nav'); bar.className='ld-navbar'; bar.id='ld-navbar';
        const left=document.createElement('div'); left.className='ld-nav-left';
        const right=document.createElement('div'); right.className='ld-nav-right';
        const spacer=document.createElement('div'); spacer.className='ld-nav-spacer';
        if (opts.title){ const t=document.createElement('div'); t.className='ld-nav-title'; t.textContent=opts.title; left.appendChild(t); }
        (opts.left||[]).forEach(spec=>left.appendChild(makeBtn(spec, !!spec.invert)));
        (opts.right||[]).forEach(spec=>right.appendChild(makeBtn(spec, !!spec.invert)));
        if (opts.showTheme !== false) right.appendChild(themeToggleBtn());
        bar.append(left,spacer,right);
        document.body.insertBefore(bar, document.body.firstChild || null);
        track(bar, bar);
        const sizes = new ResizeObserver(weakCall(measureNavs));
        onDispose(bar, () => { sizes.disconnect(); measureNavs(bar); }, measureNavs);
        sizes.observe(bar);
        if (running) markLinks();
        return { el:bar, left, right };
      },
      end(){}
    };
    api.nav = Nav;
  })();
})();
