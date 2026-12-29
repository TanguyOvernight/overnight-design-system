/* Physique réelle (Rapier) : la pile de cartes du Palmier et les dés du Kinito.
   Version déterministe : à mêmes positions de départ, la chute est identique sur tous les téléphones. */
import R from '@dimforge/rapier3d-deterministic-compat';

const V0 = { x: 0, y: 0, z: 0 }, DT = 1 / 120, G = 30;
const rot = (q, x, y, z) => { const a = 2 * (q.y * z - q.z * y), b = 2 * (q.z * x - q.x * z), c = 2 * (q.x * y - q.y * x); return [x + q.w * a + q.y * c - q.z * b, y + q.w * b + q.z * a - q.x * c, z + q.w * c + q.x * b - q.y * a]; };
const arr = v => Math.round(v * 1e5) / 1e5, vite = r => { const l = r.linvel(); return Math.hypot(l.x, l.y, l.z); };
function univers() { const w = new R.World({ x: 0, y: -G, z: 0 }), ip = w.integrationParameters; w.timestep = DT; w.numSolverIterations = 10; ip.lengthUnit = .1; ip.contact_natural_frequency = 120; ip.numInternalPgsIterations = 2; return w; }

/* ===== Palmier =====
   Le bouchon est articulé dans le goulot : il penche sous le poids du tas, d'autant plus que la charge est
   décentrée. Quand la pente dépasse ce que le frottement peut retenir, les cartes glissent et tout part. */
const CW = .62, CH = .868, CT = .0258, TOP = 2.86, PIV = 2.56, MU = .22, M = .1, LACET = [.012, -.009, .004, -.013, .008];
function table(avant) {
  const w = univers(), fixe = w.createRigidBody(R.RigidBodyDesc.fixed()), col = (d, y, f = .35) => w.createCollider(d.setTranslation(0, y, 0).setFriction(f).setRestitution(.12), fixe);
  col(R.ColliderDesc.cuboid(8, .5, 8), -.5, .45); col(R.ColliderDesc.cylinder(.72, .615), .74); col(R.ColliderDesc.cone(.36, .6), 1.8); col(R.ColliderDesc.cylinder(.3, .2), 2.2);
  const b = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(0, PIV, 0).setCanSleep(false)), m = { w, b, c: [], t: 0 };
  w.createCollider(R.ColliderDesc.cylinder(.15, .25).setTranslation(0, TOP - PIV - .15, 0).setMassProperties(.4, V0, { x: .05, y: .05, z: .05 }, { x: 0, y: 0, z: 0, w: 1 }).setFriction(MU).setRestitution(0), b);
  w.createImpulseJoint(R.JointData.spherical({ x: 0, y: PIV, z: 0 }, V0), fixe, b, true).setContactsEnabled(false);
  if (avant) { const q = avant.b; b.setRotation({ x: q[0], y: q[1], z: q[2], w: q[3] }, true); for (const c of avant.c) carte(m, c[0], c[1], c[2], { x: c[3], y: c[4], z: c[5], w: c[6] }); }
  return m;
}
function carte(m, x, y, z, q, neuve) {
  const r = m.w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x, y, z).setRotation(q).setCanSleep(false).setCcdEnabled(!!neuve));
  m.w.createCollider(R.ColliderDesc.cuboid(CW / 2, CT / 2, CH / 2).setMass(M).setFriction(MU).setRestitution(.02), r); m.c.push(r); return r;
}
const sommet = a => a && a.c.length ? Math.max(...a.c.map(c => c[1])) + CT : TOP + CT / 2;
function pasTable(m) {
  const b = m.b, q = b.rotation(), v = b.angvel(), n = m.c.length, k = (10 + 2 * n) * (q.w < 0 ? -2 : 2), a = 1.4;
  b.resetTorques(true); b.addTorque({ x: -k * q.x - a * v.x, y: -k * q.y - a * v.y, z: -k * q.z - a * v.z }, true);
  for (const r of m.c) {
    r.resetForces(true); r.resetTorques(true); const l = r.linvel(); if (Math.hypot(l.x, l.y, l.z) < .8) continue;
    /* l'air : traînée face au vent, portance née de la rotation, poussée en avant du centre. La carte plane et virevolte. */
    const w = r.angvel(), u = rot(r.rotation(), 0, 1, 0), vn = l.x * u[0] + l.y * u[1] + l.z * u[2], d = -M * .1 * Math.abs(vn) * vn, e = M * .1, c = M * .012 * vn, f = M * .02, t = [l.x - vn * u[0], l.y - vn * u[1], l.z - vn * u[2]];
    r.addForce({ x: u[0] * d + e * (w.y * l.z - w.z * l.y), y: u[1] * d + e * (w.z * l.x - w.x * l.z), z: u[2] * d + e * (w.x * l.y - w.y * l.x) }, true);
    r.addTorque({ x: -(t[1] * u[2] - t[2] * u[1]) * c - w.x * f, y: -(t[2] * u[0] - t[0] * u[2]) * c - w.y * f, z: -(t[0] * u[1] - t[1] * u[0]) * c - w.z * f }, true);
  }
  m.w.step(); m.t += DT;
}
function lache(avant, x, z) { const m = table(avant), n = m.c.length; carte(m, x, sommet(avant) + .15, z, { x: 0, y: LACET[n % 5], z: 0, w: 1 }, true); return m; }
const chute = m => m.c.some(r => r.translation().y < TOP - .45);
/* Joue la scène d'avance, sans l'afficher : combien de cartes tombent, quand, et où finissent celles qui restent */
function verdict(avant, x, z) {
  const m = lache(avant, x, z); let calme = 0, t = 0;
  while (m.t < 7) { pasTable(m); if (!t && chute(m)) t = m.t; calme = Math.max(...m.c.map(vite)) < .06 ? calme + DT : 0; if (m.t > .7 && calme > .25) break; }
  const q = m.b.rotation(), tient = m.c.filter(r => r.translation().y > TOP - .45), tombe = m.c.length - tient.length;
  const r = { ok: !tombe, tombe, t: arr(t || m.t), fin: arr(m.t), pente: Math.hypot(q.x, q.z) * 114.6, apres: tient.length ? { b: [q.x, q.y, q.z, q.w].map(arr), c: tient.map(c => { const p = c.translation(), o = c.rotation(); return [p.x, p.y, p.z, o.x, o.y, o.z, o.w].map(arr); }) } : null };
  m.w.free(); return r;
}

