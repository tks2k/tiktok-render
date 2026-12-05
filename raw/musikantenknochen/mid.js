/* =========================================================
   BEN: Narbe über dem linken Auge
   ========================================================= */
const SCAR = new THREE.Group(); ben.head.add(SCAR);
(function(){ const m = mat(0xa8463f, { roughness: 0.7 }); const s = new THREE.Mesh(rbox(0.075, 0.72, 0.03, 0.012, 1), m); s.position.set(0.25, 0.55, 0.522); s.rotation.z = -0.13; SCAR.add(s);
  for (const y of [0.36, 0.55, 0.74]){ const c = new THREE.Mesh(rbox(0.16, 0.035, 0.03, 0.01, 1), m); c.position.set(0.25 + (y - 0.55) * 0.13, y, 0.528); c.rotation.z = -0.13; SCAR.add(c); } })();

/* =========================================================
   STIMMUNG: Küche (Tag) / Röntgen (dunkel)
   ========================================================= */
const MOOD = {
  kit: { bg: 0xeadcc6, fog: [0xeadcc6, 20, 70], hemi: [0xfff6e8, 0x8a7a68, 0.8], sun: [0xfff1dc, 1.25], sp: [6, 11, 8], day: 1 },
  xr:  { bg: 0x050d1c, fog: [0x050d1c, 80, 260], hemi: [0x9fc8ff, 0x0a1830, 0.6], sun: [0xd8ecff, 0.95], sp: [7, 10, 12], day: 0 },
};
const SR = 7; { const c = sun.shadow.camera; c.left = -SR; c.right = SR; c.top = SR; c.bottom = -SR; c.near = 1; c.far = 40; c.updateProjectionMatrix(); }
const BGC = new THREE.Color();
function setMood(m){
  BGC.set(m.bg); scene.background = BGC; scene.fog.color.set(m.fog[0]); scene.fog.near = m.fog[1]; scene.fog.far = m.fog[2];
  scene.environment = m.day ? envDay : envNight;
  hemi.color.set(m.hemi[0]); hemi.groundColor.set(m.hemi[1]); hemi.intensity = m.hemi[2];
  sun.color.set(m.sun[0]); sun.intensity = m.sun[1]; sun.position.set(m.sp[0], m.sp[1], m.sp[2]); sun.target.position.set(0.8, 1, 0);
  fill.color.set(0xffffff); fill.intensity = 0.3; fill.position.set(-6, 4, 8);
}

/* =========================================================
   SET 1: Küche mit Tisch (Tischplatte: Oberkante 1.50, Kante bei x = 1.0)
   ========================================================= */
const KIT = new THREE.Group(); scene.add(KIT);
const XR = new THREE.Group(); scene.add(XR);
const SETS = [KIT, XR];
(function(){
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), mat(0xc8955e, { roughness: 0.8 })); floor.rotation.x = -PI / 2; floor.receiveShadow = true; KIT.add(floor);
  const lm = mat(0xb4824f, { roughness: 0.85 }); for (let i = -9; i <= 9; i++){ const l = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 40), lm); l.rotation.x = -PI / 2; l.position.set(i * 1.1, 0.004, 0); KIT.add(l); }
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), mat(0xf3e9d8, { roughness: 0.95 })); wall.position.set(0, 7, -4.5); wall.receiveShadow = true; KIT.add(wall);
  const white = mat(0xeef0f2, { roughness: 0.5 });
  P(KIT, rbox(9, 1.9, 1.3, 0.05), white, -1.5, 0.95, -3.8);
  P(KIT, rbox(9.1, 0.14, 1.42, 0.03), mat(0x3b3f46, { roughness: 0.4 }), -1.5, 1.97, -3.78);
  for (let i = 0; i < 6; i++) P(KIT, rbox(0.04, 1.6, 0.02, 0.01, 1), mat(0xc9ccd0), -5.25 + i * 1.5, 0.95, -3.14);
  for (let i = 0; i < 6; i++) P(KIT, rbox(0.4, 0.06, 0.06, 0.02, 1), mat(0x8a8f96, { metalness: 0.6, roughness: 0.3 }), -5.6 + i * 1.5, 1.6, -3.1);
  P(KIT, rbox(4.0, 1.6, 0.8, 0.05), white, -3.6, 4.4, -4.1);
  P(KIT, rbox(3.0, 2.2, 0.1, 0.04), mat(0xffffff), 2.6, 4.2, -4.45);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.9), new THREE.MeshBasicMaterial({ color: 0xbfe2ff, fog: false })); gl.position.set(2.6, 4.2, -4.38); KIT.add(gl);
  P(KIT, rbox(0.08, 1.9, 0.06, 0.02, 1), mat(0xffffff), 2.6, 4.2, -4.34);
  P(KIT, rbox(1.6, 4.2, 1.4, 0.12), mat(0xdfe3e8, { roughness: 0.35, metalness: 0.2 }), -7.0, 2.1, -3.6);
  const wood = mat(0x9a6638, { roughness: 0.55 });
  P(KIT, rbox(3.2, 0.1, 2.4, 0.03), wood, 2.6, 1.45, 0);
  [[1.2, -1.05], [4.0, -1.05], [1.2, 1.05], [4.0, 1.05]].forEach(([x, z]) => P(KIT, rbox(0.14, 1.4, 0.14, 0.03, 1), wood, x, 0.7, z));
  P(KIT, new THREE.CylinderGeometry(0.17, 0.15, 0.36, 18), mat(0xe0262b, { roughness: 0.4 }), 2.25, 1.68, 0.35);
  P(KIT, new THREE.CylinderGeometry(0.45, 0.35, 0.05, 24), mat(0xffffff), 3.1, 1.53, -0.3);
  P(KIT, new THREE.SphereGeometry(0.17, 16, 12), mat(0x7dc243), 3.0, 1.72, -0.25); P(KIT, new THREE.SphereGeometry(0.16, 16, 12), mat(0xf0a02a), 3.27, 1.71, -0.42);
})();

