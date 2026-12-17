import {
  calculateMagneticOffset,
  calculatePillGlide,
  calculateVelocityTilt,
  calculateRubberBand,
  computeHoldProgress,
  computeMenuOrigin,
  filterPortfolioProjects
} from './lib/ux-physics.js';

const PROJECTS = [
  // ===== QUANTAM CORE GOOGLE PLAY CATALOG (7) =====
  {
    id: 'carrom-king',
    title: 'Carrom King Classic',
    subtitle: 'Google Play · Production',
    category: 'games',
    year: 2026,
    identifier: 'com.quantamcore.carromking',
    image: 'Asset/carrom_king_logo.png',
    summary: 'Flagship 3D Carrom board title published by Quantam Core with deterministic striker physics and competitive match loops.',
    architecture: 'Package com.quantamcore.carromking · Updated Dec 6, 2026. Unity C# turn-state machine, striker impulse damping, Google Play Console compliance, and AdMob monetization.',
    outcome: '129 device acquisitions and 108 monthly active devices (28d window) on Google Play.',
    stack: ['Unity', 'C#', 'Google Play', 'AdMob']
  },
  {
    id: 'bubble-shooter-classic',
    title: 'Bubble Shooter Classic',
    subtitle: 'Google Play · Production',
    category: 'games',
    year: 2026,
    identifier: 'com.quantamcore.bubbleshooter.classic',
    svgType: 'gamepad',
    summary: 'Classic arcade color-matching shooter tuned for crisp ricochet trajectories and rapid level progression.',
    architecture: 'Package com.quantamcore.bubbleshooter.classic · Updated Nov 14, 2026. Lightweight grid cluster solver and object-pooled pop effects for smooth low-RAM Android play.',
    outcome: '16 device acquisitions (+700% growth) and 10 monthly active devices (+67%).',
    stack: ['Unity', 'C#', 'Arcade Physics', 'Android']
  },
  {
    id: 'sweet-kingdom-classic',
    title: 'Sweet Kingdom Classic',
    subtitle: 'Google Play · Production',
    category: 'games',
    year: 2026,
    identifier: 'com.quantamcore.sweetkingdomclassic',
    svgType: 'gamepad',
    summary: 'Casual match-3 puzzle adventure crafted for steady session retention and tactile cascade combos.',
    architecture: 'Package com.quantamcore.sweetkingdomclassic · Updated Nov 7, 2026. Rule-driven board match resolution, booster state hooks, and Google Play release pipeline.',
    outcome: '9 device acquisitions (+29%) in live Google Play production.',
    stack: ['Unity', 'C#', 'Match-3', 'Google Play']
  },
  {
    id: 'car-parking-manager',
    title: 'Car Parking Manager',
    subtitle: 'Google Play · Production',
    category: 'games',
    year: 2026,
    identifier: 'com.quantamcore.carparkingmanager',
    svgType: 'gamepad',
    summary: 'Precision 3D vehicle maneuvering and parking simulation with tight camera framing and progressive bay challenges.',
    architecture: 'Package com.quantamcore.carparkingmanager · Updated Aug 11, 2026. Steering wheel physics tuning, collision bounds checking, and mobile touch controls.',
    outcome: '7 acquisitions and 8 monthly active devices (+60%) on Google Play.',
    stack: ['Unity', 'C#', '3D Simulation', 'Android']
  },
  {
    id: 'tap-away-arrows',
    title: 'Tap Away Arrows',
    subtitle: 'Google Play · Production',
    category: 'games',
    year: 2026,
    identifier: 'com.quantamcore.tapawayarrows',
    svgType: 'gamepad',
    summary: 'Minimalist spatial logic puzzle where players clear interlocked directional blocks in the right sequence.',
    architecture: 'Package com.quantamcore.tapawayarrows · Updated Nov 3, 2026. Raycast lane-clearance validation and fast level serialization for rapid level packs.',
    outcome: '3 acquisitions (+200% growth) in live Google Play production.',
    stack: ['Unity', 'C#', 'Puzzle Logic', 'Google Play']
  },
  {
    id: 'colour-water-3d-puzzle',
    title: 'Colour Water 3D Puzzle',
    subtitle: 'Google Play · Production',
    category: 'games',
    year: 2026,
    identifier: 'com.quantamcorestudio.colorwaterclassic',
    svgType: 'gamepad',
    summary: 'Sorting logic puzzle featuring layered liquid shaders and escalating multi-vial stages.',
    architecture: 'Package com.quantamcorestudio.colorwaterclassic · Updated Nov 20, 2026. Stack-based pour validation, undo history state, and mobile shader optimization.',
    outcome: 'Live in Google Play production under Quantam Core Gaming Studio.',
    stack: ['Unity', 'C#', 'Shaders', 'Android']
  },
  {
    id: 'ludo-game-classic',
    title: 'Ludo Game Classic',
    subtitle: 'Google Play · Closed Testing',
    category: 'games',
    year: 2026,
    identifier: 'ludo.game.classic.quantamcore.com',
    svgType: 'gamepad',
    summary: 'Multiplayer-ready traditional Ludo board adaptation undergoing Google Play closed testing prior to broad rollout.',
    architecture: 'Package ludo.game.classic.quantamcore.com · Updated Nov 22, 2026. Token pathing rules, dice RNG balancing, and closed-track telemetry validation.',
    outcome: '17 acquisitions and 10 monthly active devices during closed testing.',
    stack: ['Unity', 'C#', 'Board AI', 'Closed Testing']
  },

  // ===== AMAZON KDP BOOKS & INTERNET ARCHIVE RESEARCH (6) =====
  {
    id: 'winterborne-volume-one',
    title: 'Winterborne: Volume One',
    subtitle: 'Amazon KDP · Kindle Select',
    category: 'publications',
    year: 2026,
    identifier: 'B0HW1QPCG3',
    svgType: 'book',
    summary: 'Published Kindle eBook authored by Tanay Haldar, live on Amazon under KDP Select enrollment.',
    architecture: 'Submitted December 14, 2026 · ASIN B0HW1QPCG3 · Format: Kindle eBook (Live, enrolled in KDP Select).',
    outcome: 'Live on Amazon Kindle Store at $4.99 USD.',
    stack: ['Amazon KDP', 'Kindle Select', '$4.99 USD', 'B0HW1QPCG3']
  },
  {
    id: 'fretwork-kolkata-novella',
    title: 'F R E T W O R K: A Kolkata Novella',
    subtitle: 'Amazon KDP · Kindle & Paperback',
    category: 'publications',
    year: 2026,
    identifier: 'B0HN4S2ZR4',
    svgType: 'book',
    summary: 'Literary novella set in Kolkata, originally archived in 2024 as Purbita | At The Past and published across Kindle and Print.',
    architecture: 'Submitted October 15, 2026 · Kindle ASIN B0HN4S2ZR4 ($2.99 USD, KDP Select) · Paperback ASIN B0HN612BGL ($6.99 USD).',
    outcome: 'Live across both digital Kindle Select and paperback formats on Amazon KDP.',
    stack: ['Amazon KDP', 'Paperback', '$2.99 / $6.99', 'B0HN4S2ZR4']
  },
  {
    id: 'smoke-signals-manuscript',
    title: 'Smoke Signals (Menstrual Biomarkers)',
    subtitle: 'Internet Archive · Research Manuscript',
    category: 'publications',
    year: 2026,
    identifier: 'CXCL12 CYP1A1 FGF2 HMOX1 HOXA10 NRF2',
    svgType: 'research',
    summary: 'Investigating whether a cigarette habit can be read non-invasively from a woman’s menstrual blood biomarker profile.',
    architecture: 'Archived August 21–22, 2026 in Internet Archive Community Texts. Evaluates transcriptional/oxidative response targets: CXCL12, CYP1A1, FGF2, HMOX1, HOXA10, and NRF2.',
    outcome: 'Publicly archived open manuscript available for independent review.',
    stack: ['Biomarkers', 'CYP1A1', 'NRF2', 'Internet Archive']
  },
  {
    id: 'smoke-signals-protocol',
    title: 'Smoke Signals — Study Protocol',
    subtitle: 'Internet Archive · Cross-Sectional Protocol',
    category: 'publications',
    year: 2026,
    identifier: 'Cross-Sectional Study Protocol',
    svgType: 'research',
    summary: 'Proposed cross-sectional study protocol detailing sampling criteria and biomarker assay design for Smoke Signals.',
    architecture: 'Archived August 16, 2026 on Internet Archive. Formalizes cohort stratification, exposure controls, and target panel methodology.',
    outcome: 'Publicly archived research protocol supporting reproducible study planning.',
    stack: ['Study Protocol', 'Epidemiology', 'Internet Archive']
  },
  {
    id: 'indian-youth-hacking-iq',
    title: 'Indian Youth Hacking, IQ Research',
    subtitle: 'Internet Archive · Research Paper',
    category: 'publications',
    year: 2025,
    identifier: 'June 17, 2025',
    svgType: 'research',
    summary: 'Exploratory research examining cybersecurity curiosity, technical problem-solving, and analytical aptitude among Indian youth.',
    architecture: 'Archived June 17, 2025 on Internet Archive under Tanay Haldar’s independent research catalog.',
    outcome: 'Published and preserved on Internet Archive.',
    stack: ['Cybersecurity', 'Youth Research', 'Internet Archive']
  },
  {
    id: 'purbita-at-the-past',
    title: 'Purbita | At The Past (2024 Edition)',
    subtitle: 'Internet Archive · Early Edition',
    category: 'publications',
    year: 2024,
    identifier: 'Nov 28, 2024',
    svgType: 'book',
    summary: 'Foundational literary edition archived in November 2024 that evolved into F R E T W O R K: A Kolkata Novella.',
    architecture: 'Archived November 28, 2024 on Internet Archive prior to 2026 revision and Amazon KDP print release.',
    outcome: 'Historical milestone manuscript preserved on Internet Archive.',
    stack: ['Literature', 'Archive', 'Precursor to FRETWORK']
  },

  // ===== GITHUB REPOSITORIES, SECURITY & AUTOMATION TOOLS (9) =====
  {
    id: 'ciphersmith',
    title: 'CipherSmith & CipherSmithLite',
    subtitle: 'GitHub · C++ Security Utilities',
    category: 'tools',
    year: 2025,
    identifier: 'github.com/Tanay-Haldar',
    svgType: 'shield',
    summary: 'Dual C++ security utilities engineered for deterministic high-entropy password generation and credential hygiene.',
    architecture: 'Native C++ CLI utilities avoiding bloated runtime dependencies while supporting both full-featured and lightweight terminal workflows.',
    outcome: 'Featured open-source security repositories under github.com/Tanay-Haldar.',
    stack: ['C++', 'Cybersecurity', 'CLI', 'Password Gen']
  },
  {
    id: 'tamprox',
    title: 'TAMPROX',
    subtitle: 'GitHub · Proxy Browser Extension',
    category: 'tools',
    year: 2025,
    identifier: 'github.com/Tanay-Haldar/TAMPROX',
    svgType: 'shield',
    summary: 'Lightweight JavaScript browser extension for rapid proxy profile switching and isolated security testing sessions.',
    architecture: 'Built with WebExtension proxy APIs, minimal memory overhead, and single-click routing switches for local penetration testing.',
    outcome: 'Active open-source extension in Tanay-Haldar GitHub catalog.',
    stack: ['JavaScript', 'Browser Extension', 'Networking', 'Security']
  },
  {
    id: 'keyboard-listener',
    title: 'Keyboard-Listener',
    subtitle: 'GitHub · Security & PHP Demo',
    category: 'tools',
    year: 2025,
    identifier: 'github.com/Tanay-Haldar/Keyboard-Listener',
    svgType: 'shield',
    summary: 'Educational cybersecurity demonstration analyzing browser/DOM keystroke event capture and PHP server telemetry handling.',
    architecture: 'JavaScript event listener client paired with lightweight PHP ingestion endpoints to demonstrate defensive DOM hardening.',
    outcome: 'Published as a security awareness and defensive testing reference.',
    stack: ['JavaScript', 'PHP', 'Cybersecurity Lab']
  },
  {
    id: 'notenest',
    title: 'NoteNest',
    subtitle: 'GitHub · C++ Desktop Notepad',
    category: 'tools',
    year: 2025,
    identifier: 'github.com/Tanay-Haldar/NoteNest',
    svgType: 'code',
    summary: 'Distraction-free, fast-launching desktop notepad written in C++ for instantaneous capture of notes and code snippets.',
    architecture: 'Native C++ desktop text buffer prioritizing minimal cold-start latency and direct local file I/O.',
    outcome: 'Compact open-source desktop utility on GitHub.',
    stack: ['C++', 'Desktop Utility', 'Local I/O']
  },
  {
    id: 'wood-nuts-bolts-android',
    title: 'wood-nuts-bolts-android',
    subtitle: 'GitHub · Android Game Project',
    category: 'tools',
    year: 2025,
    identifier: 'github.com/Tanay-Haldar/wood-nuts-bolts-android',
    svgType: 'launcher',
    summary: 'Android mechanical puzzle prototype exploring 2D hinge constraints, bolt unfastening physics, and plank gravity.',
    architecture: 'Android game mechanics workspace testing rigid-body torque collisions and progressive board unbolting puzzles.',
    outcome: 'Open Android game architecture reference under Tanay-Haldar.',
    stack: ['Android', 'Game Physics', 'Puzzle Mechanics']
  },
  {
    id: 'physics-wallah-win32',
    title: 'Physics-Wallah-win32-x64',
    subtitle: 'GitHub · Desktop Electron Wrapper',
    category: 'tools',
    year: 2025,
    identifier: 'github.com/Tanay-Haldar/Physics-Wallah-win32-x64',
    svgType: 'code',
    summary: 'Standalone Windows x64 desktop wrapper built with HTML and Electron to run study portals in a dedicated window.',
    architecture: 'Electron shell isolating browser study sessions from general tabs with persisted session cookies.',
    outcome: 'Open-source Windows desktop wrapper repository.',
    stack: ['Electron', 'HTML', 'JavaScript', 'Win32-x64']
  },
  {
    id: 'ai-podcast-clipper',
    title: 'AI Podcast Clipper',
    subtitle: 'Python AI Pipeline · Personal Tool',
    category: 'tools',
    year: 2026,
    identifier: 'Gemini Flash + Faster Whisper + FFmpeg',
    svgType: 'waveform',
    summary: 'Automated short-form video clipping pipeline extracting high-retention segments from long-form podcasts.',
    architecture: 'Combines Faster Whisper word-level timestamps, Gemini Flash semantic scoring, and automated FFmpeg 9:16 vertical reframing.',
    outcome: 'Cuts manual podcast highlight editing turnaround by over 80%.',
    stack: ['Python', 'Gemini Flash API', 'Faster Whisper', 'FFmpeg']
  },
  {
    id: 'youtube-auto-uploader',
    title: 'YouTube Auto Uploader',
    subtitle: 'Python Automation · Personal Tool',
    category: 'tools',
    year: 2025,
    identifier: 'YouTube Data API CLI',
    svgType: 'upload',
    summary: 'Scheduled publishing CLI automating metadata parsing, thumbnails, and resumable YouTube Data API uploads.',
    architecture: 'Python OAuth2 token lifecycle manager with chunked upload retries and batch CSV/JSON metadata scheduling.',
    outcome: 'Zero-touch scheduled publishing workflow across Windows & Linux.',
    stack: ['Python', 'YouTube Data API', 'CLI Automation']
  },
  {
    id: 'wtf-launcher',
    title: 'WTF Launcher',
    subtitle: 'Android SDK · Minimalist Launcher',
    category: 'tools',
    year: 2026,
    identifier: 'Android Kotlin Launcher',
    svgType: 'launcher',
    summary: 'Minimalist Android home launcher engineered around typography-first app access and reduced screen fatigue.',
    architecture: 'Native Android intent resolver, gesture navigation hooks, and instant fuzzy app-drawer search.',
    outcome: 'Active daily-driver minimalist Android prototype.',
    stack: ['Android SDK', 'Kotlin', 'System UI']
  }
];