/* ===== Kinito : un gobelet qu'on secoue, deux dés libres à l'intérieur ===== */
const DE = .42, HC = 1.385, FACES = [[0, 1, 0, 1], [0, 0, 1, 2], [1, 0, 0, 3], [-1, 0, 0, 4], [0, 0, -1, 5], [0, -1, 0, 6]];
const ray = y => (.39 + .185 * (y - .1) / 1.26) * 1.3;
function gobelet() {
  const w = univers(), sol = w.createRigidBody(R.RigidBodyDesc.fixed()); w.createCollider(R.ColliderDesc.cuboid(8, .5, 8).setTranslation(0, -.5, 0).setFriction(.5).setRestitution(.25), sol);
  const p = { x: 0, y: .5, z: 0 }, g = w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(p.x, p.y, p.z)), add = d => w.createCollider(d.setFriction(.3).setRestitution(.35), g), N = 16;
  add(R.ColliderDesc.cylinder(.2, .75).setTranslation(0, -.1, 0));
  const a = Math.atan2(ray(1.36) - ray(.1), 1.26);
  for (let i = 0; i < N; i++) { const t = i / N * Math.PI * 2, r = ray(.73) + .12 / Math.cos(a), c = Math.cos(t / 2), s = Math.sin(t / 2), ca = Math.cos(a / 2), sa = Math.sin(-a / 2); add(R.ColliderDesc.cuboid(.12, .75, .2).setTranslation(Math.cos(t) * r, .7, -Math.sin(t) * r).setRotation({ x: s * sa, y: s * ca, z: c * sa, w: c * ca })); }
  const lid = add(R.ColliderDesc.cylinder(.1, .85).setTranslation(0, HC + .1, 0)), d = [0, 1].map(i => {
    const q = [0, 0, 0, 0].map(() => Math.random() - .5), n = Math.hypot(...q) || 1, r = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(i ? .2 : -.2, p.y + .5 + i * .35, 0).setRotation({ x: q[0] / n, y: q[1] / n, z: q[2] / n, w: q[3] / n }).setCanSleep(false).setCcdEnabled(true).setAngularDamping(.3));
    w.createCollider(R.ColliderDesc.roundCuboid(DE / 2 - .05, DE / 2 - .05, DE / 2 - .05, .05).setMass(.2).setFriction(.35).setRestitution(.38), r); return r; });
  return { w, g, d, lid, p, a: 0, but: { x: 0, y: .5 }, v: 0, t: 0, z: null, sens: 1, choc: 0, calme: 0, res: null, vieux: [0, 0] };
}
/* Un pas : le gobelet suit la main, ou se retourne et se plaque sur la table (z = avancée du geste) */
function pasGobelet(m) {
  const p = m.p; m.t += DT;
  if (m.z == null) {
    const dx = (m.but.x - p.x) * 16, dy = (m.but.y - p.y) * 16, k = Math.min(1, 15 / (Math.hypot(dx, dy) || 1)); p.x += dx * k * DT; p.y += dy * k * DT; m.a += (-dx * k * .045 - m.a) * Math.min(1, 14 * DT); if (Math.abs(dx) > .5) m.sens = Math.sign(dx);
  } else {
    if (m.z === 0) { m.p0 = { ...p }; m.a0 = m.a; }
    m.z = Math.min(1, m.z + DT / .55); const z = m.z, s = x => x * x * (3 - 2 * x), r = s(Math.min(1, z / .72)), f = Math.max(0, (z - .5) / .5);
    m.a = m.a0 + (m.sens * -Math.PI - m.a0) * r; const h = m.p0.y + (2.05 - m.p0.y) * s(Math.min(1, z / .5)); p.x = m.p0.x * (1 - r); p.y = z < .5 ? h : h + (HC - h) * f * f;
    if (z >= .97 && m.lid) { m.w.removeCollider(m.lid, true); m.lid = null; }
  }
  m.g.setNextKinematicTranslation(p); m.g.setNextKinematicRotation({ x: 0, y: 0, z: Math.sin(m.a / 2), w: Math.cos(m.a / 2) }); m.w.step();
  m.d.forEach((r, i) => { const v = vite(r); if (Math.abs(v - m.vieux[i]) > 1.6) m.choc = 1; m.vieux[i] = v;
    const c = r.translation(); if (Math.hypot(c.x - p.x, c.z - p.z) > 1.6 || c.y < -.5) { r.setTranslation({ x: p.x + (i ? .15 : -.15), y: m.z === 1 ? .5 : p.y + .6, z: 0 }, true); r.setLinvel(V0, true); } });
  if (m.z === 1 && !m.res) {
    const im = m.d.every(r => vite(r) < .05 && Math.hypot(...Object.values(r.angvel())) < .2); m.calme = im ? m.calme + DT : 0; m.fin = (m.fin || 0) + DT;
    if (m.calme > .15 || m.fin > 3) {
      const l = m.d.map(r => FACES.map(f => [rot(r.rotation(), f[0], f[1], f[2])[1], f[3]]).sort((a, b) => b[0] - a[0])[0]), casse = l.findIndex((x, i) => x[0] < .985 || m.d[i].translation().y > DE * .7);
      if (casse >= 0 && m.fin < 3) { m.calme = 0; m.d[casse].applyImpulse({ x: (Math.random() - .5) * .6, y: .35, z: (Math.random() - .5) * .6 }, true); m.d[casse].applyTorqueImpulse({ x: (Math.random() - .5) * .06, y: 0, z: (Math.random() - .5) * .06 }, true); }   // dé cassé ou empilé : on tape la table
      else m.res = l.map(x => x[1]);
    }
  }
}

let att = null;
const PHY = globalThis.PHY = {
  pret: false, DT, CW, CH, CT, TOP, PIV, DE, HC,
  charge(url) { return att || (att = fetch(url).then(r => { if (!r.ok) throw new Error('physique ' + r.status); return r.arrayBuffer(); }).then(b => { globalThis.__phyWasm = new Uint8Array(b); return R.init(); }).then(() => { PHY.pret = true; delete globalThis.__phyWasm; }).catch(e => { att = null; throw e; })); },
  verdict, lache, pasTable, sommet, gobelet, pasGobelet
};