/* =========================================================
   SET 2: Röntgen-Arm (Ellbogen bei 0/0/0, Arm senkrecht,
   Kleinfinger-Seite = +x, Ellennerv liegt am Ellbogen vorn (+z) direkt unter der Haut)
   ========================================================= */
function fres(col, base, pw, k){ return new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(col) }, b: { value: base }, k: { value: k } },
  vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
  fragmentShader: 'uniform vec3 c; uniform float b; uniform float k; varying vec3 vN; varying vec3 vV; void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = (b + pow(f, ' + pw.toFixed(1) + ')) * k; gl_FragColor = vec4(c * a, 1.0); }',
  transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide, fog: false }); }
function XM(geo, m, x, y, z, ro){ const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.renderOrder = ro || 5; XR.add(me); return me; }
const SKIN = fres(0x6fc8ff, 0.04, 2.4, 0.9), MUSM = fres(0xff4a4a, 0.12, 1.8, 0);
const RINGM = fres(0x6fc8ff, 0.04, 2.4, 0.9), LITM = fres(0x6fc8ff, 0.04, 2.4, 0.9);
const SKINC = new THREE.Color(0x6fc8ff), ALC = new THREE.Color(0xff4030);
const BONE = mat(0xf2eee4, { roughness: 0.5, emissive: 0x3a3a34 });
let ELB = null;
(function(){
  XM(new THREE.CylinderGeometry(1.15, 1.25, 7.2, 40, 1, true), SKIN, 0, 3.9, 0);
  ELB = XM(new THREE.SphereGeometry(1.25, 40, 24), SKIN, 0, 0.1, 0);
  XM(new THREE.CylinderGeometry(1.1, 0.8, 6.0, 40, 1, true), SKIN, 0, -3.2, 0);
  XM(new THREE.CylinderGeometry(0.8, 0.85, 0.5, 32, 1, true), SKIN, 0, -6.35, 0.05);
  XM(rbox(2.1, 2.3, 0.7, 0.3), SKIN, 0, -7.55, 0.1);
  XM(rbox(0.42, 1.6, 0.5, 0.18), SKIN, -0.75, -9.4, 0.15); XM(rbox(0.42, 1.75, 0.5, 0.18), SKIN, -0.25, -9.5, 0.15);
  XM(rbox(0.42, 1.6, 0.5, 0.18), RINGM, 0.25, -9.45, 0.15); XM(rbox(0.4, 1.3, 0.48, 0.17), LITM, 0.75, -9.3, 0.15);
  XM(rbox(0.45, 1.3, 0.5, 0.18), SKIN, -1.3, -7.55, 0.2).rotation.z = -0.55;
  XM(new THREE.CylinderGeometry(0.95, 1.0, 5.4, 32), MUSM, 0, 4.4, 0, 4);
  XM(new THREE.CylinderGeometry(0.9, 0.6, 4.4, 32), MUSM, 0, -3.6, 0, 4);
  const add = (g, x, y, z) => { const me = new THREE.Mesh(g, BONE); me.position.set(x, y, z); me.castShadow = true; XR.add(me); return me; };
  add(new THREE.CylinderGeometry(0.3, 0.32, 6.8, 20), 0, 3.9, 0);
  add(new THREE.SphereGeometry(0.5, 24, 16), 0, 0.35, 0).scale.set(1.6, 0.7, 0.9);
  add(new THREE.SphereGeometry(0.3, 20, 14), 0.45, 0.4, 0.45);
  add(new THREE.SphereGeometry(0.33, 20, 14), 0.3, 0.05, -0.25);
  add(new THREE.CylinderGeometry(0.2, 0.16, 5.8, 16), 0.32, -3.2, 0);
  add(new THREE.CylinderGeometry(0.16, 0.2, 5.7, 16), -0.32, -3.25, 0);
})();
const NV = [[0.15, 7.4, -0.1], [0.22, 5.0, 0.0], [0.3, 2.6, 0.25], [0.42, 1.2, 0.72], [0.5, 0.35, 0.95], [0.48, -0.5, 0.88], [0.42, -1.6, 0.45], [0.36, -4.0, 0.2], [0.4, -6.2, 0.15], [0.45, -7.1, 0.2]];
const NA = [[0.45, -7.1, 0.2], [0.32, -8.1, 0.26], [0.25, -9.0, 0.28], [0.25, -9.95, 0.28]];
const NB = [[0.45, -7.1, 0.2], [0.62, -8.1, 0.26], [0.74, -8.9, 0.28], [0.75, -9.65, 0.28]];
const crv = a => new THREE.CatmullRomCurve3(a.map(p => new THREE.Vector3(p[0], p[1], p[2])), false, 'centripetal');
const CN = crv(NV), CA = crv(NA), CB = crv(NB), PA = crv(NV.slice(4).concat(NA.slice(1))), PB = crv(NV.slice(4).concat(NB.slice(1)));
const NERVM = new THREE.MeshBasicMaterial({ color: 0xffd23c, fog: false }), NGLOW = new THREE.MeshBasicMaterial({ color: 0xffc830, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const NYEL = new THREE.Color(0xffd23c), NRED = new THREE.Color(0xff3020);
const NERVES = [];
[[CN, 220], [CA, 50], [CB, 50]].forEach(([c, n]) => { const core = new THREE.Mesh(new THREE.TubeGeometry(c, n, 0.1, 10), NERVM); core.renderOrder = 2; XR.add(core);
  const gl = new THREE.Mesh(new THREE.TubeGeometry(c, n, 0.26, 12), NGLOW); gl.renderOrder = 6; XR.add(gl); NERVES.push({ core, gl, cnt: core.geometry.index.count, cg: gl.geometry.index.count, rs: 60, rg: 72 }); });
const PULSES = []; (function(){ const pm = new THREE.MeshBasicMaterial({ color: 0xfff6c0, fog: false, depthTest: false }), pg = new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false });
  for (let i = 0; i < 6; i++){ const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), pm); a.renderOrder = 8; g.add(a); const b = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), pg); b.renderOrder = 9; g.add(b); XR.add(g); PULSES.push(g); } })();
