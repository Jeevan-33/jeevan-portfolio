import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { projects, more, skills, timeline, flow } from './data.js';

gsap.registerPlugin(ScrollTrigger);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

document.body.classList.add('is-loading');
history.scrollRestoration = 'manual';
scrollTo(0, 0);

/* ───────── smooth scroll ───────── */
const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: !reduce });
lenis.stop();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = id === '#top' ? 0 : $(id);
    if (el === null) return;
    e.preventDefault();
    lenis.scrollTo(el, { duration: 2, offset: id === '#about' ? 0 : 0 });
  })
);

/* ───────── build dynamic content ───────── */
$('#workTrack').innerHTML = projects
  .map(
    (p) => `
  <article class="proj ${p.red ? 'proj--red' : ''}" data-cursor="">
    <div class="proj__info">
      <span class="proj__no">${p.no} / ${String(projects.length).padStart(2, '0')}</span>
      <h3 class="proj__title">${p.title}<em>${p.em}</em></h3>
      <p class="proj__desc">${p.desc}</p>
      <ul class="proj__pts">${p.pts.map((x) => `<li>${x}</li>`).join('')}</ul>
      <div class="proj__tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
      <div class="proj__links">${p.links
        .map(([l, u]) => `<a class="pill magnetic" href="${u}" target="_blank" rel="noopener" data-cursor="Open">${l} ↗</a>`)
        .join('')}</div>
    </div>
    <div class="proj__vis" ${p.light ? 'style="background:var(--red)"' : ''}>
      <span class="proj__badge"><i></i>${p.badge}</span>${p.vis}
    </div>
  </article>`
  )
  .join('');

$('#moreList').innerHTML = more
  .map(
    ([t, d, u], i) => `<li><a href="${u}" target="_blank" rel="noopener" data-cursor="Open">
      <span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${t}</span><span class="d">${d}</span><span class="a">↗</span></a></li>`
  )
  .join('');

$('#skillsGrid').innerHTML = skills
  .map(
    ([h, k, items]) => `<article class="sk tilt" data-reveal><span class="sk__t">${k}</span><h3>${h}</h3><ul>${items
      .map((i) => `<li>${i}</li>`)
      .join('')}</ul></article>`
  )
  .join('');

$('#timeline').innerHTML =
  '<span class="fill"></span>' +
  timeline
    .map(
      ([d, t, p, tag]) =>
        `<li class="tl"><span class="tl__date">${d}</span><div><h3>${t}</h3><p>${p}</p><span class="tl__tag">${tag}</span></div></li>`
    )
    .join('');

/* ───────── text splitting helpers ───────── */
function splitChars(el) {
  const txt = el.textContent;
  el.textContent = '';
  [...txt].forEach((c) => {
    const s = document.createElement('span');
    s.className = 'ch';
    s.textContent = c === ' ' ? ' ' : c;
    el.appendChild(s);
  });
}
$$('[data-split]').forEach(splitChars);

function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) return frag.appendChild(document.createTextNode(' '));
          const o = document.createElement('span');
          o.className = 'w';
          o.innerHTML = `<span>${w}</span>`;
          frag.appendChild(o);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
}

/* ───────── cursor ───────── */
if (fine) {
  const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('.cursor__label');
  const dx = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' }), dy = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
  addEventListener('pointermove', (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); }, { passive: true });
  addEventListener('pointerdown', () => cur.classList.add('is-down'));
  addEventListener('pointerup', () => cur.classList.remove('is-down'));
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('a,button,[data-cursor]');
    cur.classList.toggle('is-drag', !!t && t.dataset.cursorMode === 'drag');
    cur.classList.toggle('is-link', !!t);
    label.textContent = t ? t.dataset.cursor ?? '' : '';
  });
}

/* ───────── magnetic + tilt ───────── */
function bindInteractions(root = document) {
  if (!fine) return;
  $$('.magnetic', root).forEach((el) => {
    if (el._mag) return; el._mag = 1;
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1,.5)' });
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1,.5)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.3); y((e.clientY - (r.top + r.height / 2)) * 0.4);
    });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });
  $$('.tilt', root).forEach((el) => {
    if (el._tilt) return; el._tilt = 1;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { rotateY: px * 10, rotateX: -py * 10, transformPerspective: 900, duration: 0.5, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1,.6)' }));
  });
}
bindInteractions();