const STORAGE_KEYS = {
  theme: 'tanay_portfolio_theme',
  favorites: 'tanay_portfolio_favorites',
  inquiries: 'tanay_portfolio_inquiries'
};

const state = {
  theme: 'dark',
  category: 'all',
  query: '',
  maxYear: 2026,
  favorites: [],
  inquiries: [],
  galleryFilter: 'all',
  activeModalProjectId: null,
  lastModalTrigger: null,
  lightboxIndex: 0,
  visibleGalleryTiles: []
};

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function loadPersistedState() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      state.theme = savedTheme;
    }
    const savedFavs = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || '[]');
    if (Array.isArray(savedFavs)) {
      state.favorites = savedFavs;
    }
    const savedInq = JSON.parse(localStorage.getItem(STORAGE_KEYS.inquiries) || '[]');
    if (Array.isArray(savedInq)) {
      state.inquiries = savedInq;
    }
  } catch {
    // Ignore storage read restrictions
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
  } catch {
    // Ignore storage quota errors
  }
}

function saveInquiries() {
  try {
    localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(state.inquiries));
  } catch {
    // Ignore storage quota errors
  }
}

/* ============================================================
   1. TOGGLE SQUASH (Theme Switch)
   ============================================================ */
function applyTheme(theme, animateSquash = false) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const toggleBtn = document.getElementById('themeToggleBtn');
  const label = document.getElementById('themeLabel');
  if (!toggleBtn) return;

  const isLight = theme === 'light';
  toggleBtn.setAttribute('aria-checked', String(isLight));
  const morph = toggleBtn.querySelector('.icon-morph');
  if (morph) {
    morph.setAttribute('data-state', isLight ? 'active' : 'idle');
  }
  if (label) {
    label.textContent = isLight ? 'Editorial Light' : 'Dark Studio';
  }

  if (animateSquash && !prefersReducedMotion()) {
    toggleBtn.classList.add('is-squashing');
    window.setTimeout(() => {
      toggleBtn.classList.remove('is-squashing');
    }, 150);
  }

  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // Ignore storage error
  }
}

