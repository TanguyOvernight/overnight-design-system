/* Drinkin 3D — un seul canvas WebGL persistant, posé au-dessus de l'emplacement [data-s3d]
   de l'écran courant. Il survit aux re-rendus (innerHTML), donc les animations ne se coupent jamais. */
import * as T from 'three';
import { Deck, Palm, Race, Purple, Props } from './scenes.js';
import { Home, Quiz, Podium, Hand, Pyr } from './more.js';
import { Dice, Coin } from './dice.js';
import { makeHorse } from './horse.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const make = { deck: () => new Deck(), palm: () => new Palm(), race: () => new Race(), purple: () => new Purple(), fan: () => new Props('fan'), still: () => new Props('still'), home: () => new Home(), quiz: () => new Quiz(), podium: () => new Podium(), hand: () => new Hand(), pyr: () => new Pyr(), dice: () => new Dice(), coin: () => new Coin() };
let R, cv, env, act = null, slot = null, last = 0, raf = 0, odd = 0, slow = 0, dpr = Math.min(2, window.devicePixelRatio || 1), size = '', par = [0, 0];
const scenes = {};

function studio() {                              // éclairage de studio : ce que reflètent verre, or et vernis
  const s = new T.Scene(), add = (c, k, w, h, p) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(20, 16, 12), new T.MeshBasicMaterial({ color: '#2B1766', side: T.BackSide })));
  add('#FFFFFF', 9, 7, 5, [-5, 9, 6]); add('#FFD9A0', 6, 3, 9, [10, 3, 4]); add('#B07CFF', 7, 4, 10, [-11, 2, -2]); add('#FF7AC8', 4, 7, 3, [5, -4, 9]); add('#7FA0FF', 5, 9, 4, [2, 6, -11]);
  const g = new T.PMREMGenerator(R), t = g.fromScene(s, .035).texture; g.dispose(); return t;
}
function init() {
  cv = document.createElement('canvas'); cv.id = 'cv3d'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:3;';
  R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setClearColor(0, 0);
  env = studio();
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); D3.ready = false; stop(); cv.remove(); window.render && window.render(); });
  addEventListener('pointermove', e => { par = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; }, { passive: true });
  if (!calm) addEventListener('deviceorientation', e => { if (e.gamma != null) par = [T.MathUtils.clamp(e.gamma / 28, -1, 1), T.MathUtils.clamp(((e.beta || 45) - 45) / 35, -1, 1)]; });
}
const get = k => scenes[k] || (scenes[k] = (() => { const s = make[k](); s.s.environment = env; s.s.environmentIntensity = .62; return s; })());
function stop() { cancelAnimationFrame(raf); raf = 0; }
function loop(ts) {
  raf = requestAnimationFrame(loop);
  if (document.hidden) return;
  if (!slot || !slot.isConnected) return;
  if (!act.busy && (odd ^= 1)) return;           // au repos : 30 images/s suffisent
  const raw = (ts - last) / 1000, dt = T.MathUtils.clamp(raw, .001, .09); last = ts;
  if (act.busy && raw < .5) { slow += raw > .034 ? 1 : -1; slow = Math.max(0, slow); if (slow > 45 && dpr > 1) { dpr = Math.max(1, dpr - .5); slow = 0; size = ''; } }
  draw(dt, ts / 1000);
}
function fitPx(w, ht) { if (!act.px100) return; const k = w + 'x' + ht; if (act._k !== k) { act._k = k; act.fit = [w / 100, ht / 100]; act.size(w / 100, ht / 100); } }
function draw(dt, t) {
  const host = cv.parentNode; if (!host) return;
  const r = slot.getBoundingClientRect(), h = host.getBoundingClientRect(), w = Math.round(r.width), ht = Math.round(r.height); if (!w || !ht) return;
  const BLEED = act.bleed, W = w + BLEED * 2, H = ht + BLEED * 2, k = W + 'x' + H + '@' + dpr;
  if (k !== size) { size = k; R.setPixelRatio(dpr); R.setSize(W, H);
    /* le débord fond en transparence : aucun halo ni ombre coupé net */
    const f = [act.fade[0] || (act.doux && r.top - h.top > 4 ? 44 : 0), ...act.fade.slice(1)], m = f[3] ? `linear-gradient(90deg,transparent,#000 ${f[1]}px,#000 calc(100% - ${f[1]}px),transparent)` : '', v = `linear-gradient(180deg,${f[0] ? 'transparent' : '#000'},#000 ${f[0]}px,#000 calc(100% - ${f[2]}px),${f[2] ? 'transparent' : '#000'})`;
    cv.style.webkitMaskImage = cv.style.maskImage = m ? m + ',' + v : v; cv.style.webkitMaskComposite = 'source-in'; cv.style.maskComposite = 'intersect'; cv.style.borderRadius = act.radius || '0'; }
  cv.style.zIndex = act.behind ? '0' : '3'; fitPx(w, ht);
  const x = r.left - h.left - BLEED, y = r.top - h.top - BLEED; cv.style.transform = `translate(${x}px,${y}px)`;
  const g = slot.closest('.gamebody'); let clip = 'none';
  if (g) { const b = g.getBoundingClientRect(), t0 = b.top - (r.top - BLEED), b0 = (r.bottom + BLEED) - b.bottom; if (g.scrollHeight > g.clientHeight + 2) clip = `inset(${Math.max(0, t0)}px 0 ${Math.max(0, b0)}px 0)`; } cv.style.clipPath = clip;
  if (act.layout) act.layout(w / ht);
  act.tick(dt, calm ? 0 : t); const c = act.cam, a = w / ht; c.aspect = a; act.camera(a, dt, calm ? [0, 0] : par); c.setViewOffset(w, ht, -BLEED, -BLEED, W, H); R.render(act.s, c);
}
const D3 = window.D3 = {
  ready: false,
  /* À appeler après chaque rendu de l'écran : `d` décrit l'état à montrer. */
  sync(host, d) {
    const el = host.querySelector('[data-s3d]');
    if (!D3.ready || !el || !d) { slot = null; act = null; stop(); if (cv && cv.parentNode) cv.remove(); return; }
    const s = get(el.dataset.s3d), first = s !== act; slot = el; act = s; if (cv.parentNode !== host) host.appendChild(cv);
    s.set(d, first); if (first) size = ''; draw(.001, calm ? 0 : performance.now() / 1000); if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  },
  /* Tests : avance la scène sans la dessiner */
  avance(s) { for (let i = 0; act && i < s * 30; i++) act.tick(1 / 30, performance.now() / 1000 + i / 30); size = ''; if (slot) draw(1 / 30, performance.now() / 1000 + s); },
  tap() { if (act && act.tap) act.tap(); },
  glisse(dx, dy) { return act && act.glisse && slot ? act.glisse(dx, dy, slot.getBoundingClientRect().height || 1) : [0, 0]; },
  /* Gestes propres à une scène : D3.fait('lance') */
  fait(nom, ...a) { return act && act[nom] ? act[nom](...a) : null; },
  /* Portrait d'un cheval, rendu une fois puis gardé en image */
  _ic: {},
  horse(i) {
    if (D3._ic[i] || !D3.ready) return D3._ic[i];
    const s = new T.Scene(); s.environment = env; s.environmentIntensity = .7; const h = makeHorse(i); h.rotation.y = -2.35; h.pose(.32, 1.1, 0); s.add(h);
    const k = new T.DirectionalLight('#FFF1DE', 2.6); k.position.set(-2, 4, 5); const b = new T.DirectionalLight('#9A6BFF', 2.5); b.position.set(3, 2, -4); s.add(k, b, new T.HemisphereLight('#C9B6FF', '#2A1272', .8));
    const c = new T.PerspectiveCamera(24, 1.3, .1, 20); c.position.set(0, 1.35, 4.5); c.lookAt(0, .93, 0);
    R.setPixelRatio(1); R.setSize(364, 280); R.render(s, c); size = ''; return D3._ic[i] = cv.toDataURL('image/png');
  }
};
(async () => {
  try {
    await Promise.race([Promise.all([document.fonts.load('800 40px "Baloo 2"', 'AVDR10'), document.fonts.load('700 40px "Baloo 2"', 'aé')]), new Promise(r => setTimeout(r, 1500))]).catch(() => { });
    init(); D3.ready = true; window.dispatchEvent(new Event('d3ready'));
  } catch (e) { D3.ready = false; }              // pas de WebGL : l'app garde ses visuels SVG
})();
