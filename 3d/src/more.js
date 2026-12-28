/* Accueil immersif, cartes-questions, pyramide, main de cartes, podium. */
import * as T from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CARD, PALM, makeCard, makeBottle, makeCup, makeGround, makeDust, damp, rnd, easeOut, easeIO, gold, clay, roundShape, canvasTex, glowTex, moon, memo } from './kit.js';
import { Base, key } from './scenes.js';
import GLYPH from './logo-glyphs.json';

const shapes = d => new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths.flatMap(p => SVGLoader.createShapes(p));
const back = k => 1 + 2.4 * Math.pow(k - 1, 3) + 1.4 * Math.pow(k - 1, 2);

/* ===== Accueil =====
   Mise en scène : la lune s'allume, la caméra recule depuis la bouteille, les lettres tombent,
   trois cartes glissent sur la table laquée. Ensuite, seuls la lumière, le liquide et la caméra vivent. */
const LOGO_W = 3.72;
export class Home extends Base {
  constructor() {
    super([4.55, 9.8], [0, 2.3, 0], [0, .07, 1], 32); this.bleed = 0; this.fade = [0, 0, 0, 0]; const S = this.s;
    this.key.position.set(-4, 9, 7); this.key.intensity = 2.1; const sc = this.key.shadow.camera; sc.top = 8; sc.bottom = -6; sc.left = -6; sc.right = 6; sc.far = 30;
    /* logo : contours de la police du jeu, graissés par le biseau puis extrudés sur un arc */
    this.logo = new T.Group(); this.logo.position.set(0, 5.12, .2); S.add(this.logo); this.let = [];
    const word = [...'Drinkeur'], TR = 26, u = word.reduce((n, c) => n + GLYPH[c][1] + TR, 0), k = LOGO_W / u; let x = -LOGO_W / 2;
    const face = new T.MeshPhysicalMaterial({ color: '#FFFFFF', emissive: '#FFFFFF', emissiveIntensity: .3, roughness: .3, clearcoat: 1, clearcoatRoughness: .12, envMapIntensity: .7 }), side = clay('#8A5CF5', { emissive: '#4A1FC0', emissiveIntensity: .5 });
    word.forEach((c, i) => {
      const w = (GLYPH[c][1] + TR) * k, geo = memo('gl' + c, () => { const g = new T.ExtrudeGeometry(shapes(GLYPH[c][0]), { depth: 200, bevelEnabled: true, bevelSize: 34, bevelThickness: 40, bevelOffset: 0, bevelSegments: 7, curveSegments: 12 }); g.translate(-GLYPH[c][1] / 2, -260, -100); return g; });
      const m = new T.Mesh(geo, [face, side]); m.scale.setScalar(k); m.castShadow = true; const p = new T.Group(); p.add(m); const cx = x + w / 2, a = cx / 5.6; p.b = [cx, Math.cos(a) * 5.6 - 5.6, -a * .95]; p.i = i; this.logo.add(p); this.let.push(p); x += w;
    });
    this.sweep = new T.PointLight('#FFE7B0', 0, 4.5, 1.6); this.sweep.position.set(-4, 5.3, 1.7); S.add(this.sweep);
    const tag = canvasTex(1024, 200, (c, w) => { c.fillStyle = '#D9C8FF'; c.font = '700 54px "Baloo 2",sans-serif'; c.textAlign = 'center'; const t = 'Tous les jeux de soirée dans une app', R = 1700, tw = c.measureText(t).width; let x0 = -tw / 2; for (const ch of t) { const q = c.measureText(ch).width, a = (x0 + q / 2) / R; c.save(); c.translate(w / 2 + Math.sin(a) * R, 96 + (1 - Math.cos(a)) * R); c.rotate(a); c.fillText(ch, 0, 0); c.restore(); x0 += q; } });
    this.tag = new T.Mesh(new T.PlaneGeometry(4.1, .8), new T.MeshBasicMaterial({ map: tag, transparent: true, depthWrite: false })); this.tag.position.set(0, 4.36, .35); S.add(this.tag);
    /* lune, halo, faisceaux */
    const ms = new T.Shape(); ms.absarc(0, 0, .5, .95, 5.0, false); const q0 = [Math.cos(5) * .5, Math.sin(5) * .5], q1 = [Math.cos(.95) * .5, Math.sin(.95) * .5]; ms.bezierCurveTo(q0[0] - .28, q0[1] + .16, q1[0] - .42, q1[1] - .2, q1[0], q1[1]);
    this.moon = new T.Mesh(new T.ExtrudeGeometry(ms, { depth: .12, bevelEnabled: true, bevelSize: .04, bevelThickness: .05, bevelSegments: 5, curveSegments: 30 }), new T.MeshPhysicalMaterial({ color: '#FFCB45', emissive: '#FFA51E', emissiveIntensity: .6, roughness: .35, clearcoat: .6 })); this.moon.scale.setScalar(.7); S.add(this.moon);
    const add = (map, c, x, y, z, w, h, o) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, color: c, transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); m.position.set(x, y, z); m.renderOrder = -5; S.add(m); return m; };
    this.mglow = add(glowTex(), '#FFB84A', .1, 6.3, -1.6, 4, 4, 0); this.aura = add(glowTex(), '#8C5CFF', 0, 1.9, -2.6, 9, 9, .5);
    const beam = canvasTex(64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); for (let i = 0; i < w; i++) { c.globalAlpha = Math.pow(Math.sin(i / (w - 1) * Math.PI), 2); c.fillStyle = g; c.fillRect(i, 0, 1, h); } });
    this.beams = [-.42, -.12, .2, .5].map((a, i) => { const m = add(beam, i % 2 ? '#FFD9A0' : '#B79CFF', .1, 6.3, -1.9 - i * .1, 1.5, 9, .1); m.geometry.translate(0, -4.5, 0); m.a = a; return m; });
    /* palmiers : silhouettes discrètes, trois plans */
    const pg = new T.ShapeGeometry(PALM.flatMap(shapes)); pg.translate(-50, -98, 0); pg.scale(1, -1, 1);
    this.palms = [[-2.35, -.4, -2.4, .043, '#1C0A5C'], [2.5, -.4, -3, .046, '#1C0A5C'], [-3.7, .1, -5.6, .052, '#250F78'], [3.8, .2, -6.2, .054, '#250F78'], [1.9, .9, -9.5, .042, '#2E158E'], [-2.1, .8, -10, .044, '#2E158E']].map(([x, y, z, s, c], i) => { const m = new T.Mesh(pg, new T.MeshBasicMaterial({ color: c, side: T.DoubleSide })); m.position.set(x, y - .3, z); m.scale.set(i % 2 ? -s : s, s, s); S.add(m); return m; });
    /* table laquée : les objets sont doublés en miroir sous un plateau légèrement transparent */
    const top = new T.Mesh(new T.CylinderGeometry(2.7, 2.7, .02, 96), new T.MeshPhysicalMaterial({ color: '#3B1796', roughness: .16, clearcoat: 1, clearcoatRoughness: .08, transparent: true, opacity: .8, envMapIntensity: .5 })); top.position.y = -.012; top.receiveShadow = true; top.renderOrder = 9; S.add(top);
    const rim = new T.Mesh(new T.CylinderGeometry(2.7, 2.52, .3, 96, 1, true), clay('#5A2BC0', { roughness: .3, clearcoat: .8 })); rim.position.y = -.17; const ring = new T.Mesh(new T.TorusGeometry(2.7, .03, 10, 120), gold()); ring.rotation.x = Math.PI / 2; ring.position.y = -.01; S.add(rim, ring);
    this.real = this.set3(.8); this.mir = this.set3(.8); this.mir.g.scale.y = -1; S.add(this.real.g, this.mir.g); this.mir.g.traverse(o => { o.castShadow = false; });
    const spot = new T.PointLight('#B78CFF', 12, 9); spot.position.set(0, 3.2, 2.6); S.add(spot);
    /* bulles dans la bouteille */
    this.bn = 26; this.bp = new Float32Array(this.bn * 3); this.bg = new T.BufferGeometry(); this.bg.setAttribute('position', new T.BufferAttribute(this.bp, 3)); const bub = new T.Points(this.bg, new T.PointsMaterial({ map: glowTex(), color: '#FFD6FF', size: .085, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, opacity: .8 })); bub.renderOrder = 8; this.real.b.add(bub);
    /* trois cartes posées sur la table, distribuées une fois pendant l'intro */
    this.fan = [null, { v: 1, s: 1 }, null].map((v, i) => { const c = makeCard(v, { thick: 1.8, dark: i === 0 }); c.scale.setScalar(.74); c.rotation.order = 'YXZ'; S.add(c); return c; });
    /* bokeh devant l'objectif, lucioles, étoiles */
    this.bokeh = [[-2.3, 1.2, 4.6, .9, '#FF8AD8'], [2.2, 4.4, 5.2, .7, '#FFC46B'], [2.0, .9, 4, 1.1, '#9A6BFF'], [-1.9, 5.2, 4.4, .6, '#7FA0FF'], [.6, -.2, 5.4, .8, '#FFB26B']].map(([x, y, z, r, c]) => { const m = add(glowTex(), c, x, y, z, r, r, .14); m.b = [x, y]; m.renderOrder = 20; return m; });
    this.dust = makeDust(80, [8, 9, 8], '#FFE2A0', .075); this.dust.position.set(0, 3, -1); this.star = makeDust(70, [16, 11, 2], '#D8C8FF', .11); this.star.position.set(0, 5.4, -11); S.add(this.dust, this.star);
    this.p = 0; this.kick = 0; this.sl = 0; this.sv = 0;
  }
  set3(l) { const g = new T.Group(), b = makeBottle(l), c = makeCup(); b.scale.setScalar(1.1); b.position.set(-.3, 0, -.1); c.position.set(1.12, 0, .55); c.scale.setScalar(.9); g.add(b, c); return { g, b, c }; }
  set(d, first) { if (first) { this.p = this.seen ? 2.2 : 0; this.seen = true; } }
  tap() { this.kick = 1; this.sv += 2.2; }
  camera(aspect, dt, par) {                       // vraie parallaxe : la caméra se déplace autour du sujet
    this.px = damp(this.px, par[0], 3, dt); this.py = damp(this.py, par[1], 3, dt); const d = this.frame(aspect), k = easeIO(Math.min(1, this.p / 2.1)), t = this.t, th = (this.px * .3 + Math.sin(t * .22) * .07) + (1 - k) * -.9;
    const D = T.MathUtils.lerp(5.2, d, k), ty = T.MathUtils.lerp(1.0, this.look.y, k), y = T.MathUtils.lerp(1.25, this.look.y + d * .075, k) + this.py * .8 + Math.sin(t * .31) * .08;
    this.cam.position.set(Math.sin(th) * D, y, Math.cos(th) * D); this.cam.lookAt(this.px * .12, ty + this.py * .1, 0);
  }
  tick(dt, t) {
    this.t = t; this.p += dt; const p = this.p, C = (a, d) => T.MathUtils.clamp((p - a) / d, 0, 1); this.kick *= Math.exp(-2.2 * dt);
    /* lune et lumière */
    const m = easeOut(C(.1, 1.1)); this.moon.position.set(.1, 5.4 + m * .92 + Math.sin(t * .8) * .04, -1.2); this.moon.rotation.set(0, (1 - m) * 3 + Math.sin(t * .6) * .35 + this.px * .4, 0); this.moon.material.emissiveIntensity = .15 + m * .5; this.mglow.material.opacity = m * (.36 + Math.sin(t * 1.3) * .04);
    this.beams.forEach((b, i) => { b.rotation.z = b.a + Math.sin(t * .23 + i * 1.9) * .06; b.material.opacity = m * (.07 + .045 * Math.sin(t * .6 + i * 2.1)); });
    /* logo : chute, écrasement, rebond, puis respiration */
    for (const g of this.let) {
      const q = C(1.15 + g.i * .075, .62), f = Math.min(1, q / .42), land = q <= .42 ? 0 : (q - .42) / .58, sq = Math.sin(land * Math.PI * 2.4) * Math.exp(-land * 3.4) * .28, w = Math.sin(t * 1.25 + g.i * .6), h = this.kick * Math.abs(Math.sin(t * 8 - g.i * .5)) * .2;
      g.visible = q > 0; g.position.set(g.b[0], g.b[1] + (1 - f * f) * 3.6 + w * .02 + h, (1 - f) * 1.6); g.rotation.set((1 - f) * -1.1 + w * .03, w * .05 + this.px * .1, g.b[2]); g.scale.set(1 + sq * .6, 1 - sq, 1);
    }
    const s = (t % 5.5) / 1.7; this.sweep.position.x = -3.2 + s * 6.4; this.sweep.intensity = p > 2.2 && s < 1 ? Math.sin(s * Math.PI) * 26 : 0;
    this.tag.material.opacity = C(2.1, .6); this.palms.forEach((o, i) => { o.rotation.z = Math.sin(t * .55 + i * 1.7) * .022 + Math.sin(t * 1.3 + i) * .006; }); this.aura.material.opacity = .42 + Math.sin(t * .9) * .07 + this.kick * .3;
    /* liquide : ressort amorti entraîné par le mouvement */
    const goal = (this.px - (this.ox || 0)) * -6; this.ox = this.px; this.sv += (-this.sl * 60 - this.sv * 2.4) * dt + goal; this.sl += this.sv * dt; const sl = T.MathUtils.clamp(this.sl + Math.sin(t * 1.1) * .012, -.22, .22);
    const wob = Math.sin(t * 12) * this.kick * .05; for (const o of [this.real, this.mir]) { o.b.rotation.set(0, Math.sin(t * .35) * .2, wob); o.c.rotation.z = -wob * .8; o.b.surface.rotation.set(-Math.PI / 2, sl, 0); }
    for (let i = 0; i < this.bn; i++) { const v = (rnd(i) + t * (.09 + rnd(i + 5) * .12)) % 1, a = rnd(i + 9) * 6.28, r = .1 + rnd(i + 20) * .36; this.bp[i * 3] = Math.cos(a) * r + Math.sin(t * 2 + i) * .02; this.bp[i * 3 + 1] = .12 + v * 1.5; this.bp[i * 3 + 2] = Math.sin(a) * r; } this.bg.attributes.position.needsUpdate = true;
    this.fan.forEach((c, i) => { const e = easeOut(C(.9 + i * .16, .7)), u = i - 1; c.visible = e > 0; c.position.set(-.62 + u * .52 + (1 - e) * -3, .02 + i * .032 + (1 - e) * .5 + this.kick * .1 * Math.abs(Math.sin(t * 9 + i)), 1.35 + Math.abs(u) * .07 + (1 - e) * 1.4); c.rotation.set(-Math.PI / 2, (1 - e) * 2.4 - u * .3, 0); });
    this.bokeh.forEach((b, i) => { b.position.x = b.b[0] + Math.sin(t * .2 + i * 2) * .35; b.position.y = b.b[1] + Math.cos(t * .17 + i) * .3; b.quaternion.copy(this.cam.quaternion); b.material.opacity = .1 + .05 * Math.sin(t * .7 + i * 1.6); });
    this.dust.drift(t); this.star.material.opacity = .6 + Math.sin(t * 1.4) * .15; this.busy = true;
  }
}