function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (!toggleBtn) return;
  applyTheme(state.theme, false);

  toggleBtn.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  });
}

/* ============================================================
   3. MAGNETIC BUTTONS
   ============================================================ */
function initMagneticButtons() {
  if (prefersReducedMotion()) return;
  const buttons = document.querySelectorAll('.magnetic-btn');

  buttons.forEach((btn) => {
    const maxShift = Number(btn.getAttribute('data-magnetic')) || 8;
    const label = btn.querySelector('.btn-label');

    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = btn.getBoundingClientRect();
      const offset = calculateMagneticOffset(e.clientX, e.clientY, rect, maxShift);
      btn.style.transform = `translate3d(${offset.x}px, ${offset.y}px, 0)`;
      if (label) {
        label.style.transform = `translate3d(${offset.labelX}px, ${offset.labelY}px, 0)`;
      }
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
      if (label) {
        label.style.transform = '';
      }
    });
  });
}

/* ============================================================
   4. TAP PILL GLIDE
   ============================================================ */
function initTapPillGlide(containerId, indicatorId, buttonSelector, onSelect) {
  const container = document.getElementById(containerId);
  const indicator = document.getElementById(indicatorId);
  if (!container || !indicator) return;

  const buttons = Array.from(container.querySelectorAll(buttonSelector));
  let activeBtn = buttons.find((b) => b.classList.contains('active')) || buttons[0];

  function placeImmediate(target) {
    if (!target) return;
    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    indicator.style.left = `${tRect.left - cRect.left}px`;
    indicator.style.width = `${tRect.width}px`;
  }

  function glideTo(target) {
    if (!target || target === activeBtn) return;
    const cRect = container.getBoundingClientRect();
    const fromRect = activeBtn ? activeBtn.getBoundingClientRect() : null;
    const toRect = target.getBoundingClientRect();
    const glide = calculatePillGlide(fromRect, toRect, cRect);

    buttons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    target.classList.add('active');
    target.setAttribute('aria-selected', 'true');
    activeBtn = target;

    if (prefersReducedMotion()) {
      placeImmediate(target);
      return;
    }

    // Phase 1: Leading edge advances & stretches pill
    indicator.style.left = `${glide.stretchLeft}px`;
    indicator.style.width = `${glide.stretchWidth}px`;

    // Phase 2: Trailing edge catches up & settles cleanly
    window.setTimeout(() => {
      indicator.style.left = `${glide.endLeft}px`;
      indicator.style.width = `${glide.endWidth}px`;
    }, 95);
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      glideTo(btn);
      onSelect(btn);
    });
  });

  // Initial placement after fonts/layout settle
  requestAnimationFrame(() => placeImmediate(activeBtn));
  window.addEventListener('resize', () => placeImmediate(activeBtn));
}

