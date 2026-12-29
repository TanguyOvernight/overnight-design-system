/* Boîte à outils : matériaux, textures dessinées, cartes, bouteille, gobelet, sol. */
import * as T from 'three';

export const VN = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'D', 'R'];
export const damp = (a, b, l, dt) => T.MathUtils.damp(a, b, l, dt);
export const rnd = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const easeOut = k => 1 - Math.pow(1 - k, 3);
export const easeIO = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

/* ---------- textures ---------- */
export function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
/* Enseignes tracées en vectoriel : le glyphe ♥ devient un emoji sur certains téléphones. */
export function suitPath(c, s, x, y, r) {
  c.save(); c.translate(x, y); c.scale(r, r); c.beginPath();
  const heart = () => { c.moveTo(0, .95); c.bezierCurveTo(-.35, .55, -1, .2, -1, -.35); c.bezierCurveTo(-1, -.95, -.25, -1.05, 0, -.45); c.bezierCurveTo(.25, -1.05, 1, -.95, 1, -.35); c.bezierCurveTo(1, .2, .35, .55, 0, .95); };
  const stem = () => { c.moveTo(-.07, .3); c.quadraticCurveTo(-.05, .8, -.36, 1); c.lineTo(.36, 1); c.quadraticCurveTo(.05, .8, .07, .3); };
  if (s === 1) heart();
  else if (s === 2) { c.moveTo(0, -1); c.quadraticCurveTo(.3, -.45, .74, 0); c.quadraticCurveTo(.3, .45, 0, 1); c.quadraticCurveTo(-.3, .45, -.74, 0); c.quadraticCurveTo(-.3, -.45, 0, -1); }
  else if (s === 0) { c.save(); c.scale(.95, -.86); c.translate(0, .16); heart(); c.restore(); stem(); }
  else { for (const [a, b] of [[0, -.5], [-.5, .2], [.5, .2]]) { c.moveTo(a + .46, b); c.arc(a, b, .46, 0, 7); } c.rect(-.2, -.25, .4, .5); stem(); }
  c.fill(); c.restore();
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }
const star = (c, x, y, r) => { c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill(); };
export function moon(c, x, y, r, col) {
  const o = document.createElement('canvas'); o.width = o.height = Math.ceil(r * 2.2); const d = o.getContext('2d'), m = o.width / 2;
  d.fillStyle = col; d.beginPath(); d.arc(m, m, r, 0, 7); d.fill();
  d.globalCompositeOperation = 'destination-out'; d.beginPath(); d.arc(m + r * .43, m - r * .33, r * .83, 0, 7); d.fill();
  c.drawImage(o, x - m, y - m);
}
/* Lune centrée à l'œil : à mi-chemin entre son contour et son centre de gravité (elle pèse en bas à gauche) */
export const lune = (c, x, y, r, col) => moon(c, x + r * .17, y - r * .12, r, col);
const cache = {};
const memo = (k, f) => cache[k] || (cache[k] = f());
const CW = 360, CH = 504;
export const backTex = dark => memo('back' + dark, () => canvasTex(CW, CH, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w * .7, h);
  dark ? (g.addColorStop(0, '#4A2FA8'), g.addColorStop(1, '#1D0E57')) : (g.addColorStop(0, '#F2564C'), g.addColorStop(1, '#B3221C'));
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = c.fillStyle = '#fff';
  c.lineWidth = 6; rr(c, 20, 20, w - 40, h - 40, 26); c.stroke();
  c.globalAlpha = .4; c.lineWidth = 2.5; rr(c, 33, 33, w - 66, h - 66, 18); c.stroke(); c.globalAlpha = 1;
  lune(c, w / 2, h / 2, 80, '#fff');
  star(c, w / 2, 92, 24); star(c, w / 2, h - 92, 24);
  for (const [x, y] of [[84, 148], [276, 148], [84, 356], [276, 356]]) star(c, x, y, 14);
}));
export const faceTex = (v, s) => memo('f' + v + '-' + s, () => canvasTex(CW, CH, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#fff'); g.addColorStop(1, '#EFEAFB');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const red = s === 1 || s === 2, col = red ? '#DB3327' : '#1A1830';
  c.strokeStyle = red ? 'rgba(219,51,39,.22)' : 'rgba(26,24,48,.16)'; c.lineWidth = 4; rr(c, 18, 18, w - 36, h - 36, 22); c.stroke();
  c.fillStyle = col;
  const corner = () => { c.font = '800 84px "Baloo 2","Comfortaa",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(VN[v], 68, 82); suitPath(c, s, 68, 150, 25); };
  corner(); c.save(); c.translate(w, h); c.rotate(Math.PI); corner(); c.restore();
  suitPath(c, s, w / 2, h / 2, 92);
}));
/* Halos calculés pixel par pixel, jamais via un canvas 2D : Safari bruite la relecture des
   canvas, et ce bruit devient un grain coloré visible dans les zones presque transparentes. */