/* ───────── interactive node field (landing background) ───────── */
(function nodeField() {
  const c = $('#nodes'), ctx = c.getContext('2d');
  let w, h, dpr, pts = [], mouse = { x: -999, y: -999 }, running = true, fade = 1;
  const init = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((w * h) / 22000);
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 2 + 1 }));
  };
  init(); addEventListener('resize', init);
  addEventListener('pointermove', (e) => { const b = c.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; }, { passive: true });
  const loop = () => {
    if (running) {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.x += (dx / d) * (140 - d) * 0.03; p.y += (dy / d) * (140 - d) * 0.03; }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 150) { ctx.strokeStyle = `rgba(229,72,63,${(1 - d / 150) * 0.35 * fade})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 190) { ctx.strokeStyle = `rgba(28,19,17,${(1 - dm / 190) * 0.5 * fade})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = `rgba(229,72,63,${0.7 * fade})`; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  };
  loop();
  window.__nodeField = { set fade(v) { fade = v; running = v > 0.01; } };
})();

/* ───────── STAGE: landing → home hero (scroll scrubbed) ───────── */
const flyer = $('#flyer'), stageInner = $('#stageInner'), slot = $('#frameSlot');
const ARCH = '300px 300px 28px 28px', FLAT = '0px 0px 0px 0px';
const vw = () => stageInner.clientWidth, vh = () => stageInner.clientHeight;
const startRect = () => { const w = Math.max(vw() * 0.2, 170), h = w * 1.34; return { left: (vw() - w) / 2, top: (vh() - h) / 2 + vh() * 0.02, width: w, height: h }; };
const slotRect = () => { const r = slot.getBoundingClientRect(), s = stageInner.getBoundingClientRect(); return { left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height }; };

gsap.set('#hero', { opacity: 1 });
gsap.set('.hero__name .ln>span', { yPercent: 115 });
gsap.set(['.hero .kicker', '.hero__lead', '.hero__cta', '.hero__stats'], { autoAlpha: 0, y: 36 });
gsap.set(['.frame__outline'], { autoAlpha: 0, scale: 0.92 });
gsap.set(['.frame__badge', '.chip', '.frame__cap'], { autoAlpha: 0, scale: 0.4 });
gsap.set('.takeover__line span', { yPercent: 110 });
gsap.set('.takeover__line', { overflow: 'hidden' });

let counted = false;
const countUp = () => {
  if (counted) return; counted = true;
  $$('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || '', o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = o.v.toFixed(dec) + suf) });
  });
};

/* photo breaks into tiles and rebuilds inside the home frame (scrubbed, so it reverses) */
const shatter = $('#shatter'), sctx = shatter.getContext('2d'), photo = $('#flyer img');
const COLS = 30, ROWS = 40, scatter = { p: 0 };
const tiles = Array.from({ length: COLS * ROWS }, (_, i) => ({
  u: (i % COLS) / COLS, v: Math.floor(i / COLS) / ROWS,
  delay: Math.random() * 0.35, dx: Math.random() - 0.5, dy: Math.random() - 0.5, red: Math.random() < 0.08,
}));
// same crop as the CSS: object-fit cover, object-position 50% 18%
const cover = (r) => {
  const s = Math.max(r.width / photo.naturalWidth, r.height / photo.naturalHeight);
  const w = r.width / s, h = r.height / s;
  return { x: (photo.naturalWidth - w) * 0.5, y: (photo.naturalHeight - h) * 0.18, w, h };
};
// is a point inside the arch-shaped frame?
const inArch = (x, y, r) => y > r.width / 2 || Math.hypot(x - r.width / 2, y - r.width / 2) <= r.width / 2;
const mix = (a, b, t) => a + (b - a) * t;
function drawShatter() {
  const p = scatter.p, W = vw(), H = vh(), dpr = Math.min(devicePixelRatio || 1, 2);
  if (shatter.width !== Math.round(W * dpr) || shatter.height !== Math.round(H * dpr)) {
    shatter.width = Math.round(W * dpr); shatter.height = Math.round(H * dpr);
  }
  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sctx.clearRect(0, 0, W, H);
  if (p <= 0 || p >= 1 || !photo.naturalWidth) return;
  const a = { left: 0, top: 0, width: W, height: H }, b = slotRect(), ca = cover(a), cb = cover(b);
  for (const t of tiles) {
    const k = Math.min(1, Math.max(0, (p - t.delay) / 0.65));
    const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const burst = Math.sin(Math.PI * e), shrink = 1 - 0.6 * burst;
    const w = mix(a.width, b.width, e) / COLS, h = mix(a.height, b.height, e) / ROWS;
    const x = mix(a.width * t.u, b.left + b.width * t.u, e) + t.dx * W * 0.35 * burst;
    const y = mix(a.height * t.v, b.top + b.height * t.v, e) + t.dy * H * 0.45 * burst;
    sctx.globalAlpha = inArch((t.u + 0.5 / COLS) * b.width, (t.v + 0.5 / ROWS) * b.height, b) ? 1 : 1 - e;
    const dw = w * shrink + 0.7, dh = h * shrink + 0.7;
    if (t.red && burst > 0.25) { sctx.fillStyle = '#e5483f'; sctx.fillRect(x, y, dw, dh); continue; }
    sctx.drawImage(photo,
      mix(ca.x + ca.w * t.u, cb.x + cb.w * t.u, e), mix(ca.y + ca.h * t.v, cb.y + cb.h * t.v, e),
      mix(ca.w, cb.w, e) / COLS, mix(ca.h, cb.h, e) / ROWS, x, y, dw, dh);
  }
  sctx.globalAlpha = 1;
}