const BLOCK = new THREE.Group(); XR.add(BLOCK);
(function(){ const w = mat(0x9a6638, { roughness: 0.55 }); const b = new THREE.Mesh(rbox(5, 1.0, 3, 0.08), w); b.position.z = 1.5; b.castShadow = true; BLOCK.add(b); BLOCK.position.set(0.5, 0.35, 12); })();
const xr = {};
function xrReset(){ Object.assign(xr, { mus: 0, reveal: 1, red: 0, glow: 0.3, pulse: 0, ring: 0, little: 0, blockZ: 12, squish: 0 }); }
xrReset();
function xrApply(){
  MUSM.uniforms.k.value = xr.mus;
  const rm = seg(xr.reveal, 0, 0.85), rb = seg(xr.reveal, 0.85, 1);
  NERVES.forEach((n, i) => { const r = i ? rb : rm, c = Math.floor(n.cnt * r / n.rs) * n.rs, cg = Math.floor(n.cg * r / n.rg) * n.rg;
    n.core.geometry.setDrawRange(0, c); n.gl.geometry.setDrawRange(0, cg); n.core.visible = c > 0; n.gl.visible = cg > 0; });
  NERVM.color.copy(NYEL).lerp(NRED, xr.red); NGLOW.color.copy(NYEL).lerp(NRED, xr.red); NGLOW.opacity = xr.glow;
  PULSES.forEach((g, i) => { if (xr.pulse <= 0){ g.visible = false; return; } const u = ((T * 0.75 + i / PULSES.length) % 1 + 1) % 1; g.visible = true; (i % 2 ? PB : PA).getPointAt(u, g.position); g.scale.setScalar(xr.pulse * (0.8 + 0.4 * Math.sin(u * PI))); });
  const pr = 0.75 + 0.25 * Math.sin(T * 9);
  RINGM.uniforms.c.value.copy(SKINC).lerp(ALC, xr.ring); RINGM.uniforms.k.value = 0.9 + 2.2 * xr.ring * pr;
  LITM.uniforms.c.value.copy(SKINC).lerp(ALC, xr.little); LITM.uniforms.k.value = 0.9 + 2.2 * xr.little * pr;
  BLOCK.position.z = xr.blockZ; BLOCK.visible = xr.blockZ < 11; ELB.scale.set(1, 1, 1 - 0.12 * xr.squish);
}

/* =========================================================
   KAMERA + Zustand
   ========================================================= */