export function alphaTex(w, h, f) {
  const d = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = Math.round(255 * Math.max(0, Math.min(1, f((x + .5) / w, (y + .5) / h)))); }
  const t = new T.DataTexture(d, w, h); t.magFilter = t.minFilter = T.LinearFilter; t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t;
}
export const glowTex = () => memo('glow', () => alphaTex(128, 128, (x, y) => { const r = Math.min(1, Math.hypot(x - .5, y - .5) * 2); return Math.pow(1 - r, 2.2); }));

/* ---------- cartes ---------- */
export const CARD = { w: 1, h: 1.4, t: .026 };
function roundShape(w, h, r) {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
export { roundShape };
const cardGeo = () => memo('cardGeo', () => {
  const s = roundShape(CARD.w, CARD.h, .105);
  const f = new T.ShapeGeometry(s, 10), uv = f.attributes.uv, p = f.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / CARD.w + .5, p.getY(i) / CARD.h + .5);
  const e = new T.ExtrudeGeometry(s, { depth: CARD.t, bevelEnabled: false, curveSegments: 10 }); e.translate(0, 0, -CARD.t / 2);
  return { f, e };
});
const backMat = dark => memo('bm' + dark, () => new T.MeshPhysicalMaterial({ map: backTex(dark), roughness: .6, clearcoat: .22, clearcoatRoughness: .4, envMapIntensity: .55 }));
const faceMat = c => memo('fm' + c.v + '-' + c.s, () => new T.MeshPhysicalMaterial({ map: faceTex(c.v, c.s), emissive: '#fff', emissiveMap: faceTex(c.v, c.s), emissiveIntensity: .3, color: '#E9EEE6', roughness: .55, clearcoat: .4, clearcoatRoughness: .3 }));
const edgeMat = () => memo('em', () => new T.MeshStandardMaterial({ color: '#E9E2FA', roughness: .7 }));
/* Recto vers +Z. `thick` épaissit pour simuler un paquet. */
export function makeCard(card, { dark = false, thick = 1 } = {}) {
  const { f, e } = cardGeo(), g = new T.Group();
  const front = new T.Mesh(f, card ? faceMat(card) : backMat(dark)), back = new T.Mesh(f, backMat(dark)), edge = new T.Mesh(e, edgeMat());
  edge.scale.z = thick; const z = CARD.t * thick / 2 + .0015;
  front.position.z = z; back.position.z = -z; back.rotation.y = Math.PI;
  for (const m of [front, back, edge]) { m.castShadow = true; m.receiveShadow = true; }
  g.add(front, back, edge);
  g.setCard = c => { front.material = c ? faceMat(c) : backMat(dark); };
  g.setDark = d => { back.material = backMat(d); if (!g.card) front.material = backMat(d); };
  return g;
}

/* ---------- matériaux communs ---------- */
export const gold = () => memo('gold', () => new T.MeshPhysicalMaterial({ color: '#FFB52B', metalness: .85, roughness: .24, clearcoat: .5 }));
export const clay = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: .5, clearcoat: .35, clearcoatRoughness: .35, ...o });
/* Liseré de lumière sur les bords : ce qui fait « verre » sans payer une vraie réfraction. */
export function rimMat(color, power = 2.6, k = 1) {
  return new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { c: { value: new T.Color(color) }, p: { value: power }, k: { value: k } },
    vertexShader: 'varying vec3 n;varying vec3 v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform vec3 c;uniform float p;uniform float k;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),p);gl_FragColor=vec4(c*f*k,f);}'
  });
}

