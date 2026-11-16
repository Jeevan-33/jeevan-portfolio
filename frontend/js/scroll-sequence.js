/**
 * scroll-sequence.js
 *
 * Full-screen scroll-linked 300-frame animation with real-life quote,
 * office theme badges (coffee cup, worktable, dual monitors, printer),
 * high-clarity canvas video rendering (full-frame uncropped contain mode + ambient glow),
 * and smooth GSAP ScrollTrigger transition to the main portfolio page.
 */

export function initScrollSequence() {
  const TOTAL_FRAMES  = 300;
  const FRAME_DIR     = './assets/scroll-sequence/';
  const FRAME_PREFIX  = 'ezgif-frame-';
  const SCROLL_TRAVEL = 3.0; // 3 viewport heights of scrolling travel

  const canvas = document.getElementById('portrait-sequence-canvas');
  if (!canvas) {
    console.warn('[scroll-sequence] #portrait-sequence-canvas not found – aborting.');
    return;
  }

  const ctx = canvas.getContext('2d');
  const landingStage = document.getElementById('landing-stage');
  const landingCanvasContainer = document.getElementById('landing-canvas-container');
  if (!landingStage || !landingCanvasContainer) {
    console.warn('[scroll-sequence] #landing-stage not found – aborting.');
    return;
  }

  // Video fit mode: 'contain' = full video uncropped (shows head & body completely), 'cover' = zoomed fill
  let fitMode = 'contain';

  // Toggle button setup
  const fitToggleBtn = document.getElementById('video-fit-toggle');
  const fitToggleLabel = document.getElementById('video-fit-label');
  let currentImages = null;
  let currentFrameIdx = 0;

  if (fitToggleBtn) {
    fitToggleBtn.addEventListener('click', () => {
      fitMode = fitMode === 'contain' ? 'cover' : 'contain';
      if (fitToggleLabel) {
        fitToggleLabel.textContent = fitMode === 'contain' ? 'Full Video Mode' : 'Fill Screen Mode';
      }
      if (currentImages && currentImages[currentFrameIdx]) {
        drawFrame(currentImages[currentFrameIdx]);
      }
    });
  }

  // ─── Loading overlay (spinner) ────────────────────────────────────────────
  const loadingOverlay = document.createElement('div');
  loadingOverlay.id = 'seq-loading-overlay';
  Object.assign(loadingOverlay.style, {
    position:       'absolute',
    inset:          '0',
    display:        'flex',
    flexDirection:  'column',
    alignItems:     'center',
    justifyContent: 'center',
    background:     'rgba(0,0,0,0.85)',
    backdropFilter: 'blur(10px)',
    zIndex:         '50',
    color:          '#fff',
    gap:            '12px',
    transition:     'opacity 0.5s ease',
  });
  loadingOverlay.innerHTML = `
    <svg width="40" height="40" viewBox="0 0 50 50" fill="none"
         style="animation:_seq-spin 1s linear infinite">
      <circle cx="25" cy="25" r="20" stroke="rgba(230,57,70,0.3)" stroke-width="4"/>
      <path d="M25 5 A20 20 0 0 1 45 25" stroke="#E63946" stroke-width="4" stroke-linecap="round"/>
    </svg>
    <span id="seq-load-text"
          style="font-family:monospace;font-size:12px;letter-spacing:.08em;color:#f8fafc">
      Initializing HD Workspace Sequence… 0 / ${TOTAL_FRAMES}
    </span>`;

  if (!document.getElementById('_seq-styles')) {
    const s = document.createElement('style');
    s.id = '_seq-styles';
    s.textContent = '@keyframes _seq-spin { to { transform:rotate(360deg); } }';
    document.head.appendChild(s);
  }

  landingStage.appendChild(loadingOverlay);

  function pad(n) { return String(n).padStart(3, '0'); }

  function sizeCanvas() {
    const rect = landingCanvasContainer.getBoundingClientRect();
    const dpr  = Math.min(window.devicePixelRatio || 1, 2);
    const newW = Math.round(rect.width  * dpr);
    const newH = Math.round(rect.height * dpr);
    if (canvas.width !== newW || canvas.height !== newH) {
      canvas.width  = newW;
      canvas.height = newH;
      canvas.style.width  = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
    }
  }

  function drawFrame(img) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    ctx.clearRect(0, 0, cw, ch);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (fitMode === 'contain') {
      // 1. Render ambient blurred background to fill screen pillars seamlessly
      const coverScale = Math.max(cw / iw, ch / ih);
      const bgW = iw * coverScale;
      const bgH = ih * coverScale;
      const bgX = (cw - bgW) / 2;
      const bgY = (ch - bgH) / 2;

      ctx.save();
      ctx.filter = 'blur(20px) brightness(0.35) contrast(1.05)';
      ctx.drawImage(img, bgX, bgY, bgW, bgH);
      ctx.restore();

      // 2. Render main video frame crystal-clear, uncropped (full aspect ratio fit)
      const fitScale = Math.min(cw / iw, ch / ih);
      const sw = iw * fitScale;
      const sh = ih * fitScale;
      const sx = (cw - sw) / 2;
      const sy = (ch - sh) / 2;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
      ctx.shadowBlur = 25;
      ctx.shadowOffsetY = 4;
      ctx.drawImage(img, sx, sy, sw, sh);
      ctx.restore();
    } else {
      // Cover mode: fill screen completely
      const scale = Math.max(cw / iw, ch / ih);
      const sw = iw * scale;
      const sh = ih * scale;
      ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);
    }
  }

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
      img.src = `${FRAME_DIR}${FRAME_PREFIX}${pad(i + 1)}.jpg`;

      img.onload = () => {
        loaded++;
        if (loadText) loadText.textContent = `Loading HD Workspace Sequence… ${loaded} / ${TOTAL_FRAMES}`;

        if (i === 0) {
          sizeCanvas();
          drawFrame(img);
        }

        checkDone();
      };

      img.onerror = () => { errored++; checkDone(); };
      images[i] = img;
    }
  }

  function setupGSAP(images) {
    currentImages = images;
    loadingOverlay.style.opacity = '0';
    setTimeout(() => loadingOverlay.remove(), 500);

    sizeCanvas();
    drawFrame(images[0]);

    const state = { frame: 0 };

    function onUpdate() {
      const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(state.frame)));
      currentFrameIdx = idx;
      drawFrame(images[idx]);
    }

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
      console.error('[scroll-sequence] GSAP / ScrollTrigger not available.');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    const landingCenter    = document.getElementById('landing-center-content');
    const landingTopBar    = document.getElementById('landing-top-bar');
    const landingBottomBar = document.getElementById('landing-bottom-bar');
    const portfolioHero    = document.getElementById('portfolio-hero');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger:      landingStage,
        start:        'top top',
        end:          `+=${Math.round(window.innerHeight * SCROLL_TRAVEL)}`,
        scrub:        0.8,
        pin:          true,
        pinSpacing:   true,
        anticipatePin: 1,
      }
    });

    // 1. Scrub frames 0 -> 299 across the timeline
    tl.to(state, {
      frame: TOTAL_FRAMES - 1,
      ease: 'none',
      onUpdate,
      duration: 1
    }, 0);

    // 2. Smoothly fade out landing overlay elements near end of sequence (progress 0.65 to 0.95)
    if (landingCenter || landingTopBar || landingBottomBar) {
      const targets = [landingCenter, landingTopBar, landingBottomBar].filter(Boolean);
      tl.to(targets, {
        opacity: 0,
        y: -40,
        ease: 'power2.inOut',
        duration: 0.3
      }, 0.65);
    }

    // 3. Fade & scale full-screen canvas container to smoothly transition out
    if (landingCanvasContainer) {
      tl.to(landingCanvasContainer, {
        opacity: 0.2,
        scale: 0.95,
        filter: 'blur(6px)',
        ease: 'power2.inOut',
        duration: 0.35
      }, 0.7);
    }

    // 4. Smoothly fade in main portfolio hero section below
    if (portfolioHero) {
      tl.fromTo(portfolioHero,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, ease: 'power2.out', duration: 0.35 },
        0.75
      );
    }
  }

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

  whenGSAPReady(() => preloadFrames(setupGSAP));
}