const cL = new THREE.Vector3();
let blurAmt = 0, fadeBlk = 0, T = 0, flashA = 0, flashC = '255,250,240', eyeS = 1, talk = 0, dT = 0;
let depthK = 0, deepK = 0, presK = 0, xK = 0, cmpK = 0, lungK = 0;
function camW(p, a, b){ cam.position.set(lerp(a[0], b[0], p), lerp(a[1], b[1], p), lerp(a[2], b[2], p)); cL.set(lerp(a[3], b[3], p), lerp(a[4], b[4], p), lerp(a[5], b[5], p)); cam.fov = lerp(a[6], b[6], p); }
function camFin(sh){ cam.position.x += Math.sin(dT * 0.7) * 0.03; cam.position.y += Math.sin(dT * 0.9 + 1) * 0.03; if (sh){ cam.position.x += Math.sin(T * 41) * sh; cam.position.y += Math.cos(T * 33) * sh; } cam.up.set(0, 1, 0); cam.lookAt(cL); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
const H0 = [3.0, 2.35, 5.0, 0.75, 1.85, 0, 42], H1 = [2.3, 2.1, 3.9, 0.85, 1.7, 0, 42];
const IMP = 0.4;

/* =========================================================
   BEN-POSEN
   ========================================================= */
const XW = -0.6, ZW = 0.6, X0 = -0.42, XI = 0.02;
// t = Zeit relativ zum Aufprall-Zyklus (Aufprall bei t = 0.4). Für t < 0 läuft der Loop-Anlauf.
function hookPose(t){
  bRest(ben, T, 0); let x, z = 0, yaw = 0, ab = 0.07, elb = -0.1;
  if (t < -0.6){ const k = E.io(seg(t, -2.4, -0.6)); x = lerp(XW, X0, k); z = lerp(ZW, 0, k); yaw = lerp(0.15, 0, k); place(ben, x, 0, z, yaw); const wa = bump(t, -2.5, -0.5); if (wa > 0) wlk(ben, t * 9, wa); }
  else {
    if (t < IMP){ const k = seg(t, -0.6, IMP); x = lerp(X0, XI, k * k); ab = lerp(0.07, 0.4, E.out(seg(t, -0.6, 0.25))); elb = -0.2; }
    else { x = XI - 0.14 * E.out(seg(t, IMP, 0.75)); ab = 0.4; elb = -0.2; }
    place(ben, x, 0, 0, 0);
    if (t < 0.5){ const s = Math.sin(seg(t, -0.6, IMP) * PI); ben.legs[1].rotation.z = 0.22 * s; ben.legs[0].rotation.z = 0.1 * s; ben.body.position.y = 1 + 0.05 * s; ben.torso.rotation.z = -0.06 * s; }
  }
  ben.sh[1].rotation.z = ab; ben.el[1].rotation.x = elb;
  if (t >= IMP){
    const p = E.out(seg(t, IMP, IMP + 0.25)); bFace(ben, -0.9 * p, 0.7 * p); eyeS = lerp(1, 0.2, p);
    ben.torso.rotation.z = 0.12 * p; ben.head.rotation.z = -0.1 * p;
    const g = E.io(seg(t, 1.2, 1.9));
    ben.sh[1].rotation.set(lerp(0, -0.5, g), 0, lerp(ab, 0.25, g)); ben.el[1].rotation.x = lerp(elb, -1.7, g);
    ben.sh[0].rotation.set(lerp(-0.05, -1.15, g), 0, lerp(-0.07, 1.25, g)); ben.el[0].rotation.x = lerp(-0.1, -0.6, g);
    ben.root.position.x += Math.sin(t * 26) * 0.03 * (1 - seg(t, IMP, 2.5));
  } else { bFace(ben, 0.1, 0.05); eyeS = 1.0; }
}
function hopPose(){
  bRest(ben, T, 0); const h = Math.abs(Math.sin(T * 7.5)); place(ben, XI - 0.14, 0.32 * h, 0.15, 0.3 * Math.sin(T * 1.7));
  ben.legs[0].rotation.x = -0.9; ben.legs[1].rotation.x = 0.1 - 0.15 * h;
  ben.sh[1].rotation.set(-0.5, 0, 0.25); ben.el[1].rotation.x = -1.7; ben.sh[0].rotation.set(-1.15, 0, 1.25); ben.el[0].rotation.x = -0.6;
  bFace(ben, -0.8, 0.5); eyeS = 0.3; ben.head.rotation.z = -0.08;
}
function shakePose(){
  bRest(ben, T, 0); place(ben, XW, 0, ZW, 0.25); const sk = 1 - seg(T, 24.6, 25.0), k = 1 - sk;
  ben.sh[1].rotation.set(-0.4 + 0.25 * Math.sin(T * 16) * sk, 0, 0.35 + 0.3 * Math.sin(T * 16 + 1) * sk); ben.el[1].rotation.x = -0.6 + 0.4 * Math.sin(T * 16 + 0.5) * sk;
  ben.sh[0].rotation.set(lerp(-0.05, -0.9, k), 0, lerp(-0.07, 0.9, k)); ben.el[0].rotation.x = lerp(-0.1, -1.4, k);
  bFace(ben, lerp(-0.6, 0.7, k), lerp(0.4, 0, k)); eyeS = lerp(0.35, 0.55, k); ben.head.rotation.y = 0.2 * k;
}
function pointPose(){
  bRest(ben, T, 0); place(ben, XW, 0, ZW, 0.15); const k = E.out(seg(T, 26.95, 27.3));
  ben.sh[0].rotation.set(lerp(-0.05, -1.5, k), 0, lerp(-0.07, 0.15, k)); ben.el[0].rotation.x = -0.05;
  ben.sh[1].rotation.set(-0.3, 0, 0.3); ben.el[1].rotation.x = -1.2; bFace(ben, 0.2, 0.15); eyeS = 1.1;
}

/* =========================================================
   SZENEN (Tempo 1,15; "BEN!"-Sound bei 4.07 / 26.28 / 29.42)
   ========================================================= */
const C1a = [2.9, 2.7, 8.6, 0.4, 1.8, 0, 40], C1b = [2.4, 2.6, 7.8, 0.4, 1.8, 0, 40];
const X1a = [5.5, -1.2, 22.5, 0, -1.4, 0, 50], X1b = [4.6, -0.9, 19.5, 0, -1.3, 0, 50];
const X2a = [3.8, 5.4, 8.8, 0.2, 4.3, 0, 44], X2b = [3.1, 4.8, 7.6, 0.2, 4.2, 0, 44];
const X3a = [8.8, 1.2, 3.2, 0.4, 0.35, 0.6, 40], X3b = [7.6, 0.9, 2.9, 0.4, 0.3, 0.6, 40];
const X4a = [8.4, 1.4, 4.8, 0.4, 0.3, 1.4, 42], X4b = [8.0, 1.3, 4.4, 0.4, 0.3, 1.2, 42];
const X5a = [3.2, -3.0, 15.5, 0.2, -4.5, 0, 46], X5b = [1.9, -8.0, 7.4, 0.4, -8.8, 0, 44];
const C7a = [-2.7, 2.6, 7.4, -0.4, 1.9, 0.6, 40], C7b = [-2.2, 2.5, 6.8, -0.4, 1.9, 0.6, 40];
const C8a = [-0.4, 2.7, 6.4, -0.5, 2.3, 0.6, 42], C8b = [-0.4, 2.65, 5.7, -0.5, 2.3, 0.6, 42];
const SQ = 16.85;
function xflash(t0){ flashA = 0.85 * (1 - seg(T, t0, t0 + 0.2)); flashC = '255,250,240'; }
const SCN = [
  { t: 0, set: KIT, mood: MOOD.kit, hook: 1, ov: ovHook,
    upd(lt){ dT = T; show(ben); hookPose(T); camW(E.io(seg(T, 0.45, 4.8)), H0, H1); if (T >= IMP){ flashA = 0.7 * (1 - seg(T, IMP, IMP + 0.18)); flashC = '255,250,240'; } camFin(T >= IMP ? 0.05 * (1 - seg(T, IMP, 0.9)) : 0); } },
  { t: 4.88, set: KIT, mood: MOOD.kit, hud: () => T < 6.85 ? ['MUSIKANTENKNOCHEN', ''] : ['KEIN KNOCHEN!', 'SONDERN …'],
    upd(lt){ dT = T; show(ben); hopPose(); camW(E.io(seg(lt, 0, 2.9)), C1a, C1b); camFin(); } },
  { t: 7.78, set: XR, mood: MOOD.xr, hud: () => T > 8.25 ? ['EIN NERV!', T > 9.0 ? 'DER ELLENNERV' : ''] : null,
    upd(lt){ dT = T; show(); xrReset(); xr.reveal = seg(T, 8.2, 9.5); xr.glow = 0.3 + 0.15 * Math.sin(T * 5); xrApply(); xflash(7.78); camW(E.io(seg(lt, 0, 2.21)), X1a, X1b); camFin(); } },
  { t: 9.99, set: XR, mood: MOOD.xr, hud: () => ['GUT GESCHÜTZT', 'TIEF UNTER MUSKELN'], ov: ovMus,
    upd(lt){ dT = T; show(); xrReset(); xr.mus = E.io(seg(T, 10.05, 10.8)); xrApply(); camW(E.io(seg(lt, 0, 2.51)), X2a, X2b); camFin(); } },
  { t: 12.5, set: XR, mood: MOOD.xr, hud: () => ['AM ELLBOGEN', 'NUR HAUT DRÜBER'], ov: ovElb,
    upd(lt){ dT = T; show(); xrReset(); xr.mus = 1; xr.glow = 0.3 + 0.25 * (0.5 + 0.5 * Math.sin(T * 6)); xrApply(); camW(E.io(seg(lt, 0, 2.7)), X3a, X3b); camFin(); } },
  { t: 15.2, set: XR, mood: MOOD.xr, hud: () => T < SQ ? ['DIESE STELLE', ''] : ['GEQUETSCHT!', 'NERV GEGEN KNOCHEN'], ov: ovSq,
    upd(lt){ dT = T; show(); xrReset(); xr.mus = 1;
      const zin = seg(T, 16.45, SQ), zback = E.io(seg(T, 17.9, 18.45)); xr.blockZ = T < SQ ? lerp(9, 1.25, zin * zin) : lerp(lerp(1.25, 1.05, E.out(seg(T, SQ, SQ + 0.08))), 9, zback);
      xr.squish = T >= SQ ? E.out(seg(T, SQ, SQ + 0.08)) * (1 - zback) : 0; xr.red = T >= SQ ? 1 - seg(T, 17.6, 18.5) : 0; xr.glow = 0.3 + 0.5 * xr.red;
      xrApply(); if (T >= SQ){ flashA = 0.45 * (1 - seg(T, SQ, SQ + 0.2)); flashC = '255,80,60'; }
      camW(E.io(seg(lt, 0, 3.39)), X4a, X4b); camFin(T >= SQ ? 0.12 * (1 - seg(T, SQ, SQ + 0.5)) : 0); } },
  { t: 18.59, set: XR, mood: MOOD.xr, hud: () => ['ALARM!', T < 20.9 ? 'BIS IN DEN RINGFINGER …' : '… UND DEN KLEINEN FINGER'],
    upd(lt){ dT = T; show(); xrReset(); xr.mus = 0.6; xr.pulse = E.out(seg(T, 18.7, 19.0)); xr.glow = 0.45; xr.ring = E.out(seg(T, 20.1, 20.4)); xr.little = E.out(seg(T, 21.1, 21.4));
      xrApply(); camW(E.io(seg(lt, 0, 3.37)), X5a, X5b); camFin(); } },
  { t: 21.96, set: KIT, mood: MOOD.kit, hud: () => T < 24.67 ? ['FUNNY BONE', 'SO HEISST ER AUF ENGLISCH'] : ['LUSTIG?', 'FINDET KEINER'],
    upd(lt){ dT = T; show(ben); shakePose(); xflash(21.96); camW(E.io(seg(lt, 0, 4.94)), C7a, C7b); camFin(); } },
  { t: 26.9, set: KIT, mood: MOOD.kit, hud: () => ['UND DU?', 'WO HAT ES DICH ERWISCHT?'],
    upd(lt){ dT = T; show(ben); pointPose(); camW(E.io(seg(lt, 0, 1.86)), C8a, C8b); camFin(); } },
  { t: 28.76, set: KIT, mood: MOOD.kit, hud: () => ['UND BEN?', ''],
    upd(lt){ dT = T; show(ben); const k = E.io(seg(T, 28.76, 29.3)); hookPose(T - END);
      if (k < 1){ ben.sh[0].rotation.set(lerp(-1.5, ben.sh[0].rotation.x, k), 0, lerp(0.15, ben.sh[0].rotation.z, k)); }
      camW(E.io(seg(T, 28.76, END - 0.45)), C8b, H0); camFin(); } },
  { t: END - 0.3, set: KIT, mood: MOOD.kit, loopin: 1,
    upd(lt){ dT = T - END; show(ben); hookPose(T - END); camW(0, H0, H0); camFin(); } },
];
const SUBS = __SUBS__;

function proj(v){ V3.copy(v).project(cam); return V3.z < 1 ? [(V3.x + 1) / 2 * W, (1 - V3.y) / 2 * H] : null; }
function benMark(){ if (eyeS !== null) ben.eyes[0].scale.y = eyeS; ben.eyes[1].scale.y = 0.12; ben.eyes[1].position.y = 0.53; let o = 0; for (const c of BENT){ const x = T - c; o = Math.max(o, seg(x, 0.17, 0.26) * (1 - 0.6 * seg(x, 0.6, 0.75)) * (1 - seg(x, 0.8, 0.95))); } if (o > 0){ ben.mouth.scale.y = Math.max(ben.mouth.scale.y, 1 + 2.6 * o); ben.mouth.position.y = 0.2 + 0.012 * o; } else ben.mouth.position.y = 0.2; ben.mouth.scale.x = 1 + 0.25 * o; }
const BENT = [4.072, 26.278, 29.423];

/* =========================================================
   TEXT (fett, Großbuchstaben, aktives Wort gelb)
   ========================================================= */
const SANS = '"Arial Black", "Helvetica Neue", Arial, system-ui, sans-serif', SERIF = SANS;
const band = document.createElement('canvas'); band.width = 8; band.height = 512;
(function(){ const x = band.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, 'rgba(10,14,24,0)'); g.addColorStop(0.5, 'rgba(10,14,24,0.42)'); g.addColorStop(1, 'rgba(10,14,24,0)'); x.fillStyle = g; x.fillRect(0, 0, 8, 512); })();
function boldLines(words, cy, size, maxW, act, pop, col){
  g2.save(); g2.font = `900 ${size}px ${SANS}`; g2.textBaseline = 'middle'; g2.lineJoin = 'round';
  const spc = size * 0.28, lines = [[]]; let lw = 0;
  words.forEach((w, i) => { const wd = g2.measureText(w).width; if (lw + wd > maxW && lines[lines.length - 1].length){ lines.push([]); lw = 0; } lines[lines.length - 1].push({ w, wd, i }); lw += wd + spc; });
  const lh = size * 1.12, y0 = cy - (lines.length - 1) * lh / 2;
  lines.forEach((ln, li) => { const tw = ln.reduce((a, b) => a + b.wd, 0) + spc * (ln.length - 1); let x = W / 2 - tw / 2;
    ln.forEach(tk => { const on = tk.i === act, s = on ? 1 + 0.08 * pop : 1, y = y0 + li * lh;
      g2.save(); g2.translate(x + tk.wd / 2, y); g2.scale(s, s);
      g2.lineWidth = size * 0.2; g2.strokeStyle = '#0b1220'; g2.strokeText(tk.w, -tk.wd / 2, 0);
      g2.fillStyle = on ? '#ffd23c' : (col || '#ffffff'); g2.fillText(tk.w, -tk.wd / 2, 0); g2.restore(); x += tk.wd + spc; }); });
  g2.restore();
}
function fitSize(text, size, maxW){ g2.font = `900 ${size}px ${SANS}`; const w = g2.measureText(text).width; return w > maxW ? size * maxW / w : size; }
const HKY = 300;
function drawHook(a, sc){
  if (a <= 0) return; g2.save(); g2.globalAlpha = a; g2.drawImage(band, 0, HKY - 200, W, 480);
  const s1 = fitSize('WARUM TUT DAS', 120, 960), s2 = fitSize('SO WEH?', 150, 940);
  g2.translate(W / 2, HKY + 70); g2.scale(sc, sc); g2.translate(-W / 2, -(HKY + 70));
  boldLines(['WARUM', 'TUT', 'DAS'], HKY, s1, 1000, -1, 0); boldLines(['SO', 'WEH?'], HKY + 145, s2, 980, -1, 0, '#ffd23c');
  g2.restore();
}
const HOOKTXT = 2.25;
function drawSubs(){
  if (T < HOOKTXT) return;
  let cur = null; for (const s of SUBS) if (T >= s.s && T < s.e) cur = s; if (!cur) return;
  let act = 0; cur.w.forEach((w, i) => { if (T >= w[1]) act = i; });
  const pop = clamp01(1 - (T - cur.w[act][1]) / 0.18), age = T - cur.s, a = E.out(clamp01(age / 0.08));
  g2.save(); g2.globalAlpha = a; g2.drawImage(band, 0, 1060, W, 400);
  const yy = 1260 + (1 - a) * 14;
  boldLines(cur.w.map(w => w[0]), yy, 78, 880, act, pop);
  g2.restore();
}
function drawHud(h){
  if (!h) return; g2.save(); g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.lineJoin = 'round';
  const big = fitSize(h[0], 140, 880); g2.font = `900 ${big}px ${SANS}`; g2.lineWidth = 24; g2.strokeStyle = '#0b1220'; g2.strokeText(h[0], W / 2, 400); g2.fillStyle = '#ffffff'; g2.fillText(h[0], W / 2, 400);
  if (h[1]){ const sm = fitSize(h[1], 44, 900); g2.font = `900 ${sm}px ${SANS}`; g2.lineWidth = 10; g2.strokeText(h[1], W / 2, 500); g2.fillStyle = '#ffd23c'; g2.fillText(h[1], W / 2, 500); }
  g2.restore();
}
function glowDot(x, y, r, col, a){ if (a <= 0) return; const g = g2.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,' + Math.min(1, a) + ')'); g.addColorStop(0.25, col.replace('A', Math.min(1, a) * 0.9)); g.addColorStop(1, col.replace('A', 0)); g2.fillStyle = g; g2.fillRect(x - r, y - r, 2 * r, 2 * r); }
function wp(x, y, z){ return proj(new THREE.Vector3(x, y, z)); }
function txt(s, x, y, size, col, al){ g2.font = `900 ${size}px ${SANS}`; g2.textAlign = al || 'center'; g2.textBaseline = 'middle'; g2.lineJoin = 'round'; g2.lineWidth = size * 0.22; g2.strokeStyle = '#0b1220'; g2.strokeText(s, x, y); g2.fillStyle = col; g2.fillText(s, x, y); }
const _p = new THREE.Vector3();
function wl(o, x, y, z){ o.updateWorldMatrix(true, false); return proj(o.localToWorld(_p.set(x, y, z))); }
function along(P, f){ let L = 0; const sg = []; for (let i = 1; i < P.length; i++){ const q = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); sg.push(q); L += q; } let r = f * L;
  for (let i = 0; i < sg.length; i++){ if (r <= sg[i]){ const k = sg[i] ? r / sg[i] : 0; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; } r -= sg[i]; } return P[P.length - 1]; }