/* ===== Scènes au pixel : 1 unité = 100 px, calées sur leur emplacement ===== */
class Px extends Base { constructor() { super([1, 1], [0, 0, 0], [0, 0, 1], 24); this.px100 = true; this.behind = true; } size() { } }

/* Carte-question : le texte (HTML) se lit par-dessus ; la carte se jette et se pioche en 3D */
export class Quiz extends Px {
  constructor() { super(); this.halo = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: glowTex(), color: '#8C5CFF', transparent: true, opacity: .45, depthWrite: false })); this.halo.position.z = -1; this.s.add(this.halo); this.p = 1; }
  size(w, h) {
    this.wh = [w, h]; this.halo.scale.set(w * 1.5, h * 1.6, 1); const old = this.cur; this.cur = this.build(w, h); if (old) old.removeFromParent(); this.s.add(this.cur);
  }
  build(w, h) {
    const g = new T.Group(), body = new T.Mesh(new T.ExtrudeGeometry(roundShape(w, h, .3), { depth: .05, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 3, curveSegments: 14 }), [clay('#4B28AE', { roughness: .6, clearcoat: .15 }), clay('#5E38C8')]);
    body.position.z = -.05; const mt = memo('mt', () => canvasTex(256, 256, c => moon(c, 124, 128, 92, '#FFC64A'))), m = new T.Mesh(new T.PlaneGeometry(1.1, 1.1), new T.MeshBasicMaterial({ map: mt, transparent: true })); m.rotation.y = Math.PI; m.position.z = -.076;
    g.add(body, m);
    return g;
  }
  set(d, first) { if (this.id === d.id) return; const had = this.id; this.id = d.id; this.p = 0; if (had && !first && this.cur) { if (this.out) this.out.removeFromParent(); this.out = this.cur; this.q = 0; this.cur = this.build(...this.wh); this.s.add(this.cur); } }
  tick(dt, t) {
    if (!this.cur) return; this.p = Math.min(1, this.p + dt / .62); const e = easeOut(this.p), c = this.cur, i = Math.sin(t * .9);
    c.position.set((1 - e) * 1.3, -(1 - e) * 4.2 + i * .015, -(1 - e) * 1.2 + Math.sin(this.p * Math.PI) * .8); c.rotation.set(i * .012 + this.py * -.05, Math.PI * (1 - easeIO(this.p)) + this.px * .09, -(1 - e) * .35);
    if (this.out) { this.q += dt / .42; const o = easeIO(Math.min(1, this.q)); this.out.position.set(-5.4 * o, .6 * o, .4 + o * .6); this.out.rotation.set(0, -.6 * o, .5 * o); if (this.q >= 1) { this.out.removeFromParent(); this.out = null; } }
    this.busy = this.p < 1 || !!this.out;
  }
}

