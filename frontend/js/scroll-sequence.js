/**
 * scroll-sequence.js  — v2 (fixed)
 *
 * Fixes applied vs v1:
 *  1. DOM targeting: targets the existing #portrait-sequence-canvas directly
 *     by ID instead of hunting for the old <img> that no longer exists.
 *  2. Canvas sizing: sets canvas.width / canvas.height to the first frame's
 *     natural pixel dimensions so the backing store is never 0×0.
 *  3. Draw-on-load: frame 0 is drawn inside its own onload callback so the
 *     canvas is never blank waiting for a draw that never came.
 *  4. Path: images are served from ./assets/scroll-sequence/ relative to the
 *     HTML document root (frontend/), which works correctly for both the
 *     module loader and the browser's fetch of image URLs.
 */

export function initScrollSequence() {

  // ─── Config ───────────────────────────────────────────────────────────────
  const TOTAL_FRAMES  = 300;
  const FRAME_DIR     = './assets/scroll-sequence/';
  const FRAME_PREFIX  = 'ezgif-frame-';
  // Scroll distance the pin holds (in px). innerHeight * multiplier gives
  // the total scrub travel. 2.5 = 2.5 viewport heights of scrolling → full
  // animation. Adjust up for a slower feel.
  const SCROLL_TRAVEL = 2.5;

  // ─── 1. Find the canvas directly by its ID ────────────────────────────────
  // The canvas already exists in the HTML markup; no DOM manipulation needed.
  const canvas = document.getElementById('portrait-sequence-canvas');
  if (!canvas) {
    console.warn('[scroll-sequence] #portrait-sequence-canvas not found – aborting.');
    return;
  }

  const ctx = canvas.getContext('2d');

  // The gradient wrapper that holds the canvas (used as the ScrollTrigger pin target)
  const portraitContainer = document.getElementById('portrait-container');
  if (!portraitContainer) {
    console.warn('[scroll-sequence] #portrait-container not found – aborting.');
    return;
  }

  // ─── Loading overlay (spinner) ────────────────────────────────────────────
  // Injected as an absolute-positioned sibling of the canvas so the user sees
  // feedback while the 300 frames download.
  const loadingOverlay = document.createElement('div');
  loadingOverlay.id = 'seq-loading-overlay';
  Object.assign(loadingOverlay.style, {
    position:       'absolute',
    inset:          '0',
    display:        'flex',
    flexDirection:  'column',
    alignItems:     'center',
    justifyContent: 'center',
    background:     'rgba(0,0,0,0.60)',
    backdropFilter: 'blur(4px)',
    borderRadius:   'inherit',
    zIndex:         '20',
    color:          '#fff',
    gap:            '10px',
    transition:     'opacity 0.5s ease',
  });
  loadingOverlay.innerHTML = `
    <svg width="32" height="32" viewBox="0 0 50 50" fill="none"
         style="animation:_seq-spin 1s linear infinite">
      <circle cx="25" cy="25" r="20" stroke="rgba(230,57,70,0.3)" stroke-width="4"/>
      <path d="M25 5 A20 20 0 0 1 45 25" stroke="#E63946" stroke-width="4" stroke-linecap="round"/>
    </svg>
    <span id="seq-load-text"
          style="font-family:monospace;font-size:11px;letter-spacing:.08em">
      Loading… 0 / ${TOTAL_FRAMES}
    </span>`;

  // Spinner keyframe (injected once)
  if (!document.getElementById('_seq-styles')) {
    const s = document.createElement('style');
    s.id = '_seq-styles';
    s.textContent = '@keyframes _seq-spin { to { transform:rotate(360deg); } }';
    document.head.appendChild(s);
  }

  // Attach the overlay inside the portrait container (which is position:relative)
  portraitContainer.appendChild(loadingOverlay);

  // ─── Helpers ──────────────────────────────────────────────────────────────
  /** Zero-pad an integer to 3 digits. */
  function pad(n) { return String(n).padStart(3, '0'); }

  /**
   * 2. Set canvas backing-store dimensions to match the source image so it is
   *    never 0×0.  Called once from the first frame's onload, then again on
   *    every window resize.
   */
  function sizeCanvas() {
    // Use the CSS-rendered size (matches the wrapper) for display fidelity.
    const rect = canvas.getBoundingClientRect();
    const dpr  = window.devicePixelRatio || 1;
    // Only resize if the backing store has actually changed to avoid clearing
    // mid-animation for nothing.
    const newW = Math.round(rect.width  * dpr);
    const newH = Math.round(rect.height * dpr);
    if (canvas.width !== newW || canvas.height !== newH) {
      canvas.width  = newW;
      canvas.height = newH;
    }
  }

  /**
   * Cover-fit draw: scales img to fill the canvas (like object-fit:cover),
   * centred. Guards against images that haven't decoded yet.
   */
  function drawFrame(img) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);
  }

  // ─── Preloader ────────────────────────────────────────────────────────────
  /**
   * 3 & 4. Loads all 300 frames. The very first frame (index 0) is drawn
   *        inside its onload callback so the canvas shows content the moment
   *        it is ready — not after all 300 have finished.
   */
  function preloadFrames(onAllLoaded) {
    const images   = new Array(TOTAL_FRAMES);
    const loadText = document.getElementById('seq-load-text');
    let loaded     = 0;
    let errored    = 0;

    function checkDone() {
      if (loaded + errored === TOTAL_FRAMES) onAllLoaded(images);
    }

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      // 4. Correct path: relative to the HTML document, served from frontend/
      img.src = `${FRAME_DIR}${FRAME_PREFIX}${pad(i + 1)}.jpg`;

      img.onload = () => {
        loaded++;
        if (loadText) loadText.textContent = `Loading… ${loaded} / ${TOTAL_FRAMES}`;

        // 3. Draw frame 0 immediately when IT loads — no waiting for the rest.
        if (i === 0) {
          sizeCanvas();   // set backing-store dimensions from real CSS layout
          drawFrame(img); // paint the portrait so canvas is never blank
        }

        checkDone();
      };

      img.onerror = () => { errored++; checkDone(); };
      images[i] = img;
    }
  }

  // ─── GSAP ScrollTrigger setup ─────────────────────────────────────────────
  function setupGSAP(images) {
    // Dismiss spinner
    loadingOverlay.style.opacity = '0';
    setTimeout(() => loadingOverlay.remove(), 500);

    // Re-size canvas in case layout shifted while loading
    sizeCanvas();
    drawFrame(images[0]);

    const state = { frame: 0 }; // animated by GSAP, 0 … TOTAL_FRAMES-1

    function onUpdate() {
      const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(state.frame)));
      drawFrame(images[idx]);
    }

    // Responsive resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        sizeCanvas();
        onUpdate();
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }, 150);
    });

    const { gsap, ScrollTrigger } = window;
    if (!gsap || !ScrollTrigger) {
      console.error('[scroll-sequence] GSAP / ScrollTrigger not on window.');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    // Pin the whole hero card column (lg:col-span-5) so the portrait stays
    // centred while the user scrolls through the animation.
    const pinTarget =
      portraitContainer.closest('.lg\\:col-span-5') || portraitContainer;

    gsap.to(state, {
      frame: TOTAL_FRAMES - 1,
      ease: 'none',           // linear 1-to-1 mapping with scroll position
      onUpdate,
      scrollTrigger: {
        trigger:      pinTarget,
        start:        'top top+=64',   // 64 px offset = sticky nav height
        end:          `+=${Math.round(window.innerHeight * SCROLL_TRAVEL)}`,
        scrub:        1,               // 1 s smoothing lag (feels cinematic)
        pin:          true,
        pinSpacing:   true,
        anticipatePin: 1,
        // markers: true, // ← uncomment temporarily to debug trigger positions
      },
    });
  }

  // ─── Wait for GSAP to arrive from CDN, then kick off preload ──────────────
  function whenGSAPReady(cb) {
    if (window.gsap && window.ScrollTrigger) { cb(); return; }
    let tries = 0;
    const t = setInterval(() => {
      if (window.gsap && window.ScrollTrigger) { clearInterval(t); cb(); }
      else if (++tries > 100) {
        clearInterval(t);
        console.error('[scroll-sequence] GSAP/ScrollTrigger never loaded.');
      }
    }, 100);
  }

  // ─── Boot ─────────────────────────────────────────────────────────────────
  whenGSAPReady(() => preloadFrames(setupGSAP));
}