function path(P){ g2.beginPath(); g2.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) g2.lineTo(P[i][0], P[i][1]); }
function heart(x, y, s){ g2.beginPath(); g2.moveTo(x, y + 0.35 * s); g2.bezierCurveTo(x - 1.1 * s, y - 0.35 * s, x - 0.45 * s, y - 1.0 * s, x, y - 0.45 * s); g2.bezierCurveTo(x + 0.45 * s, y - 1.0 * s, x + 1.1 * s, y - 0.35 * s, x, y + 0.35 * s); g2.closePath(); }
function drawFollow(a){ if (a <= 0) return; const s = E.out(Math.min(1, a * 1.4)), x = W / 2, y = 1480; g2.save(); g2.globalAlpha = a; g2.translate(x, y); g2.scale(0.8 + 0.2 * s, 0.8 + 0.2 * s);
  g2.fillStyle = 'rgba(255,255,255,0.96)'; g2.beginPath(); g2.roundRect(-330, -75, 660, 150, 75); g2.fill(); g2.lineWidth = 6; g2.strokeStyle = '#0b1220'; g2.stroke();
  g2.fillStyle = '#E9C3A0'; g2.fillRect(-300, -50, 100, 96); g2.fillStyle = '#3A2616'; g2.fillRect(-304, -58, 108, 30); g2.fillStyle = '#111'; g2.fillRect(-282, -14, 14, 20); g2.fillRect(-232, -14, 14, 20); g2.fillStyle = '#a8463f'; g2.fillRect(-229, -30, 7, 50);
  g2.lineWidth = 3; g2.strokeStyle = '#0b1220'; g2.strokeRect(-300, -50, 100, 96);
  g2.font = `900 44px ${SANS}`; g2.textAlign = 'left'; g2.textBaseline = 'middle'; g2.fillStyle = '#0b1220'; g2.fillText('FOLGEN', -175, -18); g2.font = `900 30px ${SANS}`; g2.fillStyle = '#e8402a'; g2.fillText('FÜR MEHR BEN', -175, 24);
  const ph = (T * 2.2) % 1, bt = ph < 0.2 ? Math.sin(ph / 0.2 * PI) : 0; heart(240, 6, 44 * (1 + 0.2 * bt)); g2.fillStyle = '#ff3b4a'; g2.fill(); g2.lineWidth = 5; g2.strokeStyle = '#0b1220'; g2.stroke(); g2.restore(); }