const tl = gsap.timeline({ defaults: { ease: 'none' } });
// 0 → 3 : photo grows to full bleed, name splits apart
tl.fromTo(flyer, { ...startRect(), borderRadius: ARCH }, { left: 0, top: 0, width: () => vw(), height: () => vh(), borderRadius: FLAT, ease: 'power2.inOut', duration: 3 }, 0)
  .to('.landing__word--a', { xPercent: -60, yPercent: -20, ease: 'power2.in', duration: 3 }, 0)
  .to('.landing__word--b', { xPercent: 60, yPercent: 20, ease: 'power2.in', duration: 3 }, 0)
  .to(['.landing__meta', '.landing__roles', '.landing__scroll'], { autoAlpha: 0, duration: 1 }, 0)
  .to('.landing__title', { autoAlpha: 0, duration: 0.6 }, 2.5)
  .to('#nodes', { autoAlpha: 0, duration: 1.5 }, 1.5)
  .fromTo('#flyer img', { scale: 1.25 }, { scale: 1.02, duration: 5.4 }, 0)
  // 3 → 5.4 : takeover words
  .to('#takeover', { autoAlpha: 1, duration: 0.5 }, 2.8)
  .to('.takeover__line span', { yPercent: 0, stagger: 0.25, duration: 1, ease: 'power3.out' }, 3.1)
  .to('.takeover__line span', { yPercent: -110, stagger: 0.12, duration: 0.8, ease: 'power3.in' }, 5.2)
  .to('#takeover', { autoAlpha: 0, duration: 0.5 }, 5.6)
  // 5.6 → 8.2 : photo flies into its home frame
  .to(flyer, { ...{ left: () => slotRect().left, top: () => slotRect().top, width: () => slotRect().width, height: () => slotRect().height }, borderRadius: ARCH, ease: 'power3.inOut', duration: 2.6 }, 5.6)
  .to('#flyer img', { scale: 1, duration: 2 }, 5.6)
  // the real photo hides while its tiles are in flight
  .set(shatter, { visibility: 'visible' }, 5.65)
  .set(flyer, { autoAlpha: 0 }, 5.65)
  .to(scatter, { p: 1, duration: 2.55, onUpdate: drawShatter }, 5.65)
  .set(flyer, { autoAlpha: 1 }, 8.2)
  .set(shatter, { visibility: 'hidden' }, 8.2)
  .to('.hero__name .ln>span', { yPercent: 0, stagger: 0.12, duration: 1.2, ease: 'power3.out' }, 6.7)
  .to(['.hero .kicker', '.hero__lead', '.hero__cta', '.hero__stats'], { autoAlpha: 1, y: 0, stagger: 0.14, duration: 1, ease: 'power3.out' }, 7)
  .to('.frame__outline', { autoAlpha: 1, scale: 1, duration: 1, ease: 'power3.out' }, 7.6)
  .to(['.frame__badge', '.chip', '.frame__cap'], { autoAlpha: 1, scale: 1, stagger: 0.1, duration: 0.9, ease: 'back.out(1.8)' }, 7.8)
  .to({}, { duration: 1.2 }, 8.8); // dwell on the finished hero

