/* Les scènes : chacune reçoit une description de l'état du jeu (set) et s'anime toute seule (tick). */
import * as T from 'three';
import { CARD, makeCard, makeBottle, makeCup, makeGround, makeDust, BOTTLE_TOP, damp, rnd, easeOut, easeIO, gold, clay, roundShape, canvasTex, glowTex } from './kit.js';
import { makeHorse } from './horse.js';

export class Base {
  constructor(fit, look, dir, fov = 26) {
    this.s = new T.Scene(); this.cam = new T.PerspectiveCamera(fov, 1, .1, 80);
    this.fit = fit; this.look = new T.Vector3(...look); this.dir = new T.Vector3(...dir).normalize(); this.px = this.py = 0; this.t = 0; this.busy = 0; this.sway = .16; this.bleed = 34; this.fade = [34, 34, 34, 1];
    const k = this.key = new T.DirectionalLight('#FFF1DE', 2.5); k.position.set(-3, 7, 5); k.castShadow = true;
    k.shadow.mapSize.set(1024, 1024); k.shadow.radius = 5; k.shadow.normalBias = .03; const c = k.shadow.camera; c.left = c.bottom = -5; c.right = c.top = 5; c.far = 24;
    const r = new T.DirectionalLight('#8E63FF', 2.2); r.position.set(4, 3, -5);
    this.s.add(k, k.target, r, new T.HemisphereLight('#C9B6FF', '#2A1272', .7));
  }
  frame(aspect) { const f = Math.tan(T.MathUtils.degToRad(this.cam.fov / 2)); return Math.max(this.fit[1] / 2 / f, this.fit[0] / 2 / f / aspect); }
  camera(aspect, dt, par) {
    this.px = damp(this.px, par[0], 4, dt); this.py = damp(this.py, par[1], 4, dt);
    const d = this.frame(aspect), p = this.dir.clone().applyAxisAngle(new T.Vector3(0, 1, 0), this.px * this.sway); p.y += this.py * this.sway * .44;
    this.cam.position.copy(this.look).addScaledVector(p.normalize(), d); this.cam.lookAt(this.look);
  }
  set() { } tick() { }
}
export const key = c => c ? c.v + '-' + c.s : '';