/* ---------- Effekte: Stromschlag, Aufprall-Striche, Beschriftungen ---------- */
function bolt(P, a, amp, ph){ if (a <= 0 || P.some(p => !p)) return; const N = 30, pts = [];
  for (let i = 0; i <= N; i++){ const f = i / N, q = along(P, f), q2 = along(P, Math.min(1, f + 0.02)), q0 = along(P, Math.max(0, f - 0.02)); let nx = -(q2[1] - q0[1]), ny = q2[0] - q0[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const o = (i === 0 || i === N) ? 0 : amp * (Math.sin(i * 2.3 + ph) * 0.6 + Math.sin(i * 5.1 - ph * 1.7) * 0.4); pts.push([q[0] + nx * o, q[1] + ny * o]); }
  g2.save(); g2.globalAlpha = a; g2.lineJoin = 'round'; g2.lineCap = 'round'; g2.globalCompositeOperation = 'lighter';
  path(pts); g2.strokeStyle = 'rgba(90,170,255,0.35)'; g2.lineWidth = 34; g2.stroke(); g2.strokeStyle = 'rgba(150,210,255,0.7)'; g2.lineWidth = 14; g2.stroke();
  g2.globalCompositeOperation = 'source-over'; g2.strokeStyle = '#f4fbff'; g2.lineWidth = 5; g2.stroke(); g2.restore(); }
function hitLines(x, y, r, a){ if (a <= 0) return; g2.save(); g2.globalAlpha = a; g2.lineCap = 'round';
  for (let i = 0; i < 10; i++){ const an = i / 10 * PI * 2 + 0.3, r1 = r * 0.55, r2 = r; g2.beginPath(); g2.moveTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); g2.lineTo(x + Math.cos(an) * r2, y + Math.sin(an) * r2);
    g2.strokeStyle = '#0b1220'; g2.lineWidth = 16; g2.stroke(); g2.strokeStyle = '#ffd23c'; g2.lineWidth = 8; g2.stroke(); } g2.restore(); }
