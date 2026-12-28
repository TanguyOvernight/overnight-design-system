/* Quatre chevaux, quatre caractères. Corps sculpté par champ de distance, pattes articulées.
   ♠ L'Ombre (chevalier) · ♥ Cupidon (ailes) · ♦ Le Flambeur (couronne, arlequin) · ♣ Le Veinard (pommelé, chapeau vert).
   Regarde vers -Z. */
import * as T from 'three';
import { sculpt, cap, blend, clay, gold, memo, canvasTex, suitPath, rnd } from './kit.js';

const LOOK = [
  { coat: '#2D2756', hair: '#7C5CFF', silk: '#4B3BA8', sock: '#1A1538', eye: '#B79CFF' },
  { coat: '#F08CA6', hair: '#D8233F', silk: '#FFFFFF', sock: '#FFF1F3', eye: '#3A1020' },
  { coat: '#EDB65A', hair: '#FFF6E2', silk: '#F2682E', sock: '#FFF6E2', eye: '#2A1408' },
  { coat: '#D9D5EE', hair: '#1E9E68', silk: '#168A5A', sock: '#6F6A92', eye: '#1A1433' }
];
const geos = () => memo('horse', () => {
  const S = .036, bodyF = blend([cap([0, .8, .27], [0, .82, -.25], .24, .225), cap([0, .88, -.3], [0, 1.3, -.56], .19, .115)], .16);
  const head = blend([bodyF, cap([0, 1.36, -.57], [0, 1.2, -.88], .128, .083), cap([.07, 1.44, -.52], [.085, 1.58, -.5], .036, .012), cap([-.07, 1.44, -.52], [-.085, 1.58, -.5], .036, .012), cap([.12, .72, .3], [.13, .56, .3], .13, .09), cap([-.12, .72, .3], [-.13, .56, .3], .13, .09), cap([.12, .72, -.24], [.13, .58, -.25], .11, .08), cap([-.12, .72, -.24], [-.13, .58, -.25], .11, .08)], .07);
  const hair = blend([cap([0, 1.5, -.55], [0, 1.44, -.68], .055, .04), cap([0, 1.48, -.5], [0, 1.24, -.35], .062, .07), cap([0, 1.24, -.35], [0, 1.03, -.2], .07, .045)], .05);
  const tail = blend([cap([0, 0, 0], [0, -.05, .16], .06, .085), cap([0, -.05, .16], [0, -.46, .24], .09, .03)], .06);
  const rug = (x, y, z) => Math.max(bodyF(x, y, z) - .028, -(bodyF(x, y, z) + .012), Math.abs(z - .02) - .2, .66 - y);
  const torso = blend([cap([0, 1.08, .06], [0, 1.36, -.1], .13, .135), cap([.13, 1.36, -.12], [.13, 1.16, -.32], .06, .045), cap([-.13, 1.36, -.12], [-.13, 1.16, -.32], .06, .045)], .05);
  const legs = blend([cap([.12, 1.07, .04], [.25, .9, -.1], .075, .06), cap([-.12, 1.07, .04], [-.25, .9, -.1], .075, .06), cap([.25, .9, -.1], [.26, .68, .04], .058, .05), cap([-.25, .9, -.1], [-.26, .68, .04], .058, .05)], .04);
  const mask = (x, y, z) => { const d = cap([0, 1.37, -.6], [0, 1.2, -.9], .13, .085)(x, y, z); return Math.max(d - .022, -(d + .01), -(y + z * .87 - .8) + .06, Math.abs(x) - .085); };
  const lathe = p => new T.LatheGeometry(p.map(q => new T.Vector2(q[0], q[1])), 14);
  return {
    body: sculpt(head, [-.36, .4, -1.06], [.36, 1.68, .6], S), hair: sculpt(hair, [-.14, .92, -.8], [.14, 1.62, -.08], .026), tail: sculpt(tail, [-.13, -.54, -.12], [.13, .12, .36], .03),
    rug: sculpt(rug, [-.34, .6, -.26], [.34, 1.14, .3], .024), torso: sculpt(torso, [-.25, .9, -.44], [.25, 1.55, .26], .028), legs: sculpt(legs, [-.36, .58, -.24], [.36, 1.2, .16], .028), mask: sculpt(mask, [-.18, 1.05, -1.06], [.18, 1.58, -.44], .02),
    up: lathe([[.001, .06], [.07, .04], [.088, 0], [.068, -.16], [.05, -.27], [.03, -.31], [.001, -.32]]), low: lathe([[.001, .04], [.045, .02], [.05, -.02], [.038, -.12], [.045, -.2], [.001, -.21]]), hoof: lathe([[.001, -.17], [.048, -.175], [.066, -.285], [.001, -.285]])
  };
});
/* Robe peinte sommet par sommet : f(x,y,z) renvoie une couleur */
function paint(geo, f) { const g = geo.clone(), p = g.attributes.position, c = new Float32Array(p.count * 3), k = new T.Color(); for (let i = 0; i < p.count; i++) { k.set(f(p.getX(i), p.getY(i), p.getZ(i))); c.set([k.r, k.g, k.b], i * 3); } g.setAttribute('color', new T.BufferAttribute(c, 3)); return g; }
const heartShape = r => { const s = new T.Shape(); s.moveTo(0, -r); s.bezierCurveTo(-r * .4, -r * .6, -r, -r * .15, -r, r * .35); s.bezierCurveTo(-r, r, -r * .2, r * 1.05, 0, r * .45); s.bezierCurveTo(r * .2, r * 1.05, r, r, r, r * .35); s.bezierCurveTo(r, -r * .15, r * .4, -r * .6, 0, -r); return s; };
const silver = () => memo('silver', () => new T.MeshPhysicalMaterial({ color: '#C9C6E6', metalness: .9, roughness: .26, clearcoat: .4 }));