/* ============================================================
   2. HOLD TO CONFIRM
   ============================================================ */
function bindHoldToConfirm(buttonEl, fillEl, labelEl, options) {
  if (!buttonEl || !fillEl || !labelEl) return;
  const { idleText, holdingText, doneText, durationMs = 900, onConfirm } = options;

  let rafId = null;
  let startTs = 0;
  let completed = false;

  function resetFill() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    fillEl.style.transition = 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)';
    fillEl.style.transform = 'scaleX(0)';
    if (!completed) {
      labelEl.textContent = idleText;
    }
  }

  function step(now) {
    const { progress, completed: isDone } = computeHoldProgress(now - startTs, durationMs);
    fillEl.style.transition = 'none';
    fillEl.style.transform = `scaleX(${progress})`;

    if (isDone) {
      completed = true;
      rafId = null;
      labelEl.textContent = doneText;
      onConfirm();
      window.setTimeout(() => {
        completed = false;
        resetFill();
      }, 1100);
      return;
    }
    rafId = requestAnimationFrame(step);
  }

  function startHold(e) {
    if (buttonEl.disabled || completed) return;
    if (e.type === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return;
    if (e.type === 'keydown') e.preventDefault();
    if (rafId) return;

    startTs = performance.now();
    labelEl.textContent = holdingText;
    rafId = requestAnimationFrame(step);
  }

  function cancelHold() {
    if (!completed && rafId) {
      resetFill();
    }
  }

  buttonEl.addEventListener('pointerdown', startHold);
  buttonEl.addEventListener('pointerup', cancelHold);
  buttonEl.addEventListener('pointerleave', cancelHold);
  buttonEl.addEventListener('pointercancel', cancelHold);
  buttonEl.addEventListener('keydown', startHold);
  buttonEl.addEventListener('keyup', cancelHold);
}

/* ============================================================
   6. BUTTON TO PROGRESS + PULSE TO CONFIRM
   ============================================================ */
function runButtonToProgress(btn, onComplete) {
  if (!btn || btn.classList.contains('is-loading')) return;
  const fill = btn.querySelector('.btn-progress-fill');
  btn.classList.remove('is-confirmed');
  btn.classList.add('is-loading');

  let step = 0;
  const steps = [0.28, 0.64, 1];

  function advance() {
    if (fill) {
      fill.style.transform = `scaleX(${steps[step]})`;
    }
    step += 1;
    if (step < steps.length) {
      window.setTimeout(advance, 85);
    } else {
      window.setTimeout(() => {
        btn.classList.remove('is-loading');
        btn.classList.add('is-confirmed');
        if (onComplete) onComplete();
        window.setTimeout(() => {
          btn.classList.remove('is-confirmed');
          if (fill) fill.style.transform = 'scaleX(0)';
        }, 2000);
      }, 90);
    }
  }

  advance();
}

/* ============================================================
   7. ORIGIN-AWARE MENU
   ============================================================ */
function initOriginAwareMenu() {
  const trigger = document.getElementById('quickActionsTrigger');
  const menu = document.getElementById('quickActionsMenu');
  if (!trigger || !menu) return;

  function closeMenu() {
    menu.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    window.setTimeout(() => {
      if (!menu.classList.contains('is-open')) {
        menu.hidden = true;
      }
    }, 180);
  }

  function openMenu() {
    const rect = trigger.getBoundingClientRect();
    const origin = computeMenuOrigin(rect, 224, window.innerWidth);
    menu.style.transformOrigin = origin.transformOrigin;
    if (origin.alignRight) {
      menu.style.left = 'auto';
      menu.style.right = '0';
    } else {
      menu.style.left = '0';
      menu.style.right = 'auto';
    }
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      menu.classList.add('is-open');
    });
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    if (expanded) closeMenu();
    else openMenu();
  });

  document.addEventListener('click', (e) => {
    if (!menu.hidden && !menu.contains(e.target) && e.target !== trigger) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      closeMenu();
      trigger.focus();
    }
  });

  const menuCopyEmail = document.getElementById('menuCopyEmail');
  const menuCopyLabel = document.getElementById('menuCopyEmailLabel');
  if (menuCopyEmail) {
    menuCopyEmail.addEventListener('click', () => {
      copyEmailWithFeedback(menuCopyEmail.querySelector('.icon-morph'), menuCopyLabel, 'Copy Email Address');
    });
  }

  const menuOpenCommand = document.getElementById('menuOpenCommand');
  if (menuOpenCommand) {
    menuOpenCommand.addEventListener('click', () => {
      closeMenu();
      openCommandPalette();
    });
  }
}

/* ============================================================
   8. SEARCH EXPAND
   ============================================================ */
function initSearchExpand() {
  const box = document.getElementById('searchExpandBox');
  const toggleBtn = document.getElementById('searchToggleBtn');
  const input = document.getElementById('projectSearchInput');
  if (!box || !toggleBtn || !input) return;

  const morph = toggleBtn.querySelector('.icon-morph');

  function setExpanded(expanded) {
    box.setAttribute('data-expanded', String(expanded));
    toggleBtn.setAttribute('aria-expanded', String(expanded));
    toggleBtn.setAttribute('aria-label', expanded ? 'Close project search' : 'Open project search');
    if (morph) {
      morph.setAttribute('data-state', expanded ? 'active' : 'idle');
    }
    if (expanded) {
      input.focus();
    } else if (state.query) {
      input.value = '';
      state.query = '';
      renderProjects(true);
    }
  }

  toggleBtn.addEventListener('click', () => {
    const isExpanded = box.getAttribute('data-expanded') === 'true';
    setExpanded(!isExpanded);
  });

  input.addEventListener('input', () => {
    state.query = input.value;
    renderProjects(false);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setExpanded(false);
      toggleBtn.focus();
    }
  });

  return { expand: () => setExpanded(true) };
}