function callout(p, text, dx, dy, col, a, size){ if (!p || a <= 0) return; g2.save(); g2.globalAlpha = a; const x2 = p[0] + dx, y2 = p[1] + dy;
  g2.lineCap = 'round'; g2.strokeStyle = '#0b1220'; g2.lineWidth = 12; g2.beginPath(); g2.moveTo(p[0], p[1]); g2.lineTo(x2, y2); g2.stroke();
  g2.strokeStyle = col; g2.lineWidth = 5; g2.beginPath(); g2.moveTo(p[0], p[1]); g2.lineTo(x2, y2); g2.stroke();
  g2.fillStyle = col; g2.beginPath(); g2.arc(p[0], p[1], 12, 0, PI * 2); g2.fill(); g2.lineWidth = 4; g2.strokeStyle = '#0b1220'; g2.stroke();
  txt(text, x2 + (dx >= 0 ? 16 : -16), y2, size || 46, col, dx >= 0 ? 'left' : 'right'); g2.restore(); }
function armPts(){ const e = ben.el[1]; return [wl(e, 0.14, 0.02, 0.05), wl(e, 0.08, -0.2, 0.18), wl(e, 0.04, -0.42, 0.18), wl(e, 0, -0.6, 0.2), wl(e, 0, -0.72, 0.2)]; }
function ovHook(){
  if (T < IMP) return;
  const e = wl(ben.el[1], 0.15, 0.02, 0.05); const hp = E.out(seg(T, IMP, IMP + 0.35));
  if (e) hitLines(e[0], e[1], 90 + 130 * hp, 1 - seg(T, IMP + 0.25, IMP + 0.5));
  const ba = (1 - seg(T, 3.3, 3.9)) * (0.75 + 0.25 * Math.sin(T * 9)) * seg(T, IMP, IMP + 0.06);
  const P = armPts(); bolt(P, ba, 16, T * 14); bolt(P, ba * 0.7, 11, T * 11 + 2.0);
  if (e) glowDot(e[0], e[1], 120, 'rgba(255,215,80,A)', ba * 0.8);
  const f = P[P.length - 1]; if (f) glowDot(f[0], f[1], 90, 'rgba(140,200,255,A)', ba * 0.9);
}
function ovMus(){ const a = seg(T, 10.4, 10.7); callout(wp(0.95, 5.3, 0.45), 'MUSKELN', -250, -60, '#ff8a7a', a); callout(wp(0.22, 4.0, 0.04), 'NERV', 230, 70, '#ffd23c', seg(T, 10.7, 11.0)); }
function ovElb(){ callout(wp(0.5, 0.35, 0.95), 'NERV', -240, -170, '#ffd23c', seg(T, 12.7, 13.0)); callout(wp(0.5, 0.1, 1.25), 'NUR HAUT', -250, 150, '#7ac8ff', seg(T, 14.3, 14.6)); callout(wp(0.4, 0.4, 0.5), 'KNOCHEN', 250, -120, '#ffffff', seg(T, 13.2, 13.5)); }
function ovSq(){ if (T < SQ) return; const p = wp(0.5, 0.35, 1.1); if (p){ hitLines(p[0], p[1], 90 + 120 * E.out(seg(T, SQ, SQ + 0.3)), 1 - seg(T, SQ + 0.25, SQ + 0.5)); glowDot(p[0], p[1], 160, 'rgba(255,70,50,A)', 0.8 * (1 - seg(T, 17.6, 18.4))); } }
