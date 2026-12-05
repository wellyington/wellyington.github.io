/* Marbella VIP Ride — "The Quiet Arrival"
   One car, always on stage. The camera is the narrator. */
import * as THREE from 'three';
import { GLTFLoader } from './vendor/GLTFLoader.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const D2R = Math.PI / 180;

const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COARSE = matchMedia('(pointer: coarse)').matches;
const mqMobile = matchMedia('(max-width: 980px)');
let MOBILE = mqMobile.matches;

const BG = new THREE.Color(0x070708);
const GOLD = new THREE.Color(0xd8b45f);
const GOLD_HI = new THREE.Color(0xf4dd9a);

let ready = false;
/* ───────────── UI (works even without WebGL) ───────────── */
initUI();

/* ───────────── renderer ───────────── */
const canvas = $('#stage');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.body.classList.add('no-gl');
  finishLoading();
  throw e;
}
const MAX_DPR = COARSE ? 1.5 : 1.75;
let dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
renderer.setPixelRatio(dpr);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0;

const scene = new THREE.Scene();
scene.background = BG;
scene.fog = new THREE.Fog(BG, 20, 60);
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 600);

/* ── a night studio, built only to be reflected ── */
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = (() => {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.BoxGeometry(60, 30, 60), new THREE.MeshBasicMaterial({ color: 0x030303, side: THREE.BackSide })));
  const strip = (w, h, hex, k, p, r) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...p); m.rotation.set(...r); s.add(m);
  };
  strip(26, 1.3, 0xffffff, 3.2, [0, 10, -2.6], [Math.PI / 2, 0, 0]);   // twin overhead softboxes
  strip(26, 1.3, 0xffffff, 3.2, [0, 10, 2.6], [Math.PI / 2, 0, 0]);
  strip(40, 0.7, 0xe0a94a, 3.0, [0, 2.4, -16], [0, 0, 0]);           // the gold line, on both flanks
  strip(40, 0.7, 0xe0a94a, 3.0, [0, 2.4, 16], [0, Math.PI, 0]);
  strip(8, 12, 0xbfd0ff, .55, [-20, 5, 0], [0, Math.PI / 2, 0]);     // cool front fill
  strip(8, 12, 0xfff1dc, 1.1, [20, 5, 0], [0, -Math.PI / 2, 0]);     // warm rear fill
  strip(30, 30, 0x1a1712, 1, [0, -2, 0], [-Math.PI / 2, 0, 0]);       // floor bounce
  return pmrem.fromScene(s, 0.035).texture;
})();

/* ───────────── world ───────────── */
const world = new THREE.Group(); scene.add(world);
const carRoot = new THREE.Group(); world.add(carRoot);

/* floor: lacquered black, a pool of light, a faint cartographer's grid */
const groundMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: {
    uBase: { value: new THREE.Color(0x0d0c0b) }, uBg: { value: BG }, uGold: { value: GOLD },
    uGrid: { value: .08 }, uAlpha: { value: 1 }, uNear: { value: 20 }, uFar: { value: 60 },
  },
  vertexShader: /* glsl */`varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: /* glsl */`
    uniform vec3 uBase,uBg,uGold; uniform float uGrid,uAlpha,uNear,uFar; varying vec3 vW;
    void main(){
      vec2 p=vW.xz; float d=length(p*vec2(.62,1.));
      vec3 c=uBase*(.35+1.5*exp(-d*d*.018));
      vec2 q=p/4.; vec2 g=abs(fract(q-.5)-.5)/fwidth(q); float ln=1.-min(min(g.x,g.y),1.);
      c+=uGold*ln*uGrid*exp(-d*.022);
      float f=smoothstep(uNear,uFar,distance(vW,cameraPosition));
      c=mix(c,uBg,f);
      gl_FragColor=vec4(c, mix(uAlpha,1.,f));
      #include <colorspace_fragment>
    }`,
});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), groundMat);
ground.rotation.x = -Math.PI / 2; ground.renderOrder = 1; world.add(ground);

/* a slow key light that drags a glint across the lacquer */
const key = new THREE.DirectionalLight(0xfff0d8, 0); scene.add(key); scene.add(key.target);

/* glow sprite texture */
const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.18, 'rgba(255,255,255,.55)');
  r.addColorStop(.5, 'rgba(255,255,255,.08)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const glows = [];
const addGlow = (x, y, z, hex, s, k) => {
  const m = new THREE.SpriteMaterial({ map: glowTex, color: hex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 });
  const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.setScalar(s); sp.userData.k = k;
  carRoot.add(sp); glows.push(sp);
};
[-.7, .7].forEach(z => { addGlow(-2.6, .73, z, 0xfff1d6, 1.25, 1); addGlow(-2.62, .73, z, 0xffffff, .35, 1); });
[-.66, .66].forEach(z => addGlow(2.64, .88, z, 0xff2a14, .85, .8));
// anamorphic streaks: the lens flare of a night shoot
const flares = [];
[-.7, .7].forEach(z => {
  const m = new THREE.SpriteMaterial({ map: glowTex, color: 0xffe3b0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 });
  const sp = new THREE.Sprite(m); sp.position.set(-2.66, .73, z); sp.scale.set(3.4, .07, 1); carRoot.add(sp); flares.push(sp);
});

/* headlight wash on the floor */
const beamMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uK: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uK; varying vec2 vUv;
    void main(){ float x=vUv.x; float w=.16+.84*x; float y=abs(vUv.y-.5)*2.;
      float a=(1.-smoothstep(w*.55,w,y))*smoothstep(0.,.08,x)*pow(1.-x,1.6);
      gl_FragColor=vec4(vec3(1.,.86,.62)*a*uK,1.); }`,
});
const beam = new THREE.Mesh(new THREE.PlaneGeometry(12, 7), beamMat);
beam.rotation.set(-Math.PI / 2, 0, Math.PI); beam.position.set(-2.7 - 6, .006, 0); beam.renderOrder = 3;
carRoot.add(beam);