/* ---------- bouteille ---------- */
const V = (a, b) => new T.Vector2(a, b);
const smoothProfile = (pts, n) => new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], 0)), false, 'centripetal').getPoints(n).map(p => V(Math.max(0, p.x), p.y));
const BOTTLE = [[.001, 0], [.3, 0], [.52, .015], [.6, .09], [.615, .25], [.615, .8], [.615, 1.32], [.6, 1.5], [.5, 1.68], [.32, 1.83], [.215, 1.97], [.195, 2.12], [.195, 2.35], [.195, 2.52]];
export const BOTTLE_TOP = 2.86;
export const PALM = ['M46 98 C48 70 50 52 46 36 L54 36 C57 56 56 76 54 98 Z', 'M50 40 C38 27 23 23 9 28 C21 13 40 15 50 26 C60 11 79 12 91 25 C77 22 62 26 52 36 C64 29 79 32 87 43 C74 38 60 40 52 44 C43 37 29 36 16 43 C26 31 42 31 50 40 Z'];
export function makeBottle(level = .8) {
  const g = new T.Group();
  const prof = smoothProfile(BOTTLE, 64), geo = new T.LatheGeometry(prof, 56);
  const glass = (side, o) => new T.MeshPhysicalMaterial({ color: '#5B2FD0', transparent: true, opacity: o, roughness: .06, metalness: .05, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.5, side, depthWrite: false });
  const back = new T.Mesh(geo, glass(T.BackSide, .55)); back.renderOrder = 1;
  const front = new T.Mesh(geo, glass(T.FrontSide, .3)); front.renderOrder = 4; front.castShadow = true;
  const rim = new T.Mesh(geo, rimMat('#A98BFF', 2.3, .85)); rim.renderOrder = 5; rim.scale.setScalar(1.002);
  g.add(back, front, rim);
  /* liquide : mêmes parois, légèrement rentrées, coupées au niveau voulu */
  const liqMat = new T.MeshPhysicalMaterial({ color: '#8A2BE8', emissive: '#5B12B8', emissiveIntensity: .55, roughness: .25, transparent: true, opacity: .93 });
  const liq = new T.Mesh(new T.BufferGeometry(), liqMat), top = new T.Mesh(new T.CircleGeometry(1, 40), new T.MeshPhysicalMaterial({ color: '#E58BFF', emissive: '#B045E8', emissiveIntensity: .5, roughness: .2 }));
  liq.renderOrder = 2; top.renderOrder = 3; top.rotation.x = -Math.PI / 2; g.add(liq, top); g.surface = top;
  let cur = -1;
  g.setLevel = l => {
    l = T.MathUtils.clamp(l, 0, 1); if (Math.abs(l - cur) < .004) return; cur = l;
    const h = .06 + l * 2.1, pts = []; let r = .5;
    liq.visible = top.visible = l > .015;
    for (const p of prof) { if (p.y > h) break; pts.push(V(Math.max(0, p.x - .045), Math.max(.04, p.y))); r = Math.max(.02, p.x - .045); }
    pts.push(V(r, h)); liq.geometry.dispose(); liq.geometry = new T.LatheGeometry(pts, 44); top.position.y = h; top.scale.setScalar(r);
  };
  g.setLevel(level);
  /* bouchon */
  const lathe = (p, m, y) => { const o = new T.Mesh(new T.LatheGeometry(p, 44), m); o.position.y = y; o.castShadow = true; g.add(o); return o; };
  lathe([V(.2, 0), V(.225, .01), V(.225, .07), V(.2, .08)], gold(), 2.44);
  lathe(smoothProfile([[.19, 0], [.25, .012], [.262, .05], [.262, .2], [.25, .3], [.2, .325], [.001, .33]], 26), clay('#F2A33A', { roughness: .42 }), 2.53);
  const pivot = g.cork = new T.Group(), bou = g.children[g.children.length - 1]; pivot.position.y = 2.56; pivot.add(bou); bou.position.y = -.03; g.add(pivot);   // le bouchon s'articule dans le goulot
  /* étiquette dorée : un métal découpé par le dessin */
  const alpha = canvasTex(512, 400, (c, w, h) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.strokeStyle = c.fillStyle = '#fff';
    c.lineWidth = 11; rr(c, 14, 14, w - 28, h - 28, 30); c.stroke(); c.lineWidth = 3; rr(c, 32, 32, w - 64, h - 64, 20); c.stroke();
    c.save(); c.translate(w / 2 - 150, h / 2 - 158); c.scale(3, 3); for (const p of PALM) c.fill(new Path2D(p)); c.restore();
    star(c, 74, 86, 16); star(c, w - 74, 86, 16); star(c, 74, h - 80, 11); star(c, w - 74, h - 80, 11);
  }, false);
  const A = 2.2, wrap = (r, m, o) => { const q = new T.Mesh(new T.CylinderGeometry(r, r, 1, 40, 1, true, -A / 2, A), m); q.position.y = .79; q.renderOrder = o; g.add(q); };
  wrap(.619, new T.MeshStandardMaterial({ color: '#2A0F73', roughness: .6, transparent: true, opacity: .86 }), 6);
  wrap(.624, new T.MeshPhysicalMaterial({ color: '#FFB93A', emissive: '#7A4300', emissiveIntensity: .35, metalness: .8, roughness: .3, alphaMap: alpha, transparent: true, alphaTest: .02 }), 7);
  return g;
}

