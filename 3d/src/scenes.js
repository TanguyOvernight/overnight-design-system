/* Les scènes : chacune reçoit une description de l'état du jeu (set) et s'anime toute seule (tick). */
import * as T from 'three';
import { CARD, faceTex, makeCard, makeBottle, makeCup, makeGround, makeDust, BOTTLE_TOP, damp, rnd, easeOut, easeIO, gold, clay, roundShape, canvasTex, glowTex } from './kit.js';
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

/* ===== Palmier : pile de cartes sur le bouchon, balancier, effondrement ===== */
const AMP = 1.15, PW = .62;                 // course du balancier, échelle des cartes
export class Palm extends Base {
  constructor() {
    super([3.55, 3.1], [0, 2.4, 0], [0, .42, 1]);
    this.bleed = 0; this.fade = [0, 0, 26, 0]; this.radius = '28px';
    this.s.add(makeGround(3.4)); this.bottle = makeBottle(.72); this.s.add(this.bottle);
    this.stack = new T.Group(); this.stack.position.y = BOTTLE_TOP; this.s.add(this.stack);
    this.live = []; this.loose = []; this.n = -1; this.h = 0;
    this.sw = this.mk(0); this.s.add(this.sw);
    this.pad = new T.Group(); this.s.add(this.pad);
    this.padF = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: '#2FE0A0', transparent: true, opacity: .16, side: T.DoubleSide, depthWrite: false }));
    this.padL = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: '#2FE0A0', transparent: true, opacity: .8, side: T.DoubleSide, depthWrite: false }));
    this.pad.add(this.padF, this.padL); this.pad.rotation.x = -Math.PI / 2; this.lx = 0; this.wob = 0;
    this.dust = makeDust(26, [4, 4, 3]); this.dust.position.y = 2; this.s.add(this.dust);
  }
  mk(i) { const c = makeCard(null, { thick: 1.6 }); c.scale.setScalar(PW); c.rotation.set(-Math.PI / 2, 0, 0); c.seed = i; return c; }
  step() { return CARD.t * 1.6 * PW + .004; }
  place(c, i) { c.position.set((rnd(i) - .5) * .1, .015 + i * this.step(), (rnd(i + 9) - .5) * .1); c.rotation.set(-Math.PI / 2 + (rnd(i + 3) - .5) * .035, (rnd(i + 4) - .5) * .035, (rnd(i + 5) - .5) * 1.5); }
  setPad(tol) {
    if (this.tol === tol) return; this.tol = tol;
    const w = 2 * (tol * AMP) + PW, h = PW * 1.4 + .1, o = roundShape(w, h, .1), i = roundShape(w - .07, h - .07, .075);
    this.padF.geometry.dispose(); this.padL.geometry.dispose(); this.padF.geometry = new T.ShapeGeometry(o); const ring = o.clone(); ring.holes.push(i); this.padL.geometry = new T.ShapeGeometry(ring);
  }
  set(d, first) {
    const prev = this.ph; this.ph = d.phase; this.bx = d.bx; this.mine = d.mine; if (d.tol) this.setPad(d.tol);
    if (d.phase === 'balance' && prev !== 'balance') { this.live = this.live.filter(c => !this.loose.includes(c)); this.loose.forEach(o => o.c.removeFromParent()); this.loose = []; }
    const fell = d.phase === 'result' && d.ok === false && prev === 'balance' && !first;
    if (fell) { this.collapse(); this.n = 0; this.live = []; return; }
    if (d.stack !== this.n) {
      const add = !first && d.stack === this.n + 1 && prev === 'balance';
      while (this.live.length > d.stack) this.live.pop().removeFromParent();
      while (this.live.length < d.stack) {
        const i = this.live.length, c = this.mk(i); this.place(c, i); this.stack.add(c); this.live.push(c);
        if (add && i === d.stack - 1) { c.goal = { p: c.position.clone(), r: c.rotation.clone() }; c.position.x = this.lx * AMP; c.position.y += .42; c.rotation.z = 0; c.drop = 0; c.from = { p: c.position.clone(), r: c.rotation.clone() }; }
      }
      this.n = d.stack;
    }
  }
  collapse() {
    const all = [...this.live, this.sw2()], s = Math.sign(this.lx) || 1;
    all.forEach((c, i) => {
      const p = new T.Vector3(), q = new T.Quaternion(); c.getWorldPosition(p); c.getWorldQuaternion(q); this.s.attach(c); c.position.copy(p); c.quaternion.copy(q);
      const last = i === all.length - 1;
      this.loose.push({ c, v: new T.Vector3(last ? s * 1.1 : -s * (.4 + rnd(i) * 1.5) + (rnd(i + 7) - .5), last ? .3 : .7 + rnd(i + 1) * 1.6, (rnd(i + 2) - .35) * 2), w: new T.Vector3((rnd(i + 3) - .5) * 14, (rnd(i + 4) - .5) * 9, (rnd(i + 5) - .5) * 14), wait: last ? 0 : .28 + (all.length - i) * .012, y: .02 + i * .006, on: true });
    });
    this.wob = 1; this.fall = .28;
  }
  sw2() { const c = this.mk(0); c.position.copy(this.sw.position); c.rotation.copy(this.sw.rotation); this.s.add(c); return c; }
  tick(dt, t) {
    const top = BOTTLE_TOP + Math.max(0, this.n) * this.step(), bal = this.ph === 'balance';
    this.h = damp(this.h, Math.max(0, this.n) * this.step(), 4, dt); this.look.y = 2.35 + this.h * .75;
    if (bal) {
      const x = this.mine ? this.bx() : Math.sin(t * 2.1); this.lx = x; const inn = Math.abs(x) < this.tol;
      this.sw.position.set(x * AMP, top + .42 + Math.sin(t * 3) * .015, 0); this.sw.rotation.set(-Math.PI / 2, x * -.22, x * .16);
      const c = inn ? '#3DFFB4' : '#CDBBFF'; this.padL.material.color.set(c); this.padF.material.color.set(c); this.padF.material.opacity = inn ? .3 : .13; this.pad.position.set(0, top + .03, 0);
    }
    this.sw.visible = this.pad.visible = bal;
    for (const c of this.live) if (c.drop != null) {
      c.drop += dt / .42; const k = Math.min(1, c.drop), e = k * k, b = k < 1 ? 0 : Math.max(0, Math.sin((c.drop - 1) * 9) * .04 * Math.exp(-(c.drop - 1) * 4));
      c.position.lerpVectors(c.from.p, c.goal.p, e); c.position.x = T.MathUtils.lerp(c.from.p.x, c.goal.p.x, easeOut(k)); c.position.y += b; c.rotation.z = T.MathUtils.lerp(c.from.r.z, c.goal.r.z, e); c.rotation.x = T.MathUtils.lerp(c.from.r.x, c.goal.r.x, e);
      if (k >= 1 && !c.hit) { c.hit = 1; this.wob = Math.max(this.wob, .45); } if (c.drop > 2) c.drop = null;
    }
    this.wob *= Math.exp(-2.6 * dt); const w = Math.sin(t * 11) * this.wob * .035; this.bottle.rotation.z = w; this.stack.rotation.z = w; this.stack.position.x = -w * BOTTLE_TOP;
    for (const o of this.loose) {
      if (o.wait > 0) { o.wait -= dt; continue; } if (!o.on) continue; o.v.y -= 9 * dt; o.c.position.addScaledVector(o.v, dt);
      const q = new T.Quaternion().setFromEuler(new T.Euler(o.w.x * dt, o.w.y * dt, o.w.z * dt)); o.c.quaternion.premultiply(q);
      const r = Math.hypot(o.c.position.x, o.c.position.z); if (o.c.position.y < 1.6 && r < .75) { o.c.position.x *= .75 / Math.max(r, .05); o.c.position.z = Math.max(o.c.position.z * .75 / Math.max(r, .05), -.7); }
      if (o.c.position.y < o.y) { o.c.position.y = o.y; o.v.multiplyScalar(.35); o.v.y = Math.abs(o.v.y) * .4; o.w.multiplyScalar(.25); const e = new T.Euler().setFromQuaternion(o.c.quaternion, 'YXZ'); o.flat = new T.Quaternion().setFromEuler(new T.Euler(e.x > 0 ? Math.PI / 2 : -Math.PI / 2, e.y, e.z, 'YXZ')); if (Math.abs(o.v.y) < .25) { o.on = false; } }
      if (o.flat) o.c.quaternion.slerp(o.flat, 1 - Math.exp(-12 * dt));
    }
    for (const o of this.loose) if (!o.on && o.flat) o.c.quaternion.slerp(o.flat, 1 - Math.exp(-12 * dt));
    /* après une chute, on recule pour voir le désastre sur la table */
    this.zoom = damp(this.zoom || 0, this.loose.length && !bal ? 1 : 0, 3, dt); this.fit = [3.55 + this.zoom * .7, 3.1 + this.zoom * .75]; this.look.y -= this.zoom * .8;
    this.dust.drift(t); this.busy = bal || this.wob > .02 || this.loose.some(o => o.on) || this.live.some(c => c.drop != null);
  }
}