/* Podium du classement */
export class Podium extends Px {
  constructor() { super(); this.p = 0; this.g = []; this.dir.set(0, .16, 1).normalize(); }
  size(w, h) { this.wh = [w, h]; this.make(); }
  set(d, first) { if (first) this.p = 0; const k = JSON.stringify(d.h); if (k !== this.k) { this.k = k; this.h = d.h; if (this.wh) this.make(); } }
  make() {
    this.g.forEach(o => o.removeFromParent()); const [w, h] = this.wh, gap = .1, cw = (w - gap * 2) / 3;
    this.g = this.h.map((px, i) => { if (!px) return null; const rank = [2, 1, 3][i], H = px / 100, g = new T.Group(), b = new T.Mesh(new RoundedBoxGeometry(cw, H, .9, 5, .12), clay(['#F58148', '#8453EC', '#F5B92E'][i], { roughness: .4, clearcoat: .6 })); b.position.y = H / 2; b.castShadow = b.receiveShadow = true;
      const n = new T.Mesh(new T.PlaneGeometry(.62, .62), new T.MeshBasicMaterial({ transparent: true, map: memo('n' + rank, () => canvasTex(128, 128, c => { c.fillStyle = '#fff'; c.font = '800 108px "Baloo 2",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = 'rgba(20,8,60,.45)'; c.shadowOffsetY = 5; c.fillText(rank, 64, 72); })) })); n.position.set(0, H - .42, .46); g.add(b, n); g.position.set((i - 1) * (cw + gap), -h / 2 - .02, 0); g.i = [1, 0, 2][i]; this.s.add(g); return g; }).filter(Boolean);
  }
  tick(dt) { this.p += dt; let b = false; for (const g of this.g) { const k = T.MathUtils.clamp((this.p - g.i * .13) / .6, 0, 1); g.scale.y = Math.max(.001, back(k)); if (k < 1) b = true; } this.busy = b; }
}

/* ===== Main de cartes (mémo de la Pyramide) ===== */
export class Hand extends Base {
  constructor() { super([3.75, 1.9], [0, 0, 0], [0, .05, 1]); this.c = []; }
  set(d, first) {
    while (this.c.length > d.cards.length) this.c.pop().removeFromParent(); while (this.c.length < d.cards.length) { const c = makeCard(null, { thick: 1.6 }); c.f = 0; this.s.add(c); this.c.push(c); }
    const w = d.who !== this.who; this.who = d.who; this.c.forEach((c, i) => { const v = d.cards[i]; if (w) c.f = 0; if (v) c.setCard(v); c.up = !!v; });
  }
  tick(dt, t) { let b = false; const n = this.c.length, m = (n - 1) / 2; this.c.forEach((c, i) => { const g = c.up ? 1 : 0, was = c.f; c.f = T.MathUtils.clamp(c.f + Math.sign(g - c.f) * dt / (.5 + i * .12), 0, 1); if (was !== c.f) b = true; const a = i - m; c.position.set(a * .8, -Math.abs(a) * .055 + Math.sin(t * 1.3 + i * .7) * .02, i * .05 + Math.sin(c.f * Math.PI) * .7); c.rotation.set(0, Math.PI * (1 - easeIO(c.f)) + this.px * .15, -a * .085); }); this.busy = b; }
}

/* ===== La Pyramide : les lignes s'ajoutent, la carte retournée s'avance ===== */
export class Pyr extends Base {
  constructor() { super([5.1, 2], [0, 0, 0], [0, .12, 1]); this.c = []; this.R = 1; this.dust = makeDust(24, [6, 7, 2]); this.s.add(this.dust); this.gl = new T.Mesh(new T.PlaneGeometry(2.6, 3), new T.MeshBasicMaterial({ map: glowTex(), color: '#FFC04A', transparent: true, opacity: 0, depthWrite: false })); this.s.add(this.gl); }
  set(d, first) {
    const id = d.cards.map(x => key(x.c)).join(); if (id !== this.id) { this.id = id; this.c.forEach(c => c.removeFromParent()); this.c = d.cards.map(x => { const c = makeCard(x.c, { thick: 1.8 }), row = d.cards.filter(y => y.ligne === x.ligne), i = row.indexOf(x); c.b = [(i - (row.length - 1) / 2) * 1.02, (x.ligne - 1) * 1.44]; c.l = x.ligne; c.f = first && x.flip ? 1 : 0; c.a = 0; this.s.add(c); return c; }); }
    d.cards.forEach((x, i) => { const c = this.c[i]; c.up = x.flip; c.on = x.ligne <= d.disp; c.hot = i === d.last && !d.fini; }); this.max = Math.min(Math.max(...d.cards.map(x => x.ligne)), d.disp);
    if (first) { this.R = this.max; this.c.forEach(c => { if (c.on) c.a = 1; }); }
  }
  tick(dt, t) {
    this.R = damp(this.R, this.max, 5, dt); this.fit = [5.1, this.R * 1.44 + .35]; this.look.y = (this.R - 1) * .72; let b = Math.abs(this.R - this.max) > .01; let hot = null;
    this.c.forEach((c, i) => { c.a = T.MathUtils.clamp(c.a + (c.on ? dt : -dt) / .45, 0, 1); c.visible = c.a > 0; const g = c.up ? 1 : 0; if (c.f !== g) { c.f = T.MathUtils.clamp(c.f + Math.sign(g - c.f) * dt / .7, 0, 1); b = true; } if (c.a > 0 && c.a < 1) b = true; c.h = damp(c.h || 0, c.hot ? 1 : 0, 6, dt); const e = easeOut(c.a), s = 1 + c.h * .2; c.position.set(c.b[0], c.b[1] + (1 - e) * 2.4 + Math.sin(t * 1.2 + i) * .012, Math.sin(c.f * Math.PI) * 1 + c.h * .55); c.rotation.set(-.06, Math.PI * (1 - easeIO(c.f)) + this.px * .1, (rnd(i) - .5) * .05); c.scale.setScalar(s); if (c.hot) hot = c; });
    this.gl.material.opacity = damp(this.gl.material.opacity, hot ? .7 : 0, 5, dt); if (hot) this.gl.position.set(hot.position.x, hot.position.y, -.2); this.dust.position.y = this.look.y; this.dust.drift(t); this.busy = b;
  }
}