/* ===== Le paquet : une carte se détache et se retourne ===== */
export class Deck extends Base {
  constructor() {
    super([1.55, 1.74], [0, 0, 0], [0, .1, 1]);
    this.pack = new T.Group(); this.s.add(this.pack);
    for (let i = 0; i < 3; i++) { const c = makeCard(null, { thick: i ? 5 : 9 }); c.position.z = -.12 - i * .16; c.position.y = -.015 * i; c.rotation.z = [0, .045, -.06][i]; this.pack.add(c); }
    this.card = makeCard(null, { thick: 1.5 }); this.s.add(this.card);
    this.lamp = new T.PointLight('#fff', 0, 8); this.lamp.position.set(0, .4, 2.2); this.s.add(this.lamp);
    this.halo = new T.Mesh(new T.PlaneGeometry(4.6, 4.6), new T.MeshBasicMaterial({ map: glowTex(), color: '#9A6BFF', transparent: true, opacity: .5, depthWrite: false })); this.halo.position.z = -1.4; this.s.add(this.halo);
    this.dust = makeDust(34, [3, 3, 2]); this.s.add(this.dust);
    this.k = ''; this.p = 1; this.shown = false; this.row = [];
  }
  set(d, first) {
    const k = key(d.card) + '|' + (d.id || '');
    this.magic = !!d.magic; this.ok = d.ok; const pv = d.prev || [];
    while (this.row.length > pv.length || this.row.some((c, i) => c.k !== key(pv[i]))) this.row.pop().removeFromParent();
    while (this.row.length < pv.length) { const v = pv[this.row.length], c = makeCard(v, { thick: 2 }); c.k = key(v); c.a = first ? 1 : 0; this.s.add(c); this.row.push(c); }
    if (k === this.k) return; this.k = k; const was = this.shown; this.shown = !!d.card;
    if (this.shown) { this.card.setCard(this.cur = d.card); this.p = first && !d.pop ? 1 : 0; } else this.p = was && !first ? 0 : 1;
  }
  tick(dt, t) {
    this.p = Math.min(1, this.p + dt / .55);
    /* un seul geste : la carte se retourne sur place, dans un sens puis dans l'autre */
    const e = easeIO(this.p), f = this.shown ? e : 1 - e, up = Math.sin(this.p * Math.PI), c = this.card, idle = Math.sin(t * 1.1), sway = this.px * .25 + Math.sin(t * .8) * .06;
    c.rotation.set(idle * .025, Math.PI * (1 - f) + sway, 0); c.position.set(0, idle * .022, .03 + f * .3 + up * .35); c.scale.setScalar(1 + .06 * f);
    this.pack.rotation.set(idle * .025, sway, 0); this.pack.position.set(0, idle * .022, damp(this.pack.position.z, this.shown ? -.5 : 0, 6, dt));
    const res = this.shown && this.ok != null && this.p > .5, nr = this.row.length; this.up = damp(this.up || 0, nr ? 1 : 0, 6, dt); this.fit = [1.55, 1.74 + this.up * .62]; this.look.y = this.up * .31;
    this.row.forEach((c, i) => { c.a = Math.min(1, c.a + dt / .55); const e = easeIO(c.a); c.position.set((i - (nr - 1) / 2) * .46 * e, 1.02 * e, .4 + Math.sin(c.a * Math.PI) * .5 - e * .3); c.scale.setScalar(1.06 - .65 * e); c.rotation.set(0, Math.sin(t + i) * .08, (1 - e) * .2); });
    this.lamp.color.set(this.ok ? '#5CFFC2' : '#FF6A55'); this.lamp.intensity = damp(this.lamp.intensity, res ? 4 : 0, 5, dt);
    this.halo.material.color.lerp(new T.Color(res ? (this.ok ? '#2FD79B' : '#F0503E') : this.magic ? '#FFB84A' : '#9A6BFF'), 1 - Math.exp(-5 * dt));
    this.halo.material.opacity = this.magic ? .6 + .1 * Math.sin(t * 2) : .5; this.dust.drift(t); this.dust.rotation.y = t * .05;
    this.busy = this.p < 1 || this.row.some(c => c.a < 1);
  }
}