ScrollTrigger.create({
  trigger: '#stage', start: 'top top', end: '+=520%', pin: '#stageInner', scrub: 0.8, animation: tl, invalidateOnRefresh: true,
  onUpdate: (s) => {
    $('#hero').classList.toggle('is-live', s.progress > 0.85);
    if (s.progress > 0.82) countUp();
    $('#nav').classList.toggle('is-solid', s.progress > 0.9);
  },
});
$('#nav').classList.remove('is-solid');
addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());

/* ───────── generic reveals ───────── */
$$('[data-lines]').forEach((el) => {
  splitWords(el);
  gsap.from($$('.w>span', el), { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.035, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
});
$$('[data-reveal]').forEach((el) =>
  gsap.from(el, { y: 50, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
);

/* ───────── horizontal featured-projects scroll ───────── */
const track = $('#workTrack');
if (matchMedia('(min-width:0px)').matches) {
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#workPin', start: 'top top', end: () => '+=' + dist() * 1.1, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
  $$('.proj__vis svg').forEach((svg) =>
    gsap.fromTo(svg, { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '#workPin', start: 'top top', end: () => '+=' + dist() * 1.1, scrub: true } })
  );
}
$$('.more__list li').forEach((li) =>
  gsap.from(li, { y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 92%', once: true } })
);
$$('.sk').forEach((el, i) => el.style.setProperty('--i', i));

/* ───────── timeline ───────── */
{
  const ol = $('#timeline'), fill = $('.fill', ol);
  gsap.to(fill, { height: () => ol.offsetHeight - 16, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 70%', end: 'bottom 70%', scrub: true, invalidateOnRefresh: true } });
  $$('.tl', ol).forEach((li) => {
    ScrollTrigger.create({ trigger: li, start: 'top 72%', onEnter: () => li.classList.add('in'), onLeaveBack: () => li.classList.remove('in') });
    gsap.from(li, { x: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 88%', once: true } });
  });
}

/* ───────── FLOW CANVAS — draggable node graph ───────── */
(function flowCanvas() {
  const board = $('#board'), svg = $('#edges'), layer = $('#nodesLayer');
  const NS = 'http://www.w3.org/2000/svg';
  const nodes = {};
  flow.nodes.forEach((n) => {
    const el = document.createElement('div');
    el.className = `fnode ${n.k ? 'fnode--' + n.k : ''}`;
    el.dataset.cursor = 'Drag'; el.dataset.cursorMode = 'drag';
    el.innerHTML = `<span class="t">${n.t}</span><span class="s">${n.s}</span>`;
    el.style.left = n.x + '%'; el.style.top = n.y + '%';
    layer.appendChild(el);
    nodes[n.id] = { ...n, el };
  });
  const edges = flow.edges.map(([a, b]) => {
    const p = document.createElementNS(NS, 'path'); p.setAttribute('class', 'flow-dash'); svg.appendChild(p);
    return { a, b, p };
  });
  const center = (n) => ({ x: (n.x / 100) * board.clientWidth, y: (n.y / 100) * board.clientHeight });
  const draw = () => {
    edges.forEach(({ a, b, p }) => {
      const A = center(nodes[a]), B = center(nodes[b]), dx = Math.abs(B.x - A.x) * 0.5 + 30;
      const sx = B.x >= A.x ? 1 : -1;
      p.setAttribute('d', `M${A.x},${A.y} C${A.x + dx * sx},${A.y} ${B.x - dx * sx},${B.y} ${B.x},${B.y}`);
    });
  };
  draw(); addEventListener('resize', draw);

  const light = (id) => {
    const on = new Set([id]);
    edges.forEach((e) => { const hot = e.a === id || e.b === id; e.p.classList.toggle('hot', hot); if (hot) { on.add(e.a); on.add(e.b); } });
    svg.classList.add('dim');
    Object.values(nodes).forEach((n) => { n.el.classList.toggle('hot', n.id === id); n.el.classList.toggle('dim', !on.has(n.id)); });
  };
  const clear = () => {
    svg.classList.remove('dim'); edges.forEach((e) => e.p.classList.remove('hot'));
    Object.values(nodes).forEach((n) => n.el.classList.remove('hot', 'dim'));
  };

  Object.values(nodes).forEach((n) => {
    let drag = null;
    n.el.addEventListener('pointerenter', () => !drag && light(n.id));
    n.el.addEventListener('pointerleave', () => !drag && clear());
    n.el.addEventListener('pointerdown', (e) => {
      n.el.setPointerCapture(e.pointerId);
      const r = board.getBoundingClientRect();
      drag = { ox: e.clientX - (r.left + (n.x / 100) * r.width), oy: e.clientY - (r.top + (n.y / 100) * r.height) };
      n.el.classList.add('dragging'); light(n.id);
      gsap.to(n.el, { scale: 1.06, duration: 0.3 });
    });
    n.el.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const r = board.getBoundingClientRect();
      n.x = Math.min(97, Math.max(3, ((e.clientX - drag.ox - r.left) / r.width) * 100));
      n.y = Math.min(96, Math.max(4, ((e.clientY - drag.oy - r.top) / r.height) * 100));
      n.el.style.left = n.x + '%'; n.el.style.top = n.y + '%'; draw();
    });
    const up = () => { if (!drag) return; drag = null; n.el.classList.remove('dragging'); gsap.to(n.el, { scale: 1, duration: 0.6, ease: 'elastic.out(1,.5)' }); clear(); };
    n.el.addEventListener('pointerup', up); n.el.addEventListener('pointercancel', up);
  });

  // entrance
  const els = Object.values(nodes).map((n) => n.el);
  gsap.set(els, { scale: 0, autoAlpha: 0 });
  gsap.set(edges.map((e) => e.p), { autoAlpha: 0 });
  ScrollTrigger.create({
    trigger: board, start: 'top 80%', once: true,
    onEnter: () => {
      gsap.to(els, { scale: 1, autoAlpha: 1, duration: 0.9, ease: 'back.out(1.6)', stagger: { each: 0.05, from: 'center' } });
      gsap.to(edges.map((e) => e.p), { autoAlpha: 1, duration: 1, delay: 0.5, stagger: 0.03 });
    },
  });
})();

/* ───────── nav state + progress ───────── */
$$('main section[id], footer[id]').forEach((sec) => {
  const link = $(`.nav__links a[href="#${sec.id}"]`);
  if (!link) return;
  ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => link.classList.toggle('is-active', s.isActive) });
});
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => gsap.set('.progress i', { scaleX: s.progress }) });

/* ───────── preloader → reveal ───────── */
(function boot() {
  const num = $('#loaderNum'), bar = $('#loaderBar'), loader = $('#loader');
  const state = { v: 0 }; let done = false;
  const ready = Promise.all([
    new Promise((r) => { const i = $('#flyer img'); i.complete ? r() : (i.onload = i.onerror = r); }),
    document.fonts?.ready ?? Promise.resolve(),
  ]);
  gsap.to(state, { v: 90, duration: 1.6, ease: 'power2.out', onUpdate: () => { num.textContent = Math.round(state.v); gsap.set(bar, { scaleX: state.v / 100 }); } });
  ready.then(() => {
    gsap.to(state, {
      v: 100, duration: 0.5, ease: 'none',
      onUpdate: () => { num.textContent = Math.round(state.v); gsap.set(bar, { scaleX: state.v / 100 }); },
      onComplete: () => {
        if (done) return; done = true;
        ScrollTrigger.refresh();
        const intro = gsap.timeline({ onComplete: () => { document.body.classList.remove('is-loading'); lenis.start(); } });
        intro
          .to(loader, { yPercent: -100, duration: 1.1, ease: 'power4.inOut' })
          .from('.landing__word--a .ch', { yPercent: 120, rotate: 8, autoAlpha: 0, stagger: 0.05, duration: 1.1, ease: 'power4.out' }, '-=0.35')
          .from('.landing__word--b .ch', { yPercent: 120, rotate: -8, autoAlpha: 0, stagger: 0.08, duration: 1.1, ease: 'power4.out' }, '<0.1')
          .from('#flyer', { y: 120, autoAlpha: 0, duration: 1.3, ease: 'power4.out' }, '<0.1')
          .from(['.landing__meta', '.landing__roles', '.landing__scroll'], { autoAlpha: 0, y: 20, stagger: 0.1, duration: 0.9 }, '-=0.6')
          .to('#nav', { y: 0, duration: 1, ease: 'power3.out' }, '-=0.6');
      },
    });
  });
})();