/* light rails: gold dashes streaming past — the car is "moving" while standing still */
const dashes = (() => {
  const lanes = [-2.35, 2.35, -5.6, 5.6], per = MOBILE ? 9 : 14, LEN = 64;
  const base = new THREE.PlaneGeometry(1.8, .035); base.rotateX(-Math.PI / 2);
  const geo = new THREE.InstancedBufferGeometry(); geo.index = base.index; geo.attributes.position = base.attributes.position;
  const off = [], lane = [], k = [];
  lanes.forEach((z, li) => { for (let i = 0; i < per; i++) { off.push(i * LEN / per + Math.random() * 1.5); lane.push(z); k.push(li < 2 ? .8 : .28); } });
  geo.setAttribute('aOff', new THREE.InstancedBufferAttribute(new Float32Array(off), 1));
  geo.setAttribute('aLane', new THREE.InstancedBufferAttribute(new Float32Array(lane), 1));
  geo.setAttribute('aK', new THREE.InstancedBufferAttribute(new Float32Array(k), 1));
  geo.instanceCount = off.length;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uLen: { value: LEN }, uO: { value: 0 }, uC: { value: GOLD } },
    vertexShader: `attribute float aOff,aLane,aK; uniform float uT,uLen; varying float vA;
      void main(){ float x=mod(aOff+uT,uLen)-uLen*.5; vec3 p=position; p.x+=x; p.z+=aLane; p.y=.004;
        vA=(1.-smoothstep(uLen*.12,uLen*.5,abs(x)))*aK; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `uniform float uO; uniform vec3 uC; varying float vA; void main(){ gl_FragColor=vec4(uC*vA*uO,1.); }`,
  });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = 2; world.add(m);
  return mat;
})();

/* drifting motes */
const motes = (() => {
  const n = MOBILE ? 160 : 420, p = new Float32Array(n * 3), s = new Float32Array(n);
  for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 26; p[i * 3 + 1] = Math.random() * 6; p[i * 3 + 2] = (Math.random() - .5) * 18; s[i] = .4 + Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uO: { value: 0 }, uPR: { value: dpr } },
    vertexShader: `attribute float aS; uniform float uT,uPR; varying float vA;
      void main(){ vec3 p=position; p.y=mod(p.y+uT*.12*aS,6.); p.x+=sin(uT*.2+p.y)*.3;
        vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=aS*uPR*26./-mv.z; vA=smoothstep(0.,1.,p.y)*(1.-smoothstep(4.,6.,p.y));
        gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float uO; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,0.,d)*vA*uO; gl_FragColor=vec4(vec3(1.,.82,.5)*a,1.); }`,
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; world.add(pts);
  return { mat, pts };
})();

/* ───────────── the coast, drawn in gold ───────────── */
const K = 40, LON0 = -4.885, LAT0 = 36.505, COSL = Math.cos(36.5 * D2R);
const proj = (lon, lat) => new THREE.Vector3((lon - LON0) * COSL * K, .012, -(lat - LAT0) * K);
const DEST = {
  banus: ['Puerto Banús', -4.953, 36.487], benahavis: ['Benahavís', -5.046, 36.523], estepona: ['Estepona', -5.146, 36.427],
  manilva: ['Manilva', -5.250, 36.376], agp: ['Málaga Airport', -4.499, 36.675], sotogrande: ['Sotogrande', -5.270, 36.289],
  malaga: ['Málaga', -4.421, 36.721], ronda: ['Ronda', -5.167, 36.742], gibraltar: ['Gibraltar', -5.354, 36.140],
  tarifa: ['Tarifa', -5.604, 36.013], granada: ['Granada', -3.599, 37.177], seville: ['Seville', -5.984, 37.389],
  portugal: ['Portugal', -7.93, 37.02],
};
const COAST = [[-6.29, 36.53], [-6.09, 36.28], [-5.92, 36.19], [-5.77, 36.09], [-5.604, 36.013], [-5.50, 36.05], [-5.44, 36.10], [-5.43, 36.15], [-5.40, 36.175], [-5.37, 36.16], [-5.355, 36.12], [-5.345, 36.11], [-5.34, 36.15], [-5.31, 36.21], [-5.27, 36.29], [-5.23, 36.36], [-5.145, 36.42], [-5.05, 36.465], [-4.953, 36.483], [-4.885, 36.505], [-4.80, 36.50], [-4.74, 36.49], [-4.68, 36.49], [-4.62, 36.54], [-4.57, 36.59], [-4.50, 36.62], [-4.47, 36.68], [-4.42, 36.712], [-4.30, 36.72], [-4.10, 36.74], [-3.88, 36.745], [-3.70, 36.73], [-3.52, 36.72], [-3.30, 36.74], [-3.0, 36.75]];
const mapGroup = new THREE.Group(); world.add(mapGroup);
const coastMat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0, depthWrite: false });
{
  const pts = new THREE.CatmullRomCurve3(COAST.map(([a, b]) => proj(a, b))).getPoints(400);
  const cl = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), coastMat); cl.renderOrder = 4; mapGroup.add(cl);
}
const routes = {};
for (const [key, [name, lon, lat]] of Object.entries(DEST)) {
  const end = proj(lon, lat), start = new THREE.Vector3(0, .012, 0);
  const mid = start.clone().lerp(end, .5); const n = new THREE.Vector3(-(end.z - start.z), 0, end.x - start.x).normalize();
  if (n.z > 0) n.negate();                     // bulge inland
  mid.addScaledVector(n, end.distanceTo(start) * .14);
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const mat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0, depthWrite: false });
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(80)), mat);
  line.renderOrder = 4; mapGroup.add(line);
  routes[key] = { name, end, curve, mat, hot: 0 };
}
const cityDots = (() => {
  const keys = Object.keys(DEST).filter(k => k !== 'portugal');
  const g = new THREE.BufferGeometry().setFromPoints(keys.map(k => routes[k].end));
  const m = new THREE.PointsMaterial({ color: GOLD_HI, size: MOBILE ? 4 : 5, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false });
  const p = new THREE.Points(g, m); p.renderOrder = 6; mapGroup.add(p); return m;
})();
const home = new THREE.Mesh(new THREE.RingGeometry(.9, 1.05, 64), new THREE.MeshBasicMaterial({ color: GOLD_HI, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
home.rotation.x = -Math.PI / 2; home.position.y = .02; home.renderOrder = 6; mapGroup.add(home);
const pulse = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: GOLD_HI, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
pulse.scale.setScalar(2.4); pulse.renderOrder = 7; mapGroup.add(pulse);

/* HTML labels for the map */
const labelLayer = $('#labels');
const labels = [{ key: 'home', el: mkLabel('Marbella', 'home'), pos: new THREE.Vector3(0, 0, 0) }];
for (const [k, r] of Object.entries(routes)) labels.push({ key: k, el: mkLabel(r.name), pos: r.end });
function mkLabel(t, cls = '') { const e = document.createElement('span'); e.className = 'lbl ' + cls; e.textContent = t; labelLayer.appendChild(e); return e; }

/* ───────────── the car ───────────── */
let contactShadow = null, mirror = null, headMats = [], tailMats = [], wheels = [], wheelAng = 0;
const loader = new GLTFLoader();
const pctEl = $('#loaderPct'), revealEl = $('#loaderReveal');
let shownPct = 0;
const setPct = p => { shownPct = Math.max(shownPct, p); pctEl.textContent = String(Math.round(shownPct * 100)).padStart(3, '0'); revealEl.style.clipPath = `inset(0 ${100 - shownPct * 100}% 0 0)`; };
setPct(.04);
async function readWithProgress(res, est) {
  const total = +res.headers.get('content-length') || 0, enc = res.headers.get('content-encoding');
  const expected = total && !enc ? total : est;
  if (!res.body || !res.body.getReader) return new Uint8Array(await res.arrayBuffer());
  const reader = res.body.getReader(), chunks = []; let got = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; setPct(.04 + .86 * Math.min(1, got / expected)); }
  const out = new Uint8Array(got); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; } return out;
}
async function fetchModel() {
  // 1) binary GLB (GitHub Pages / any normal host)
  try {
    const r = await fetch('assets/maybach.glb');
    if (r.ok) { const u = await readWithProgress(r, 3.8e6); if (u[0] === 0x67 && u[1] === 0x6c && u[2] === 0x54 && u[3] === 0x46) return u.buffer; }
  } catch (e) { /* fall through */ }
  // 2) base64 text copy, for hosts that refuse .glb
  const r = await fetch('assets/maybach.json');
  if (!r.ok) throw new Error('model ' + r.status);
  const { glb } = JSON.parse(new TextDecoder().decode(await readWithProgress(r, 4.9e6)));
  const bin = atob(glb), buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  return buf.buffer;
}
fetchModel()
  .then(buf => new Promise((ok, no) => loader.parse(buf, '', ok, no)))
  .then(gltf => {
    const car = gltf.scene;
    dressCar(car);
    carRoot.add(car);
    wheels = splitWheels(car);
    contactShadow = bakeShadow(car);
    if (!COARSE && !MOBILE) {                // lacquered-floor reflection on desktop only
      mirror = car.clone(); mirror.scale.y = -1; mirror.traverse(o => { if (o.isMesh) o.renderOrder = 0; });
      mirror.traverse(o => { if (o.userData.wheel) wheels.push(o); });
      carRoot.add(mirror); groundMat.uniforms.uAlpha.value = .9;
    }
    renderer.compile(scene, camera);
    setPct(1);
    setTimeout(finishLoading, 380);
  })
  .catch(err => { console.error('[VIP Ride] model failed:', err); finishLoading(); });

function dressCar(root) {
  const paint = new THREE.MeshPhysicalMaterial({ color: 0x040405, metalness: .6, roughness: .3, clearcoat: 1, clearcoatRoughness: .035, envMapIntensity: 1.5 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xeeeae2, metalness: 1, roughness: .07, envMapIntensity: 1.3 });
  const rim = new THREE.MeshStandardMaterial({ color: 0xd8d6d2, metalness: 1, roughness: .16 });
  const plastic = new THREE.MeshStandardMaterial({ color: 0x09090a, metalness: .2, roughness: .6 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x030303, metalness: .1, roughness: .22, envMapIntensity: 1.2 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x08080a, metalness: 0, roughness: .03, transparent: true, opacity: .62, envMapIntensity: 2.2, depthWrite: false });
  const head = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2dc, emissiveIntensity: 0 });
  const tail = new THREE.MeshStandardMaterial({ color: 0x400000, emissive: 0xff1a0e, emissiveIntensity: 0 });
  headMats = [head]; tailMats = [tail];
  root.traverse(o => {
    if (!o.isMesh) return;
    const n = o.material.name;
    o.userData.src = n;
    const map = {
      'Car_Paint_With_Flakes': paint, 'Car_paint': paint, 'Car_Paint': paint,
      'Car_chrome': chrome, 'Material_2125663093': rim, 'Material.006': new THREE.MeshStandardMaterial({ color: 0x8a8a8a, metalness: 1, roughness: .35 }),
      'Material_2125663092': new THREE.MeshStandardMaterial({ color: 0x1b1b1c, metalness: .8, roughness: .4 }),
      'Car_plastic_dark': plastic, 'Material_2125663076': trim, 'Glass': glass,
      'Car_Paint.001': head, 'Material.001': tail,
      'Red_car_lights_glass': new THREE.MeshStandardMaterial({ color: 0x3a0303, metalness: .1, roughness: .18 }),
    };
    if (n === 'Material.004') { o.visible = false; return; }
    if (map[n]) o.material = map[n]; else if (o.material.envMapIntensity !== undefined) o.material.envMapIntensity = 1.1;
    if (n === 'Glass') o.renderOrder = 5;
  });
}


/* The model ships with wheels welded into shared meshes. Cut them out into four pivots so they can roll. */
function splitWheels(car) {
  car.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(car.matrixWorld).invert();
  const meshes = []; car.traverse(o => { if (o.isMesh && o.visible) meshes.push(o); });
  const toCar = m => new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld);
  // hubs from the rim material
  const rim = meshes.find(m => m.userData.src === 'Material_2125663092');   // wheel faces
  if (!rim) return [];
  const M = toCar(rim), p = rim.geometry.attributes.position, v = new THREE.Vector3();
  const boxes = {};
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(M);
    const k = (v.x < 0 ? 'F' : 'R') + (v.z < 0 ? 'L' : 'R');
    (boxes[k] ||= new THREE.Box3()).expandByPoint(v);
  }
  const hubs = Object.entries(boxes).map(([k, b]) => {
    const c = b.getCenter(new THREE.Vector3());
    return { k, c, zOut: Math.sign(c.z) };
  });
  const yC = hubs.reduce((a, h) => a + h.c.y, 0) / hubs.length;   // wheel centre height = rolling radius
  hubs.forEach(h => h.c.y = yC);
  const R = yC * 1.06, ZIN = .55;
  const SRC = new Set(['Material_2125663092', 'Car_plastic_dark', 'Car_chrome']);   // calipers (…093) stay put
  const groups = hubs.map(h => { const g = new THREE.Group(); g.position.copy(h.c); g.userData.wheel = true; g.userData.r = yC; car.add(g); return g; });
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const inWheel = (q, h) => Math.abs(q.z) > ZIN && Math.sign(q.z) === h.zOut && Math.hypot(q.x - h.c.x, q.y - h.c.y) < R;
  for (const mesh of meshes) {
    if (!SRC.has(mesh.userData.src)) continue;
    const g = mesh.geometry, pos = g.attributes.position, nor = g.attributes.normal, idx = g.index;
    if (!idx) continue;
    const Mm = toCar(mesh), Nm = new THREE.Matrix3().getNormalMatrix(Mm);
    const keep = [], take = hubs.map(() => []);
    for (let t = 0; t < idx.count; t += 3) {
      const i0 = idx.getX(t), i1 = idx.getX(t + 1), i2 = idx.getX(t + 2);
      a.fromBufferAttribute(pos, i0).applyMatrix4(Mm); b.fromBufferAttribute(pos, i1).applyMatrix4(Mm); c.fromBufferAttribute(pos, i2).applyMatrix4(Mm);
      let hit = -1;
      for (let w = 0; w < hubs.length; w++) if (inWheel(a, hubs[w]) && inWheel(b, hubs[w]) && inWheel(c, hubs[w])) { hit = w; break; }
      if (hit < 0) keep.push(i0, i1, i2); else take[hit].push(i0, i1, i2);
    }
    if (keep.length === idx.count) continue;
    take.forEach((list, w) => {
      if (!list.length) return;
      const n = list.length, P = new Float32Array(n * 3), N = new Float32Array(n * 3), q = new THREE.Vector3();
      for (let j = 0; j < n; j++) {
        q.fromBufferAttribute(pos, list[j]).applyMatrix4(Mm).sub(hubs[w].c); P.set([q.x, q.y, q.z], j * 3);
        if (nor) { q.fromBufferAttribute(nor, list[j]).applyMatrix3(Nm).normalize(); N.set([q.x, q.y, q.z], j * 3); }
      }
      const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(P, 3));
      if (nor) wg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); else wg.computeVertexNormals();
      const wm = new THREE.Mesh(wg, mesh.material); wm.renderOrder = mesh.renderOrder; groups[w].add(wm);
    });
    const ng = g.clone(); ng.setIndex(keep); mesh.geometry = ng;
  }
  return groups;
}

function bakeShadow(car) {
  const W = 256, H = 140, hw = 4, hh = hw * H / W;
  const rt = new THREE.WebGLRenderTarget(W, H);
  const cam = new THREE.OrthographicCamera(-hw, hw, hh, -hh, 2.35, 3.2);
  cam.up.set(0, 0, -1); cam.position.set(0, 3, 0); cam.lookAt(0, 0, 0);
  const s = new THREE.Scene(); s.background = new THREE.Color(0xffffff);
  const holder = car.parent; s.add(car); s.overrideMaterial = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
  const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
  renderer.setRenderTarget(rt); renderer.render(s, cam); renderer.setRenderTarget(null);
  renderer.toneMapping = tm; holder.add(car);
  const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); rt.dispose();
  const a = new Float32Array(W * H); for (let i = 0; i < W * H; i++) a[i] = 1 - px[i * 4] / 255;
  const blur = (src, r) => {
    let out = new Float32Array(src.length), tmp = new Float32Array(src.length);
    for (let pass = 0; pass < 3; pass++) {
      const inp = pass === 0 ? src : out;
      for (let y = 0; y < H; y++) { let acc = 0; for (let x = -r; x <= r; x++) acc += inp[y * W + clamp(x, 0, W - 1)];
        for (let x = 0; x < W; x++) { tmp[y * W + x] = acc / (2 * r + 1); acc += inp[y * W + clamp(x + r + 1, 0, W - 1)] - inp[y * W + clamp(x - r, 0, W - 1)]; } }
      const o2 = new Float32Array(src.length);
      for (let x = 0; x < W; x++) { let acc = 0; for (let y = -r; y <= r; y++) acc += tmp[clamp(y, 0, H - 1) * W + x];
        for (let y = 0; y < H; y++) { o2[y * W + x] = acc / (2 * r + 1); acc += tmp[clamp(y + r + 1, 0, H - 1) * W + x] - tmp[clamp(y - r, 0, H - 1) * W + x]; } }
      out = o2;
    }
    return out;
  };
  const tight = blur(a, 2), soft = blur(a, 9);
  const data = new Uint8Array(W * H * 4);
  for (let i = 0; i < W * H; i++) { const v = clamp(tight[i] * .55 + soft[i] * .6, 0, 1); data[i * 4 + 1] = v * 255; data[i * 4 + 3] = 255; }
  const tex = new THREE.DataTexture(data, W, H); tex.needsUpdate = true; tex.magFilter = tex.minFilter = THREE.LinearFilter;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, hh * 2), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: tex, transparent: true, depthWrite: false, opacity: .92 }));
  m.rotation.x = -Math.PI / 2; m.position.y = .008; m.renderOrder = 2; carRoot.add(m);
  return m;
}

/* ───────────── camera choreography ───────────── */
// az: 180 = facing the grille (car points to −X). sx>0 nudges the car right, sy>0 nudges it up.
const SHOTS = {
  arrival:  { az: 148, el: 7,  d: 11,   t: [0, .62, 0],   fov: 28, sx: .32, sy: 0 },
  welcome:  { az: 99,  el: 9,  d: 10,   t: [.4, .78, 0],  fov: 30, sx: .42, sy: 0 },
  services: { az: 160, el: 11, d: 5.4,  t: [-2.1, .72, .5], fov: 30, sx: .38, sy: 0 },
  fleet:    { az: 90,  el: 5,  d: 13,   t: [0, .7, 0],    fov: 28, sx: .12, sy: .3 },
  routes:   { az: 90,  el: 89, d: 92,   t: [-4, 0, 1],    fov: 30, sx: .3, sy: 0 },
  rates:    { az: 22,  el: 9,  d: 6.2,  t: [2.3, .82, 0], fov: 30, sx: .3, sy: 0 },
  reserve:  { az: 180, el: 3.5, d: 11,  t: [0, .62, 0],   fov: 28, sx: .4, sy: 0 },
  foot:     { az: 212, el: 16, d: 12,   t: [0, .5, 0],    fov: 30, sx: 0, sy: .12 },
};
function shotFor(name, aspect) {
  const s = SHOTS[name], o = { ...s, t: [...s.t] };
  if (aspect < 1.05) {                    // portrait: car lives in the top band, copy below
    const m = 1 + (1.05 - aspect) * .95;
    o.d = s.d * m; o.fov = s.fov + 6; o.sx = 0; o.sy = .47;
    const tune = { arrival: [1, .5], welcome: [1.02, .52], services: [1.05, .52], fleet: [1.05, .56], rates: [1.18, .52], reserve: [.95, .56], foot: [1, .2] }[name];
    if (tune) { o.d *= tune[0]; o.sy = tune[1]; }
    if (name === 'routes') { o.d = 40 / (2 * Math.tan((o.fov / 2) * D2R) * aspect); o.t = [-4, 0, 2]; o.sy = .4; }
  }
  return o;
}

let sections = [], ranges = [];
function measure() {
  sections = $$('[data-cam]');
  const vh = innerHeight;
  ranges = sections.map(el => {
    const top = el.offsetTop, h = el.offsetHeight, pad = Math.min(h * .5, vh * .32);
    const a = top + pad, b = top + h - pad;
    return a < b ? [a, b] : [top + h / 2, top + h / 2];
  });
}
function scrollIndex() {
  const c = scrollY + innerHeight * .5;
  if (c <= ranges[0][1]) return 0;
  for (let i = 0; i < ranges.length - 1; i++) {
    const [, e] = ranges[i], [s2] = ranges[i + 1];
    if (c <= e) return i;
    if (c < s2) return i + ease((c - e) / (s2 - e));
  }
  return ranges.length - 1;
}
function blendShot(idx, aspect) {
  const i = Math.floor(idx), f = idx - i;
  const A = shotFor(sections[i].dataset.cam, aspect), B = shotFor(sections[Math.min(i + 1, sections.length - 1)].dataset.cam, aspect);
  let da = ((B.az - A.az + 540) % 360) - 180;
  return {
    az: A.az + da * f, el: lerp(A.el, B.el, f), d: Math.exp(lerp(Math.log(A.d), Math.log(B.d), f)),
    t: A.t.map((v, k) => lerp(v, B.t[k], f)), fov: lerp(A.fov, B.fov, f), sx: lerp(A.sx, B.sx, f), sy: lerp(A.sy, B.sy, f),
  };
}
function weightOf(name, idx) {
  const j = sections.findIndex(s => s.dataset.cam === name);
  return clamp(1 - Math.abs(idx - j), 0, 1);
}

/* live camera state (starts far and low for the intro) */
const cam = { az: 118, el: 1.5, d: 30, t: [0, .5, 0], fov: 26, sx: .2, sy: 0 };
const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
let dragAz = 0, dragging = false, dragX = 0;

/* ───────────── loop ───────────── */
let W = 0, H = 0, t0 = performance.now(), last = t0, intro = 0, flow = 0, lastScroll = scrollY, vel = 0;
let hotKey = null, hotUser = false, cycleT = 0, cycleI = 0;
const cycleKeys = ['banus', 'estepona', 'agp', 'gibraltar', 'ronda', 'malaga', 'tarifa', 'granada', 'seville', 'sotogrande', 'benahavis', 'manilva'];
const frameTimes = []; let qualityTimer = 0;
const v3 = new THREE.Vector3();

function resize() {
  MOBILE = mqMobile.matches;
  const rc = canvas.getBoundingClientRect(); W = Math.round(rc.width) || innerWidth; H = Math.round(rc.height) || innerHeight;
  renderer.setSize(W, H, false);
  camera.aspect = W / H; camera.updateProjectionMatrix();
  measure();
}
addEventListener('resize', resize, { passive: true });
new ResizeObserver(() => measure()).observe($('#main'));
resize();

renderer.setAnimationLoop(() => {
  const now = performance.now(), dt = Math.min((now - last) / 1000, .05); last = now;
  const time = (now - t0) / 1000;
  if (ready) intro = Math.min(1, intro + dt / 2.4);

  // scroll velocity → road speed
  const sv = (scrollY - lastScroll) / Math.max(dt, .001); lastScroll = scrollY; vel = lerp(vel, sv, .08);

  const aspect = W / H;
  const idx = ready ? scrollIndex() : 0;
  const goal = blendShot(idx, aspect);
  const wFleet = weightOf('fleet', idx), wRoutes = weightOf('routes', idx);

  // pointer parallax + drag
  pointer.sx = lerp(pointer.sx, pointer.x, .05); pointer.sy = lerp(pointer.sy, pointer.y, .05);
  if (!dragging) dragAz *= wFleet > .5 ? .995 : .92;
  goal.az += pointer.sx * 5 * (1 - wRoutes) + dragAz + Math.sin(time * .11) * 2.2 * (1 - wRoutes);
  goal.d *= 1 + Math.sin(time * .07) * .015 * (1 - wRoutes);
  goal.el += pointer.sy * 2.5 * (1 - wRoutes);

  const k = REDUCE ? 1 : 1 - Math.exp(-dt * (ready ? 2.6 : 0.6));
  let da = ((goal.az - cam.az + 540) % 360) - 180; cam.az += da * k;
  cam.el = lerp(cam.el, goal.el, k); cam.d = Math.exp(lerp(Math.log(cam.d), Math.log(goal.d), k));
  cam.t = cam.t.map((v, i) => lerp(v, goal.t[i], k)); cam.fov = lerp(cam.fov, goal.fov, k);
  cam.sx = lerp(cam.sx, goal.sx, k); cam.sy = lerp(cam.sy, goal.sy, k);

  const az = cam.az * D2R, el = clamp(cam.el, -5, 89.5) * D2R;
  camera.position.set(cam.t[0] + cam.d * Math.cos(el) * Math.cos(az), cam.t[1] + cam.d * Math.sin(el), cam.t[2] + cam.d * Math.cos(el) * Math.sin(az));
  camera.up.set(0, 1, 0); camera.lookAt(cam.t[0], cam.t[1], cam.t[2]);
  camera.fov = cam.fov;
  camera.setViewOffset(W, H, -cam.sx * W * .5, cam.sy * H * .5, W, H);
  camera.updateProjectionMatrix();

  // fog & floor fade follow the lens
  scene.fog.near = cam.d + 6; scene.fog.far = cam.d + 38;
  groundMat.uniforms.uNear.value = cam.d + 4; groundMat.uniforms.uFar.value = cam.d + 34;
  groundMat.uniforms.uGrid.value = .07 + wRoutes * .05;

  // the car becomes the pin on the map
  const sc = lerp(1, .3, smooth(wRoutes)); carRoot.scale.setScalar(sc);
  if (mirror) mirror.visible = wRoutes < .6;

  // lights on
  const on = smooth(clamp((intro - .25) / .5, 0, 1)) * (1 - wRoutes * .6);
  renderer.toneMappingExposure = lerp(0, 1.05, smooth(Math.min(1, intro * 1.6)));
  headMats.forEach(m => m.emissiveIntensity = on * 2.4);
  tailMats.forEach(m => m.emissiveIntensity = on * 2.2);
  glows.forEach(g => g.material.opacity = on * g.userData.k * (.85 + Math.sin(time * 1.3) * .04));
  // flares only bloom when the lens faces the lamps
  const facing = clamp(-Math.cos(cam.az * D2R), 0, 1) * clamp(1 - cam.el / 35, 0, 1);
  flares.forEach(f => { f.material.opacity = on * facing * .55 * (.9 + Math.sin(time * 2.1 + f.position.z) * .1); f.scale.x = 2.6 + facing * 1.6; });
  const ka = time * .16;
  key.position.set(Math.cos(ka) * 9, 7, Math.sin(ka) * 9); key.intensity = on * 1.25 * (1 - wRoutes);
  beamMat.uniforms.uK.value = on * .22 * (1 - wRoutes);

  // road + motes
  if (!REDUCE) flow += dt * (5 + Math.min(Math.abs(vel) * .03, 40));
  dashes.uniforms.uT.value = flow;
  // spoke spacing ≈ 0.3 rad: stay under ~0.15 rad/frame even at 30 fps so the rims never strobe backwards
  if (!REDUCE) wheelAng += dt * Math.min(4.4, 3.2 + Math.abs(vel) * .004) * intro;
  for (const w of wheels) w.rotation.z = wheelAng;
  dashes.uniforms.uO.value = intro * (1 - wRoutes) * (1 - wFleet * .5) * .9;
  motes.mat.uniforms.uT.value = time; motes.mat.uniforms.uO.value = intro * (1 - wRoutes) * .7;
  motes.mat.uniforms.uPR.value = dpr;

  // map
  const mo = smooth(wRoutes);
  coastMat.opacity = mo * .75; cityDots.opacity = mo; home.material.opacity = mo * (.6 + .4 * Math.sin(time * 2.4));
  home.scale.setScalar(1 + ((time * .6) % 1) * .8);
  if (mo > .02) {
    if (!hotUser) { cycleT += dt; if (cycleT > 2.4 || !hotKey) { cycleT = 0; setHot(cycleKeys[cycleI++ % cycleKeys.length], false); } }
    for (const [key, r] of Object.entries(routes)) {
      r.hot = lerp(r.hot, key === hotKey ? 1 : 0, .08);
      r.mat.opacity = mo * (.22 + r.hot * .78); r.mat.color.copy(GOLD).lerp(GOLD_HI, r.hot);
    }
    if (hotKey) { const p = (time * .45) % 1; pulse.position.copy(routes[hotKey].curve.getPoint(p)); pulse.material.opacity = mo * Math.sin(p * Math.PI); }
    placeLabels(mo);
  } else { for (const r of Object.values(routes)) r.mat.opacity = 0; pulse.material.opacity = 0; }
  labelLayer.classList.toggle('on', mo > .5);

  renderer.render(scene, camera);
  adaptQuality(dt);
});

function placeLabels(mo) {
  const m = MOBILE ? 14 : 28, top = MOBILE ? 72 : 100, left = MOBILE ? m : W * .46;
  const placed = [];
  for (const l of labels) {
    v3.copy(l.pos); v3.y = .05; v3.project(camera);
    let x = (v3.x * .5 + .5) * W, y = (-v3.y * .5 + .5) * H;
    const out = x < (l.key === 'home' ? 0 : left - 40) || x > W - m - 70 || y < top || y > H - m - 20;
    if (out) {
      const ang = Math.atan2(y - H / 2, x - W / 2); l.el.style.setProperty('--a', ang + 'rad');
      x = clamp(x, left, W - m - 100); y = clamp(y, top, H - m - 24);
      for (const p of placed) if (Math.abs(p[0] - x) < 110 && Math.abs(p[1] - y) < 18) y = p[1] + 20;
      placed.push([x, y]);
    }
    l.el.classList.toggle('edge', out);
    l.el.style.transform = `translate3d(${x + 10}px,${y - 5}px,0)`;
  }
}

function setHot(key, user = true) {
  hotKey = key; if (user) { hotUser = true; cycleT = 0; }
  labels.forEach(l => l.el.classList.toggle('hot', l.key === key));
  $$('#routeList li').forEach(li => li.classList.toggle('hot', li.dataset.dest === key));
}

function adaptQuality(dt) {
  frameTimes.push(dt); if (frameTimes.length > 90) frameTimes.shift();
  qualityTimer += dt; if (qualityTimer < 2 || !ready || intro < 1) return; qualityTimer = 0;
  const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
  if (avg > 1 / 40) {
    if (mirror && mirror.parent) { mirror.parent.remove(mirror); mirror = null; groundMat.uniforms.uAlpha.value = 1; }
    else if (dpr > 1) { dpr = Math.max(1, dpr - .25); renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); }
  }
}

/* ───────────── interaction with the stage ───────────── */
if (!COARSE) addEventListener('pointermove', e => { pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
const fleetEl = $('#fleet');
fleetEl.addEventListener('pointerdown', e => { if (COARSE || e.target.closest('.car,a,button')) return; dragging = true; dragX = e.clientX; fleetEl.setPointerCapture(e.pointerId); fleetEl.style.cursor = 'grabbing'; });
fleetEl.addEventListener('pointermove', e => { if (!dragging) return; dragAz += (e.clientX - dragX) * .35; dragX = e.clientX; });
['pointerup', 'pointercancel'].forEach(ev => fleetEl.addEventListener(ev, () => { dragging = false; fleetEl.style.cursor = ''; }));
if (!COARSE) fleetEl.style.cursor = 'grab';

$$('#routeList li').forEach(li => {
  li.addEventListener('mouseenter', () => setHot(li.dataset.dest));
  li.addEventListener('click', () => setHot(li.dataset.dest));
});
$('#routeList').addEventListener('mouseleave', () => { hotUser = false; });

function finishLoading() {
  ready = true;
  $('#loader').classList.add('done');
  document.body.classList.remove('is-loading');
  setTimeout(() => $$('.sec--hero .rv').forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 120)), 450);
}

/* ───────────── DOM: nav, reveals, menu, accordion, form ───────────── */
function initUI() {
  const bar = $('#bar'), menuBtn = $('#menuBtn'), menu = $('#menu');
  const railNum = $('#railNum'), railName = $('#railName'), railFill = $('#railFill');

  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open); menu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a:not([href^="#"])', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* split section titles into words for a typeset reveal */
  $$('.title').forEach(t => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
          w.appendChild(inner); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(t);
  });

  /* header: hairline progress, tucks away on the way down, returns on the way up */
  let lastY = scrollY, traveling = false;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? y / max : 0;
    bar.classList.toggle('scrolled', y > 40);
    if (!document.body.classList.contains('menu-open') && !traveling) {
      if (y > lastY + 4 && y > innerHeight * .6) bar.classList.add('hide');
      else if (y < lastY - 4 || y < innerHeight * .6) bar.classList.remove('hide');
    }
    lastY = y;
    bar.style.setProperty('--p', p.toFixed(4));
    railFill.style.transform = `scaleY(${p})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  addEventListener('pointermove', e => { if (e.clientY < 96) bar.classList.remove('hide'); }, { passive: true });

  /* scrolling: inertial on desktop wheels, cinematic travel for every in-page link */
  const root = document.documentElement; root.style.scrollBehavior = 'auto';
  const maxY = () => root.scrollHeight - innerHeight;
  const sc = { cur: scrollY, target: scrollY, run: false, tween: null };
  let lastT = performance.now();
  const loop = now => {
    const dt = Math.min(.1, (now - lastT) / 1000); lastT = now;
    if (sc.tween) {
      const tw = sc.tween, k = Math.min(1, (now - tw.t0) / tw.dur);
      const e = k < .5 ? 8 * k ** 4 : 1 - Math.pow(-2 * k + 2, 4) / 2;   // easeInOutQuart
      sc.cur = sc.target = tw.from + (tw.to - tw.from) * e;
      if (k >= 1) { sc.tween = null; setTimeout(() => { traveling = false; }, 120); }
    } else {
      sc.cur += (sc.target - sc.cur) * (1 - Math.exp(-dt * 6.5));   // frame-rate independent glide
      if (Math.abs(sc.target - sc.cur) < .4) sc.cur = sc.target;
    }
    window.scrollTo(0, sc.cur);
    if (sc.tween || sc.cur !== sc.target) requestAnimationFrame(loop); else sc.run = false;
  };
  const kick = () => { if (!sc.run) { sc.run = true; lastT = performance.now(); requestAnimationFrame(loop); } };
  addEventListener('scroll', () => { if (!sc.run) sc.cur = sc.target = scrollY; }, { passive: true });
  if (!COARSE && !REDUCE) {
    addEventListener('wheel', e => {
      if (e.ctrlKey || document.body.classList.contains('menu-open') || e.target.closest('select')) return;
      e.preventDefault(); sc.tween = null;
      const d = e.deltaMode === 1 ? e.deltaY * 36 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      sc.target = clamp(sc.target + d, 0, maxY()); kick();
    }, { passive: false });
  }
  ['touchstart', 'keydown', 'mousedown'].forEach(ev => addEventListener(ev, e => { if (ev !== 'mousedown' || e.target === root) { sc.tween = null; sc.cur = sc.target = scrollY; } }, { passive: true }));
  const travel = y => {
    y = clamp(y, 0, maxY());
    if (REDUCE) { window.scrollTo(0, y); return; }
    const dist = Math.abs(y - scrollY);
    traveling = true; bar.classList.remove('hide');
    sc.tween = { from: scrollY, to: y, t0: performance.now(), dur: clamp(700 + dist * .35, 900, 2200) }; kick();
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1), el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    const go = () => travel(el.offsetTop);
    if (document.body.classList.contains('menu-open')) { setMenu(false); setTimeout(go, 380); } else go();
    history.replaceState(null, '', '#' + id);
  }));

  /* the fleet cards pre-fill the booking form */
  $$('.car__go').forEach(a => a.addEventListener('click', () => { const sel = $('#bookForm').elements.vehicle; sel.value = a.dataset.vehicle; }));

  /* cursor + magnetic controls, desktop only */
  if (!COARSE && matchMedia('(hover:hover)').matches) {
    document.body.classList.add('has-cursor');
    const cur = $('.cursor'), label = $('.cursor__label');
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; cur.classList.remove('gone'); }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('gone'));
    addEventListener('pointerdown', () => cur.classList.add('down')); addEventListener('pointerup', () => cur.classList.remove('down'));
    const step = () => {
      rx += (mx - rx) * .16; ry += (my - ry) * .16;
      cur.style.setProperty('--x', mx + 'px'); cur.style.setProperty('--y', my + 'px');
      cur.style.setProperty('--rx', rx + 'px'); cur.style.setProperty('--ry', ry + 'px');
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    document.addEventListener('pointerover', e => {
      const t = e.target;
      const hot = t.closest('a,button,select,input,.car,.routes li,.index button');
      const drag = !hot && t.closest('#fleet');
      cur.classList.toggle('hover', !!hot);
      cur.classList.toggle('label', !!drag);
      label.textContent = drag ? 'Drag' : '';
    });
    $$('.btn,.bar__menu').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * .18}px,${y * .3}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  const rvObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  $$('.rv').forEach(el => { if (!el.closest('.sec--hero')) rvObs.observe(el); });

  const secs = $$('[data-cam]');
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id, i = secs.indexOf(e.target);
    $$('.bar__nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === id));
    railNum.textContent = String(Math.min(i, 6)).padStart(2, '0');
    railName.textContent = e.target.dataset.name;
    ['fleet', 'routes', 'reserve'].forEach(n => document.body.classList.toggle('at-' + n, id === n || (n === 'reserve' && id === 'foot')));
  }), { rootMargin: '-45% 0px -45% 0px' });
  secs.forEach(s => secObs.observe(s));

  $$('#serviceIndex li').forEach((li, i) => {
    const b = $('button', li);
    if (i === 0) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    b.addEventListener('click', () => {
      const open = !li.classList.contains('open');
      $$('#serviceIndex li').forEach(o => { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); });
      if (open) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  const form = $('#bookForm');
  const d = form.elements.date; const today = new Date(); d.min = today.toISOString().slice(0, 10);
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ['date', 'time', 'from'].forEach(n => { const f = form.elements[n], bad = !f.value.trim(); f.closest('.f').classList.toggle('err', bad); if (bad) ok = false; });
    if (!ok) { form.querySelector('.err input')?.focus(); return; }
    const v = n => form.elements[n].value.trim();
    const dt = new Date(v('date') + 'T00:00');
    const when = isNaN(dt) ? v('date') : dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const msg = [
      'Hello Marbella VIP Ride, I would like to book:',
      `• Service: ${v('service')}`, `• Vehicle: ${v('vehicle')}`, `• Date: ${when} at ${v('time')}`,
      `• Pick-up: ${v('from')}`, v('to') && `• Destination: ${v('to')}`, `• Guests: ${v('guests') || '-'}`, v('name') && `• Name: ${v('name')}`,
    ].filter(Boolean).join('\n');
    const link = document.createElement('a'); link.href = 'https://wa.me/34678681112?text=' + encodeURIComponent(msg);
    link.target = '_blank'; link.rel = 'noopener'; document.body.appendChild(link); link.click(); link.remove();
  });
  form.addEventListener('input', e => e.target.closest('.f')?.classList.remove('err'));
}