/* ===== Palmier : la carte suit le doigt, tombe, et le tas penche selon son centre de gravité ===== */
const PW = .62, HAUT = .15;                 // échelle des cartes, hauteur de la carte tenue
const COUCHE = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), -Math.PI / 2);
export class Palm extends Base {
  constructor() {
    super([3.55, 3.1], [0, 2.4, 0], [0, .42, 1]);
    this.bleed = 0; this.fade = [0, 0, 26, 0]; this.radius = '28px';
    this.s.add(makeGround(3.4)); this.bottle = makeBottle(.72);
    this.tour = new T.Group(); this.s.add(this.tour); this.tour.add(this.bottle);
    this.stack = new T.Group(); this.stack.position.y = BOTTLE_TOP; this.tour.add(this.stack);
    this.live = []; this.loose = []; this.h = 0; this.chute = null; this.vue = 0; this.k = 0; this.wob = 0;
    this.sw = this.mk(0); this.stack.add(this.sw);
    this.l = [0, 0]; this.lv = [0, 0]; this.but = [0, 0];      // penchant du tas, sa vitesse, son but
    this.dust = makeDust(26, [4, 4, 3]); this.dust.position.y = 2; this.s.add(this.dust);
  }
  mk(i) { const c = makeCard(null, { thick: 1.6 }); c.scale.setScalar(PW); c.rotation.set(-Math.PI / 2, 0, 0); c.seed = i; return c; }
  step() { return CARD.t * 1.6 * PW + .004; }
  place(c, i, p) { c.position.set(p[0], .015 + i * this.step(), p[1]); c.rotation.set(-Math.PI / 2, 0, (rnd(i + 5) - .5) * .05); }
  /* déplacement du doigt (en pixels) -> déplacement à plat au niveau du tas */
  glisse(dx, dy, ht) { const u = this.frame(this.cam.aspect) * 2 * Math.tan(T.MathUtils.degToRad(this.cam.fov / 2)) / ht; return [dx * u, dy * u / this.dir.y]; }
  /* ----- Vraie physique : chaque téléphone rejoue la même chute, calculée par Rapier (physique.js) ----- */
  montre(c, b) {
    while (this.live.length > c.length) this.live.pop().removeFromParent();
    while (this.live.length < c.length) { const m = this.mk(this.live.length); this.s.add(m); this.live.push(m); }
    c.forEach((v, i) => { const m = this.live[i]; m.position.set(v[0], v[1], v[2]); m.quaternion.set(v[3], v[4], v[5], v[6]).multiply(COUCHE); }); this.bottle.cork.quaternion.set(...b);
  }
  finSim() { if (this.m) this.m.w.free(); this.m = null; }
  setPhy(d, first) {
    const P = window.PHY, prev = this.ph, e = d.phy || { b: [0, 0, 0, 1], c: [] }; this.ph = d.phase; this.pos = d.pos; this.mine = d.mine;
    if (!this.phy) { this.phy = true; this.chute = null; this.loose.forEach(o => o.c.removeFromParent()); this.loose = []; this.live.forEach(c => c.removeFromParent()); this.live = []; this.l = [0, 0]; this.lv = [0, 0]; this.but = [0, 0]; this.wob = 0; this.tour.rotation.set(0, 0, 0); this.stack.rotation.set(0, 0, 0); }
    if (d.phase === 'result') {
      if (prev === 'result' && !first) return;
      if (prev === 'balance' && !first && d.last) { this.finSim(); this.m = P.lache(d.avant, d.last[0], d.last[1]); this.acc = 0; this.fin = d.fin; this.tombe = !d.ok; this.vue = d.ok ? d.duree + .7 : Math.max(.2, d.duree - .2); return; }
    }
    if (d.phase === 'balance') { if (prev !== 'balance') { const p = d.pos(); this.lx = p.x; this.lz = p.z; } }
    else if (this.tombe && !first) return;                 // les cartes tombées restent sur la table jusqu'à la pose suivante
    this.finSim(); this.tombe = false; this.montre(e.c, e.b); this.haut = P.sommet(e) - BOTTLE_TOP;
  }
  tickPhy(dt) {
    const bal = this.ph === 'balance', m = this.m; this.h = damp(this.h, this.tombe ? 0 : this.haut || 0, 4, dt); this.sw.visible = bal;
    if (bal) { const p = this.pos(), v = this.mine ? 60 : 9; this.lx = damp(this.lx, p.x, v, dt); this.lz = damp(this.lz, p.z, v, dt); this.sw.position.set(this.lx, (this.haut || 0) + HAUT, this.lz); }
    if (!m) return; this.acc += dt; const fini = () => m.t >= this.fin - 1e-4;
    while (this.acc >= PHY.DT) {
      this.acc -= PHY.DT; PHY.pasTable(m);
      if (fini()) break;
    }
    const q = m.b.rotation(); this.montre(m.c.map(c => { const p = c.translation(), r = c.rotation(); return [p.x, p.y, p.z, r.x, r.y, r.z, r.w]; }), [q.x, q.y, q.z, q.w]);
    if (fini()) this.finSim();
  }
  set(d, first) {
    if (d.phys && window.PHY && PHY.pret) return this.setPhy(d, first);
    if (this.phy) { this.phy = this.tombe = false; this.finSim(); this.live.forEach(c => c.removeFromParent()); this.live = []; this.bottle.cork.quaternion.identity(); }
    const prev = this.ph; this.ph = d.phase; this.pos = d.pos; this.mine = d.mine;
    if (d.phase === 'balance' && prev !== 'balance') { this.loose.forEach(o => o.c.removeFromParent()); this.loose = []; const p = d.pos(); this.lx = p.x; this.lz = p.z; }
    if (d.phase === 'result' && prev === 'result' && !first) return;
    this.chute = null; const tombe = d.phase === 'result' && prev === 'balance' && !first && d.last;
    if (tombe) {
      const i = this.live.length, c = this.mk(i); this.place(c, i, d.last); this.stack.add(c); this.live.push(c);
      c.goal = c.position.clone(); c.from = this.sw.position.clone(); c.position.copy(c.from); c.drop = 0; c.lean = d.ok ? d.lean : d.lean.map(v => v * 2.6);
      this.vue = d.ok ? 1.3 : 1; if (!d.ok) this.chute = .95; return;
    }
    while (this.live.length > d.pile.length) this.live.pop().removeFromParent();
    while (this.live.length < d.pile.length) { const c = this.mk(this.live.length); this.stack.add(c); this.live.push(c); }
    this.live.forEach((c, i) => { if (c.drop == null) this.place(c, i, d.pile[i]); });
    if (d.phase !== 'result') this.but = d.lean; if (first) { this.l = [...this.but]; this.lv = [0, 0]; }
  }
  collapse() {
    const all = this.live, n = Math.hypot(...this.l) || 1, ex = this.l[0] / n, ez = this.l[1] / n; this.live = [];
    all.forEach((c, i) => {
      const p = new T.Vector3(), q = new T.Quaternion(); c.getWorldPosition(p); c.getWorldQuaternion(q); this.s.attach(c); c.position.copy(p); c.quaternion.copy(q);
      const f = .5 + (i / all.length) * .9 + rnd(i) * .5, e = () => (rnd(i + 7) - .5) * .7;
      this.loose.push({ c, v: new T.Vector3(ex * f + e(), .15 + rnd(i + 1) * .35, ez * f + (rnd(i + 2) - .5) * .7), w: new T.Vector3(ez * 4 + (rnd(i + 3) - .5) * 5, (rnd(i + 4) - .5) * 5, -ex * 4 + (rnd(i + 5) - .5) * 5), wait: (all.length - 1 - i) * .012, y: .02 + i * .006, on: true });
    });
    this.but = [0, 0]; this.wob = .6;
  }
  tick(dt, t) {
    if (this.phy) this.tickPhy(dt); else this.tickSimple(dt, t);
    this.regarde(dt, t);
  }
  tickSimple(dt, t) {
    const n = this.live.length, bal = this.ph === 'balance', st = this.step();
    this.h = damp(this.h, n * st, 4, dt);
    if (bal) { const p = this.pos(), v = this.mine ? 60 : 9; this.lx = damp(this.lx, p.x, v, dt); this.lz = damp(this.lz, p.z, v, dt); this.sw.position.set(this.lx, n * st + HAUT, this.lz); }
    this.sw.visible = bal;
    for (const c of this.live) if (c.drop != null) {
      /* chute libre : la vitesse vient de la gravité seule */
      c.drop += dt; const y = c.from.y - 3.2 * c.drop * c.drop; c.position.set(c.goal.x, Math.max(y, c.goal.y), c.goal.z);
      if (y <= c.goal.y) { c.drop = null; this.but = c.lean; this.wob = Math.max(this.wob, .25); }
    }
    if (this.chute != null) { this.chute -= dt; if (this.chute <= 0) { this.chute = null; this.collapse(); } }
    /* le tas oscille puis se cale sur son nouveau penchant */
    for (const i of [0, 1]) { this.lv[i] += ((this.but[i] - this.l[i]) * (this.chute != null ? 14 : 60) - this.lv[i] * (this.chute != null ? 1 : 6)) * dt; this.l[i] += this.lv[i] * dt; }
    this.wob *= Math.exp(-2.6 * dt); const w = Math.sin(t * 11) * this.wob * .02;
    this.tour.rotation.set(this.l[1] * .035, 0, -this.l[0] * .035 + w); this.stack.rotation.set(this.l[1] * .08, 0, -this.l[0] * .08);
    for (const o of this.loose) {
      if (o.wait > 0) { o.wait -= dt; continue; } if (!o.on) continue; o.v.y -= 9 * dt; o.c.position.addScaledVector(o.v, dt);
      const q = new T.Quaternion().setFromEuler(new T.Euler(o.w.x * dt, o.w.y * dt, o.w.z * dt)); o.c.quaternion.premultiply(q);
      const r = Math.hypot(o.c.position.x, o.c.position.z); if (o.c.position.y < 1.6 && r < .75) { o.c.position.x *= .75 / Math.max(r, .05); o.c.position.z = Math.max(o.c.position.z * .75 / Math.max(r, .05), -.7); }
      if (o.c.position.y < o.y) { o.c.position.y = o.y; o.v.multiplyScalar(.35); o.v.y = Math.abs(o.v.y) * .4; o.w.multiplyScalar(.25); const e = new T.Euler().setFromQuaternion(o.c.quaternion, 'YXZ'); o.flat = new T.Quaternion().setFromEuler(new T.Euler(e.x > 0 ? Math.PI / 2 : -Math.PI / 2, e.y, e.z, 'YXZ')); if (Math.abs(o.v.y) < .25) { o.on = false; } }
      if (o.flat) o.c.quaternion.slerp(o.flat, 1 - Math.exp(-12 * dt));
    }
    for (const o of this.loose) if (!o.on && o.flat) o.c.quaternion.slerp(o.flat, 1 - Math.exp(-12 * dt));
  }
  regarde(dt, t) {
    const bal = this.ph === 'balance', sol = this.loose.length || this.tombe;
    /* pendant la pose on se penche au-dessus du tas ; après une chute, on recule pour voir la table */
    if (!bal) this.vue = Math.max(0, this.vue - dt); this.k = damp(this.k, bal || this.vue > 0 ? 1 : 0, 5, dt); this.zoom = damp(this.zoom || 0, sol && !bal ? 1 : 0, 3, dt);
    const k = this.k, m = T.MathUtils.lerp; this.dir.set(0, m(.42, 1.25, k), 1).normalize(); this.sway = .16 * (1 - k);
    this.fit = [m(3.55 + this.zoom * .7, 2.45, k), m(3.1 + this.zoom * .75, 2.2, k)]; this.look.y = m(2.35 + this.h * .75 - this.zoom * .8, BOTTLE_TOP + this.h, k);
    this.dust.drift(t); this.busy = bal || !!this.m || this.vue > 0 || k > .01 || this.wob > .02 || Math.hypot(...this.lv) > .02 || this.loose.some(o => o.on) || this.live.some(c => c.drop != null);
  }
}