/* ============================================================
   9. VELOCITY TILT SLIDER
   ============================================================ */
function initVelocityTiltSlider() {
  const range = document.getElementById('yearScrubber');
  const wrap = document.querySelector('.velocity-slider-wrap');
  const bubble = document.getElementById('velocityBubble');
  const labelText = document.getElementById('yearScrubberText');
  if (!range || !wrap || !bubble || !labelText) return;

  let lastX = null;
  let lastTime = 0;
  let settleTimer = null;

  function updateBubblePosition() {
    const min = Number(range.min);
    const max = Number(range.max);
    const val = Number(range.value);
    const pct = ((val - min) / (max - min)) * 100;
    bubble.style.left = `${pct}%`;
    bubble.textContent = String(val);
    labelText.textContent = String(val);
  }

  function handlePointerMove(e) {
    if (!wrap.classList.contains('is-dragging')) return;
    const now = performance.now();
    if (lastX !== null) {
      const tilt = calculateVelocityTilt(e.clientX - lastX, now - lastTime, 14);
      bubble.style.setProperty('--tilt-deg', `${tilt}deg`);
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        bubble.style.setProperty('--tilt-deg', '0deg');
      }, 90);
    }
    lastX = e.clientX;
    lastTime = now;
  }

  function stopDrag() {
    wrap.classList.remove('is-dragging');
    bubble.style.setProperty('--tilt-deg', '0deg');
    lastX = null;
  }

  range.addEventListener('pointerdown', (e) => {
    wrap.classList.add('is-dragging');
    lastX = e.clientX;
    lastTime = performance.now();
    updateBubblePosition();
  });

  window.addEventListener('pointermove', handlePointerMove);
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);

  range.addEventListener('input', () => {
    state.maxYear = Number(range.value);
    updateBubblePosition();
    renderProjects(false);
  });

  updateBubblePosition();
}

/* ============================================================
   10. LIQUID HEART + PROJECT GRID + 5. SKELETON HANDOFF
   ============================================================ */
function getProjectIconSvg(type) {
  if (type === 'gamepad') {
    return `<svg class="project-thumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="4"></rect></svg>`;
  }
  if (type === 'book') {
    return `<svg class="project-thumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`;
  }
  if (type === 'research') {
    return `<svg class="project-thumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`;
  }
  if (type === 'shield') {
    return `<svg class="project-thumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`;
  }
  if (type === 'code') {
    return `<svg class="project-thumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
  }
  if (type === 'waveform') {
    return `<svg class="project-thumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line></svg>`;
  }
  if (type === 'upload') {
    return `<svg class="project-thumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>`;
  }
  return `<svg class="project-thumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`;
}

function buildLiquidHeartSvg(projectId) {
  const clipId = `heart-clip-${projectId}`;
  return `
    <svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <clipPath id="${clipId}">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
        </clipPath>
      </defs>
      <g clip-path="url(#${clipId})">
        <g class="heart-liquid-group">
          <path class="heart-wave" d="M -12 4 Q -6 1 0 4 T 12 4 T 24 4 T 36 4 L 36 28 L -12 28 Z"></path>
        </g>
      </g>
      <path class="heart-outline" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
    </svg>
  `;
}

function updateSavedIndicators() {
  const badge = document.getElementById('savedCountBadge');
  const clearBtn = document.getElementById('holdClearSavedBtn');
  const count = state.favorites.length;
  if (badge) badge.textContent = String(count);
  if (clearBtn) clearBtn.disabled = count === 0;
}

function toggleFavorite(projectId, heartBtn) {
  const idx = state.favorites.indexOf(projectId);
  const willLike = idx === -1;
  if (willLike) {
    state.favorites.push(projectId);
  } else {
    state.favorites.splice(idx, 1);
  }
  saveFavorites();
  updateSavedIndicators();

  if (heartBtn) {
    heartBtn.setAttribute('aria-pressed', String(willLike));
    if (willLike && !prefersReducedMotion()) {
      heartBtn.classList.remove('is-sloshing');
      void heartBtn.offsetWidth;
      heartBtn.classList.add('is-sloshing');
      window.setTimeout(() => heartBtn.classList.remove('is-sloshing'), 750);
    }
  }

  if (state.category === 'saved') {
    renderProjects(false);
  }
}

let handoffTimer = null;