/* ===== PMU ===== */
const STEP = 1.16, LX = i => (i - 1.5) * .94 + .3;
export class Race extends Base {
  constructor() {
    super([8.0, 11.5], [.98, 0, -5.3], [0, 1.45, 1], 24); this.bleed = 0; this.fade = [0, 0, 30, 0]; this.radius = '24px';
    this.key.position.set(-5, 11, 3); const sc = this.key.shadow.camera; sc.left = -8; sc.right = 8; sc.top = 9; sc.bottom = -9; sc.far = 34; this.key.target.position.set(0, 0, -4);
    const L = 9 * STEP, tr = new T.Mesh(new T.PlaneGeometry(3.95, L + 2.7), new T.MeshStandardMaterial({ roughness: .95, map: canvasTex(512, 1024, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7A4FC4'); g.addColorStop(1, '#56309F'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 5200; i++) { c.fillStyle = rnd(i) > .5 ? 'rgba(255,255,255,.045)' : 'rgba(10,0,50,.09)'; c.fillRect(rnd(i + .3) * w, rnd(i + .7) * h, 3, 3); }
      c.fillStyle = 'rgba(255,255,255,.5)'; for (const k of [1, 2, 3]) for (let y = 0; y < h; y += 44) c.fillRect(w * k / 4 - 2, y, 4, 24);
    }) }));
    tr.rotation.x = -Math.PI / 2; tr.position.set(.3, .01, -L / 2 + .15); tr.receiveShadow = true; this.s.add(tr);
    const halo = makeGround(8, '#7B4DFF', .4); halo.position.z = -4; this.s.add(halo);
    const rail = clay('#F4EFFF'), post = new T.CylinderGeometry(.03, .03, .34, 8), bar = new T.CapsuleGeometry(.036, L + 2.5, 4, 8), np = Math.ceil((L + 2.4) / .98) + 1;
    for (const x of [-1.74, 2.34]) { const b = new T.Mesh(bar, rail); b.rotation.x = Math.PI / 2; b.position.set(x, .34, -L / 2 + .15); b.castShadow = true; this.s.add(b); const im = new T.InstancedMesh(post, rail, np); const m = new T.Matrix4(); for (let i = 0; i < np; i++) im.setMatrixAt(i, m.makeTranslation(x, .17, 1.2 - i * .98)); this.s.add(im); }
    /* arrivée */
    const chk = canvasTex(512, 64, (c, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#FFCB3D' : '#24105E'; c.fillRect(i * 32, j * 32, 32, 32); } }), cm = new T.MeshStandardMaterial({ map: chk, roughness: .6 });
    const line = new T.Mesh(new T.PlaneGeometry(3.95, .42), cm); line.rotation.x = -Math.PI / 2; line.position.set(.3, .02, -L + -.75); line.receiveShadow = true; this.s.add(line);
    const ban = new T.Mesh(new T.BoxGeometry(4.3, .46, .1), cm); ban.position.set(.3, 1.5, -L - .85); ban.castShadow = true; this.s.add(ban);
    for (const x of [-1.86, 2.46]) { const p = new T.Mesh(new T.CylinderGeometry(.06, .075, 1.75, 14), gold()); p.position.set(x, .87, -L - .85); p.castShadow = true; const o = new T.Mesh(new T.SphereGeometry(.13, 18, 14), gold()); o.position.set(x, 1.85, -L - .85); this.s.add(p, o); }
    this.h = [0, 1, 2, 3].map(i => { const o = makeHorse(i); o.position.set(LX(i), 0, 0); o.scale.setScalar(.86); o.ph = i * 1.7; o.run = 0; this.s.add(o); return o; });
    this.med = []; this.sway = .04;
    /* carte tirée : accrochée à la caméra, dans le coin en haut à droite */
    this.s.add(this.cam); this.dc = makeCard(null, { thick: 1.6 }); this.dc.visible = false; this.cam.add(this.dc); this.dk = ''; this.dp = 1;
  }
  set(d, first) {
    this.d = d; if (this.sig !== d.side.map(m => key(m.card)).join()) { this.sig = d.side.map(m => key(m.card)).join(); this.med.forEach(m => m.removeFromParent()); this.med = d.side.map((m, i) => { const c = makeCard(m.card, { thick: 2 }); c.scale.setScalar(.62); c.position.set(-2.28, .43, -(i + 1) * STEP + .1); c.rotation.set(-.5, Math.PI, 0, 'YXZ'); c.f = m.flipped ? 1 : 0; this.s.add(c); return c; }); }
    if (first) { this.h.forEach((o, i) => { o.position.z = this.z(d.pos[i]); o.run = 0; }); this.med.forEach((m, i) => m.f = d.side[i].flipped ? 1 : 0); }
    const k = d.last ? key(d.last) + '|' + d.n : ''; if (k !== this.dk) { this.dk = k; this.dc.visible = !!d.last; if (d.last) this.dc.children[0].material = new T.MeshBasicMaterial({ map: faceTex(d.last.v, d.last.s), toneMapped: false }); this.dp = first ? 1 : 0; }
  }
  z(p) { return -p * STEP + .35; }
  tick(dt, t) {
    const d = this.d; if (!d) return; let busy = false;
    this.h.forEach((o, i) => {
      const goal = this.z(d.pos[i]) - (d.winner === i ? .85 : 0), left = goal - o.position.z, moving = Math.abs(left) > .02;
      const v = T.MathUtils.clamp(Math.abs(left) * 3.2, .35, 1.9) * dt; if (moving) { o.position.z += Math.sign(left) * Math.min(v, Math.abs(left)); busy = true; }
      const win = d.winner === i && !moving; o.run = damp(o.run, moving ? 1 : 0, moving ? 9 : 5, dt); o.ph += dt * (left > 0 ? -7 : 13) * (moving || o.run > .05 ? 1 : 0);
      o.pose(o.run, o.ph, t); if (win) { o.rig.rotation.x = .42 * Math.abs(Math.sin(t * 2.4)); o.rig.position.y = .12 * Math.abs(Math.sin(t * 2.4)); busy = true; }
    });
    this.med.forEach((m, i) => { const g = d.side[i].flipped ? 1 : 0; if (m.f !== g) { m.f = Math.min(1, m.f + dt / .6); busy = true; } const e = easeIO(m.f); m.rotation.y = Math.PI * (1 - e); m.position.y = .43 + Math.sin(m.f * Math.PI) * .4; m.rotation.x = -.5 * (e * 2 - 1); });
    /* taille constante à l'écran : 26 % de la largeur */
    this.dp = Math.min(1, this.dp + dt / .5); const D = 6, H = 2 * D * Math.tan(T.MathUtils.degToRad(this.cam.fov / 2)), W = H * this.cam.aspect, w = W * .25, e = easeIO(this.dp);
    this.dc.scale.setScalar(w * (1 + Math.sin(this.dp * Math.PI) * .12)); this.dc.position.set(W / 2 - w * .5 - W * .045, H / 2 - w * .7 - W * .05, -D); this.dc.rotation.set(0, Math.PI * (1 - e) - .12 + Math.sin(t * .9) * .05, -.03);
    this.busy = busy || this.dp < 1;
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
