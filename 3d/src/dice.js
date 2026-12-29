/* Kinito (gobelet et dés) et Paranoïa (la pièce). */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { makeCup, makeGround, easeIO, easeOut, clay, canvasTex, lune, memo } from './kit.js';
import { Base } from './scenes.js';

const UP = new T.Vector3(0, 1, 0), D = .5;
const N = [null, [0, 1, 0], [0, 0, 1], [1, 0, 0], [-1, 0, 0], [0, 0, -1], [0, -1, 0]].map(a => a && new T.Vector3(...a));
const P = [null, [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, 1], [-1, 1], [1, -1]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]]];
function makeDie() {
  const g = new T.Group(), b = new T.Mesh(new RoundedBoxGeometry(D, D, D, 5, .085), clay('#FFFFFF', { roughness: .35, clearcoat: .6 })); b.castShadow = b.receiveShadow = true; g.add(b);
  const dot = new T.CircleGeometry(.05, 20), gros = new T.CircleGeometry(.075, 24), m = new T.MeshStandardMaterial({ color: '#3B1F9E', roughness: .5 });
  for (let v = 1; v < 7; v++) { const f = new T.Group(); for (const [x, y] of P[v]) { const p = new T.Mesh(v === 1 ? gros : dot, m); p.position.set(x * .125, y * .125, D / 2 + .002); f.add(p); } f.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), N[v]); g.add(f); }
  return g;
}
/* Le gobelet glisse en rond sur la table, claque, puis découvre les dés (seulement pour qui a le droit de les voir). */
export class Dice extends Base {
  constructor() {
    super([2.7, 2.75], [0, .55, -.42], [0, .95, 1]); this.s.add(makeGround(2.6, '#7B4DFF', .45));
    const c = this.c = makeCup('#5B34D6'); c.children[1].visible = false; const al = c.children[2].material.alphaMap; al.center.set(.5, .5); al.rotation = Math.PI; this.al = al; Object.assign(c.children[2].material, { metalness: .1, emissiveIntensity: .9 }); c.children[2].material.emissive.set('#C97A10');
    c.rotation.z = Math.PI; c.position.y = 1.385; const k = this.cup = new T.Group(); k.add(c); k.scale.set(1.3, 1, 1.3); this.s.add(k);
    this.d = [makeDie(), makeDie()]; this.d.forEach(x => this.s.add(x)); this.o = 1; this.z = 9;
  }
  pose(d) { d.forEach((v, i) => { const x = this.d[i]; x.quaternion.setFromAxisAngle(UP, i ? .3 : -.24).multiply(new T.Quaternion().setFromUnitVectors(N[v], UP)); }); }
  /* ----- Vraie physique : on secoue le gobelet, les dés s'entrechoquent dedans (physique.js) ----- */
  sens(droit) { this.c.rotation.z = droit ? 0 : Math.PI; this.c.position.y = droit ? 0 : 1.385; }
  finM() { if (this.m) this.m.w.free(); this.m = null; this.d.forEach(x => x.scale.setScalar(1)); this.sens(false); this.al.rotation = Math.PI; }
  glisse(dx, dy, ht) { const u = this.frame(this.cam.aspect) * 2 * Math.tan(T.MathUtils.degToRad(this.cam.fov / 2)) / ht; return [dx * u, -dy * u]; }
  main(x, y) { const m = this.m; if (m && m.z == null) { m.but.x = T.MathUtils.clamp(x, -1, 1); m.but.y = T.MathUtils.clamp(y, .42, 1.5); } }
  ou() { return this.m && this.m.z == null ? [this.m.but.x, this.m.but.y] : null; }
  lance() { if (this.m && this.m.z == null) { this.auto = 0; this.m.z = 0; } }
  seul() { if (this.m && this.m.z == null && !this.auto) this.auto = 1; }        // un simple toucher : le gobelet se secoue tout seul
  /* Les dés cachés des autres joueurs montrent la vraie face, sans changer de place */
  poseM() { this.m.d.forEach((r, i) => { const p = r.translation(), q = r.rotation(), x = this.d[i]; x.position.set(p.x, p.y, p.z); x.quaternion.set(q.x, q.y, q.z, q.w); if (this.vrai && this.m.res && this.vrai[i] !== this.m.res[i]) x.quaternion.multiply(new T.Quaternion().setFromUnitVectors(N[this.vrai[i]], N[this.m.res[i]])); }); }
  tickM(dt) {
    const m = this.m, P = window.PHY;
    if (this.auto > 0) { this.auto -= dt; const s = this.auto * 21; this.main(Math.sin(s) * .7, .85 + Math.cos(s * 1.3) * .3); if (this.auto <= 0) this.lance(); }
    if (!m.res) { this.acc += dt; while (this.acc >= P.DT && !m.res) { this.acc -= P.DT; P.pasGobelet(m); } if (m.choc) { m.choc = 0; if (this.moi && this.choc) this.choc(); } if (m.res && this.moi && this.fin) { const f = this.fin; this.fin = null; setTimeout(() => f(m.res), 0); } }
    this.poseM(); this.d.forEach(x => x.visible = true);
    if (m.z !== 1) { this.sens(true); this.cup.position.set(m.p.x, m.p.y, 0); this.cup.rotation.set(0, 0, m.a); this.al.rotation = Math.abs(m.a) > 1.57 ? Math.PI : 0; }
    else {
      this.sens(false); this.al.rotation = Math.PI; this.o = T.MathUtils.clamp(this.o + (m.res && this.open ? dt : -dt) / .5, 0, 1); const e = easeIO(this.o);
      this.cup.position.set(0, Math.sin(this.o * Math.PI) * .4, -e * 1.3); this.cup.rotation.set(-Math.sin(this.o * Math.PI) * .5, 0, 0);
    }
    this.busy = !m.res || (this.o > 0 && this.o < 1);
  }
  set(d, first) {
    this.moi = d.moi; this.choc = d.choc;
    if (d.sec) {
      this.open = false; if (this.n === undefined) this.n = -1; this.vrai = null;
      if (window.PHY && PHY.pret) { if (!this.m || this.mn !== d.n) { this.finM(); this.m = PHY.gobelet(); this.mn = d.n; this.n = d.n; this.acc = this.o = this.auto = 0; this.fin = d.fin; this.d.forEach(x => x.scale.setScalar(PHY.DE / D)); } }
      else { this.finM(); this.o = 0; }
      return;
    }
    if (this.m) { if (this.mn === d.n) { this.lance(); this.open = d.open; if (d.d) this.vrai = d.d; return; } this.finM(); }
    if (first || this.n === undefined) { this.o = d.open ? 1 : 0; this.z = 9; if (d.d) this.pose(d.d); this.nx = null; }
    else if (d.n !== this.n) { this.z = -1; this.nx = d.d; }      // nouveau lancer : on recouvre, on secoue
    else if (d.d) { if (this.z >= 1.1) this.pose(d.d); else this.nx = d.d; }
    this.n = d.n; this.open = d.open;
  }
  tick(dt) {
    const s = this.s_ = T.MathUtils.lerp(this.s_ || 0, this.m && this.m.z == null ? 1 : 0, 1 - Math.exp(-7 * dt)), l = T.MathUtils.lerp; this.fit = [l(2.7, 3.3, s), l(2.75, 3.3, s)]; this.look.set(0, l(.55, 1.15, s), l(-.42, 0, s)); this.dir.set(0, l(.95, 1.35, s), 1).normalize();
    if (this.m) return this.tickM(dt);
    if (this.z < 0) { this.o = Math.max(0, this.o - dt / .22); if (!this.o) this.z = 0; }
    else if (this.z < 1.1) { this.z += dt; if (this.z >= 1.1 && this.nx) { this.pose(this.nx); this.nx = null; } }
    else this.o = T.MathUtils.clamp(this.o + (this.open ? dt : -dt) / .5, 0, 1);
    const z = this.z, sh = z >= 0 && z < .8 ? Math.sin(Math.PI * z / .8) : 0, hop = z >= .8 && z < 1.1 ? Math.sin((z - .8) / .3 * Math.PI) * .22 : 0, e = easeIO(this.o);
    this.cup.position.set(Math.cos(z * 24) * .2 * sh, hop + Math.sin(this.o * Math.PI) * .75, Math.sin(z * 24) * .13 * sh - e * 1.15);
    this.cup.rotation.set(-Math.sin(this.o * Math.PI) * .5, 0, Math.cos(z * 24) * .07 * sh);
    this.d.forEach((x, i) => { x.visible = this.o > .02; const w = .31 + e * .1; x.position.set((i ? 1 : -1) * w, D / 2, i ? .1 : .02 + e * .1); });
    this.busy = z < 1.1 || (this.o > 0 && this.o < 1);
  }
}