function renderProjects(withSkeletonHandoff = false) {
  const grid = document.getElementById('projectsGrid');
  const counter = document.getElementById('projectsCounter');
  const emptyState = document.getElementById('projectsEmptyState');
  if (!grid) return;

  const filtered = filterPortfolioProjects(PROJECTS, {
    category: state.category === 'saved' ? 'all' : state.category,
    query: state.query,
    maxYear: state.maxYear,
    favoritesOnly: state.category === 'saved',
    favoriteIds: state.favorites
  });

  if (counter) {
    counter.textContent = `Showing ${filtered.length} of ${PROJECTS.length} entries`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.hidden = false;
    return;
  }
  if (emptyState) emptyState.hidden = true;

  grid.innerHTML = filtered
    .map((p) => {
      const isFav = state.favorites.includes(p.id);
      const thumb = p.image
        ? `<img src="${p.image}" alt="${p.title} emblem" referrerpolicy="no-referrer" loading="lazy">`
        : getProjectIconSvg(p.svgType);

      return `
        <article class="project-card ${withSkeletonHandoff && !prefersReducedMotion() ? 'is-handing-off' : ''}" data-project-id="${p.id}">
          <div class="card-shimmer-overlay" aria-hidden="true"></div>
          <div class="project-card-inner">
            <div class="project-card-top">
              <div class="project-thumb">${thumb}</div>
              <button
                type="button"
                class="heart-btn"
                data-favorite-id="${p.id}"
                aria-pressed="${isFav}"
                aria-label="Save ${p.title} to favorites"
              >
                ${buildLiquidHeartSvg(p.id)}
              </button>
            </div>
            <h3 class="project-title">${p.title}</h3>
            <p class="meta-line">
              <span>${p.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span class="tabular-nums">${p.year}</span>
            </p>
            <p class="project-summary">${p.summary}</p>
            <div class="project-card-footer">
              <span class="meta-line">${p.stack.slice(0, 3).join(' · ')}</span>
              <button type="button" class="card-inspect-btn" data-open-project="${p.id}">
                Case Study <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  // Bind liquid hearts & shared-element modal triggers
  grid.querySelectorAll('[data-favorite-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(btn.getAttribute('data-favorite-id'), btn);
    });
  });

  grid.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-project');
      const card = btn.closest('.project-card');
      openProjectCaseStudy(id, card, btn);
    });
  });

  // 5. Skeleton Handoff: shimmer transitions directly into loaded card content (< 240ms)
  if (withSkeletonHandoff && !prefersReducedMotion()) {
    if (handoffTimer) clearTimeout(handoffTimer);
    handoffTimer = window.setTimeout(() => {
      grid.querySelectorAll('.project-card.is-handing-off').forEach((card) => {
        card.classList.remove('is-handing-off');
      });
    }, 170);
  }
}

/* ============================================================
   PART 2 #2 (EXPAND SAME ELEMENT / FLIP) + #6 (STAGE THE FOCUS)
   ============================================================ */
function setStageFocused(staged) {
  const shell = document.getElementById('appShell');
  const navbar = document.getElementById('navbar');
  if (shell) shell.classList.toggle('is-staged', staged);
  if (navbar) navbar.classList.toggle('is-staged', staged);
}

function openProjectCaseStudy(projectId, sourceCard, triggerEl) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const overlay = document.getElementById('projectModalOverlay');
  const dialog = document.getElementById('projectModalDialog');
  if (!project || !overlay || !dialog) return;

  state.activeModalProjectId = projectId;
  state.lastModalTrigger = triggerEl || sourceCard;

  document.getElementById('modalProjectMeta').textContent = `${project.subtitle} · ${project.year}`;
  document.getElementById('modalProjectTitle').textContent = project.title;
  document.getElementById('modalProjectSummary').textContent = project.summary;
  document.getElementById('modalProjectArchitecture').textContent = project.architecture;
  document.getElementById('modalProjectOutcome').textContent = project.outcome;
  document.getElementById('modalProjectStack').textContent = project.stack.join(' · ');

  const artworkEl = document.getElementById('modalProjectArtwork');
  artworkEl.innerHTML = project.image
    ? `<img src="${project.image}" alt="${project.title}" referrerpolicy="no-referrer">`
    : getProjectIconSvg(project.svgType);

  const favBtn = document.getElementById('modalToggleFavoriteBtn');
  if (favBtn) {
    const isFav = state.favorites.includes(project.id);
    favBtn.textContent = isFav ? 'Saved in Favorites' : 'Save to Favorites';
  }

  overlay.hidden = false;
  overlay.setAttribute('aria-hidden', 'false');
  setStageFocused(true);

  if (sourceCard && !prefersReducedMotion()) {
    const fromRect = sourceCard.getBoundingClientRect();
    dialog.style.transition = 'none';
    dialog.style.transform = 'none';
    const toRect = dialog.getBoundingClientRect();

    const dx = fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2);
    const dy = fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2);
    const sx = Math.max(0.35, fromRect.width / toRect.width);
    const sy = Math.max(0.35, fromRect.height / toRect.height);

    dialog.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
    dialog.style.opacity = '0.4';

    requestAnimationFrame(() => {
      overlay.classList.add('is-visible');
      dialog.style.transition = 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease';
      dialog.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
      dialog.style.opacity = '1';
    });
  } else {
    overlay.classList.add('is-visible');
  }

  const gotItBtn = document.getElementById('modalGotItBtn');
  if (gotItBtn) gotItBtn.focus();
}

function closeProjectCaseStudy() {
  const overlay = document.getElementById('projectModalOverlay');
  if (!overlay || overlay.hidden) return;
  overlay.classList.remove('is-visible');
  setStageFocused(false);

  window.setTimeout(() => {
    overlay.hidden = true;
    overlay.setAttribute('aria-hidden', 'true');
    if (state.lastModalTrigger && typeof state.lastModalTrigger.focus === 'function') {
      state.lastModalTrigger.focus();
    }
  }, prefersReducedMotion() ? 10 : 200);
}

function initProjectModal() {
  const overlay = document.getElementById('projectModalOverlay');
  const closeIcon = document.getElementById('modalCloseIcon');
  const gotItBtn = document.getElementById('modalGotItBtn');
  const favBtn = document.getElementById('modalToggleFavoriteBtn');
  if (!overlay) return;

  if (closeIcon) closeIcon.addEventListener('click', closeProjectCaseStudy);
  if (gotItBtn) gotItBtn.addEventListener('click', closeProjectCaseStudy);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeProjectCaseStudy();
  });

  if (favBtn) {
    favBtn.addEventListener('click', () => {
      if (!state.activeModalProjectId) return;
      const cardBtn = document.querySelector(`[data-favorite-id="${state.activeModalProjectId}"]`);
      toggleFavorite(state.activeModalProjectId, cardBtn);
      const isFav = state.favorites.includes(state.activeModalProjectId);
      favBtn.textContent = isFav ? 'Saved in Favorites' : 'Save to Favorites';
    });
  }
}

/* ============================================================
   PART 2 #4. RUBBER-BAND PAST THE EDGE GALLERY + LIGHTBOX
   ============================================================ */
function initRubberBandGallery() {
  const viewport = document.getElementById('rubberbandViewport');
  const track = document.getElementById('rubberbandTrack');
  if (!viewport || !track) return;

  let isPointerDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let overscroll = 0;
  let moved = false;

  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    isPointerDown = true;
    moved = false;
    startX = e.clientX;
    startScrollLeft = viewport.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) moved = true;
    const targetScroll = startScrollLeft - dx;
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);

    if (targetScroll < 0) {
      viewport.scrollLeft = 0;
      overscroll = calculateRubberBand(-targetScroll, 280);
      track.style.transform = `translate3d(${overscroll}px, 0, 0)`;
    } else if (targetScroll > maxScroll) {
      viewport.scrollLeft = maxScroll;
      overscroll = calculateRubberBand(maxScroll - targetScroll, 280);
      track.style.transform = `translate3d(${overscroll}px, 0, 0)`;
    } else {
      overscroll = 0;
      track.style.transform = 'translate3d(0, 0, 0)';
      viewport.scrollLeft = targetScroll;
    }
  });

  function releaseDrag() {
    if (!isPointerDown) return;
    isPointerDown = false;
    track.classList.remove('is-dragging');
    track.style.transform = 'translate3d(0, 0, 0)';
    if (moved) {
      window.setTimeout(() => {
        moved = false;
      }, 60);
    }
  }

  window.addEventListener('pointerup', releaseDrag);
  window.addEventListener('pointercancel', releaseDrag);

  // Lightbox opening
  const lightbox = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  const tiles = Array.from(document.querySelectorAll('.gallery-tile'));

  function getVisibleTiles() {
    return tiles.filter((t) => !t.hidden);
  }

  function showLightboxAt(idx) {
    const list = getVisibleTiles();
    if (!list.length || !lbImg || !lbCap) return;
    state.lightboxIndex = (idx + list.length) % list.length;
    const tile = list[state.lightboxIndex];
    lbImg.src = tile.getAttribute('data-src');
    lbImg.alt = tile.getAttribute('data-caption') || '';
    lbCap.textContent = tile.getAttribute('data-caption') || '';
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-visible');
    setStageFocused(false);
    window.setTimeout(() => {
      lightbox.hidden = true;
      lightbox.setAttribute('aria-hidden', 'true');
    }, 180);
  }

  tiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      if (moved) return;
      const list = getVisibleTiles();
      const idx = list.indexOf(tile);
      showLightboxAt(idx >= 0 ? idx : 0);
      if (lightbox) {
        lightbox.hidden = false;
        lightbox.setAttribute('aria-hidden', 'false');
        setStageFocused(true);
        requestAnimationFrame(() => lightbox.classList.add('is-visible'));
        if (lbClose) lbClose.focus();
      }
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => showLightboxAt(state.lightboxIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightboxAt(state.lightboxIndex + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightboxAt(state.lightboxIndex - 1);
      if (e.key === 'ArrowRight') showLightboxAt(state.lightboxIndex + 1);
    }
  });
}

/* ============================================================
   PART 2 #5. REVEAL WITH MASKS & COMPETENCY BARS
   ============================================================ */
function initScrollReveals() {
  const maskEls = Array.from(document.querySelectorAll('.reveal-mask'));
  const revealElement = (el) => {
    el.classList.add('is-revealed');
    el.classList.remove('will-reveal');
  };

  if (!prefersReducedMotion() && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px' }
    );

    maskEls.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      // Reveal above-the-fold or already-scrolled-past elements immediately
      if (idx === 0 || rect.top <= window.innerHeight + 120) {
        revealElement(el);
      } else {
        el.classList.add('will-reveal');
        obs.observe(el);
      }
    });

    const sweepVisibleMasks = () => {
      const limit = window.innerHeight + 120;
      maskEls.forEach((el) => {
        if (!el.classList.contains('will-reveal')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit && rect.bottom >= -120) {
          revealElement(el);
          obs.unobserve(el);
        }
      });
    };
    window.addEventListener('scroll', sweepVisibleMasks, { passive: true });
    window.addEventListener('hashchange', () => window.setTimeout(sweepVisibleMasks, 80));
  } else {
    maskEls.forEach(revealElement);
  }

  const fills = Array.from(document.querySelectorAll('.comp-fill'));
  const applyFill = (el) => {
    el.style.width = el.getAttribute('data-width') || '0%';
  };

  if ('IntersectionObserver' in window) {
    const barObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            applyFill(entry.target);
            barObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '80px 0px' }
    );
    fills.forEach((f) => {
      if (f.getBoundingClientRect().top <= window.innerHeight + 80) {
        applyFill(f);
      } else {
        barObs.observe(f);
      }
    });
  } else {
    fills.forEach(applyFill);
  }
}

/* ============================================================
   COPY EMAIL + DOWNLOAD BRIEF + CONTACT INQUIRY FORM
   ============================================================ */
function copyEmailWithFeedback(morphEl, textEl, defaultLabel) {
  const email = 'haldarpolly2003@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).catch(() => {});
  }
  if (morphEl) morphEl.setAttribute('data-state', 'active');
  if (textEl) textEl.textContent = 'Copied';

  window.setTimeout(() => {
    if (morphEl) morphEl.setAttribute('data-state', 'idle');
    if (textEl) textEl.textContent = defaultLabel;
  }, 1800);
}

function triggerPortfolioBriefDownload() {
  const summary = [
    'TANAY HALDAR — PORTFOLIO, STUDIO & PUBLICATIONS BRIEF (DEC 2026)',
    'Co-Founder & Finance Lead @ Quantam Core Gaming Studio | Author (Amazon KDP) | Independent Researcher',
    'Location: Bongaon, North 24 Parganas, West Bengal — 743235, India',
    'Email: haldarpolly2003@gmail.com | Domain: https://tanay.haldar.org/',
    'Canonical Portfolio: https://tanay-haldar.github.io/Tanay-Haldar/',
    'GitHub (22 Repos): https://github.com/Tanay-Haldar',
    'LinkedIn: https://www.linkedin.com/in/tanay-haldar/',
    'Quantam Core 90-Day Play Console: 455k impressions | 2.27k acquisitions (+13%) | 30.85% CVR | 108 MAD | 55 7d retention',
    '',
    'CATALOG (GOOGLE PLAY, KDP BOOKS, INTERNET ARCHIVE & GITHUB):',
    ...PROJECTS.map((p) => `- ${p.title} (${p.year}): ${p.summary} [${p.stack.join(', ')}]`)
  ].join('\n');

  const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Tanay_Haldar_Portfolio_Brief.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function renderSavedInquiries() {
  const wrap = document.getElementById('savedInquiriesWrap');
  const countEl = document.getElementById('inquiryCount');
  const listEl = document.getElementById('savedInquiriesList');
  if (!wrap || !countEl || !listEl) return;

  if (state.inquiries.length === 0) {
    wrap.hidden = true;
    return;
  }

  wrap.hidden = false;
  countEl.textContent = String(state.inquiries.length);
  listEl.innerHTML = state.inquiries
    .slice(0, 3)
    .map(
      (item) =>
        `<li><strong>${item.topic}</strong> · ${item.name} (${item.email}) — "${item.message.slice(0, 64)}${
          item.message.length > 64 ? '…' : ''
        }"</li>`
    )
    .join('');
}