/* ---------- gobelet ---------- */
export function makeCup(color = '#1C1540') {
  const g = new T.Group();
  const pts = [[.001, .04], [.4, .04], [.42, .06], [.6, 1.3], [.655, 1.315], [.66, 1.36], [.62, 1.385], [.575, 1.36], [.39, .1], [.001, .1]].map(p => V(p[0], p[1]));
  const m = new T.Mesh(new T.LatheGeometry(pts, 48), clay(color, { side: T.DoubleSide, roughness: .38, clearcoat: .7 })); m.castShadow = m.receiveShadow = true;
  const l = new T.Mesh(new T.CircleGeometry(.53, 36), new T.MeshPhysicalMaterial({ color: '#C65BFF', emissive: '#7A22C9', emissiveIntensity: .45, roughness: .15 })); l.rotation.x = -Math.PI / 2; l.position.y = 1.08;
  const al = canvasTex(256, 256, c => { c.fillStyle = '#000'; c.fillRect(0, 0, 256, 256); moon(c, 138, 122, 78, '#fff'); c.fillStyle = '#fff'; star(c, 208, 50, 18); }, false);
  const d = new T.Mesh(new T.CylinderGeometry(.571, .473, .72, 30, 1, true, -.62, 1.24), new T.MeshPhysicalMaterial({ color: '#FFB93A', emissive: '#6A3A00', emissiveIntensity: .3, metalness: .8, roughness: .3, alphaMap: al, transparent: true, alphaTest: .02 })); d.position.y = .73;
  g.add(m, l, d); return g;
}

/* ---------- sol : ombre portée + halo violet, sans bord visible ---------- */
export function makeGround(r = 4, color = '#7B4DFF', k = .5) {
  const g = new T.Group();
  const halo = new T.Mesh(new T.CircleGeometry(r, 48), new T.MeshBasicMaterial({ map: glowTex(), color, transparent: true, opacity: k, depthWrite: false }));
  const sh = new T.Mesh(new T.CircleGeometry(r, 48), new T.ShadowMaterial({ color: '#07021F', opacity: .5 })); sh.receiveShadow = true; sh.position.y = .004;
  g.add(halo, sh); g.children.forEach(m => m.rotation.x = -Math.PI / 2); halo.renderOrder = -2; sh.renderOrder = -1;
  return g;
}
/* Poussière dorée */
export function makeDust(n, R, color = '#FFE2A0', size = .07) {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (rnd(i) - .5) * R[0]; p[i * 3 + 1] = (rnd(i + 50) - .5) * R[1]; p[i * 3 + 2] = (rnd(i + 90) - .5) * R[2]; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3));
  const o = new T.Points(g, new T.PointsMaterial({ map: glowTex(), color, size, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .8 }));
  o.drift = t => { for (let i = 0; i < n; i++) p[i * 3 + 1] = (((rnd(i + 50) + t * .03 * (1 + rnd(i))) % 1) - .5) * R[1]; g.attributes.position.needsUpdate = true; };
  return o;
}

/* ---------- sculpture : champ de distance -> maillage lisse (surface nets) ---------- */
export const cap = (a, b, ra, rb) => { const ab = b.map((v, i) => v - a[i]), L = ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2; return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], h = Math.min(1, Math.max(0, (px * ab[0] + py * ab[1] + pz * ab[2]) / L)); return Math.hypot(px - ab[0] * h, py - ab[1] * h, pz - ab[2] * h) - (ra + (rb - ra) * h); }; };
export const blend = (fs, k) => (x, y, z) => { let d = 9; for (const f of fs) { const e = f(x, y, z), h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; } return d; };
export function sculpt(f, lo, hi, step) {
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / step) + 1), [X, Y, Z] = n, id = (i, j, k) => i + X * (j + Y * k);
  const val = new Float32Array(X * Y * Z), vi = new Int32Array(X * Y * Z).fill(-1), pos = [], idx = [];
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) val[id(i, j, k)] = f(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step);
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    const c = []; let m = 0; for (let q = 0; q < 8; q++) { c[q] = val[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (c[q] < 0) m |= 1 << q; }
    if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, s = 0;
    for (const [a, b] of E) if ((c[a] < 0) !== (c[b] < 0)) { const t = c[a] / (c[a] - c[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; s++; }
    vi[id(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / s) * step, lo[1] + (j + y / s) * step, lo[2] + (k + z / s) * step);
  }
  const quad = (a, b, c, d, fl) => fl ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d);
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {
    const v = val[id(i, j, k)] < 0;
    if (v !== val[id(i + 1, j, k)] < 0) quad(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], !v);
    if (v !== val[id(i, j + 1, k)] < 0) quad(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], !v);
    if (v !== val[id(i, j, k + 1)] < 0) quad(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], !v);
  }
  const nor = new Float32Array(pos.length), e = step * .6;
  for (let i = 0; i < pos.length; i += 3) { const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]], a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1; nor[i] = a / l; nor[i + 1] = b / l; nor[i + 2] = c / l; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setIndex(idx); return g;
}
export { memo };
