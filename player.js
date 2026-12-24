(() => {
  const track = {
    src: 'music/adomm420-i-am-abundance.flac',
    title: 'I am Abundance',
    artist: 'adomm420',
    volume: 0.10
  };

  function mount() {
    const target = document.getElementById('radio');
    const stack = document.querySelector('.ld-wrap > .ld-stack');
    if ((!target && !stack) || document.querySelector('.ld-radio')) return;
    const player = document.createElement('section');
    player.className = 'ld-radio';
    player.setAttribute('aria-label', 'Music player');
    player.innerHTML = `
      <div class="lr-art" aria-hidden="true"><i></i></div>
      <div class="lr-info">
        <strong></strong><span class="lr-artist"></span>
      </div>
      <button class="lr-toggle" type="button" aria-label="Play live">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path class="lr-play" d="M6 3.9q0-1.7 1.6-.8l14 8.1q1.4.8 0 1.6l-14 8.1Q6 21.8 6 20.1Z"/><path class="lr-pause" d="M5 4h5v16H5zM14 4h5v16h-5z"/></svg>
      </button>
      <div class="lr-transport">
        <div class="lr-line"><span role="status">Ready</span><span class="lr-time"></span><button class="lr-timer" type="button" aria-label="Stop timer: off, repeats forever" aria-expanded="false" title="Set stop timer">∞</button>
          <div class="lr-timer-panel" hidden>
            <div class="lr-timer-head"><strong>Stop timer</strong><button class="lr-endless" type="button" aria-label="Repeat forever" title="Repeat forever">∞</button></div>
            <div class="lr-timer-grid">
              <div class="lr-spin">
                <button class="lr-up" data-unit="h" type="button" aria-label="Add one hour">+</button>
                <output class="lr-hours">00</output>
                <button class="lr-down" data-unit="h" type="button" aria-label="Remove one hour">−</button>
                <span>hours</span>
              </div>
              <span class="lr-colon">:</span>
              <div class="lr-spin">
                <button class="lr-up" data-unit="m" type="button" aria-label="Add one minute">+</button>
                <output class="lr-mins">30</output>
                <button class="lr-down" data-unit="m" type="button" aria-label="Remove one minute">−</button>
                <span>min</span>
              </div>
            </div>
          </div>
        </div>
        <div class="lr-rail" aria-hidden="true"><div></div></div>
      </div>
      <div class="lr-sound">
        <button type="button" aria-label="Mute">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 9h4l5-4v14l-5-4H3Z"/>
            <path class="lr-waves" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>
            <path class="lr-cross" d="m16 9 6 6m0-6-6 6"/>
          </svg>
        </button>
        <input aria-label="Volume" type="range" min="0" max="100" step="1">
        <span></span>
      </div>
      <audio loop preload="metadata"></audio>`;
    if (target) target.append(player);
    else {
      player.classList.add('ld-card');
      stack.prepend(player);
    }

    const find = selector => player.querySelector(selector);
    const audio = find('audio');
    const toggle = find('.lr-toggle');
    const mute = find('.lr-sound button');
    const volume = find('input');
    const status = find('[role=status]');
    const clock = find('.lr-time');
    const fill = find('.lr-rail div');
    find('strong').textContent = track.title;
    find('.lr-artist').textContent = track.artist;

    const key = 'LimeDOM.radio.volume';
    let level = track.volume;
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null && Number(saved) >= 0 && Number(saved) <= 1) level = Number(saved);
    } catch {}

    const sessionKey = 'LimeDOM.radio.session';
    let listening = null;
    let attempt = 0;
    let starting = false;
    let prompt = '';
    function remember() {
      try {
        sessionStorage.setItem(sessionKey, JSON.stringify({listening, muted:audio.muted}));
      } catch {}
    }

    let context, gain;
    audio.volume = 0.1;
    const deviceVolume = Math.abs(audio.volume - 0.1) > 0.001;
    function setLevel() {
      if (!deviceVolume) audio.volume = level;
      if (gain) gain.gain.value = level;
      const silent = audio.muted || level === 0;
      player.classList.toggle('lr-muted', silent);
      mute.setAttribute('aria-label', silent ? 'Unmute' : 'Mute');
      volume.value = Math.round(level * 100);
      volume.setAttribute('aria-valuetext', volume.value + '%');
      find('.lr-sound span').textContent = (silent ? 0 : volume.value) + '%';
    }
    volume.addEventListener('input', () => {
      level = Number(volume.value) / 100;
      audio.muted = false;
      setLevel();
      remember();
      try { localStorage.setItem(key, String(level)); } catch {}
    });
    mute.addEventListener('click', () => {
      if (level === 0) {
        level = track.volume;
        try { localStorage.setItem(key, String(level)); } catch {}
        audio.muted = false;
      } else audio.muted = !audio.muted;
      setLevel();
      remember();
    });

    const valid = () => Number.isFinite(audio.duration) && audio.duration > 0;
    const live = () => (Date.now() / 1000) % audio.duration;
    const format = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
    function renderTime() {
      if (!valid() || audio.error) return;
      const t = audio.currentTime;
      fill.style.transform = 'scaleX(' + (t / audio.duration) + ')';
      clock.textContent = format(t) + ' / ' + format(audio.duration);
    }
    function sync(force = false) {
      if (!valid() || audio.paused) return;
      const target = live();
      const gap = Math.abs(audio.currentTime - target);
      if (force || Math.min(gap, audio.duration - gap) > 0.8) audio.currentTime = target;
    }
    function state(text, active) {
      if (status.textContent !== text) status.textContent = text;
      player.classList.toggle('lr-active', active);
      toggle.setAttribute('aria-label', active ? 'Pause' : 'Play live');
    }
    function unavailable() {
      starting = false;
      state('Cannot load track', false);
      clock.textContent = '';
      fill.style.transform = 'scaleX(0)';
    }
    audio.addEventListener('error', unavailable);
    audio.addEventListener('loadedmetadata', () => {
      if (valid()) { sync(true); renderTime(); }
    });
    audio.addEventListener('playing', () => {
      if (audio.paused) return;
      starting = false;
      prompt = '';
      if (valid()) {
        const target = live();
        for (let i = 0; i < audio.buffered.length; i++) {
          if (audio.buffered.start(i) <= target && target < audio.buffered.end(i)) {
            sync();
            break;
          }
        }
      }
      listening = true;
      remember();
      state('On air', true);
    });
    audio.addEventListener('waiting', () => {
      if (!audio.paused) state('Loading', true);
    });
    audio.addEventListener('pause', () => {
      if (audio.error || !audio.paused || starting) return;
      renderTime();
      state(prompt || 'Paused', false);
    });
    audio.addEventListener('timeupdate', renderTime);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { sync(); renderTime(); }
    });

    const clickPrompt = 'Paused · Click page to resume';
    function promptForPlay(restoreBlocked) {
      starting = false;
      prompt = restoreBlocked ? clickPrompt : 'Press Play to resume';
      state(prompt, false);
    }

    document.addEventListener('click', event => {
      if (prompt !== clickPrompt || !listening || !event.isTrusted || event.defaultPrevented) return;
      if (event.target.closest('.lr-toggle, .lr-timer, .lr-timer-panel, .lr-sound, a, input, textarea, select, [contenteditable]')) return;
      start(false);
    });

    async function start(restoring, retry = true) {
      const id = ++attempt;
      starting = true;
      prompt = '';
      if (audio.error) audio.load();
      state('Loading', true);
      try {
        if (deviceVolume) {
          if (!gain) {
            context = new AudioContext();
            gain = context.createGain();
            gain.gain.value = level;
            context.createMediaElementSource(audio).connect(gain).connect(context.destination);
          }
          if (restoring && context.state !== 'running') return promptForPlay(true);
          await context.resume();
          if (id !== attempt) return;
        }
        if (valid()) audio.currentTime = live();
        await audio.play();
      } catch (e) {
        if (id !== attempt) return;
        starting = false;
        if (audio.error) return unavailable();
        if (restoring && retry && e.name === 'AbortError' && audio.paused) {
          return start(true, false);
        }
        promptForPlay(restoring && e.name === 'NotAllowedError');
      }
    }

    function stop() {
      ++attempt;
      starting = false;
      prompt = '';
      audio.pause();
      renderTime();
      if (!audio.error) state('Paused', false);
    }

    const timer = find('.lr-timer');
    const panel = find('.lr-timer-panel');
    const hoursOut = find('.lr-hours');
    const minsOut = find('.lr-mins');
    const endless = find('.lr-endless');
    let hours = 0;
    let mins = 30;
    let left = 0;
    let last = Date.now();
    const clamp = (n, max) => Math.max(0, Math.min(max, n));
    const stamp = ms => {
      const s = Math.ceil(ms / 1000);
      return [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60]
        .map(n => String(n).padStart(2, '0')).join(':');
    };
    function renderSpin() {
      hoursOut.textContent = String(hours).padStart(2, '0');
      minsOut.textContent = String(mins).padStart(2, '0');
    }
    function renderTimer() {
      const off = left === 0;
      const text = off ? '\u221e' : stamp(left);
      if (timer.textContent !== text) timer.textContent = text;
      timer.classList.toggle('lr-set', !off);
      timer.setAttribute('aria-label', off
        ? 'Stop timer: off, repeats forever. Open timer settings'
        : 'Stop timer: ' + text + ' remaining. Open timer settings');
      timer.title = off ? 'Set stop timer' : text + ' left - open timer settings';
    }
    function arm() {
      left = (hours * 60 + mins) * 60000;
      last = Date.now();
      renderTimer();
    }
    function resetTimer() {
      hours = 0;
      mins = 30;
      left = 0;
      renderSpin();
      renderTimer();
    }
    function openPanel(open) {
      if (open && left > 0) {
        const total = Math.ceil(left / 60000);
        hours = Math.floor(total / 60);
        mins = total % 60;
        renderSpin();
      }
      panel.hidden = !open;
      timer.setAttribute('aria-expanded', String(open));
    }
    timer.addEventListener('click', () => openPanel(panel.hidden));
    endless.addEventListener('click', () => { resetTimer(); openPanel(false); });
    panel.addEventListener('click', event => {
      const button = event.target.closest('button[data-unit]');
      if (!button) return;
      const step = button.classList.contains('lr-up') ? 1 : -1;
      if (button.dataset.unit === 'h') hours = clamp(hours + step, 23);
      else mins = clamp(mins + step, 59);
      renderSpin();
      arm();
    });
    document.addEventListener('click', event => {
      if (!panel.hidden && !event.target.closest('.lr-timer, .lr-timer-panel')) openPanel(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) { openPanel(false); timer.focus(); }
    });
    renderSpin();
    renderTimer();
    setInterval(() => {
      const now = Date.now();
      const passed = now - last;
      last = now;
      if (!left || audio.paused || audio.error) return;
      left = Math.max(0, left - passed);
      if (left === 0) {
        resetTimer();
        listening = false;
        remember();
        stop();
      } else renderTimer();
    }, 500);

    toggle.addEventListener('click', () => {
      listening = !starting && audio.paused;
      remember();
      if (listening) start(false);
      else stop();
    });

    if (!target) {
      const link = document.createElement('a');
      link.className = 'lr-tab';
      link.target = '_blank';
      link.rel = 'noopener';
      link.href = 'player.html#listen';
      link.textContent = 'Open radio in new tab ↗';
      link.title = 'Keep listening when you refresh the site';
      link.addEventListener('click', () => {
        link.href = audio.muted || level === 0 ? 'player.html#listen-muted' : 'player.html#listen';
        listening = false;
        remember();
        stop();
      });
      find('.lr-info').append(link);
    }

    function restore() {
      try {
        const saved = JSON.parse(sessionStorage.getItem(sessionKey));
        if (saved) {
          listening = typeof saved.listening === 'boolean' ? saved.listening : null;
          audio.muted = saved.muted === true;
        }
      } catch {}
      if (listening === null && document.body.classList.contains('radio-page') &&
          ['#listen', '#listen-muted'].includes(location.hash)) {
        listening = true;
        audio.muted = location.hash === '#listen-muted';
        remember();
      }
      setLevel();
      if (listening === false) stop();
      else if (audio.paused && listening) start(true);
      else if (audio.paused) state('Ready', false);
    }
    audio.src = track.src;
    restore();
    window.addEventListener('pagehide', stop);
    window.addEventListener('pageshow', event => {
      if (event.persisted) restore();
    });
  }

  if (document.readyState === 'complete') mount();
  else document.addEventListener('DOMContentLoaded', mount, {once:true});
})();