export function makeHorse(s) {
  const G = geos(), L = LOOK[s], g = new T.Group(), rig = new T.Group(); g.add(rig);
  const coat = clay(L.coat), hair = clay(L.hair), silk = clay(L.silk, { roughness: .4 }), sock = clay(L.sock), white = clay('#F7F3FF'), dark = clay('#1A1433');
  const M = (geo, m, p = rig, x, y, z) => { const o = new T.Mesh(geo, m); o.castShadow = true; if (x != null) o.position.set(x, y, z); p.add(o); return o; };
  const vc = clay('#fff', { vertexColors: true });
  if (s === 3) M(paint(G.body, (x, y, z) => { for (let i = 0; i < 26; i++) { const a = [(rnd(i) - .5) * .62, .62 + rnd(i + 40) * .5, -.38 + rnd(i + 80) * .95]; if (Math.hypot(x - a[0], y - a[1], z - a[2]) < .05 + rnd(i + 9) * .035) return '#9C95C4'; } return y > 1.12 && z < -.8 ? '#A7A0CC' : L.coat; }), vc);
  else if (s === 1 || s === 2) M(paint(G.body, (x, y, z) => Math.abs(x) < .045 && z < -.6 && y > 1.12 ? '#FFFFFF' : L.coat), vc);
  else M(G.body, coat);
  M(G.hair, hair);
  /* tapis de selle */
  if (s === 2) M(paint(G.rug, (x, y, z) => { const u = Math.atan2(x, y - .8) * 2.6, v = z * 9; return (Math.floor(u + v) + Math.floor(u - v)) & 1 ? '#FFE9C9' : '#F2682E'; }), vc);
  else if (s === 1) M(G.rug, clay('#E23A55')); else M(G.rug, silk);
  const tail = M(G.tail, hair, rig, 0, .93, .47);
  for (const x of [-1, 1]) M(new T.SphereGeometry(.027, 12, 10), s ? clay(L.eye) : new T.MeshStandardMaterial({ color: L.eye, emissive: L.eye, emissiveIntensity: 1.6 }), rig, x * .108, 1.36, -.67);

  /* jockey */
  const jock = new T.Group(); rig.add(jock);
  M(G.torso, s === 0 ? silver() : silk, jock); M(G.legs, s === 0 ? dark : s === 1 ? clay('#FBE3E8') : s === 2 ? white : clay('#24303A'), jock);
  if (s !== 0) M(new T.SphereGeometry(.112, 18, 14), clay('#F3C7A6'), jock, 0, 1.56, -.17);
  const wings = [];
  if (s === 0) {                                  // chevalier : heaume, plumet, lance, chanfrein
    M(G.mask, silver());
    M(new T.ConeGeometry(.028, .2, 12), silver(), rig, 0, 1.52, -.74).rotation.x = -.75;
    M(new T.SphereGeometry(.14, 22, 16), silver(), jock, 0, 1.57, -.16); const v = M(new T.BoxGeometry(.2, .026, .06), dark, jock, 0, 1.58, -.28); v.rotation.x = .05;
    const pl = M(G.tail, hair, jock, 0, 1.72, -.12); pl.scale.setScalar(.5); pl.rotation.x = .5;
    const la = new T.Group(); la.position.set(.24, 1.17, -.3); la.rotation.x = -1.12; jock.add(la); M(new T.CylinderGeometry(.02, .03, 1.5, 12), clay('#5E4BD0'), la, 0, .35, 0);
    M(new T.ConeGeometry(.055, .2, 14), silver(), la, 0, 1.18, 0); M(new T.CylinderGeometry(.075, .03, .08, 14), gold(), la, 0, -.06, 0);
  } else if (s === 1) {                           // Cupidon : ailes, auréole
    const f = blend([cap([0, 0, 0], [.3, .24, .1], .05, .055), cap([.28, .22, .1], [.52, .12, .22], .06, .03), cap([.2, .16, .08], [.42, -.02, .2], .055, .028), cap([.1, .08, .05], [.28, -.1, .15], .05, .026)], .03), geo = memo('wing', () => sculpt((x, y, z) => f(x, y, z * 1.9 - .06), [-.08, -.18, -.1], [.6, .34, .24], .022));
    for (const x of [1, -1]) { const w = new T.Group(); w.position.set(x * .1, 1.32, .06); const m = M(geo, white, w); m.scale.x = x; if (x < 0) m.material = clay('#F7F3FF', { side: T.DoubleSide }); jock.add(w); wings.push([w, x]); }
    M(new T.SphereGeometry(.13, 20, 12, 0, 7, 0, 1.6), clay('#FFD98A'), jock, 0, 1.585, -.15);
    M(new T.TorusGeometry(.115, .016, 10, 30), gold(), jock, 0, 1.79, -.14).rotation.x = 1.45;
    for (const x of [1, -1]) { const h = M(new T.ExtrudeGeometry(heartShape(.085), { depth: .012, bevelSize: .008, bevelThickness: .008 }), clay('#D8233F'), rig, x * .235, .86, .34); h.rotation.y = x * 1.35; }
  } else if (s === 2) {                           // flambeur : couronne, lunettes, diamant
    const cr = new T.Group(); cr.position.set(0, 1.63, -.16); jock.add(cr); M(new T.CylinderGeometry(.125, .11, .07, 24, 1, true), Object.assign(gold().clone(), { side: T.DoubleSide }), cr);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; M(new T.ConeGeometry(.034, .1, 8), gold(), cr, Math.sin(a) * .115, .07, Math.cos(a) * .115); M(new T.SphereGeometry(.016, 8, 8), clay('#E8402F'), cr, Math.sin(a) * .117, .125, Math.cos(a) * .117); }
    M(new T.BoxGeometry(.2, .045, .05), dark, jock, 0, 1.575, -.265);
    const gem = M(new T.OctahedronGeometry(.062), new T.MeshPhysicalMaterial({ color: '#FF5A3C', emissive: '#C02A10', emissiveIntensity: .5, roughness: .05, clearcoat: 1 }), rig, 0, 1.44, -.76); gem.scale.y = 1.35;
  } else {                                        // veinard : haut-de-forme, barbe rousse, fer à cheval
    const hat = new T.Group(); hat.position.set(0, 1.64, -.15); hat.rotation.x = .1; jock.add(hat); M(new T.CylinderGeometry(.19, .19, .022, 28), silk, hat); M(new T.CylinderGeometry(.125, .115, .2, 24), silk, hat, 0, .1, 0); M(new T.CylinderGeometry(.12, .119, .045, 24), dark, hat, 0, .04, 0); M(new T.BoxGeometry(.07, .055, .02), gold(), hat, 0, .04, -.118);
    const b = M(new T.SphereGeometry(.1, 16, 12, 0, 7, 1.5, 1.7), clay('#E3742B'), jock, 0, 1.55, -.195); b.scale.set(1.05, 1.2, 1);
    const fe = M(new T.TorusGeometry(.075, .02, 10, 24, 4.6), gold(), rig, 0, .95, -.545); fe.rotation.set(-.5, 0, 2.4);
  }
  /* dossard : lisible depuis la caméra de course */
  const badge = new T.Mesh(new T.CircleGeometry(.125, 28), new T.MeshStandardMaterial({ roughness: .6, map: memo('bdg' + s, () => canvasTex(128, 128, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 128); c.fillStyle = s === 1 || s === 2 ? '#DB3327' : '#1A1830'; suitPath(c, s, 64, 64, 42); })) }));
  badge.position.set(0, 1.27, .125); badge.rotation.x = -.5; jock.add(badge);

  const legs = [[.13, .31], [-.13, .31], [.13, -.26], [-.13, -.26]].map(([x, z], i) => { const h = new T.Group(); h.position.set(x, .58, z); rig.add(h); M(G.up, coat, h); const k = new T.Group(); k.position.y = -.29; h.add(k); M(G.low, sock, k); M(G.hoof, s === 2 ? gold() : dark, k); return { h, k, front: i > 1, ph: [0, .9, 3.3, 4][i] }; });
  /* run : 0 = au repos, 1 = plein galop ; ph = phase de foulée */
  g.pose = (run, ph, t) => {
    for (const l of legs) { l.h.rotation.x = Math.sin(ph + l.ph) * .85 * run; l.k.rotation.x = Math.max(0, Math.cos(ph + l.ph)) * (l.front ? 1.15 : .92) * run; }
    rig.position.y = Math.abs(Math.sin(ph)) * .1 * run + Math.sin(t * 1.7 + s) * .006;
    rig.rotation.x = Math.sin(ph + .6) * .075 * run; tail.rotation.x = -.35 * run + Math.sin(ph + 1) * .2 * run + Math.sin(t * 1.3 + s * 2) * .1; tail.rotation.z = Math.sin(t * 1.9 + s) * .16;
    jock.position.y = Math.sin(ph + 2) * .035 * run + .02 * run; jock.rotation.x = -.05 * run;
    for (const [w, x] of wings) { const f = Math.sin(run > .1 ? ph * 1.5 : t * 2.2) * (.18 + run * .4); w.rotation.z = x * (.15 + f); w.rotation.y = -x * .35; }
  };
  g.pose(0, 0, 0); g.rig = rig; return g;
}
