/* Kinito (gobelet et dés) et Paranoïa (la pièce). */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { makeCup, makeGround, easeIO, easeOut, clay, canvasTex, moon, memo } from './kit.js';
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
    const c = makeCup('#5B34D6'); c.children[1].visible = false; const al = c.children[2].material.alphaMap; al.center.set(.5, .5); al.rotation = Math.PI; Object.assign(c.children[2].material, { metalness: .1, emissiveIntensity: .9 }); c.children[2].material.emissive.set('#C97A10');
    c.rotation.z = Math.PI; c.position.y = 1.385; const k = this.cup = new T.Group(); k.add(c); k.scale.set(1.3, 1, 1.3); this.s.add(k);
    this.d = [makeDie(), makeDie()]; this.d.forEach(x => this.s.add(x)); this.o = 1; this.z = 9;
  }
  pose(d) { d.forEach((v, i) => { const x = this.d[i]; x.quaternion.setFromAxisAngle(UP, i ? .3 : -.24).multiply(new T.Quaternion().setFromUnitVectors(N[v], UP)); }); }
  set(d, first) {
    if (first || this.n === undefined) { this.o = d.open ? 1 : 0; this.z = 9; if (d.d) this.pose(d.d); this.nx = null; }
    else if (d.n !== this.n) { this.z = -1; this.nx = d.d; }      // nouveau lancer : on recouvre, on secoue
    else if (d.d) { if (this.z >= 1.1) this.pose(d.d); else this.nx = d.d; }
    this.n = d.n; this.open = d.open;
  }
  tick(dt) {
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
  if (f) moon(c, 118, 132, 66, '#B4660A'); else { c.fillStyle = '#B4660A'; c.beginPath(); c.moveTo(128, 52); c.quadraticCurveTo(138, 118, 204, 128); c.quadraticCurveTo(138, 138, 128, 204); c.quadraticCurveTo(118, 138, 52, 128); c.quadraticCurveTo(118, 118, 128, 52); c.fill(); }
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