/* ===== PMU =====
   Piste en biais. Au départ, les couloirs tombent toujours aux mêmes endroits de l'écran (COULOIRS,
   repris par les avatars dans index.html). Le biais garde les cartes du côté le long du bord gauche,
   donc le coin en haut à droite reste libre pour la carte tirée. La longueur s'adapte à l'écran. */
const GAP = 1, LX = i => (i - 1.5) * GAP, MX = -2.42, X0 = .265, DX = .19, Z0 = .35, ZA = 1.1;   // ZA : rangée calée sur les avatars, juste derrière les chevaux
export class Race extends Base {
  constructor() {
    super([1, 1], [0, 0, 0], [0, 1.2, 1], 50); this.bleed = 0; this.fade = [0, 0, 26, 0]; this.radius = '24px'; this.step = 1; this.k = 0;
    this.key.position.set(-5, 13, 3); const sc = this.key.shadow.camera; sc.left = -9; sc.right = 9; sc.top = 13; sc.bottom = -13; sc.far = 44;
    this.turf = new T.MeshStandardMaterial({ roughness: .95, map: canvasTex(512, 1024, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7A4FC4'); g.addColorStop(1, '#56309F'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 5200; i++) { c.fillStyle = rnd(i) > .5 ? 'rgba(255,255,255,.045)' : 'rgba(10,0,50,.09)'; c.fillRect(rnd(i + .3) * w, rnd(i + .7) * h, 3, 3); }
      c.fillStyle = 'rgba(255,255,255,.5)'; for (const k of [1, 2, 3]) for (let y = 0; y < h; y += 44) c.fillRect(w * k / 4 - 2, y, 4, 24);
    }) });
    this.chk = new T.MeshStandardMaterial({ roughness: .6, map: canvasTex(512, 64, c => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#FFCB3D' : '#24105E'; c.fillRect(i * 32, j * 32, 32, 32); } }) });
    const sol = makeGround(10); sol.children[0].visible = false; sol.position.z = -5; this.s.add(sol);
    this.h = [0, 1, 2, 3].map(i => { const o = makeHorse(i); o.scale.setScalar(.86); o.ph = i * 1.7; o.run = 0; o.zz = Z0; this.s.add(o); return o; });
    this.med = [];
  }
  sx(x, z) { return x + this.k * (z - ZA); }
  /* Place caméra, biais et longueur pour un format d'écran donné */
  layout(aspect) {
    if (this.asp === aspect) return; this.asp = aspect; const c = this.cam, d = this.dir, old = this.step, v = new T.Vector3();
    const f = Math.tan(T.MathUtils.degToRad(c.fov / 2)), D0 = GAP / (DX * 2 * f * aspect), cx = LX(0) + (.5 - X0) / DX * GAP;
    const place = lz => { this.look.set(cx, 0, lz); this.base = this.look.clone().addScaledVector(d, D0 - (lz - ZA) * d.z); c.position.copy(this.base); c.lookAt(this.look); c.updateMatrixWorld(); };
    const pr = (x, y, z) => v.set(x, y, z).project(c), solve = (a, b, g) => { for (let i = 0; i < 30; i++) { const m = (a + b) / 2; g(m) ? a = m : b = m; } return (a + b) / 2; };
    c.clearViewOffset(); c.aspect = aspect; c.updateProjectionMatrix();
    place(solve(Z0, -30, m => { place(m); return pr(0, 0, ZA).y > -.93; }));
    this.step = solve(.3, 2.2, m => pr(0, 1.95, -9 * m - .85).y < .95);
    this.k = solve(-.6, 1.2, m => { this.k = m; const z = -8 * this.step; return pr(this.sx(MX, z), .4, z).x > pr(this.sx(MX, -this.step), .4, -this.step).x; });
    for (const o of this.h) o.zz = Z0 + (o.zz - Z0) * this.step / old; this.build(); if (this.d) this.side();
  }
  build() {
    if (this.fixe) { this.fixe.removeFromParent(); this.fixe.traverse(o => o.geometry && o.geometry.dispose()); }
    const g = this.fixe = new T.Group(), L = 9 * this.step, zf = -L - 1.0, zn = 2.4, hw = GAP * 2, add = (geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }; this.s.add(g); this.key.target.position.set(0, 0, -L / 2);
    const q = new T.BufferGeometry(), P = [[-hw, zn, 0, 0], [hw, zn, 1, 0], [hw, zf, 1, 1], [-hw, zf, 0, 1]], pos = [], uv = [], ix = [], N = 24;   // bandes : évite la torsion de texture d'un parallélogramme
    for (let i = 0; i <= N; i++) { const z = zn + (zf - zn) * i / N; for (const x of [-hw, hw]) { pos.push(this.sx(x, z), .01, z); uv.push(x > 0 ? 1 : 0, i / N); } if (i < N) { const a = i * 2; ix.push(a, a + 1, a + 3, a, a + 3, a + 2); } }
    q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); q.setIndex(ix); q.computeVertexNormals(); add(q, this.turf, 0, 0, 0).castShadow = false;
    const white = clay('#F4EFFF'), ang = Math.atan(this.k), len = (zn - zf) / Math.cos(ang), n = Math.ceil((zn - zf) / .98) + 1;
    for (const x of [-hw - .08, hw + .08]) { const m = (zn + zf) / 2, b = add(new T.CapsuleGeometry(.036, len, 4, 8), white, this.sx(x, m), .34, m); b.rotation.set(Math.PI / 2, 0, -ang, 'YXZ'); b.rotation.y = ang; b.rotation.z = 0; const im = new T.InstancedMesh(new T.CylinderGeometry(.03, .03, .34, 8), white, n), mt = new T.Matrix4(); for (let i = 0; i < n; i++) { const z = Math.max(zf, zn - i * .98); im.setMatrixAt(i, mt.makeTranslation(this.sx(x, z), .17, z)); } g.add(im); }
    const zl = -L - .4, li = add(new T.PlaneGeometry(hw * 2, .42), this.chk, this.sx(0, zl), .02, zl); li.rotation.x = -Math.PI / 2; li.castShadow = false;
    const za = -L - .85; add(new T.BoxGeometry(hw * 2 + .3, .46, .1), this.chk, this.sx(0, za), 1.5, za);
    for (const x of [-hw - .18, hw + .18]) { add(new T.CylinderGeometry(.06, .075, 1.75, 14), gold(), this.sx(x, za), .87, za); add(new T.SphereGeometry(.13, 18, 14), gold(), this.sx(x, za), 1.85, za); }
  }
  side() { this.med.forEach((c, i) => { const z = -(i + 1) * this.step + .1; c.position.set(this.sx(MX, z), .43, z); }); }
  set(d, first) {
    this.d = d; const sig = d.side.map(m => key(m.card)).join();
    if (this.sig !== sig) { this.sig = sig; this.med.forEach(m => m.removeFromParent()); this.med = d.side.map(m => { const c = makeCard(m.card, { thick: 2 }); c.scale.setScalar(.62); c.rotation.set(-.5, Math.PI, 0, 'YXZ'); c.f = m.flipped ? 1 : 0; this.s.add(c); return c; }); this.side(); }
    if (first) { this.h.forEach((o, i) => { o.zz = this.z(d.pos[i]); o.run = 0; }); this.med.forEach((m, i) => m.f = d.side[i].flipped ? 1 : 0); }
  }
  z(p) { return -p * this.step + Z0; }
  camera(aspect, dt, par) { this.px = damp(this.px, par[0], 4, dt); this.cam.position.copy(this.base); this.cam.position.x += this.px * .12; }
  tick(dt, t) {
    const d = this.d; if (!d) return; let busy = false; const yaw = Math.atan(this.k);
    this.h.forEach((o, i) => {
      const goal = this.z(d.pos[i]) - (d.winner === i || d.second === i ? .85 : 0), left = goal - o.zz, moving = Math.abs(left) > .02;
      const v = T.MathUtils.clamp(Math.abs(left) * 3.2, .35, 1.9) * dt; if (moving) { o.zz += Math.sign(left) * Math.min(v, Math.abs(left)); busy = true; }
      o.position.set(this.sx(LX(i), o.zz), 0, o.zz); o.rotation.y = yaw;
      const win = d.winner === i && !moving; o.run = damp(o.run, moving ? 1 : 0, moving ? 9 : 5, dt); o.ph += dt * (left > 0 ? -7 : 13) * (moving || o.run > .05 ? 1 : 0);
      o.pose(o.run, o.ph, t); if (win) { o.rig.rotation.x = .42 * Math.abs(Math.sin(t * 2.4)); o.rig.position.y = .12 * Math.abs(Math.sin(t * 2.4)); busy = true; }
    });
    this.med.forEach((m, i) => { const g = d.side[i].flipped ? 1 : 0; if (m.f !== g) { m.f = Math.min(1, m.f + dt / .6); busy = true; } const e = easeIO(m.f); m.rotation.y = Math.PI * (1 - e); m.position.y = .43 + Math.sin(m.f * Math.PI) * .4; m.rotation.x = -.5 * (e * 2 - 1); });
    this.busy = busy;
  }
}

/* ===== Purple : la bouteille-cagnotte se remplit, trois cartes ===== */
export class Purple extends Base {
  constructor() {
    super([3.55, 3.2], [0, 1.12, 0], [0, .3, 1]);
    this.s.add(makeGround(2.6, '#7B4DFF', .4)); this.b = makeBottle(0); this.b.position.set(0, 0, -.95); this.b.scale.setScalar(.92); this.s.add(this.b); this.l = 0; this.cards = [];
    this.slots = [0, 1, 2].map(i => { const o = roundShape(.92, 1.28, .1); o.holes.push(roundShape(.88, 1.24, .085)); const m = new T.Mesh(new T.ShapeGeometry(o), new T.MeshBasicMaterial({ color: '#CDBBFF', transparent: true, opacity: .55 })); this.pose(m, i); this.s.add(m); return m; });
    this.dust = makeDust(26, [4, 3, 2]); this.dust.position.y = 1.4; this.s.add(this.dust);
  }
  pose(o, i) { o.position.set((i - 1) * 1.08, .66, .55 - Math.abs(i - 1) * .12); o.rotation.set(-.2, -(i - 1) * -.16, 0); }
  set(d, first) {
    this.pot = d.pot; if (first) this.l = Math.min(1, d.pot / 12);
    /* série longue : la plus ancienne sort, les autres glissent d'un cran */
    while (this.cards.length && (this.cards.length > d.cards.length || this.cards.some((c, i) => c.k !== key(d.cards[i])))) this.cards.shift().removeFromParent();
    d.cards.forEach((c, i) => { if (this.cards[i]) return; const m = makeCard(c, { thick: 1.6 }); m.k = key(c); m.scale.setScalar(.9); m.ix = i; m.p = first ? 1 : -.3 * (i && !this.cards[i - 1].old ? 1 : 0); this.s.add(m); this.cards.push(m); }); this.cards.forEach(c => c.old = true);
  }
  tick(dt, t) {
    const g = Math.min(1, this.pot / 12); this.l = damp(this.l, g, 3, dt); this.b.setLevel(this.l * .9 + (this.pot > 0 ? .06 : 0)); this.b.rotation.y = Math.sin(t * .5) * .12;
    this.slots.forEach((s, i) => s.visible = !this.cards[i] || this.cards[i].p < .7);
    let busy = Math.abs(this.l - g) > .01;
    this.cards.forEach((c, i) => { c.p = Math.min(1, c.p + dt / .55); c.visible = c.p > 0; c.ix = damp(c.ix, i, 10, dt); const e = easeOut(Math.max(0, c.p)); this.pose(c, c.ix); c.position.y += (1 - e) * .5 + Math.sin(t * 1.4 + i) * .012; c.position.z += Math.sin(Math.max(0, c.p) * Math.PI) * .3; c.rotation.y += Math.PI * (1 - easeIO(Math.max(0, c.p))); if (c.p < 1) busy = true; });
    this.dust.drift(t); this.busy = busy;
  }
}

/* ===== Nature morte du poster : bouteille, gobelet, éventail ===== */
export class Props extends Base {
  constructor(kind) {
    super(kind === 'fan' ? [3.2, 1.75] : [4.2, 3.15], kind === 'fan' ? [0, .78, 0] : [0, 1.35, 0], [0, .24, 1]); this.kind = kind;
    this.g = new T.Group(); this.s.add(this.g, makeGround(kind === 'fan' ? 2 : 2.7, '#7B4DFF', .4)); this.fan = [];
    const n = kind === 'fan' ? 5 : 3; for (let i = 0; i < n; i++) { const c = makeCard([{ v: 1, s: 1 }, null, { v: 13, s: 0 }, null, { v: 12, s: 2 }][kind === 'fan' ? i : 1], { thick: 1.8 }); this.fan.push(c); this.g.add(c); }
    if (kind !== 'fan') { this.b = makeBottle(.8); this.b.position.set(.05, 0, -.3); this.c = makeCup(); this.c.position.set(1.22, 0, .25); this.c.scale.setScalar(.92); this.g.add(this.b, this.c); }
    this.dust = makeDust(30, [4.6, 3.4, 2.6]); this.dust.position.y = 1.5; this.s.add(this.dust); this.p = 0;
  }
  set(d, first) { if (first) this.p = 0; }
  tick(dt, t) {
    this.p = Math.min(1, this.p + dt / .9); const e = easeOut(this.p), n = this.fan.length, m = (n - 1) / 2;
    this.fan.forEach((c, i) => { const a = (i - m) * e; if (this.kind === 'fan') { c.position.set(a * .5, .82 - Math.abs(a) * .07 + Math.sin(t * 1.3 + i * .6) * .02, i * .06 - .1); c.rotation.set(-.08, Math.sin(t * .7) * .1, -a * .2); } else { c.position.set(-1.42 + a * .34, .56 - Math.abs(a) * .03, .55 + i * .07); c.rotation.set(-.3, .25, -a * .3 + .14); c.scale.setScalar(.8); } });
    this.g.rotation.y = Math.sin(t * .45) * .14 + this.px * .2; this.dust.drift(t); this.busy = this.p < 1;
  }
}