function initContactSection() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyText = document.getElementById('copyEmailText');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyEmailWithFeedback(copyBtn.querySelector('.icon-morph'), copyText, 'Copy');
    });
  }

  const downloadBtn = document.getElementById('downloadBriefBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      runButtonToProgress(downloadBtn, triggerPortfolioBriefDownload);
    });
  }

  const form = document.getElementById('inquiryForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitInquiryBtn');
  const resetBtn = document.getElementById('holdResetFormBtn');
  const resetFill = document.getElementById('holdResetFill');
  const resetLabel = document.getElementById('holdResetLabel');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inqName').value.trim();
      const email = document.getElementById('inqEmail').value.trim();
      const topic = document.getElementById('inqTopic').value;
      const message = document.getElementById('inqMessage').value.trim();

      if (!name || !email || !email.includes('@') || !message) {
        if (feedback) {
          feedback.textContent = 'Please complete your name, a valid email address, and your message.';
          feedback.classList.add('is-error');
        }
        return;
      }

      if (feedback) {
        feedback.textContent = '';
        feedback.classList.remove('is-error');
      }

      // Doherty Threshold (< 400ms): Optimistic immediate save + Button-to-Progress morph
      runButtonToProgress(submitBtn, () => {
        state.inquiries.unshift({
          name,
          email,
          topic,
          message,
          createdAt: new Date().toISOString()
        });
        saveInquiries();
        renderSavedInquiries();
        form.reset();
        if (feedback) {
          feedback.textContent = `Thanks ${name} — your ${topic} inquiry has been recorded.`;
        }
      });
    });
  }

  if (resetBtn) {
    bindHoldToConfirm(resetBtn, resetFill, resetLabel, {
      idleText: 'Hold to Reset',
      holdingText: 'Keep Holding…',
      doneText: 'Cleared',
      durationMs: 850,
      onConfirm: () => {
        if (form) form.reset();
        if (feedback) {
          feedback.textContent = 'Inquiry draft cleared.';
          feedback.classList.remove('is-error');
        }
      }
    });
  }

  renderSavedInquiries();
}

