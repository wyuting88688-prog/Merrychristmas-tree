(() => {
  const $ = id => document.getElementById(id);

  // 仅手机端启用的独立参数；电脑端保持原有默认值
  const isMobile = window.innerWidth <= 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const MOBILE_CFG = {
    camWidth: 320,
    camHeight: 240,
    camFps: 20,
    modelComplexity: 0,
    minConfidence: 0.55,
    handIntervalMs: 110,
    treeX: 0,
    maxDpr: 1.5
  };

  const toast = s => {
    const t = $('toast');
    if (!t) return;
    t.textContent = s;
    t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove('show'), 2500);
  };
  const setStatus = s => {
    const el = $('status');
    if (el) el.textContent = '✧ ' + s;
  };

  function buildReindeerSleighMarkup() {
    return `
      <svg class="sleigh-art" viewBox="0 0 360 130" width="320" height="116" aria-hidden="true">
        <defs>
          <linearGradient id="sleighBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1f5c43"/>
            <stop offset="65%" stop-color="#143d2c"/>
            <stop offset="100%" stop-color="#0d291d"/>
          </linearGradient>
          <linearGradient id="goldRunnerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#f7c868"/>
            <stop offset="50%" stop-color="#ffe8a8"/>
            <stop offset="100%" stop-color="#d99b38"/>
          </linearGradient>
          <linearGradient id="deerCoatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#b67242"/>
            <stop offset="100%" stop-color="#7c4622"/>
          </linearGradient>
        </defs>

        <path d="M 10 102 Q 95 96 180 104" stroke="rgba(255, 226, 150, 0.35)" stroke-width="1.8" fill="none" stroke-dasharray="5 6"/>
        <circle cx="24" cy="78" r="2.2" fill="#ffe9a8" opacity="0.78"/>
        <circle cx="52" cy="54" r="1.7" fill="#ffd4f0" opacity="0.7"/>
        <circle cx="298" cy="24" r="2.6" fill="#fff0b8" opacity="0.85"/>

        <g class="reindeer-unit">
          <path d="M 252 38 L 244 18 M 248 27 L 236 22 M 246 22 L 252 12" stroke="#e9c89b" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M 264 38 L 274 17 M 269 27 L 282 21 M 271 21 L 267 11" stroke="#e9c89b" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M 222 76 L 210 98 L 204 105" stroke="#854b25" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <path d="M 232 76 L 224 101 L 219 108" stroke="#9b592e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <path d="M 262 72 L 276 92 L 283 97" stroke="#854b25" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <path d="M 270 69 L 288 86 L 295 90" stroke="#9b592e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <ellipse cx="203" cy="106" rx="4.5" ry="2.6" fill="#2d201a"/>
          <ellipse cx="218" cy="109" rx="4.5" ry="2.6" fill="#2d201a"/>
          <ellipse cx="284" cy="98" rx="4.5" ry="2.6" fill="#2d201a"/>
          <ellipse cx="296" cy="91" rx="4.5" ry="2.6" fill="#2d201a"/>
          <ellipse cx="246" cy="64" rx="30" ry="16.5" transform="rotate(-10 246 64)" fill="url(#deerCoatGrad)"/>
          <circle cx="216" cy="57" r="4.5" fill="#fff7ec"/>
          <circle cx="236" cy="59" r="2.1" fill="#ffe7c2" opacity="0.9"/>
          <circle cx="244" cy="56" r="1.8" fill="#ffe7c2" opacity="0.85"/>
          <circle cx="251" cy="61" r="2" fill="#ffe7c2" opacity="0.9"/>
          <circle cx="239" cy="66" r="1.7" fill="#ffe7c2" opacity="0.85"/>
          <path d="M 264 56 L 278 38 L 295 45 L 284 62 Z" fill="url(#deerCoatGrad)"/>
          <ellipse cx="284" cy="44" rx="13" ry="9.5" transform="rotate(14 284 44)" fill="#a36034"/>
          <ellipse cx="273" cy="35" rx="6" ry="2.8" transform="rotate(-28 273 35)" fill="#854b25"/>
          <circle cx="286" cy="42" r="2.2" fill="#1f1410"/>
          <circle cx="286.8" cy="41.2" r="0.8" fill="#ffffff"/>
          <circle cx="297" cy="47" r="3.4" fill="#e64856"/>
          <path d="M 262 52 L 274 72 L 256 78" stroke="#c92a37" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        </g>

        <path d="M 148 56 Q 218 46 294 46" stroke="#d93848" stroke-width="2" fill="none"/>

        <g class="santa-rider">
          <path d="M 118 76 Q 124 50 144 50 Q 160 50 164 76 Z" fill="#cf2d3b"/>
          <rect x="121" y="64" width="42" height="5.5" rx="2" fill="#2b221e"/>
          <rect x="137" y="63.5" width="8" height="6.5" rx="1.2" fill="#ffd269"/>
          <path d="M 146 55 L 160 58" stroke="#cf2d3b" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="162" cy="58.5" r="4.5" fill="#b82230"/>
          <circle cx="142" cy="41" r="9.5" fill="#ffd6bc"/>
          <path d="M 132 42 Q 142 58 153 43 Q 148 51 142 51 Q 136 51 132 42 Z" fill="#ffffff"/>
          <circle cx="145" cy="40" r="1.4" fill="#241916"/>
          <circle cx="148" cy="42.5" r="1.8" fill="#f08b78"/>
          <path d="M 131 36 Q 142 18 156 26 Q 147 26 151 37 Z" fill="#cf2d3b"/>
          <rect x="130" y="34" width="23" height="5" rx="2.5" fill="#ffffff"/>
          <circle cx="157" cy="26" r="4" fill="#ffffff"/>
        </g>

        <g class="sleigh-gifts">
          <rect x="78" y="48" width="22" height="18" rx="2" fill="#d93848"/>
          <rect x="87" y="48" width="4" height="18" fill="#ffd269"/>
          <rect x="78" y="55" width="22" height="3.5" fill="#ffd269"/>

          <rect x="98" y="52" width="20" height="14" rx="2" fill="#298a5b"/>
          <rect x="106" y="52" width="3.5" height="14" fill="#ffd269"/>

          <rect x="85" y="34" width="18" height="14" rx="2" fill="#e09f3e"/>
          <rect x="92.5" y="34" width="3" height="14" fill="#fff3d1"/>

          <rect x="103" y="38" width="16" height="14" rx="2" fill="#c94a7c"/>
          <rect x="109.5" y="38" width="3" height="14" fill="#ffd269"/>
        </g>

        <path d="M 68 62 Q 72 86 108 88 L 166 88 Q 186 88 194 68 L 184 66 Q 178 79 162 79 L 110 79 Q 84 78 80 60 Z" fill="url(#sleighBodyGrad)" stroke="url(#goldRunnerGrad)" stroke-width="2.4"/>
        <circle cx="106" cy="83.5" r="4.5" fill="none" stroke="#ffd578" stroke-width="1.4"/>
        <path d="M 134 83.5 L 138 80 L 142 83.5 L 138 87 Z" fill="#ffd578"/>
        <path d="M 102 88 L 98 101 M 162 88 L 166 101" stroke="url(#goldRunnerGrad)" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M 74 101 L 176 101 Q 192 101 196 89" stroke="url(#goldRunnerGrad)" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      </svg>
    `;
  }

  function ensureEnhancementStylesAndNodes() {
    $('gestureGuideBar')?.remove();

    if (!$('enhancedSceneStyle')) {
      const style = document.createElement('style');
      style.id = 'enhancedSceneStyle';
      style.textContent = `
        #intro { display: none !important; }
        #headline {
          top: 34%;
          left: 11%;
          transform: none !important;
        }
        #headline .title,
        #headline h1,
        #headline .main-title {
          display: inline-block;
          font-style: italic;
          transform: skewX(-7deg);
        }
        #headline .sub,
        #headline .typewriter-sub {
          display: inline-block;
          font-style: italic;
          font-size: clamp(40px, 4.8vw, 70px);
          transform: skewX(-9deg);
          letter-spacing: 0.06em;
          white-space: pre-line;
          line-height: 1.18;
          text-align: left;
          text-shadow: 0 0 18px rgba(255, 194, 230, 0.45);
        }
        #sleighBanner {
          position: fixed;
          top: 6%;
          left: 0;
          width: 100%;
          z-index: 19;
          pointer-events: none;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
        }
        #sleighBanner .sleigh-scene-card,
        #sleighBanner > div {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
          padding: 0 !important;
        }
        #sleighBanner .sleigh-art {
          display: block;
          width: 300px;
          height: 108px;
          background: transparent;
          border: none;
          box-shadow: none;
          filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.35));
        }
        #topCamPanel,
        #topCamPanel #gestureStatus,
        #topCamPanel #gestureGuide,
        #gestureStatus,
        #gestureGuide {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
        }
        #topCamPanel #gestureStatus,
        #gestureStatus {
          padding: 6px 2px 2px !important;
          color: rgba(255, 244, 251, 0.94) !important;
          text-shadow: 0 1px 10px rgba(0, 0, 0, 0.85), 0 0 12px rgba(255, 200, 230, 0.25);
          font-size: 11.5px;
          line-height: 1.45;
        }
        #topCamPanel #gestureGuide,
        #gestureGuide {
          padding: 2px !important;
          color: rgba(255, 246, 236, 0.88) !important;
          text-shadow: 0 1px 10px rgba(0, 0, 0, 0.88);
        }
      `;
      document.head.appendChild(style);
    }

    const banner = $('sleighBanner');
    if (banner && !banner.querySelector('.sleigh-art')) {
      banner.innerHTML = buildReindeerSleighMarkup();
    }
  }

  ensureEnhancementStylesAndNodes();

  const palette = [
    ['红色', '#e63c4a'],
    ['橙色', '#f18b35'],
    ['黄色', '#f4d34e'],
    ['绿色', '#20b879'],
    ['青色', '#36c9c4'],
    ['蓝色', '#4c8ee8'],
    ['紫色', '#a77be8'],
    ['淡粉', '#f4a4c8'],
    ['樱粉', '#fad0e4']
  ];

  let audioCtx = null;
  let soundEnabled = true;

  function ensureAudioCtx() {
    if (!soundEnabled) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  // 默认使用 ./圣诞结.m4a，同时支持用户自行上传音乐
  const DEFAULT_BGM_SRC = './圣诞结.m4a';
  const DEFAULT_BGM_NAME = '圣诞结';
  let customAudioSelected = false;
  let bgmVolume = 0.55;

  function initDefaultBgm() {
    const a = $('audio');
    if (!a) return;
    if (!a.getAttribute('src')) {
      a.src = DEFAULT_BGM_SRC;
    }
    a.loop = true;
    a.autoplay = true;
    a.volume = bgmVolume;
    const infoEl = $('musicInfo');
    if (infoEl && !customAudioSelected) {
      infoEl.textContent = '默认背景音乐：' + DEFAULT_BGM_NAME;
    }
  }

  function startCurrentBgm() {
    const a = $('audio');
    if (!a) return;
    if (!a.getAttribute('src')) {
      a.src = DEFAULT_BGM_SRC;
    }
    a.loop = true;
    a.autoplay = true;
    a.volume = bgmVolume;
    a.play().then(() => {
      if ($('musicToggle')) $('musicToggle').textContent = '暂停';
    }).catch(() => {
      if ($('musicToggle')) $('musicToggle').textContent = '播放';
    });
  }

  initDefaultBgm();
  startCurrentBgm();
  window.addEventListener('DOMContentLoaded', () => {
    initDefaultBgm();
    startCurrentBgm();
  });

  function playParticleChime(isScatter) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = isScatter ? [523.25, 659.25, 783.99, 1046.5] : [783.99, 659.25, 523.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.055);
      gain.gain.setValueAtTime(0.001, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.38);
    });
  }

  function playFireworkSound() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const bufferSize = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.14));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(950, now);
    filter.Q.setValueAtTime(1.4, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.09, now);
    nGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.44);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);
    oGain.gain.setValueAtTime(0.03, now);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.34);
  }

  let started = false;
  let introMorphActive = false;
  let introMorphStart = 0;
  const INTRO_MORPH_DURATION = 6200;
  let typewriterTriggered = false;
  let typewriterTimer = null;
  let autoRotate = true;
  let spinBoostUntil = 0;
  let snowEnabled = true;
  let fireworkLoopEnabled = false;
  let lastAutoFireworkTime = 0;
  let lastReindeerSummonTime = 0;
  let lastActionTime = 0;
  let scatterMode = false;
  let colorMode = 'multi';
  let selected = ['#f4a4c8', '#fad0e4'];
  let photoItems = [];
  let focused = null;
  let pickedIndex = 0;
  let activeDockTab = null;
  const MAX_PHOTOS = 100;

  let cameraStream = null;
  let hands = null;
  let handLoop = false;
  let smoothFingerX = innerWidth * 0.5;
  let smoothFingerY = innerHeight * 0.5;
  let handActive = false;
  let pinchState = false;
  let openPalmPlanetActive = false;
  let planetRotX = 0;
  let planetRotY = 0;
  let planetVelX = 0;
  let planetVelY = 0.006;
  let planetOffsetX = 0;
  let planetOffsetY = 0;
  let planetDepthOffset = 0;
  let planetTargetDepth = 0;
  let planetBreath = 0;
  let lastPalmX = null;
  let lastPalmY = null;
  let lastPalmSize = null;
  let lastWristX = null;
  let lastWristY = null;
  let prevFingerAngle = null;
  let swipeRightAccum = 0;
  let gestureStreak = { type: '', count: 0 };
  let timers = [];

  let threeReady = false;
  let renderer = null;
  let scene = null;
  let camera = null;
  let treeGroup = null;
  let treeBodyGroup = null;
  let groundRingPoints = null;
  let skeletonGroup = null;
  let baublesGroup = null;
  let ribbons = [];
  let geometry = null;
  let material = null;
  let ornaments = null;
  let giftBoxesGroup = null;
  let classicDecorGroup = null;
  let starGroup = null;
  let starDustPoints = null;
  let starMesh = null;
  let starHalo = null;
  let starOuterRing = null;
  let starRays = null;
  let starGlow = null;
  let stars = null;
  let targetPositions = null;
  let heartHeroPositions = null;
  let heartRayBurstPositions = null;
  let dustScatterPositions = null;
  let dustGatherPositions = null;
  let scatterPositions = null;
  let planetDirs = null;
  let targetRot = 0;
  let rotY = 0;
  let zoom = 13.8;
  let down = false;
  let lastX = 0;
  let lastY = 0;
  let modeMix = 0;
  let desiredMix = 0;

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
  }

  function findEnglishTypewriterTarget() {
    const headline = $('headline');
    if (!headline) return null;
    const candidates = [
      headline.querySelector('.sub'),
      headline.querySelector('.en'),
      headline.querySelector('p'),
      headline.querySelector('span:last-child'),
      headline.lastElementChild
    ].filter(Boolean);
    return candidates[0] || null;
  }

  function formatTwoLineMerryChristmas(raw) {
    const cleaned = (raw || 'Merry Christmas')
      .replace(/[.。!！]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return 'Merry\nChristmas';
    if (cleaned.includes('\n')) return cleaned;
    const parts = cleaned.split(' ');
    if (parts.length >= 2) {
      return `${parts[0]}\n${parts.slice(1).join(' ')}`;
    }
    return 'Merry\nChristmas';
  }

  function prepareTypewriterHidden() {
    typewriterTriggered = false;
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    const target = findEnglishTypewriterTarget();
    if (target) {
      if (!target.dataset.fullEn) {
        target.dataset.fullEn = formatTwoLineMerryChristmas(target.textContent);
      } else {
        target.dataset.fullEn = formatTwoLineMerryChristmas(target.dataset.fullEn);
      }
      target.textContent = '';
      target.style.opacity = '0';
      target.style.display = 'inline-block';
      target.style.transition = 'opacity 0.25s ease';
    }
  }

  function startEnglishTypewriter() {
    if (typewriterTriggered) return;
    typewriterTriggered = true;
    const target = findEnglishTypewriterTarget();
    if (!target) return;
    const fullText = formatTwoLineMerryChristmas(target.dataset.fullEn);
    target.dataset.fullEn = fullText;
    target.style.opacity = '1';
    target.textContent = '';
    let idx = 0;
    typewriterTimer = setInterval(() => {
      idx += 1;
      target.textContent = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
      }
    }, 75);
  }

  document.querySelectorAll('.dock-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      const drawer = $('subDrawer');
      if (activeDockTab === tab) {
        activeDockTab = null;
        btn.classList.remove('active');
        drawer.classList.add('hidden');
        return;
      }
      activeDockTab = tab;
      document.querySelectorAll('.dock-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      document.querySelectorAll('.sub-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === tab));
      drawer.classList.remove('hidden');
    });
  });

  function summonReindeerSleighBySwipe() {
    const now = performance.now();
    if (now - lastReindeerSummonTime < 6500) return;
    lastReindeerSummonTime = now;

    const banner = $('sleighBanner');
    if (!banner) return;
    banner.innerHTML = buildReindeerSleighMarkup();
    banner.classList.remove('fly');
    void banner.offsetWidth;
    banner.classList.add('fly');

    playParticleChime(true);
    toast('圣诞老人驾着麋鹿雪橇满载礼物掠过 ✧');
    setStatus('SLEIGH RIDE · 圣诞老人驾麋鹿雪橇滑过');

    clearTimeout(summonReindeerSleighBySwipe.timer);
    summonReindeerSleighBySwipe.timer = setTimeout(() => {
      banner.classList.remove('fly');
    }, 9700);
  }

  const colorsEl = $('colors');
  palette.forEach(([name, color]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.title = name;
    b.style.setProperty('--c', color);
    b.style.background = color;
    b.dataset.color = color;
    b.onclick = () => chooseColor(color);
    colorsEl.appendChild(b);
  });

  function updateColorNote() {
    const names = selected.map(c => palette.find(p => p[1] === c)?.[0]).filter(Boolean);
    $('colorNote').textContent = '当前颜色：' + names.join(' + ');
  }

  function renderSwatches() {
    [...colorsEl.children].forEach(b => b.classList.toggle('selected', selected.includes(b.dataset.color)));
    updateColorNote();
  }

  function updateTreeColors() {
    if (!threeReady || !geometry || !ornaments) return;
    const particleColors = geometry.attributes.color.array;
    const count = targetPositions.length / 3;
    const primaryColor = new THREE.Color(selected[0]);
    const secondaryColor = new THREE.Color(selected[selected.length > 1 ? 1 : 0]);

    for (let i = 0; i < count; i++) {
      const p = i * 3;
      const t = targetPositions[p + 1] / 5.65;
      let c;
      if (selected.length === 1) {
        c = primaryColor.clone();
      } else {
        const idx = Math.min(selected.length - 1, Math.floor(t * selected.length));
        c = new THREE.Color(selected[idx]);
      }
      c.multiplyScalar(0.86 + Math.random() * 0.28);
      particleColors[p] = c.r;
      particleColors[p + 1] = c.g;
      particleColors[p + 2] = c.b;
    }
    geometry.attributes.color.needsUpdate = true;

    ornaments.children.forEach((o, i) => {
      if (o.userData.tint) {
        const base = new THREE.Color(selected[i % selected.length]);
        o.material.color.copy(base.clone().lerp(new THREE.Color(0xffffff), 0.22));
      }
    });

    if (baublesGroup) {
      baublesGroup.children.forEach((b, i) => {
        if (b.userData.tint) {
          const base = new THREE.Color(selected[i % selected.length]);
          b.material.color.copy(base.clone().lerp(new THREE.Color(0xffffff), 0.18));
        }
      });
    }

    if (giftBoxesGroup) {
      giftBoxesGroup.children.forEach((g, idx) => {
        const tintCol = new THREE.Color(selected[idx % selected.length]);
        const boxTone = tintCol.clone().multiplyScalar(0.76);
        const bowTone = tintCol.clone().lerp(new THREE.Color(0xfff7fb), 0.55);
        g.traverse(child => {
          if (child.isMesh && child.material) {
            if (child.userData.role === 'ribbon') {
              child.material.color.copy(bowTone);
            } else {
              child.material.color.copy(boxTone);
            }
          }
        });
      });
    }

    if (classicDecorGroup) {
      classicDecorGroup.children.forEach((item, idx) => {
        const tintCol = new THREE.Color(selected[idx % selected.length]);
        const accentTone = tintCol.clone().lerp(new THREE.Color(0xffffff), 0.28);
        item.traverse(child => {
          if (child.isMesh && child.material && child.userData.themeMatch) {
            child.material.color.copy(accentTone);
          }
        });
      });
    }

    if (starMesh) {
      starMesh.material.color.copy(primaryColor.clone().lerp(new THREE.Color(0xffffff), 0.55));
    }
    if (starHalo) {
      starHalo.material.color.copy(secondaryColor.clone().lerp(new THREE.Color(0xffffff), 0.25));
    }
    if (starOuterRing) {
      starOuterRing.material.color.copy(primaryColor.clone().lerp(new THREE.Color(0xffffff), 0.45));
    }
    if (starRays) {
      starRays.children.forEach(r => {
        if (r.material) r.material.color.copy(secondaryColor.clone().lerp(new THREE.Color(0xffffff), 0.5));
      });
    }
    if (starGlow) {
      starGlow.color.copy(primaryColor.clone().lerp(new THREE.Color(0xffffff), 0.35));
    }
    ribbons.forEach((r, idx) => {
      if (r.material) {
        const col = new THREE.Color(selected[idx % selected.length]);
        r.material.color.copy(col.clone().lerp(new THREE.Color(0xffffff), 0.28));
      }
    });
  }

  function chooseColor(c) {
    if (colorMode === 'single') {
      selected = [c];
    } else {
      selected = selected.includes(c) ? selected.filter(x => x !== c) : [...selected, c];
      if (!selected.length) selected = [c];
    }
    renderSwatches();
    updateTreeColors();
  }

  $('singleMode').onclick = () => {
    colorMode = 'single';
    $('singleMode').classList.add('active');
    $('multiMode').classList.remove('active');
    if (selected.length > 1) selected = [selected[0]];
    renderSwatches();
    updateTreeColors();
  };

  $('multiMode').onclick = () => {
    colorMode = 'multi';
    $('multiMode').classList.add('active');
    $('singleMode').classList.remove('active');
    updateColorNote();
  };

  $('defaultColors').onclick = () => {
    selected = ['#f4a4c8', '#fad0e4'];
    colorMode = 'multi';
    $('multiMode').classList.add('active');
    $('singleMode').classList.remove('active');
    renderSwatches();
    updateTreeColors();
    toast('已恢复柔和淡粉主题');
  };

  renderSwatches();

  const fwcanvas = $('fireworks');
  const fwctx = fwcanvas.getContext('2d');
  let fireworkBursts = [];
  const dreamHues = [332, 345, 292, 46, 208];

  function burst(x, y, silent = false) {
    if (x == null || y == null) {
      const onRightSide = Math.random() < 0.62;
      if (onRightSide) {
        x = innerWidth * (0.76 + Math.random() * 0.17);
        y = innerHeight * (0.22 + Math.random() * 0.44);
      } else {
        x = innerWidth * (0.24 + Math.random() * 0.14);
        y = innerHeight * (0.16 + Math.random() * 0.24);
      }
    }
    const baseHue = dreamHues[Math.floor(Math.random() * dreamHues.length)];
    const parts = [];
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
      const speed = (0.7 + Math.random() * 3.1) * (i % 4 === 0 ? 0.58 : 1);
      parts.push({
        x, y,
        px: x, py: y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        life: 1,
        decay: 0.0095 + Math.random() * 0.007,
        size: 1.5 + Math.random() * 2.2,
        hue: baseHue + (Math.random() - 0.5) * 20,
        twinkle: Math.random() * Math.PI * 2
      });
    }
    fireworkBursts.push({ parts, x, y, hue: baseHue, ringLife: 1 });
    if (!silent) playFireworkSound();
  }

  function drawFireworks() {
    fwctx.globalCompositeOperation = 'source-over';
    fwctx.clearRect(0, 0, innerWidth, innerHeight);
    fwctx.globalCompositeOperation = 'lighter';
    fireworkBursts = fireworkBursts.filter(b => b.parts.some(a => a.life > 0) || b.ringLife > 0);

    fireworkBursts.forEach(b => {
      if (b.ringLife > 0) {
        const rRadius = (1 - b.ringLife) * 86 + 8;
        fwctx.beginPath();
        fwctx.arc(b.x, b.y, rRadius, 0, Math.PI * 2);
        fwctx.strokeStyle = `hsla(${b.hue}, 95%, 84%, ${b.ringLife * 0.28})`;
        fwctx.lineWidth = 1.6;
        fwctx.stroke();
        b.ringLife = Math.max(0, b.ringLife - 0.022);
      }

      b.parts.forEach(p => {
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.019;
        p.vx *= 0.986;
        p.vy *= 0.986;
        p.life -= p.decay;
        p.twinkle += 0.26;
        if (p.life <= 0) return;

        const alpha = Math.max(0, p.life * (0.75 + 0.25 * Math.sin(p.twinkle)));
        fwctx.beginPath();
        fwctx.moveTo(p.px, p.py);
        fwctx.lineTo(p.x, p.y);
        fwctx.strokeStyle = `hsla(${p.hue}, 92%, 84%, ${alpha * 0.7})`;
        fwctx.lineWidth = p.size * 0.85;
        fwctx.lineCap = 'round';
        fwctx.stroke();

        const grad = fwctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.4);
        grad.addColorStop(0, `hsla(${p.hue}, 100%, 96%, ${alpha})`);
        grad.addColorStop(0.45, `hsla(${p.hue}, 92%, 78%, ${alpha * 0.45})`);
        grad.addColorStop(1, `hsla(${p.hue}, 90%, 72%, 0)`);
        fwctx.fillStyle = grad;
        fwctx.beginPath();
        fwctx.arc(p.x, p.y, p.size * 3.4, 0, Math.PI * 2);
        fwctx.fill();
      });
    });
  }

  const snowCanvas = $('snow');
  const sctx = snowCanvas.getContext('2d');
  let flakes = [];

  function initSnow() {
    flakes = [];
    for (let i = 0; i < 120; i++) {
      const depth = Math.random();
      flakes.push({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: 4.5 + Math.pow(depth, 1.5) * 8.5,
        vy: 0.26 + depth * 0.85,
        vx: (Math.random() - 0.5) * 0.22,
        a: 0.22 + depth * 0.34,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.014,
        w: Math.random() * Math.PI * 2,
        wSpeed: 0.008 + Math.random() * 0.012
      });
    }
  }
  initSnow();

  function drawCrystalFlake(x, y, radius, rot, alpha) {
    sctx.save();
    sctx.translate(x, y);
    sctx.rotate(rot);

    const halo = sctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.45);
    halo.addColorStop(0, `rgba(235, 244, 255, ${alpha * 0.45})`);
    halo.addColorStop(1, 'rgba(235, 244, 255, 0)');
    sctx.fillStyle = halo;
    sctx.beginPath();
    sctx.arc(0, 0, radius * 1.45, 0, Math.PI * 2);
    sctx.fill();

    sctx.strokeStyle = `rgba(244, 248, 255, ${Math.min(0.75, alpha * 1.35)})`;
    sctx.lineWidth = Math.max(0.8, radius * 0.13);
    sctx.lineCap = 'round';
    for (let k = 0; k < 6; k++) {
      sctx.save();
      sctx.rotate((k * Math.PI) / 3);
      sctx.beginPath();
      sctx.moveTo(0, 0);
      sctx.lineTo(0, -radius);
      sctx.moveTo(0, -radius * 0.52);
      sctx.lineTo(-radius * 0.26, -radius * 0.74);
      sctx.moveTo(0, -radius * 0.52);
      sctx.lineTo(radius * 0.26, -radius * 0.74);
      sctx.stroke();
      sctx.restore();
    }
    sctx.restore();
  }

  function drawSnow() {
    sctx.clearRect(0, 0, innerWidth, innerHeight);
    if (!snowEnabled) return;
    const speedFactor = scatterMode ? 1.3 : 1;

    flakes.forEach(f => {
      f.w += f.wSpeed * speedFactor;
      f.rot += f.vRot * speedFactor;
      f.y += f.vy * speedFactor;
      f.x += (Math.sin(f.w) * 0.38 + f.vx) * speedFactor;
      if (f.y > innerHeight + 18) { f.y = -18; f.x = Math.random() * innerWidth; }
      if (f.x > innerWidth + 18) f.x = -18;
      if (f.x < -18) f.x = innerWidth + 18;

      const twinkle = 0.78 + 0.22 * Math.sin(f.w * 2.1);
      drawCrystalFlake(f.x, f.y, f.r, f.rot, f.a * twinkle);
    });
  }

  function resize() {
    fwcanvas.width = innerWidth * devicePixelRatio;
    fwcanvas.height = innerHeight * devicePixelRatio;
    fwctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    snowCanvas.width = innerWidth * devicePixelRatio;
    snowCanvas.height = innerHeight * devicePixelRatio;
    sctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    if (threeReady && renderer && camera) {
      const capDpr = isMobile ? MOBILE_CFG.maxDpr : 2;
      renderer.setPixelRatio(Math.min(devicePixelRatio, capDpr));
      renderer.setSize(innerWidth, innerHeight);
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
    }
  }
  resize();
  addEventListener('resize', resize);

  function createDustGlowingStar() {
    const group = new THREE.Group();
    group.position.set(0, 5.95, 0);

    const spikes = 5;
    const outerR = 0.48;
    const innerR = 0.21;
    const vertices = [];
    for (let i = 0; i < spikes * 2; i++) {
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const r = i % 2 === 0 ? outerR : innerR;
      vertices.push(new THREE.Vector2(Math.cos(angle) * r, Math.sin(angle) * r));
    }

    const outerShape = new THREE.Shape(vertices);
    const extrudeGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2
    });
    extrudeGeo.center();

    const mainStar = new THREE.Mesh(
      extrudeGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffd2eb,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    group.add(mainStar);

    const dustPts = [];
    for (let i = 0; i < 420; i++) {
      const edgeIdx = Math.floor(Math.random() * vertices.length);
      const nextIdx = (edgeIdx + 1) % vertices.length;
      const mix = Math.random();
      const fill = 0.18 + 0.82 * Math.sqrt(Math.random());
      const vx = (vertices[edgeIdx].x * (1 - mix) + vertices[nextIdx].x * mix) * fill;
      const vy = (vertices[edgeIdx].y * (1 - mix) + vertices[nextIdx].y * mix) * fill;
      const vz = (Math.random() - 0.5) * 0.12 * fill;
      dustPts.push(vx, vy, vz);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dustPts, 3));
    const starDust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xfff5fb,
        size: 0.038,
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    group.add(starDust);

    const haloStar = new THREE.Mesh(
      new THREE.ShapeGeometry(outerShape),
      new THREE.MeshBasicMaterial({
        color: 0xff94ce,
        transparent: true,
        opacity: 0.48,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    haloStar.scale.setScalar(1.48);
    group.add(haloStar);

    const raysGroup = new THREE.Group();
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0xffd6ee,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    for (let i = 0; i < 6; i++) {
      const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 1.22), rayMat.clone());
      ray.rotation.z = (i * Math.PI) / 3;
      raysGroup.add(ray);
    }
    group.add(raysGroup);

    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.56, 0.59, 40),
      new THREE.MeshBasicMaterial({
        color: 0xffbfe3,
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    group.add(outerRing);

    const glow = new THREE.PointLight(0xffa8d8, 3.4, 7.8);
    group.add(glow);

    return { group, starDust, mainStar, haloStar, outerRing, raysGroup, glow };
  }

  function createTreeSkeleton() {
    const g = new THREE.Group();
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xffc2e4,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const trunkPts = [new THREE.Vector3(0, 0.05, 0), new THREE.Vector3(0, 5.72, 0)];
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(trunkPts), lineMat));

    const layers = 8;
    for (let l = 1; l <= layers; l++) {
      const u = l / (layers + 0.5);
      const y = 0.25 + u * 5.25;
      const r = (1 - u) * 1.72 + 0.08;
      const circlePts = [];
      for (let s = 0; s <= 48; s++) {
        const a = (s / 48) * Math.PI * 2;
        circlePts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
      }
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(circlePts), lineMat));

      const ribs = 4;
      for (let k = 0; k < ribs; k++) {
        const a = (k / ribs) * Math.PI * 2 + l * 0.4;
        const ribPts = [
          new THREE.Vector3(0, Math.max(0.1, y - 0.65), 0),
          new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)
        ];
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ribPts), lineMat));
      }
    }
    return g;
  }

  function createTreeBaubles() {
    const g = new THREE.Group();
    const specs = [
      [0.42, 4.65, 0.36, 0.085, true],
      [-0.52, 4.15, 0.48, 0.095, false],
      [0.72, 3.45, 0.58, 0.105, true],
      [-0.86, 2.75, 0.68, 0.11, false],
      [1.05, 2.05, 0.72, 0.115, true],
      [-1.12, 1.35, 0.76, 0.12, false],
      [0.82, 0.85, 1.05, 0.11, true],
      [-0.65, 3.85, -0.52, 0.09, true],
      [0.92, 2.45, -0.78, 0.105, false],
      [-1.18, 1.65, -0.82, 0.115, true]
    ];
    specs.forEach(([bx, by, bz, br, tint]) => {
      const mat = new THREE.MeshBasicMaterial({ color: tint ? 0xf7b2d9 : 0xffe8f4 });
      const ball = new THREE.Mesh(new THREE.SphereGeometry(br, 14, 14), mat);
      ball.position.set(bx, by, bz);
      ball.userData = { tint, baseY: by };
      g.add(ball);
    });
    return g;
  }

  function createDetailedGiftBox(themeIdx, w = 0.34, h = 0.22, d = 0.34) {
    const g = new THREE.Group();
    const colors = [0xd888b2, 0xb886cf, 0xe39cb8, 0xcf9bc2];
    const boxColor = colors[themeIdx % colors.length];
    const boxMat = new THREE.MeshBasicMaterial({ color: boxColor });
    const lidMat = new THREE.MeshBasicMaterial({ color: boxColor });
    const ribMat = new THREE.MeshBasicMaterial({ color: 0xfff3f9 });

    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxMat);
    box.position.y = h * 0.5;
    box.userData.role = 'box';

    const lidH = Math.max(0.045, h * 0.24);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(w * 1.1, lidH, d * 1.1), lidMat);
    lid.position.y = h + lidH * 0.45;
    lid.userData.role = 'lid';

    const ribX = new THREE.Mesh(new THREE.BoxGeometry(w * 1.12, lidH * 1.08, 0.055), ribMat);
    ribX.position.y = lid.position.y;
    ribX.userData.role = 'ribbon';

    const ribZ = new THREE.Mesh(new THREE.BoxGeometry(0.055, lidH * 1.08, d * 1.12), ribMat);
    ribZ.position.y = lid.position.y;
    ribZ.userData.role = 'ribbon';

    const bowY = lid.position.y + lidH * 0.85;
    const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.016, 8, 16), ribMat);
    bowL.position.set(-0.055, bowY, 0);
    bowL.rotation.set(0.2, 0.35, 0.55);
    bowL.userData.role = 'ribbon';

    const bowR = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.016, 8, 16), ribMat);
    bowR.position.set(0.055, bowY, 0);
    bowR.rotation.set(0.2, -0.35, -0.55);
    bowR.userData.role = 'ribbon';

    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), ribMat);
    knot.position.set(0, bowY - 0.01, 0);
    knot.userData.role = 'ribbon';

    g.add(box, lid, ribX, ribZ, bowL, bowR, knot);
    return g;
  }

  function createTeddyBearSketch() {
    const g = new THREE.Group();
    const fill = new THREE.MeshBasicMaterial({ color: 0xc98d5b });
    const outline = new THREE.MeshBasicMaterial({ color: 0xfff5dc });
    const bow = new THREE.MeshBasicMaterial({ color: 0xf4a4c8 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), fill);
    body.scale.set(1.05, 1.12, 0.92);
    body.position.set(0, 0.11, 0);
    const bodyLine = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.007, 6, 18), outline);
    bodyLine.position.set(0, 0.11, 0.09);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 14), fill);
    head.position.set(0, 0.245, 0);
    const headLine = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.007, 6, 18), outline);
    headLine.position.set(0, 0.245, 0.082);

    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), fill);
    earL.position.set(-0.062, 0.318, 0);
    const earR = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), fill);
    earR.position.set(0.062, 0.318, 0);

    const scarfBow = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.025, 0.025), bow);
    scarfBow.position.set(0, 0.175, 0.088);
    scarfBow.userData.themeMatch = true;

    g.add(body, bodyLine, head, headLine, earL, earR, scarfBow);
    return g;
  }

  function createReindeerSketch() {
    const g = new THREE.Group();
    const fill = new THREE.MeshBasicMaterial({ color: 0xbe8352 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xfff5dc });
    const nose = new THREE.MeshBasicMaterial({ color: 0xf4a4c8 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 14), fill);
    body.scale.set(1.25, 0.92, 0.92);
    body.position.set(0, 0.095, 0);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.078, 14, 14), fill);
    head.position.set(0.095, 0.195, 0);

    const hornL = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.1, 8), lineMat);
    hornL.position.set(0.072, 0.295, -0.032);
    hornL.rotation.z = 0.26;
    const hornR = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.1, 8), lineMat);
    hornR.position.set(0.072, 0.295, 0.032);
    hornR.rotation.z = 0.26;

    const redNose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), nose);
    redNose.position.set(0.168, 0.19, 0);
    redNose.userData.themeMatch = true;

    g.add(body, head, hornL, hornR, redNose);
    return g;
  }

  function createGingerbreadSketch() {
    const g = new THREE.Group();
    const cookie = new THREE.MeshBasicMaterial({ color: 0xb86b35 });
    const icing = new THREE.MeshBasicMaterial({ color: 0xfff8ec });
    const buttonPink = new THREE.MeshBasicMaterial({ color: 0xf4a4c8 });

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.135, 12), cookie);
    torso.position.set(0, 0.088, 0);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 14), cookie);
    head.position.set(0, 0.215, 0);

    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.115, 6, 10), cookie);
    arm.rotation.z = Math.PI / 2;
    arm.position.set(0, 0.118, 0);

    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.007, 6, 12, Math.PI), icing);
    smile.rotation.x = Math.PI;
    smile.position.set(0, 0.2, 0.068);

    const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), buttonPink);
    btn1.position.set(0, 0.105, 0.068);
    btn1.userData.themeMatch = true;

    const btn2 = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), icing);
    btn2.position.set(0, 0.062, 0.07);

    g.add(torso, head, arm, smile, btn1, btn2);
    return g;
  }

  function createChristmasStockingSketch() {
    const g = new THREE.Group();
    const sockMat = new THREE.MeshBasicMaterial({ color: 0xf4a4c8 });
    const cuffMat = new THREE.MeshBasicMaterial({ color: 0xfff8ea });
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.17, 10), sockMat);
    leg.position.set(0, 0.125, 0);
    leg.userData.themeMatch = true;
    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.075, 6, 10), sockMat);
    foot.rotation.z = Math.PI / 2;
    foot.position.set(0.038, 0.048, 0);
    foot.userData.themeMatch = true;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 12), cuffMat);
    cuff.position.set(0, 0.22, 0);
    g.add(leg, foot, cuff);
    return g;
  }

  function createCandyCaneSketch() {
    const g = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.27, 0),
      new THREE.Vector3(0.035, 0.37, 0),
      new THREE.Vector3(0.105, 0.36, 0),
      new THREE.Vector3(0.13, 0.29, 0)
    ]);
    const cane = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 22, 0.019, 8, false),
      new THREE.MeshBasicMaterial({ color: 0xfff8eb })
    );
    g.add(cane);
    for (let s = 1; s <= 5; s++) {
      const pt = curve.getPoint(s / 6.5);
      const stripe = new THREE.Mesh(
        new THREE.TorusGeometry(0.021, 0.0085, 6, 12),
        new THREE.MeshBasicMaterial({ color: 0xf4a4c8 })
      );
      stripe.position.copy(pt);
      stripe.rotation.x = Math.PI / 2;
      stripe.userData.themeMatch = true;
      g.add(stripe);
    }
    return g;
  }

  function createGoldBellSketch() {
    const g = new THREE.Group();
    const bell = new THREE.Mesh(
      new THREE.ConeGeometry(0.075, 0.115, 14),
      new THREE.MeshBasicMaterial({ color: 0xfad0e4 })
    );
    bell.position.y = 0.078;
    bell.userData.themeMatch = true;
    const clapper = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xfff0f8 })
    );
    clapper.position.y = 0.015;
    g.add(bell, clapper);
    return g;
  }

  function initThreeScene() {
    if (!window.THREE || threeReady) return;
    const canvas = $('scene');
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const capDpr = isMobile ? MOBILE_CFG.maxDpr : 2;
    renderer.setPixelRatio(Math.min(devicePixelRatio, capDpr));
    renderer.setSize(innerWidth, innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
    camera.position.set(-0.85, 3.0, 13.8);

    scene.add(new THREE.AmbientLight(0xc2a8d8, 0.78));
    const key = new THREE.PointLight(0xffc7e6, 2.2, 30);
    key.position.set(3, 6, 6);
    scene.add(key);

    treeGroup = new THREE.Group();
    scene.add(treeGroup);
    treeGroup.position.set(isMobile ? MOBILE_CFG.treeX : 1.1, -2.6, 0);
    treeGroup.scale.set(1, 1, 1);
    treeGroup.visible = false;

    treeBodyGroup = new THREE.Group();
    treeGroup.add(treeBodyGroup);

    skeletonGroup = createTreeSkeleton();
    skeletonGroup.visible = false;
    treeGroup.add(skeletonGroup);

    baublesGroup = createTreeBaubles();
    treeBodyGroup.add(baublesGroup);

    const particleCount = 15000;
    const positions = new Float32Array(particleCount * 3);
    targetPositions = new Float32Array(particleCount * 3);
    heartHeroPositions = new Float32Array(particleCount * 3);
    heartRayBurstPositions = new Float32Array(particleCount * 3);
    dustScatterPositions = new Float32Array(particleCount * 3);
    dustGatherPositions = new Float32Array(particleCount * 3);
    scatterPositions = new Float32Array(particleCount * 3);
    planetDirs = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    material = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    treeGroup.add(new THREE.Points(geometry, material));

    const ringCount = 2600;
    const ringPos = new Float32Array(ringCount * 3);
    for (let i = 0; i < ringCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.4 + Math.pow(Math.random(), 0.7) * 3.1;
      ringPos[i * 3] = Math.cos(a) * r;
      ringPos[i * 3 + 1] = (Math.random() - 0.5) * 0.08;
      ringPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPos, 3));
    groundRingPoints = new THREE.Points(
      ringGeo,
      new THREE.PointsMaterial({
        color: 0xf9d8ea,
        size: 0.036,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    groundRingPoints.visible = false;
    treeBodyGroup.add(groundRingPoints);

    giftBoxesGroup = new THREE.Group();
    treeBodyGroup.add(giftBoxesGroup);
    const giftStack = [
      [1.18, 0, 0.78, 0.42, 0.28, 0.38, 0.28],
      [-1.24, 0, 0.85, 0.44, 0.26, 0.4, -0.35],
      [0.12, 0, 1.56, 0.38, 0.24, 0.36, 0.18],
      [1.58, 0, -0.35, 0.36, 0.22, 0.34, -0.52],
      [-1.56, 0, -0.28, 0.38, 0.25, 0.35, 0.46],
      [0.88, 0, -1.28, 0.34, 0.2, 0.32, 0.75],
      [-0.86, 0, -1.32, 0.35, 0.22, 0.33, -0.64],
      [1.24, 0.28, 0.82, 0.25, 0.17, 0.25, -0.22],
      [-1.18, 0.26, 0.88, 0.26, 0.18, 0.24, 0.38],
      [0.08, 0.24, 1.52, 0.22, 0.15, 0.22, -0.45]
    ];
    giftStack.forEach(([gx, gy, gz, gw, gh, gd, gRot], idx) => {
      const gift = createDetailedGiftBox(idx, gw, gh, gd);
      const basePos = new THREE.Vector3(gx, gy, gz);
      const scatterPos = new THREE.Vector3(
        (Math.random() - 0.5) * 18,
        0.5 + Math.random() * 9.5,
        (Math.random() - 0.5) * 14
      );
      gift.position.copy(basePos);
      gift.rotation.y = gRot;
      gift.userData = { basePos, scatterPos, phase: Math.random() * 6 };
      giftBoxesGroup.add(gift);
    });

    classicDecorGroup = new THREE.Group();
    treeBodyGroup.add(classicDecorGroup);
    const decorSpecs = [
      { make: createTeddyBearSketch, x: 0.76, z: 1.32, rot: -0.25 },
      { make: createReindeerSketch, x: -0.74, z: 1.28, rot: 0.32 },
      { make: createGingerbreadSketch, x: 1.45, z: 0.16, rot: -0.42 },
      { make: createGingerbreadSketch, x: -1.42, z: 0.22, rot: 0.48 },
      { make: createTeddyBearSketch, x: -1.25, z: -0.96, rot: 0.65 },
      { make: createReindeerSketch, x: 1.28, z: -0.92, rot: -0.58 },
      { make: createChristmasStockingSketch, x: 0.48, z: 1.18, rot: 0.15 },
      { make: createChristmasStockingSketch, x: -0.46, z: 1.15, rot: -0.28 },
      { make: createCandyCaneSketch, x: 1.08, z: 0.42, rot: 0.35 },
      { make: createCandyCaneSketch, x: -1.06, z: 0.48, rot: -0.4 },
      { make: createGoldBellSketch, x: 0.28, z: 1.08, rot: 0.2 },
      { make: createGoldBellSketch, x: -0.26, z: 1.06, rot: -0.25 }
    ];
    decorSpecs.forEach(({ make, x, z, rot }) => {
      const item = make();
      item.position.set(x, 0.01, z);
      item.rotation.y = rot;
      classicDecorGroup.add(item);
    });

    ornaments = new THREE.Group();
    treeGroup.add(ornaments);

    const starBundle = createDustGlowingStar();
    starGroup = starBundle.group;
    starDustPoints = starBundle.starDust;
    starMesh = starBundle.mainStar;
    starHalo = starBundle.haloStar;
    starOuterRing = starBundle.outerRing;
    starRays = starBundle.raysGroup;
    starGlow = starBundle.glow;
    treeBodyGroup.add(starGroup);

    function conePoint() {
      const h = Math.random() * 5.65;
      const f = 1 - h / 5.65;
      const angle = Math.random() * Math.PI * 2;
      const radius = f * 1.75 * Math.sqrt(Math.random());
      return [Math.cos(angle) * radius, h, Math.sin(angle) * radius];
    }

    function heroHeartPoint(seedIdx) {
      const u = (seedIdx / particleCount) * Math.PI * 2;
      const isContour = seedIdx % 3 !== 0;
      const fillRatio = isContour
        ? (0.88 + 0.12 * Math.random())
        : (0.2 + 0.68 * Math.sqrt(Math.random()));
      const hx = 16 * Math.pow(Math.sin(u), 3) * fillRatio;
      const hy = (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * fillRatio;
      const scale = 0.28;
      const zSpread = (Math.random() - 0.5) * (isContour ? 0.16 : 0.48) * fillRatio;
      return [hx * scale, hy * scale + 2.68, zSpread];
    }

    const centerY = 2.68;
    const rayCount = 64;

    for (let i = 0; i < particleCount; i++) {
      const p = conePoint();
      const hh = heroHeartPoint(i);
      const j = i * 3;
      const u = i / particleCount;

      targetPositions[j] = p[0];
      targetPositions[j + 1] = p[1];
      targetPositions[j + 2] = p[2];

      heartHeroPositions[j] = hh[0];
      heartHeroPositions[j + 1] = hh[1];
      heartHeroPositions[j + 2] = hh[2];

      if (i % 4 === 0) {
        const rayIdx = (i / 4) % rayCount;
        const rayAngle = (rayIdx / rayCount) * Math.PI * 2 + Math.sin(rayIdx * 1.7) * 0.12;
        const distAlongRay = 0.4 + Math.pow(Math.random(), 0.72) * 7.8;
        const spread = (Math.random() - 0.5) * 0.14;
        heartRayBurstPositions[j] = Math.cos(rayAngle) * distAlongRay + Math.sin(rayAngle) * spread;
        heartRayBurstPositions[j + 1] = centerY + Math.sin(rayAngle) * distAlongRay * 0.72 - Math.cos(rayAngle) * spread;
        heartRayBurstPositions[j + 2] = (Math.random() - 0.5) * 2.4;
      } else {
        const waveAngle = u * Math.PI * 6 + (Math.random() - 0.5) * 0.5;
        const waveRadius = 1.6 + Math.random() * 5.6;
        const ribbonWave = Math.sin(u * Math.PI * 5) * 1.35;
        heartRayBurstPositions[j] = Math.cos(waveAngle) * waveRadius + (Math.random() - 0.5) * 1.4;
        heartRayBurstPositions[j + 1] = centerY + ribbonWave + (Math.random() - 0.5) * 2.2;
        heartRayBurstPositions[j + 2] = Math.sin(waveAngle) * waveRadius * 0.75 + (Math.random() - 0.5) * 1.8;
      }

      const swirlBandAngle = u * Math.PI * 7.5 + (i % 5) * 0.42;
      const swirlRadius = 2.2 + Math.sin(u * Math.PI * 3) * 1.4 + Math.random() * 4.6;
      dustScatterPositions[j] = Math.cos(swirlBandAngle) * swirlRadius;
      dustScatterPositions[j + 1] = Math.max(0.2, centerY + Math.sin(u * Math.PI * 4) * 1.65 + (Math.random() - 0.5) * 2.4);
      dustScatterPositions[j + 2] = Math.sin(swirlBandAngle) * swirlRadius * 0.82;

      const gAngle = u * Math.PI * 9.5 + (Math.random() - 0.5) * 0.35;
      const gRad = (1 - u * 0.78) * 1.62 + 0.18;
      dustGatherPositions[j] = Math.cos(gAngle) * gRad;
      dustGatherPositions[j + 1] = 0.2 + u * 5.45;
      dustGatherPositions[j + 2] = Math.sin(gAngle) * gRad;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const shellR = i % 5 === 0 ? 1.8 + Math.random() * 2.8 : 3.6 + Math.random() * 1.1;
      planetDirs[j] = shellR * Math.sin(phi) * Math.cos(theta);
      planetDirs[j + 1] = shellR * Math.cos(phi);
      planetDirs[j + 2] = shellR * Math.sin(phi) * Math.sin(theta);

      const arm = i % 3;
      const a = Math.random() * Math.PI * 2 + arm * 0.7;
      const r = 3.5 + Math.random() * 13.5;
      scatterPositions[j] = Math.cos(a) * r;
      scatterPositions[j + 1] = (Math.random() - 0.35) * 14.5;
      scatterPositions[j + 2] = Math.sin(a) * r;

      positions[j] = (Math.random() - 0.5) * 0.4;
      positions[j + 1] = 0.45 + Math.random() * 0.3;
      positions[j + 2] = (Math.random() - 0.5) * 0.4;
    }

    ribbons = [];
    for (let k = 0; k < 5; k++) {
      const pts = [];
      for (let s = 0; s < 220; s++) {
        const u = s / 219;
        const y = 0.16 + u * 5.42;
        const wave = Math.sin(u * Math.PI * 10 + k) * 0.03;
        const r = (1 - u) * 1.77 + 0.03 + wave;
        const a = u * Math.PI * 7.2 + (k / 5) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const ribbonGeo = new THREE.TubeGeometry(curve, 260, k === 0 ? 0.034 : 0.022, 4, false);
      ribbonGeo.scale(1, 1, 0.28);
      const ribbon = new THREE.Mesh(
        ribbonGeo,
        new THREE.MeshBasicMaterial({
          color: k === 0 ? 0xffc6e6 : (k % 2 === 0 ? 0xfad0e4 : 0xeec8ff),
          transparent: true,
          opacity: k === 0 ? 0.72 : 0.36,
          depthWrite: false
        })
      );
      treeBodyGroup.add(ribbon);
      ribbons.push(ribbon);
    }

    for (let i = 0; i < 140; i++) {
      const p = conePoint();
      const c = new THREE.Color(i % 3 === 0 ? 0xfad0e4 : 0xffe8f4);
      const o = new THREE.Mesh(
        new THREE.SphereGeometry(0.03 + Math.random() * 0.04, 10, 10),
        new THREE.MeshBasicMaterial({ color: c })
      );
      const basePos = new THREE.Vector3(...p);
      const scatterPos = new THREE.Vector3(
        (Math.random() - 0.5) * 23,
        (Math.random() - 0.25) * 14.5,
        (Math.random() - 0.5) * 19
      );
      o.position.copy(basePos);
      o.visible = false;
      o.userData = { tint: true, basePos, scatterPos, phase: Math.random() * Math.PI * 2 };
      ornaments.add(o);
    }

    const starsGeo = new THREE.BufferGeometry();
    const starArray = [];
    for (let i = 0; i < 1300; i++) {
      starArray.push((Math.random() - 0.5) * 52, (Math.random() - 0.5) * 28, (Math.random() - 0.5) * 34 - 8);
    }
    starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starArray, 3));
    stars = new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: 0xf4e6ff, size: 0.026, transparent: true, opacity: 0.78 }));
    scene.add(stars);

    canvas.addEventListener('pointerdown', e => {
      down = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
      if (down) {
        targetRot += (e.clientX - lastX) * 0.008;
        camera.position.y = Math.max(1, Math.min(6, camera.position.y - (e.clientY - lastY) * 0.008));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    });
    canvas.addEventListener('pointerup', () => { down = false; });
    canvas.addEventListener('wheel', e => {
      zoom = Math.max(8, Math.min(21, zoom + e.deltaY * 0.012));
    }, { passive: true });

    threeReady = true;
    updateTreeColors();
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if ([...document.scripts].some(s => s.src === src)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function loadThreeFallback() {
    const urls = [
      'https://cdnjs.cloudflare.com/ajax/libs/three.js/r152/three.min.js',
      'https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js',
      'https://unpkg.com/three@0.152.2/build/three.min.js'
    ];
    for (const url of urls) {
      try {
        await loadScript(url);
        if (window.THREE) {
          initThreeScene();
          if (started && !treeGroup.visible && !introMorphActive) {
            begin();
          }
          return;
        }
      } catch (e) {}
    }
  }
  loadThreeFallback();

  function projectTreeLocalToScreen(lx, ly, lz) {
    if (!threeReady || !treeGroup || !camera) {
      return { x: innerWidth * 0.6 + lx * 45, y: innerHeight * 0.5 - ly * 45, zDepth: 13.5 };
    }
    const v = new THREE.Vector3(lx, ly, lz);
    treeGroup.updateMatrixWorld();
    v.applyMatrix4(treeGroup.matrixWorld);
    const camSpace = v.clone().applyMatrix4(camera.matrixWorldInverse);
    v.project(camera);
    return {
      x: (v.x * 0.5 + 0.5) * innerWidth,
      y: (-v.y * 0.5 + 0.5) * innerHeight,
      zDepth: -camSpace.z
    };
  }

  const clockStart = performance.now();
  function animate() {
    requestAnimationFrame(animate);
    const now = performance.now();
    const t = (now - clockStart) / 1000;

    if (fireworkLoopEnabled && started && now - lastAutoFireworkTime > 1800) {
      lastAutoFireworkTime = now;
      burst(null, null, true);
    }

    if (threeReady && renderer && scene && camera) {
      modeMix += (desiredMix - modeMix) * 0.055;
      const boostFactor = now < spinBoostUntil ? 4.5 : 1;
      if (autoRotate && !down && !focused && !introMorphActive && !openPalmPlanetActive) {
        targetRot += 0.0024 * boostFactor;
      }
      rotY += (targetRot - rotY) * 0.07;

      const isHeartFrontStage = started && treeGroup.visible && introMorphActive && ((now - introMorphStart) / INTRO_MORPH_DURATION) < 0.22;
      if (isHeartFrontStage) {
        treeGroup.position.x += (-0.7 - treeGroup.position.x) * 0.16;
        treeGroup.rotation.y += (0 - treeGroup.rotation.y) * 0.18;
      } else {
        const desiredTreeX = isMobile ? MOBILE_CFG.treeX : 1.1;
        treeGroup.position.x += (desiredTreeX - treeGroup.position.x) * 0.11;
        treeGroup.rotation.y = rotY;
      }

      planetDepthOffset += (planetTargetDepth - planetDepthOffset) * 0.1;
      const desiredZoom = scatterMode ? Math.max(6.8, Math.min(20.5, zoom - planetDepthOffset * 4.5)) : zoom;
      camera.position.z += (desiredZoom - camera.position.z) * 0.06;
      camera.lookAt(0.25, 0.1, 0);

      if (scatterMode && openPalmPlanetActive) {
        planetRotY += planetVelY;
        planetRotX = Math.max(-1.25, Math.min(1.25, planetRotX + planetVelX));
        planetVelX *= 0.92;
        planetVelY = planetVelY * 0.94 + 0.004;
        planetBreath += (1 - planetBreath) * 0.12;
      } else {
        planetOffsetX *= 0.9;
        planetOffsetY *= 0.9;
        planetBreath += (0 - planetBreath) * 0.1;
      }

      const arr = geometry.attributes.position.array;
      const count = targetPositions.length / 3;

      if (started && treeGroup.visible && introMorphActive) {
        const elapsed = now - introMorphStart;
        const p = Math.min(1, elapsed / INTRO_MORPH_DURATION);

        const treeProgress = p < 0.54 ? 0 : Math.min(1, (p - 0.54) / 0.46);
        const drawHeight = treeProgress * 5.95;

        if (treeProgress > 0.15) {
          startEnglishTypewriter();
        }

        if (skeletonGroup) skeletonGroup.visible = false;
        if (groundRingPoints) groundRingPoints.visible = treeProgress > 0.04;
        if (treeBodyGroup) {
          treeBodyGroup.visible = treeProgress > 0.02;
          treeBodyGroup.scale.set(1, 1, 1);
        }

        ribbons.forEach(r => {
          const rReveal = Math.max(0, Math.min(1, treeProgress * 1.05));
          r.visible = rReveal > 0.02;
          r.scale.set(1, Math.max(0.001, rReveal), 1);
        });

        if (giftBoxesGroup) {
          giftBoxesGroup.children.forEach((g, idx) => {
            const d = g.userData;
            const stagger = Math.min(0.25, idx * 0.022);
            const gP = Math.max(0, Math.min(1, (treeProgress - stagger) / 0.34));
            const easeG = gP * gP * (3 - 2 * gP);
            g.visible = gP > 0.01;
            g.position.set(d.basePos.x, d.basePos.y - (1 - easeG) * 0.55, d.basePos.z);
            g.scale.setScalar(Math.max(0.001, easeG));
          });
        }

        if (classicDecorGroup) {
          classicDecorGroup.children.forEach((item, idx) => {
            const stagger = Math.min(0.28, idx * 0.02);
            const cP = Math.max(0, Math.min(1, (treeProgress - stagger) / 0.36));
            const easeC = cP * cP * (3 - 2 * cP);
            item.visible = cP > 0.01;
            item.position.y = 0.01 - (1 - easeC) * 0.45;
            item.scale.setScalar(Math.max(0.001, easeC));
          });
        }

        if (baublesGroup) {
          baublesGroup.children.forEach(b => {
            const by = b.userData.baseY ?? b.position.y;
            const bP = Math.max(0, Math.min(1, (drawHeight - by + 0.5) / 0.75));
            b.visible = bP > 0.02;
            b.scale.setScalar(Math.max(0.001, bP));
          });
        }

        if (starGroup) {
          const starP = treeProgress < 0.84 ? 0 : Math.min(1, (treeProgress - 0.84) / 0.16);
          starGroup.visible = starP > 0.01;
          starGroup.scale.setScalar(Math.max(0.001, starP));
          if (starGlow) starGlow.intensity = (3.2 + Math.sin(t * 2.4) * 0.7) * starP;
        }

        const swirlAngle = t * 0.52;
        const cosSw = Math.cos(swirlAngle);
        const sinSw = Math.sin(swirlAngle);

        for (let i = 0; i < count; i++) {
          const j = i * 3;
          let gx, gy, gz;

          if (p < 0.09) {
            const riseT = p / 0.09;
            const easeOut = 1 - Math.pow(1 - riseT, 3);
            const startX = (i % 7 - 3) * 0.08;
            const startY = 0.45 + (i % 5) * 0.06;
            const startZ = ((i % 11) - 5) * 0.06;
            gx = startX + (heartHeroPositions[j] - startX) * easeOut;
            gy = startY + (heartHeroPositions[j + 1] - startY) * easeOut;
            gz = startZ + (heartHeroPositions[j + 2] - startZ) * easeOut;
          } else if (p < 0.22) {
            const holdBeat = 1 + Math.sin(t * 5.2) * 0.032;
            const cx = 0;
            const cy = 2.68;
            gx = cx + (heartHeroPositions[j] - cx) * holdBeat;
            gy = cy + (heartHeroPositions[j + 1] - cy) * holdBeat;
            gz = heartHeroPositions[j + 2];
          } else if (p < 0.39) {
            const rayT = (p - 0.22) / 0.17;
            const rayEase = 1 - Math.pow(1 - rayT, 2.5);
            const shimmer = Math.sin(t * 5.5 + i * 0.17) * 0.08 * rayEase;
            gx = heartHeroPositions[j] + (heartRayBurstPositions[j] - heartHeroPositions[j]) * rayEase + shimmer;
            gy = heartHeroPositions[j + 1] + (heartRayBurstPositions[j + 1] - heartHeroPositions[j + 1]) * rayEase + shimmer;
            gz = heartHeroPositions[j + 2] + (heartRayBurstPositions[j + 2] - heartHeroPositions[j + 2]) * rayEase;
          } else if (p < 0.54) {
            const swT = (p - 0.39) / 0.15;
            const smoothSw = swT * swT * (3 - 2 * swT);
            const sx = dustScatterPositions[j] * cosSw - dustScatterPositions[j + 2] * sinSw;
            const sz = dustScatterPositions[j] * sinSw + dustScatterPositions[j + 2] * cosSw;
            const sy = dustScatterPositions[j + 1] + Math.sin(t * 1.9 + i * 0.05) * 0.16;
            gx = heartRayBurstPositions[j] + (sx - heartRayBurstPositions[j]) * smoothSw;
            gy = heartRayBurstPositions[j + 1] + (sy - heartRayBurstPositions[j + 1]) * smoothSw;
            gz = heartRayBurstPositions[j + 2] + (sz - heartRayBurstPositions[j + 2]) * smoothSw;
          } else {
            const tx = targetPositions[j];
            const ty = targetPositions[j + 1];
            const tz = targetPositions[j + 2];
            const heightRatio = Math.max(0, Math.min(1, ty / 5.65));
            const maxConeWidthAtY = Math.max(0.05, (1 - heightRatio) * 1.75);
            const widthRatio = Math.max(0, Math.min(1, Math.abs(tx) / maxConeWidthAtY));
            const reveal = Math.max(0, Math.min(1, (drawHeight - ty + 0.45 - widthRatio * 0.32) / 0.55));
            const gRotX = dustGatherPositions[j] * cosSw - dustGatherPositions[j + 2] * sinSw;
            const gRotZ = dustGatherPositions[j] * sinSw + dustGatherPositions[j + 2] * cosSw;
            gx = gRotX * (1 - reveal) + tx * reveal;
            gy = Math.min(drawHeight, ty);
            gz = gRotZ * (1 - reveal) + tz * reveal;
          }

          const lerpSpeed = (p >= 0.22 && p < 0.54) ? 0.24 : 0.2;
          arr[j] += (gx - arr[j]) * lerpSpeed;
          arr[j + 1] += (gy - arr[j + 1]) * lerpSpeed;
          arr[j + 2] += (gz - arr[j + 2]) * lerpSpeed;
        }
        geometry.attributes.position.needsUpdate = true;

        ornaments.children.forEach((o, i) => {
          const d = o.userData;
          if (!d.basePos) return;
          const oReveal = Math.max(0, Math.min(1, (drawHeight - d.basePos.y + 0.45) / 0.72));
          o.visible = oReveal > 0.02;
          o.position.set(d.basePos.x, d.basePos.y - (1 - oReveal) * 0.45, d.basePos.z);
          o.scale.setScalar(Math.max(0.001, oReveal * (0.85 + 0.25 * Math.sin(t * 2 + i))));
        });

        if (p >= 1) {
          introMorphActive = false;
          startEnglishTypewriter();
          if (skeletonGroup) skeletonGroup.visible = false;
          if (groundRingPoints) groundRingPoints.visible = true;
          if (treeBodyGroup) {
            treeBodyGroup.visible = true;
            treeBodyGroup.scale.set(1, 1, 1);
          }
          ribbons.forEach(r => {
            r.visible = true;
            r.scale.set(1, 1, 1);
          });
          if (giftBoxesGroup) {
            giftBoxesGroup.children.forEach(g => {
              g.visible = true;
              g.position.copy(g.userData.basePos);
              g.scale.setScalar(1);
            });
          }
          if (classicDecorGroup) {
            classicDecorGroup.children.forEach(item => {
              item.visible = true;
              item.position.y = 0.01;
              item.scale.setScalar(1);
            });
          }
          if (baublesGroup) {
            baublesGroup.children.forEach(b => {
              b.visible = true;
              b.scale.setScalar(1);
            });
          }
          ornaments.children.forEach(o => {
            o.visible = true;
          });
          if (starGroup) {
            starGroup.visible = true;
            starGroup.scale.setScalar(1);
          }
        }
      } else {
        if (skeletonGroup) skeletonGroup.visible = false;
        if (groundRingPoints) groundRingPoints.visible = modeMix < 0.35 && !scatterMode && !openPalmPlanetActive;
        if (treeBodyGroup) {
          treeBodyGroup.visible = modeMix < 0.35 && !scatterMode && !openPalmPlanetActive;
          treeBodyGroup.scale.set(1, 1, 1);
        }
        if (starGroup && treeGroup?.visible) {
          starGroup.visible = true;
          starGroup.scale.setScalar(1);
        }
        ribbons.forEach(r => {
          r.visible = true;
          r.scale.set(1, 1, 1);
        });

        const swirl = modeMix * Math.sin(t * 0.65) * 0.42;
        const cosY = Math.cos(planetRotY);
        const sinY = Math.sin(planetRotY);
        const cosX = Math.cos(planetRotX);
        const sinX = Math.sin(planetRotX);
        const expandScale = 1.15 + planetBreath * 0.16 + planetDepthOffset * 0.25;

        for (let i = 0; i < count; i++) {
          const j = i * 3;
          let tx, ty, tz;

          if (scatterMode && openPalmPlanetActive) {
            const px = planetDirs[j] * expandScale;
            const py = planetDirs[j + 1] * expandScale;
            const pz = planetDirs[j + 2] * expandScale;

            const rx1 = px * cosY - pz * sinY;
            const rz1 = px * sinY + pz * cosY;
            const ry2 = py * cosX - rz1 * sinX;
            const rz2 = py * sinX + rz1 * cosX;

            tx = rx1 + planetOffsetX;
            ty = ry2 + 2.5 + planetOffsetY;
            tz = rz2 + planetDepthOffset * 2.8;
          } else {
            const sx = scatterPositions[j] * Math.cos(swirl) - scatterPositions[j + 2] * Math.sin(swirl);
            const sz = scatterPositions[j] * Math.sin(swirl) + scatterPositions[j + 2] * Math.cos(swirl);
            const sy = scatterPositions[j + 1] + Math.sin(t * 1.05 + i * 0.03) * 0.32 * modeMix;

            tx = targetPositions[j] + (sx - targetPositions[j]) * modeMix;
            ty = targetPositions[j + 1] + (sy - targetPositions[j + 1]) * modeMix;
            tz = targetPositions[j + 2] + (sz - targetPositions[j + 2]) * modeMix + planetDepthOffset * 1.8 * modeMix;
          }

          const pulse = 1 + Math.sin(t * 1.4 + i * 0.04) * 0.004;
          arr[j] += (tx * pulse - arr[j]) * 0.12;
          arr[j + 1] += (ty - arr[j + 1]) * 0.12;
          arr[j + 2] += (tz - arr[j + 2]) * 0.12;
        }
        geometry.attributes.position.needsUpdate = true;

        ornaments.children.forEach((o, i) => {
          const d = o.userData;
          o.visible = Boolean(treeGroup?.visible);
          if (d.basePos && d.scatterPos) {
            o.position.x = d.basePos.x + (d.scatterPos.x - d.basePos.x) * modeMix;
            o.position.y = d.basePos.y + (d.scatterPos.y - d.basePos.y) * modeMix + Math.sin(t * 1.2 + d.phase) * 0.16 * modeMix;
            o.position.z = d.basePos.z + (d.scatterPos.z - d.basePos.z) * modeMix + planetDepthOffset * 1.4 * modeMix;
          }
          o.scale.setScalar((0.85 + 0.25 * Math.sin(t * 2 + i)) * (1 + modeMix * 0.6));
        });
      }

      if (starMesh && starGlow) {
        starMesh.rotation.y = t * 0.55;
        starMesh.rotation.z = Math.sin(t * 1.2) * 0.06;
        if (starDustPoints) starDustPoints.rotation.y = t * 0.55;
        if (starHalo) starHalo.scale.setScalar(1.46 + Math.sin(t * 2.2) * 0.1);
        if (starRays) {
          starRays.rotation.z = t * 0.28;
          starRays.scale.setScalar(0.92 + Math.sin(t * 2.4) * 0.12);
        }
        if (starOuterRing) {
          starOuterRing.rotation.z = -t * 0.45;
          starOuterRing.scale.setScalar(0.96 + Math.sin(t * 2.0) * 0.07);
        }
        if (!introMorphActive) {
          starGlow.intensity = 3.2 + Math.sin(t * 2.4) * 0.7;
        }
      }
      stars.rotation.y = t * 0.003;

      if (giftBoxesGroup && !introMorphActive) {
        giftBoxesGroup.children.forEach(g => {
          const d = g.userData;
          g.position.x = d.basePos.x + (d.scatterPos.x - d.basePos.x) * modeMix;
          g.position.y = d.basePos.y + (d.scatterPos.y - d.basePos.y) * modeMix + Math.sin(t + d.phase) * 0.14 * modeMix;
          g.position.z = d.basePos.z + (d.scatterPos.z - d.basePos.z) * modeMix + planetDepthOffset * 1.4 * modeMix;
          g.rotation.z = Math.sin(t * 1.1 + d.phase) * 0.18 * modeMix;
        });
      }

      renderer.render(scene, camera);
    }

    if (photoItems.length) {
      updatePhotosSmooth(t);
    }

    drawFireworks();
    drawSnow();
  }
  animate();

  function scatter() {
    if (focused) closeFocusedPhoto();
    scatterMode = true;
    desiredMix = 1;
    playParticleChime(true);
    $('scatterBtn').classList.add('active');
    $('gatherBtn').classList.remove('active');
    setStatus('3D SCATTER · 粒子已散开铺满屏幕：手掌移动 3D 旋转与平移，单指绕圈仍可转粒子');
  }

  function gather() {
    if (focused) closeFocusedPhoto();
    scatterMode = false;
    openPalmPlanetActive = false;
    planetOffsetX = 0;
    planetOffsetY = 0;
    planetTargetDepth = 0;
    desiredMix = 0;
    playParticleChime(false);
    $('gatherBtn').classList.add('active');
    $('scatterBtn').classList.remove('active');
    setStatus('FORMED · 已聚合成圣诞树');
  }

  $('scatterBtn').onclick = scatter;
  $('gatherBtn').onclick = gather;
  $('spinBoostBtn').onclick = () => {
    spinBoostUntil = performance.now() + 2600;
    playParticleChime(true);
    toast('圣诞树加速旋转 ↻');
  };
  $('snowToggleBtn').onclick = () => {
    snowEnabled = !snowEnabled;
    $('snowToggleBtn').textContent = '❄️ 雪花：' + (snowEnabled ? '开' : '关');
    $('snowToggleBtn').classList.toggle('active', snowEnabled);
  };
  $('fireworkBtn').onclick = () => {
    for (let i = 0; i < 3; i++) timers.push(setTimeout(() => burst(), i * 320));
    toast('两侧星空烟花绽放 ✧');
  };
  $('fireworkLoopBtn').onclick = () => {
    fireworkLoopEnabled = !fireworkLoopEnabled;
    $('fireworkLoopBtn').textContent = '✺ 烟花常驻：' + (fireworkLoopEnabled ? '开' : '关');
    $('fireworkLoopBtn').classList.toggle('active', fireworkLoopEnabled);
    if (fireworkLoopEnabled) burst(null, null, false);
    toast(fireworkLoopEnabled ? '烟花常驻已开启' : '烟花常驻已关闭');
  };
  $('soundToggleBtn').onclick = () => {
    soundEnabled = !soundEnabled;
    $('soundToggleBtn').textContent = '♪ 音效：' + (soundEnabled ? '开' : '关');
    $('soundToggleBtn').classList.toggle('active', soundEnabled);
    if (soundEnabled) ensureAudioCtx();
    toast(soundEnabled ? '烟花与手势粒子音效已开启' : '音效已静音');
  };

  $('quality').onchange = e => {
    const v = e.target.value;
    if (material) material.size = v === 'high' ? 0.045 : v === 'medium' ? 0.036 : 0.028;
    const capDpr = isMobile ? MOBILE_CFG.maxDpr : 2;
    if (renderer) renderer.setPixelRatio(Math.min(devicePixelRatio, v === 'high' ? capDpr : v === 'medium' ? Math.min(1.5, capDpr) : 1));
    toast('画质：' + e.target.options[e.target.selectedIndex].text);
  };

  $('rotateBtn').onclick = () => {
    autoRotate = !autoRotate;
    $('rotateBtn').textContent = '转动树：' + (autoRotate ? '开' : '关');
    $('rotateBtn').classList.toggle('active', autoRotate);
  };

  $('fullscreen').onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  $('share').onclick = async () => {
    const data = { title: 'Merry Christmas', text: '一起来看我的淡粉星光圣诞树 ✧', url: location.href };
    if (navigator.share) {
      try { await navigator.share(data); } catch (e) {}
    } else {
      try {
        await navigator.clipboard.writeText(location.href);
        toast('当前页面地址已复制');
      } catch (e) {
        toast('请复制浏览器地址栏链接分享');
      }
    }
  };

  function resetSceneForPlay() {
    clearTimers();
    started = false;
    introMorphActive = false;
    scatterMode = false;
    openPalmPlanetActive = false;
    planetOffsetX = 0;
    planetOffsetY = 0;
    planetTargetDepth = 0;
    planetDepthOffset = 0;
    desiredMix = 0;
    modeMix = 0;
    prepareTypewriterHidden();
    $('sleighBanner').classList.remove('fly');
    if (treeGroup) {
      treeGroup.visible = false;
      treeGroup.position.x = isMobile ? MOBILE_CFG.treeX : 1.1;
      treeGroup.scale.set(1, 1, 1);
    }
    if (treeBodyGroup) {
      treeBodyGroup.visible = false;
      treeBodyGroup.scale.set(1, 1, 1);
    }
    if (skeletonGroup) skeletonGroup.visible = false;
    if (groundRingPoints) groundRingPoints.visible = false;
    $('intro').classList.add('hidden');
    $('headline').classList.remove('show');
    $('santaStage').classList.remove('fade');
    $('gift').classList.remove('show', 'open', 'fade');
    $('santa').classList.remove('stopping');
    $('santa').style.animation = 'none';
    void $('santa').offsetWidth;
    $('santa').style.left = 'calc(100% + 180px)';
  }

  function begin() {
    if (started) return;
    started = true;
    ensureEnhancementStylesAndNodes();
    initDefaultBgm();
    prepareTypewriterHidden();
    ensureAudioCtx();
    startCurrentBgm();
    $('intro').classList.add('hidden');
    $('headline').classList.add('show');
    setStatus('SANTA & REINDEER SLEIGH · 圣诞老人驾着麋鹿车赶来');

    const santa = $('santa');
    santa.style.animation = 'none';
    void santa.offsetWidth;
    santa.style.animation = 'walkIn 3.8s cubic-bezier(.35,0,.25,1) forwards';

    timers.push(setTimeout(() => {
      santa.classList.add('stopping');
      $('gift').classList.add('show');
      setStatus('A LITTLE PRESENT · 圣诞老人放下了礼物');
    }, 3800));

    timers.push(setTimeout(() => {
      $('gift').classList.add('open');
      setStatus('gift.open() · 礼物开启并升起爱心光粒');
      burst(innerWidth * 0.82, innerHeight * 0.3, true);
    }, 4450));

    timers.push(setTimeout(() => {
      $('santaStage').classList.add('fade');
      $('gift').classList.add('fade');
      if (treeGroup) {
        treeGroup.visible = true;
        treeGroup.position.x = -0.7;
        treeGroup.rotation.y = 0;
        if (treeBodyGroup) {
          treeBodyGroup.visible = false;
          treeBodyGroup.scale.set(1, 1, 1);
        }
        if (skeletonGroup) skeletonGroup.visible = false;
        if (groundRingPoints) groundRingPoints.visible = false;
        if (giftBoxesGroup) {
          giftBoxesGroup.children.forEach(g => {
            g.visible = false;
            g.scale.setScalar(0.001);
          });
        }
        if (classicDecorGroup) {
          classicDecorGroup.children.forEach(item => {
            item.visible = false;
            item.scale.setScalar(0.001);
          });
        }
        if (baublesGroup) {
          baublesGroup.children.forEach(b => {
            b.visible = false;
            b.scale.setScalar(0.001);
          });
        }
        if (ornaments) {
          ornaments.children.forEach(o => {
            o.visible = false;
            o.scale.setScalar(0.001);
          });
        }
        if (starGroup) {
          starGroup.visible = false;
          starGroup.scale.setScalar(0.001);
        }
        if (geometry) {
          const arr = geometry.attributes.position.array;
          for (let i = 0; i < arr.length; i += 3) {
            arr[i] = (Math.random() - 0.5) * 0.35;
            arr[i + 1] = 0.45 + Math.random() * 0.25;
            arr[i + 2] = (Math.random() - 0.5) * 0.35;
          }
          geometry.attributes.position.needsUpdate = true;
        }
        introMorphActive = true;
        introMorphStart = performance.now();
      }
      playParticleChime(true);
      setStatus('HEART RAY BURST → SPIRAL TREE · 心形光粒绽放光芒并螺旋长成圣诞树');
      burst(innerWidth * 0.28, innerHeight * 0.24, true);
    }, 5100));
  }

  $('start').onclick = begin;
  $('replay').onclick = () => {
    resetSceneForPlay();
    begin();
  };

  setTimeout(() => {
    if (!started) begin();
  }, 60);

  function unlockBgmOnce() {
    const a = $('audio');
    if (a && a.paused) {
      startCurrentBgm();
    }
    removeEventListener('pointerdown', unlockBgmOnce);
    removeEventListener('touchstart', unlockBgmOnce);
    removeEventListener('keydown', unlockBgmOnce);
  }
  addEventListener('pointerdown', unlockBgmOnce, { passive: true });
  addEventListener('touchstart', unlockBgmOnce, { passive: true });
  addEventListener('keydown', unlockBgmOnce, { passive: true });

  function makeScatterSeed(index) {
    const cols = 10;
    const rows = 10;
    const c = (index * 7) % cols;
    const r = Math.floor(((index * 3 + Math.floor(index / cols)) % MAX_PHOTOS) / cols);
    return {
      col: c / (cols - 1),
      row: r / (rows - 1),
      driftAmpX: 5 + (index % 4) * 2.5,
      driftAmpY: 4 + ((index + 1) % 4) * 2.5,
      phase: index * 1.17,
      rot: ((index % 7) - 3) * 6.5
    };
  }

  $('photoUpload').onchange = e => {
    const files = [...e.target.files].filter(f => f.type.startsWith('image/'));
    files.forEach(file => {
      if (photoItems.length >= MAX_PHOTOS) {
        toast(`最多支持添加 ${MAX_PHOTOS} 张照片`);
        return;
      }
      const idx = photoItems.length;
      const url = URL.createObjectURL(file);
      const imgProbe = new Image();
      const item = {
        url,
        file,
        aspect: 0.82,
        el: null,
        seed: makeScatterSeed(idx),
        curX: innerWidth * 0.58,
        curY: innerHeight * 0.5,
        curScale: 0.2,
        curRot: 0,
        curOpacity: 0.7
      };
      imgProbe.onload = () => {
        if (imgProbe.naturalWidth && imgProbe.naturalHeight) {
          item.aspect = imgProbe.naturalWidth / imgProbe.naturalHeight;
        }
      };
      imgProbe.src = url;
      photoItems.push(item);
      pickedIndex = idx;
      rebuildPhotoDOM();
      $('photoCount').textContent = `${photoItems.length} / ${MAX_PHOTOS}`;
    });
    e.target.value = '';
  };

  function rebuildPhotoDOM() {
    const layer = $('photoLayer');
    layer.innerHTML = '';
    photoItems.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = 'photo';
      const img = document.createElement('img');
      img.src = item.url;
      el.appendChild(img);

      el.addEventListener('click', ev => {
        ev.stopPropagation();
        if (!scatterMode && focused !== item) {
          toast('请先“散开”圣诞树后再点选照片 ✧');
          return;
        }
        pickedIndex = i;
        toggleFocusPhoto(item);
      });

      item.el = el;
      layer.appendChild(el);
    });
  }

  function updatePhotosSmooth(t) {
    const total = photoItems.length;
    const baseW = innerWidth < 700 ? 28 : 34;
    const baseH = innerWidth < 700 ? 35 : 42;
    const mix = modeMix;
    const canSelectNow = scatterMode && mix > 0.55 && !openPalmPlanetActive;

    photoItems.forEach((item, i) => {
      const el = item.el;
      if (!el) return;
      const seed = item.seed;
      el.classList.toggle('selectable', canSelectNow || focused === item);
      el.classList.toggle('picked', canSelectNow && i === pickedIndex);

      let targetX, targetY, targetScale, targetTilt, targetOpacity;

      if (focused === item) {
        const ratio = Math.max(0.45, Math.min(2.2, item.aspect || 0.85));
        const maxAreaW = innerWidth * 0.44;
        const maxAreaH = innerHeight * 0.58;
        let picW = ratio >= 1 ? maxAreaW : maxAreaH * ratio;
        let picH = ratio >= 1 ? maxAreaW / ratio : maxAreaH;
        picW = Math.max(150, Math.min(maxAreaW, picW));
        picH = Math.max(165, Math.min(maxAreaH, picH));

        const outerW = picW + 16;
        const outerH = picH + 30;
        targetX = innerWidth * 0.5 - outerW * 0.5;
        targetY = innerHeight * 0.48 - outerH * 0.5;
        el.style.width = outerW.toFixed(1) + 'px';
        el.style.height = outerH.toFixed(1) + 'px';
        targetScale = 1;
        targetTilt = 0;
        targetOpacity = 1;
        el.style.zIndex = '26';
        el.style.pointerEvents = 'auto';
      } else {
        el.style.width = baseW + 'px';
        el.style.height = baseH + 'px';
        const evenRank = (i + 0.5) / total;
        const heightNorm = Math.pow(evenRank, 1.32);
        const treeYLocal = 0.45 + heightNorm * 4.55;
        const coneR = (1 - treeYLocal / 5.82) * 1.72 + 0.06;
        const spiralTheta = i * 2.39996323 + Math.floor(i / 4) * 0.95;
        const lx = Math.cos(spiralTheta) * coneR;
        const lz = Math.sin(spiralTheta) * coneR;

        const proj = projectTreeLocalToScreen(lx, treeYLocal, lz);
        const frontFactor = Math.max(0, Math.min(1, (15.6 - proj.zDepth) / 3.4));
        const topShrink = 1 - heightNorm * 0.36;
        const treeScale = (0.48 + frontFactor * 0.42) * topShrink;
        const treeTilt = Math.cos(spiralTheta + rotY) * 9;
        const treeOpacity = (0.34 + frontFactor * 0.44) * (1 - heightNorm * 0.22);

        const baseSX = innerWidth * (0.24 + seed.col * 0.68);
        const baseSY = innerHeight * (0.12 + seed.row * 0.72);
        const scatterX = baseSX + Math.cos(t * 0.8 + seed.phase) * seed.driftAmpX;
        const scatterY = baseSY + Math.sin(t * 0.9 + seed.phase) * seed.driftAmpY;
        const scatterScale = 0.82 + (i % 4) * 0.07;
        const scatterTilt = seed.rot + Math.sin(t * 0.65 + seed.phase) * 4;

        targetX = proj.x - baseW * 0.5 + (scatterX - (proj.x - baseW * 0.5)) * mix;
        targetY = proj.y - baseH * 0.5 + (scatterY - (proj.y - baseH * 0.5)) * mix;
        targetScale = treeScale + (scatterScale - treeScale) * mix;
        targetTilt = treeTilt + (scatterTilt - treeTilt) * mix;
        targetOpacity = treeOpacity + (0.98 - treeOpacity) * mix;

        const zLayer = mix > 0.5 ? (8 + (i % 4)) : (frontFactor > 0.5 ? 8 : 3);
        el.style.zIndex = String(zLayer);
        el.style.pointerEvents = (!focused && canSelectNow) ? 'auto' : 'none';
      }

      const lerp = focused === item ? 0.24 : 0.16;
      item.curX += (targetX - item.curX) * lerp;
      item.curY += (targetY - item.curY) * lerp;
      item.curScale += (targetScale - item.curScale) * lerp;
      item.curRot += (targetTilt - item.curRot) * lerp;
      item.curOpacity += (targetOpacity - item.curOpacity) * lerp;

      el.style.opacity = item.curOpacity.toFixed(2);
      el.style.transform = `translate3d(${item.curX.toFixed(2)}px, ${item.curY.toFixed(2)}px, 0) scale(${item.curScale.toFixed(3)}) rotate(${item.curRot.toFixed(2)}deg)`;
    });
  }

  function closeFocusedPhoto() {
    if (!focused) return;
    focused.el?.classList.remove('focused');
    focused = null;
    $('photoOverlay').classList.remove('show');
    playParticleChime(false);
    setStatus(scatterMode ? '3D SCATTER · 松开捏合已放回原处' : 'FORMED · 已回到树上');
  }

  function toggleFocusPhoto(item) {
    if (!item) return;
    if (focused === item) {
      closeFocusedPhoto();
      return;
    }
    if (!scatterMode) {
      toast('请先散开圣诞树后再点选照片');
      return;
    }
    if (focused) focused.el?.classList.remove('focused');
    focused = item;
    item.el?.classList.add('focused');
    $('photoOverlay').classList.add('show');
    playParticleChime(true);
    setStatus('PHOTO ZOOM · 捏合放大中，松开捏合即可回到原处');
  }

  function switchFocusedPhoto(step) {
    if (!photoItems.length || !scatterMode) return;
    pickedIndex = ((pickedIndex + step) % photoItems.length + photoItems.length) % photoItems.length;
    const nextItem = photoItems[pickedIndex];
    if (focused) {
      focused.el?.classList.remove('focused');
      focused = nextItem;
      nextItem.el?.classList.add('focused');
      playParticleChime(true);
    }
  }

  $('photoOverlay').onclick = closeFocusedPhoto;
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && focused) closeFocusedPhoto();
  });

  $('deletePhoto').onclick = () => {
    const p = photoItems.pop();
    if (!p) { toast('还没有上传照片'); return; }
    if (p.url) URL.revokeObjectURL(p.url);
    if (focused === p) closeFocusedPhoto();
    pickedIndex = Math.max(0, Math.min(pickedIndex, photoItems.length - 1));
    rebuildPhotoDOM();
    $('photoCount').textContent = `${photoItems.length} / ${MAX_PHOTOS}`;
    toast('已删除最后一张照片');
  };

  $('clearPhotos').onclick = () => {
    photoItems.forEach(p => URL.revokeObjectURL(p.url));
    photoItems = [];
    closeFocusedPhoto();
    pickedIndex = 0;
    $('photoLayer').innerHTML = '';
    $('photoCount').textContent = `0 / ${MAX_PHOTOS}`;
    toast('照片已清空');
  };

  $('musicUpload').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const audioEl = $('audio');
    if (audioEl && !audioEl.paused) audioEl.pause();
    customAudioSelected = true;
    audioEl.src = URL.createObjectURL(f);
    $('musicInfo').textContent = '已上传：' + f.name;
    $('musicToggle').textContent = '播放';
    toast('已载入自定义音乐，点击“播放”开启声音');
  };

  $('musicToggle').onclick = async () => {
    const a = $('audio');
    if (!a) return;
    if (!a.getAttribute('src')) {
      a.src = DEFAULT_BGM_SRC;
    }
    if (a.paused) {
      try {
        await a.play();
        $('musicToggle').textContent = '暂停';
      } catch (e) {
        toast('播放失败，请检查 圣诞结.m4a 是否存在或重新上传音频');
      }
    } else {
      a.pause();
      $('musicToggle').textContent = '播放';
    }
  };

  $('volume').oninput = e => {
    bgmVolume = Number(e.target.value);
    if ($('audio')) $('audio').volume = bgmVolume;
  };
  if ($('audio')) $('audio').volume = bgmVolume;

  const handConnections = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [17, 18], [18, 19], [19, 20],
    [0, 17]
  ];

  function drawHandLandmarks(landmarks, isPinching) {
    const hCanvas = $('handCanvas');
    const video = $('webcam');
    if (!hCanvas || !video) return;
    const w = video.clientWidth || 236;
    const h = video.clientHeight || 177;
    if (hCanvas.width !== w || hCanvas.height !== h) {
      hCanvas.width = w;
      hCanvas.height = h;
    }
    const ctx = hCanvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    if (!landmarks) return;

    ctx.strokeStyle = isPinching ? 'rgba(255, 224, 130, 0.95)' : 'rgba(250, 208, 228, 0.78)';
    ctx.lineWidth = 1.5;
    handConnections.forEach(([a, b]) => {
      const pa = landmarks[a];
      const pb = landmarks[b];
      ctx.beginPath();
      ctx.moveTo((1 - pa.x) * w, pa.y * h);
      ctx.lineTo((1 - pb.x) * w, pb.y * h);
      ctx.stroke();
    });

    const t4 = landmarks[4];
    const t8 = landmarks[8];
    ctx.strokeStyle = isPinching ? '#ffd666' : 'rgba(255, 225, 242, 0.45)';
    ctx.lineWidth = isPinching ? 2.2 : 1;
    ctx.beginPath();
    ctx.moveTo((1 - t4.x) * w, t4.y * h);
    ctx.lineTo((1 - t8.x) * w, t8.y * h);
    ctx.stroke();

    landmarks.forEach((pt, idx) => {
      const px = (1 - pt.x) * w;
      const py = pt.y * h;
      const isTip = idx === 4 || idx === 8;
      ctx.beginPath();
      ctx.arc(px, py, isTip ? 3.8 : 2.1, 0, Math.PI * 2);
      ctx.fillStyle = idx === 8 ? '#ffe79e' : idx === 4 ? '#ffa6cb' : '#ffffff';
      ctx.fill();
    });
  }

  async function startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      toast('当前浏览器不支持摄像头访问');
      return;
    }
    try {
      ensureAudioCtx();
      $('topCamPanel').classList.remove('hidden');
      $('topCamToggle').textContent = '📷 关闭摄像头';
      $('topCamToggle').classList.add('active');
      $('gestureStatus').textContent = '正在加载手势识别模型…';

      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: isMobile ? MOBILE_CFG.camWidth : 640,
          height: isMobile ? MOBILE_CFG.camHeight : 480,
          frameRate: isMobile ? { ideal: MOBILE_CFG.camFps, max: 24 } : { ideal: 30, max: 30 }
        },
        audio: false
      });
      $('webcam').srcObject = cameraStream;

      if (!window.Hands) {
        await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js');
      }
      hands = new Hands({ locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${f}` });
      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: isMobile ? MOBILE_CFG.modelComplexity : 1,
        minDetectionConfidence: isMobile ? MOBILE_CFG.minConfidence : 0.65,
        minTrackingConfidence: isMobile ? MOBILE_CFG.minConfidence : 0.65
      });
      hands.onResults(onHandResults);
      handLoop = true;

      let lastHandSend = 0;
      async function tick(nowTs = performance.now()) {
        if (!handLoop || !cameraStream) return;
        const interval = isMobile ? MOBILE_CFG.handIntervalMs : 0;
        if ((!interval || nowTs - lastHandSend >= interval) && $('webcam').readyState >= 2) {
          lastHandSend = nowTs;
          try { await hands.send({ image: $('webcam') }); } catch (e) {}
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      toast('摄像头已开启');
    } catch (e) {
      toast('无法开启摄像头：请检查权限或 HTTPS / localhost 环境');
      $('gestureStatus').textContent = '摄像头未开启（需授权或 HTTPS/localhost）';
    }
  }

  function stopCamera() {
    handLoop = false;
    cameraStream?.getTracks().forEach(t => t.stop());
    cameraStream = null;
    hands?.close?.();
    drawHandLandmarks(null, false);
    $('topCamPanel').classList.add('hidden');
    $('topCamToggle').textContent = '📷 开启摄像头';
    $('topCamToggle').classList.remove('active');
    $('handCursor').classList.remove('active', 'pinching');
    $('gestureStatus').textContent = '摄像头已关闭';
    handActive = false;
    pinchState = false;
    openPalmPlanetActive = false;
    planetOffsetX = 0;
    planetOffsetY = 0;
    planetTargetDepth = 0;
    lastPalmX = null;
    lastPalmY = null;
    lastPalmSize = null;
    lastWristX = null;
    lastWristY = null;
    prevFingerAngle = null;
    swipeRightAccum = 0;
    gestureStreak = { type: '', count: 0 };
  }

  $('topCamToggle').onclick = () => {
    if (cameraStream || handLoop) stopCamera();
    else startCamera();
  };

  function findNearestPhotoToCursor(cx, cy) {
    if (!photoItems.length) return -1;
    let bestIdx = -1;
    let bestDist = 96;
    const w = innerWidth < 700 ? 28 : 34;
    const h = innerWidth < 700 ? 35 : 42;
    photoItems.forEach((item, i) => {
      const px = item.curX + w * 0.5;
      const py = item.curY + h * 0.5;
      const d = Math.hypot(cx - px, cy - py);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    });
    return bestIdx;
  }

  function hitStreak(type, needed) {
    if (gestureStreak.type === type) {
      gestureStreak.count += 1;
    } else {
      gestureStreak = { type, count: 1 };
    }
    return gestureStreak.count >= needed;
  }

  function onHandResults(results) {
    const cursorEl = $('handCursor');
    if (!results.multiHandLandmarks?.length) {
      $('gestureStatus').textContent = scatterMode
        ? '散开态（未检测到手）｜手掌移动 3D 旋转与平移，单指绕圈转粒子，捏合看图，握拳聚合'
        : '聚合态（未检测到手）｜张开五指散开，单指绕圈转树，从左往右划召唤圣诞老人麋鹿';
      drawHandLandmarks(null, false);
      handActive = false;
      openPalmPlanetActive = false;
      lastPalmX = null;
      lastPalmY = null;
      lastPalmSize = null;
      lastWristX = null;
      lastWristY = null;
      prevFingerAngle = null;
      swipeRightAccum = 0;
      gestureStreak = { type: '', count: 0 };
      cursorEl.classList.remove('active', 'pinching');
      return;
    }

    const lm = results.multiHandLandmarks[0];
    const palmSize = Math.max(0.08, Math.hypot(lm[0].x - lm[9].x, lm[0].y - lm[9].y));
    const pinchRatio = Math.hypot(lm[4].x - lm[8].x, lm[4].y - lm[8].y) / palmSize;

    const fingerTips = [8, 12, 16, 20];
    const fingerBases = [5, 9, 13, 17];
    const extendedCount = fingerTips.filter((tipIdx, idx) => {
      const tipDist = Math.hypot(lm[tipIdx].x - lm[0].x, lm[tipIdx].y - lm[0].y);
      const baseDist = Math.hypot(lm[fingerBases[idx]].x - lm[0].x, lm[fingerBases[idx]].y - lm[0].y);
      return tipDist > baseDist * 1.15 && lm[tipIdx].y < lm[fingerBases[idx]].y + 0.045;
    }).length;

    const thumbExtended = Math.hypot(lm[4].x - lm[17].x, lm[4].y - lm[17].y) > palmSize * 0.85;
    const isOpenFiveFingers = extendedCount === 4 && thumbExtended && pinchRatio > 0.42;
    const isFist = extendedCount === 0;

    if (!pinchState && !isFist && pinchRatio < 0.32) {
      pinchState = true;
    } else if (pinchState && (isFist || pinchRatio > 0.43)) {
      pinchState = false;
    }

    drawHandLandmarks(lm, pinchState);

    const rawX = (1 - lm[8].x) * innerWidth;
    const rawY = lm[8].y * innerHeight;
    if (!handActive) {
      smoothFingerX = rawX;
      smoothFingerY = rawY;
      handActive = true;
    } else {
      smoothFingerX += (rawX - smoothFingerX) * 0.34;
      smoothFingerY += (rawY - smoothFingerY) * 0.34;
    }

    const showCursor = scatterMode || Boolean(focused);
    cursorEl.style.left = smoothFingerX.toFixed(1) + 'px';
    cursorEl.style.top = smoothFingerY.toFixed(1) + 'px';
    cursorEl.classList.toggle('active', showCursor);
    cursorEl.classList.toggle('pinching', showCursor && pinchState);

    const now = performance.now();
    const wristX = 1 - lm[0].x;
    const wristY = lm[0].y;
    const palmX = 1 - lm[9].x;
    const palmY = lm[9].y;

    let summoningReindeer = false;
    if (lastWristX !== null && lastWristY !== null) {
      const dx = wristX - lastWristX;
      const dy = wristY - lastWristY;
      const isRightwardMotion = dx > 0.006 && Math.abs(dy) < Math.max(0.03, Math.abs(dx) * 1.15);
      if (isRightwardMotion && !focused && !pinchState) {
        swipeRightAccum += dx * 1.55;
        summoningReindeer = swipeRightAccum > 0.04;
        if (swipeRightAccum > 0.14) {
          swipeRightAccum = 0;
          summonReindeerSleighBySwipe();
        }
      } else if (dx < -0.025) {
        swipeRightAccum = Math.max(0, swipeRightAccum - 0.03);
      } else {
        swipeRightAccum = Math.max(0, swipeRightAccum - 0.004);
      }

      if (focused && Math.abs(dx) > 0.11 && now - lastActionTime > 650) {
        lastActionTime = now;
        switchFocusedPhoto(dx > 0 ? 1 : -1);
      }
    }
    lastWristX = wristX;
    lastWristY = wristY;

    const centerX = 1 - lm[9].x;
    const centerY = lm[9].y;
    const tipX = 1 - lm[8].x;
    const tipY = lm[8].y;
    const radiusFromPalm = Math.hypot(tipX - centerX, tipY - centerY);
    let fingerCircling = false;
    if (!focused && !pinchState && radiusFromPalm > palmSize * 0.65) {
      const angle = Math.atan2(tipY - centerY, tipX - centerX);
      if (prevFingerAngle !== null) {
        let dAngle = angle - prevFingerAngle;
        if (dAngle > Math.PI) dAngle -= Math.PI * 2;
        if (dAngle < -Math.PI) dAngle += Math.PI * 2;
        if (Math.abs(dAngle) > 0.02 && Math.abs(dAngle) < 0.85) {
          targetRot += dAngle * 2.5;
          fingerCircling = true;
        }
      }
      prevFingerAngle = angle;
    } else {
      prevFingerAngle = null;
    }

    if (scatterMode && !focused && !pinchState && !fingerCircling && (isOpenFiveFingers || extendedCount >= 3)) {
      openPalmPlanetActive = true;
      if (lastPalmX !== null && lastPalmY !== null) {
        const moveX = palmX - lastPalmX;
        const moveY = palmY - lastPalmY;
        planetVelY += moveX * 0.45;
        planetVelX += moveY * 0.38;
        planetOffsetX = Math.max(-4.5, Math.min(4.5, planetOffsetX + moveX * 8.5));
        planetOffsetY = Math.max(-3.5, Math.min(3.5, planetOffsetY - moveY * 6.5));
      }
      if (lastPalmSize !== null) {
        const dSize = palmSize - lastPalmSize;
        if (Math.abs(dSize) > 0.0025) {
          planetTargetDepth = Math.max(-2.6, Math.min(3.0, planetTargetDepth + dSize * 15));
        }
      }
      lastPalmX = palmX;
      lastPalmY = palmY;
      lastPalmSize = palmSize;
    } else {
      openPalmPlanetActive = false;
      lastPalmX = null;
      lastPalmY = null;
      lastPalmSize = null;
    }

    if (scatterMode && !focused && !openPalmPlanetActive && photoItems.length) {
      const hoverIdx = findNearestPhotoToCursor(smoothFingerX, smoothFingerY);
      if (hoverIdx !== -1) pickedIndex = hoverIdx;
    }

    if (focused) {
      if (!pinchState) {
        $('gestureStatus').textContent = '已松开捏合｜照片正在回到原处';
        if (now - lastActionTime > 260) {
          lastActionTime = now;
          closeFocusedPhoto();
        }
      } else {
        $('gestureStatus').textContent = '捏合放大中｜松开手指捏合即可回到原处，左右滑手切换照片';
      }
    } else if (!focused && isFist) {
      $('gestureStatus').textContent = '握拳中｜保持稳住即可将粒子重新聚合成圣诞树';
      if (hitStreak('fist', 7) && now - lastActionTime > 850) {
        lastActionTime = now;
        gestureStreak.count = 0;
        gather();
      }
    } else if (scatterMode && !focused && pinchState) {
      $('gestureStatus').textContent = '捏合中｜正在放大当前指向的照片，松开即回原处';
      if (hitStreak('pinchZoom', 5) && now - lastActionTime > 850) {
        lastActionTime = now;
        gestureStreak.count = 0;
        if (photoItems.length) {
          const target = photoItems[pickedIndex] || photoItems[0];
          toggleFocusPhoto(target);
        }
      }
    } else if (summoningReindeer) {
      $('gestureStatus').textContent = '从左往右划过中｜继续往右划即可召唤圣诞老人驾麋鹿车';
    } else if (fingerCircling) {
      $('gestureStatus').textContent = '单指绕圈中｜正在转动粒子';
    } else if (scatterMode && !focused && openPalmPlanetActive) {
      $('gestureStatus').textContent = '散开 3D 移动中｜手掌移动 3D 旋转/平移，前后移手控制远近，单指绕圈转粒子';
    } else if (!scatterMode && !focused && extendedCount === 4 && pinchRatio > 0.52) {
      $('gestureStatus').textContent = '张开五指｜保持稳住即可散开成 3D 粒子';
      if (hitStreak('openTree', 7) && now - lastActionTime > 850) {
        lastActionTime = now;
        gestureStreak.count = 0;
        scatter();
      }
    } else {
      gestureStreak = { type: '', count: 0 };
      $('gestureStatus').textContent = scatterMode
        ? '散开态｜手掌移动 3D 旋转/平移，前后移手控远近，单指绕圈转粒子，捏合看图松开放回'
        : '聚合态｜张开五指散开，单指绕圈转树，手掌从左往右横划召唤圣诞老人麋鹿';
    }
  }

  addEventListener('pointerdown', e => {
    const sceneEl = $('scene');
    if ((e.target === sceneEl || e.target === document.body) && started && Math.random() > 0.45) {
      burst(e.clientX, e.clientY);
    }
  });
})();