/* ===== La pièce : lune = secret, étoile = révélé ===== */
const relief = f => memo('piece' + f, () => canvasTex(256, 256, c => {
  c.fillStyle = '#FFC23D'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#D98A12'; c.lineWidth = 8; c.beginPath(); c.arc(128, 128, 108, 0, 7); c.stroke();
  if (f) lune(c, 128, 128, 62, '#B4660A'); else { c.fillStyle = '#B4660A'; c.beginPath(); c.moveTo(128, 52); c.quadraticCurveTo(138, 118, 204, 128); c.quadraticCurveTo(138, 138, 128, 204); c.quadraticCurveTo(118, 138, 52, 128); c.quadraticCurveTo(118, 118, 128, 52); c.fill(); }
}));
export class Coin extends Base {
  constructor() {
    super([2.5, 2.5], [0, 0, 0], [0, .12, 1]); const g = this.c = new T.Group(), R = .82, e = new T.Mesh(new T.CylinderGeometry(R, R, .2, 64), clay('#F2A21E', { emissive: '#8A4B00', emissiveIntensity: .5 })); e.rotation.x = Math.PI / 2; e.castShadow = true; g.add(e);
    [0, 1].forEach(f => { const m = new T.Mesh(new T.CircleGeometry(R - .04, 64), new T.MeshPhysicalMaterial({ map: relief(f), emissive: '#fff', emissiveMap: relief(f), emissiveIntensity: .32, roughness: .4, clearcoat: .5 })); m.position.z = f ? -.102 : .102; if (f) m.rotation.y = Math.PI; g.add(m); });
    this.s.add(g); this.p = 1; this.r = 0;
  }
  set(d, first) { const k = d.n + '-' + d.f; if (k !== this.k) { this.k = k; this.f = d.f; if (d.f == null) { this.p = 1; this.r = 0; } else { this.p = first ? 1 : 0; this.r = d.f ? Math.PI : 0; } } }
  tick(dt, t) {
    this.p = Math.min(1, this.p + dt / 1.25); const e = easeOut(this.p), vol = Math.sin(this.p * Math.PI);
    this.c.position.y = vol * .3; this.c.scale.setScalar(1 + vol * .12); this.c.rotation.set((1 - e) * Math.PI * 10, this.r - .42 * e + this.px * .25 + Math.sin(t * .9) * .1 * e, 0); this.busy = this.p < 1;
  }
}