/* ============================================================
   PART 2 #7. QUICK JUMP COMMAND PALETTE (HIGH-FREQUENCY INSTANT)
   ============================================================ */
const COMMAND_ITEMS = [
  { label: 'About & Engineering Stack', kind: 'Section', href: '#about' },
  { label: 'Google Play Games, Books & GitHub Catalog', kind: 'Section', href: '#projects' },
  { label: 'Published Books (KDP) & Research (Archive)', kind: 'Section', href: '#publications' },
  { label: 'Quantam Core Studio & Play Console Metrics', kind: 'Section', href: '#ventures' },
  { label: 'Career & Publishing Timeline', kind: 'Section', href: '#timeline' },
  { label: 'Contact & Inquiry', kind: 'Section', href: '#contact' },
  ...PROJECTS.map((p) => ({ label: p.title, kind: p.subtitle, projectId: p.id }))
];

function openCommandPalette() {
  const overlay = document.getElementById('commandPaletteOverlay');
  const input = document.getElementById('commandPaletteInput');
  if (!overlay || !input) return;

  overlay.hidden = false;
  overlay.setAttribute('aria-hidden', 'false');
  overlay.classList.add('is-visible');
  setStageFocused(true);
  input.value = '';
  renderCommandResults('');
  input.focus();
}

function closeCommandPalette() {
  const overlay = document.getElementById('commandPaletteOverlay');
  if (!overlay || overlay.hidden) return;
  overlay.classList.remove('is-visible');
  overlay.hidden = true;
  overlay.setAttribute('aria-hidden', 'true');
  setStageFocused(false);
}

function renderCommandResults(query) {
  const container = document.getElementById('commandResults');
  if (!container) return;
  const q = query.trim().toLowerCase();
  const matches = COMMAND_ITEMS.filter((item) => !q || item.label.toLowerCase().includes(q));

  container.innerHTML = matches
    .slice(0, 7)
    .map(
      (item, idx) => `
      <button type="button" class="command-item" role="option" data-cmd-idx="${idx}">
        <span>${item.label}</span>
        <span class="command-item-kind">${item.kind}</span>
      </button>
    `
    )
    .join('');

  container.querySelectorAll('.command-item').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const target = matches[idx];
      closeCommandPalette();
      if (target.href) {
        const el = document.querySelector(target.href);
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else if (target.projectId) {
        const card = document.querySelector(`[data-project-id="${target.projectId}"]`);
        openProjectCaseStudy(target.projectId, card, card);
      }
    });
  });
}

function initCommandPalette() {
  const overlay = document.getElementById('commandPaletteOverlay');
  const input = document.getElementById('commandPaletteInput');
  const triggerBtn = document.getElementById('openCommandBarBtn');

  if (triggerBtn) {
    triggerBtn.addEventListener('click', openCommandPalette);
  }
  if (input) {
    input.addEventListener('input', () => renderCommandResults(input.value));
  }
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeCommandPalette();
    });
  }
}

/* ============================================================
   MOBILE NAV & GLOBAL SHORTCUTS
   ============================================================ */
function initNavigation() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    drawer.hidden = open;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    });
  });
}

function initGlobalShortcuts(searchApi) {
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const overlay = document.getElementById('commandPaletteOverlay');
      if (overlay && overlay.hidden) openCommandPalette();
      else closeCommandPalette();
      return;
    }

    if (e.key === '/' && !isTyping) {
      e.preventDefault();
      if (searchApi) searchApi.expand();
      return;
    }

    if (e.key === 'Escape') {
      closeCommandPalette();
      closeProjectCaseStudy();
    }
  });
}

/* ============================================================
   BOOT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  loadPersistedState();
  initNavigation();
  initThemeToggle();
  initMagneticButtons();
  initOriginAwareMenu();
  const searchApi = initSearchExpand();
  initVelocityTiltSlider();
  initProjectModal();
  initRubberBandGallery();
  initContactSection();
  initCommandPalette();
  initGlobalShortcuts(searchApi);

  // Tap Pill Glide for Projects Filter
  initTapPillGlide('projectTabs', 'projectTabIndicator', '.tab-btn', (btn) => {
    state.category = btn.getAttribute('data-category') || 'all';
    renderProjects(true);
  });

  // Tap Pill Glide for Gallery Filter
  initTapPillGlide('galleryTabs', 'galleryTabIndicator', '.tab-btn', (btn) => {
    const filter = btn.getAttribute('data-gallery-filter') || 'all';
    state.galleryFilter = filter;
    document.querySelectorAll('.gallery-tile').forEach((tile) => {
      const cat = tile.getAttribute('data-category');
      tile.hidden = filter !== 'all' && cat !== filter;
    });
  });

  // Hold to Confirm for Clearing Saved Favorites
  const clearSavedBtn = document.getElementById('holdClearSavedBtn');
  const clearSavedFill = document.getElementById('holdClearFill');
  const clearSavedLabel = document.getElementById('holdClearLabel');
  bindHoldToConfirm(clearSavedBtn, clearSavedFill, clearSavedLabel, {
    idleText: 'Hold to Clear Saved',
    holdingText: 'Keep Holding…',
    doneText: 'Cleared',
    durationMs: 900,
    onConfirm: () => {
      state.favorites = [];
      saveFavorites();
      updateSavedIndicators();
      renderProjects(false);
    }
  });

  // Reset Filters Empty State Button
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      state.category = 'all';
      state.query = '';
      state.maxYear = 2026;
      const searchInput = document.getElementById('projectSearchInput');
      if (searchInput) searchInput.value = '';
      const range = document.getElementById('yearScrubber');
      if (range) range.value = '2026';
      const labelText = document.getElementById('yearScrubberText');
      if (labelText) labelText.textContent = '2026';
      const allBtn = document.querySelector('#projectTabs [data-category="all"]');
      if (allBtn) allBtn.click();
      else renderProjects(false);
    });
  }

  updateSavedIndicators();
  renderProjects(false);
  initScrollReveals();
});
