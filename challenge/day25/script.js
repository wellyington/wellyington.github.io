import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

/* ------------------------------------------------------------------
   Quints Design Co. — "Sticker World"
   Illustrations become die-cut paper stickers orbiting a 3D extrusion
   of the Quints star. Every section re-arranges them.
------------------------------------------------------------------- */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
document.body.classList.add('loading');

/* ---------- text splitting ---------- */
$$('.split').forEach(el => {
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = tok; w.append(i); frag.append(w);
        });
        n.replaceWith(frag);
      } else walk(n);
    });
  };
  walk(el);
  $$('.w > span', el).forEach((s, i) => s.style.transitionDelay = (i * 0.055) + 's');
});
const man = $('#manifesto');
man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
const manWords = $$('.w', man);
$$('#clientList li').forEach((li, i) => li.style.setProperty('--d', (i * 0.05) + 's'));

/* ---------- reveal on view ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.2 });
const observeAll = () => $$('.reveal, .split, #clientList').forEach(el => { if (!el.closest('.hero')) io.observe(el); });

/* counters */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const end = +e.target.dataset.count, t0 = performance.now();
  const tick = now => { const k = clamp((now - t0) / 1600); e.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));

/* ---------- smooth scroll ---------- */
let lenis = null;
if (window.Lenis && !reduced) {
  lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); closeMenu();
  lenis ? lenis.scrollTo(t, { duration: 1.6 }) : t.scrollIntoView({ behavior: 'smooth' });
}));

/* ---------- menu ---------- */
const burger = $('#burger');
const menuEl = $('#menu');
function closeMenu() { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); menuEl.setAttribute('aria-hidden', 'true'); lenis?.start(); }
burger.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', open); menuEl.setAttribute('aria-hidden', !open); open ? lenis?.stop() : lenis?.start();
});

/* ---------- cursor ---------- */
const cursor = $('#cursor'); const cpos = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 };
const mouse = { x: 0, y: 0, sx: 0, sy: 0, px: -9, py: -9 };
addEventListener('pointermove', e => {
  cpos.tx = e.clientX; cpos.ty = e.clientY; cursor.classList.add('live');
  mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = -(e.clientY / innerHeight * 2 - 1);
  mouse.px = mouse.x; mouse.py = mouse.y;
}, { passive: true });
$$('a, button, .ind li').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('big'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
});

/* ==================================================================
   THREE
================================================================== */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
camera.position.set(0, 0, 10);
const world = new THREE.Group(); scene.add(world);

scene.add(new THREE.AmbientLight(0xfff4ea, 1.5));
const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 4, 6); scene.add(key);
const rim = new THREE.DirectionalLight(0xffd2b8, 1.4); rim.position.set(-5, -2, -3); scene.add(rim);

let W = 1, H = 1, mobile = false;
function resize() {
  const w = innerWidth, h = innerHeight;
  mobile = w <= 900;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.75 : 2));
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  H = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
  W = H * camera.aspect;
  measure();
}

/* ---------- sticker material ---------- */
const stickerVert = /* glsl */`
  uniform float uBend; uniform float uHalfW; uniform float uPeel;
  varying vec2 vUv; varying float vShade;
  void main(){
    vUv = uv;
    vec3 p = position;
    float nx = p.x / uHalfW;
    p.z += uBend * nx * nx * uHalfW;                  // paper curl
    float corner = max(0.0, (p.x/uHalfW + p.y*2.0) - 1.2);
    p.z += uPeel * corner * corner * 0.5;             // corner peel on hover
    vShade = 1.0 - abs(uBend) * nx * 0.55 - uPeel * corner * 0.25;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const stickerFrag = /* glsl */`
  uniform sampler2D map; uniform float uOpacity; uniform float uShadow; uniform vec3 uBack;
  varying vec2 vUv; varying float vShade;
  void main(){
    if(uShadow > 0.5){
      float a = smoothstep(0.12, 0.85, texture2D(map, vUv, 2.2).a);
      gl_FragColor = vec4(0.18, 0.13, 0.10, a * 0.22 * uOpacity);
      return;
    }
    vec4 t = texture2D(map, vUv);
    if(t.a < 0.5) discard;
    vec3 c = gl_FrontFacing ? t.rgb : uBack;
    gl_FragColor = vec4(c * vShade, uOpacity);
  }`;

const NAMES = ['sofa', 'basket', 'yoga', 'coffee', 'keyring', 'cocktail', 'tarot', 'sneakers', 'icedlatte', 'poolfloat', 'travel'];
const N = NAMES.length;
const stickers = [];
const rnd = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

const manager = new THREE.LoadingManager();
const pctEl = $('#loadPct'); let pctShown = 0, pctTarget = 0;
manager.onProgress = (_, l, t) => pctTarget = Math.round(l / t * 100);
const texLoader = new THREE.TextureLoader(manager);

NAMES.forEach((name, i) => {
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, uBend: { value: 0 }, uHalfW: { value: .5 }, uPeel: { value: 0 }, uOpacity: { value: 1 }, uShadow: { value: 0 }, uBack: { value: new THREE.Color('#efe7da') } },
    vertexShader: stickerVert, fragmentShader: stickerFrag, transparent: true, side: THREE.DoubleSide
  });
  const shMat = mat.clone(); shMat.uniforms = THREE.UniformsUtils.clone(mat.uniforms); shMat.uniforms.uShadow.value = 1; shMat.depthWrite = false;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 24, 1), mat);
  const shadow = new THREE.Mesh(mesh.geometry, shMat);
  shadow.position.set(0.035, -0.055, -0.04); shadow.renderOrder = -1;
  mesh.add(shadow);
  mesh.visible = false;
  world.add(mesh);
  const st = { mesh, shadow, mat, shMat, aspect: 1, idx: i,
    cur: { x: 0, y: -H, z: 0, rx: 0, ry: 0, rz: 0, s: 0, o: 0 }, prevX: 0, prevY: 0, bend: 0, hover: 0 };
  stickers.push(st);
  texLoader.load(`assets/${name}.webp`, tex => {
    tex.colorSpace = THREE.NoColorSpace;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const a = tex.image.width / tex.image.height;
    st.aspect = a;
    mesh.geometry.dispose();
    mesh.geometry = new THREE.PlaneGeometry(a, 1, 24, 1); shadow.geometry = mesh.geometry;
    mat.uniforms.map.value = tex; shMat.uniforms.map.value = tex;
    mat.uniforms.uHalfW.value = shMat.uniforms.uHalfW.value = a / 2;
    mesh.visible = true;
  });
});

/* ---------- the Quints star, extruded ---------- */
const star = new THREE.Group(); world.add(star);
const starCur = { x: 0, y: 0, z: 0, s: 0, rx: 0, ry: 0 };
const starMat = new THREE.MeshStandardMaterial({ color: '#c8775a', roughness: .5, metalness: .05, side: THREE.DoubleSide });
manager.itemStart('star');
fetch('assets/star.svg').then(r => r.text()).then(txt => {
  const data = new SVGLoader().parse(txt);
  const shapes = data.paths.flatMap(p => SVGLoader.createShapes(p));
  const g = new THREE.ExtrudeGeometry(shapes, { depth: 26, bevelEnabled: true, bevelThickness: 8, bevelSize: 4, bevelSegments: 6, curveSegments: 28 });
  g.center(); g.computeBoundingBox();
  const h = g.boundingBox.max.y - g.boundingBox.min.y;
  g.scale(1 / h, -1 / h, 1 / h); g.computeVertexNormals();
  const m = new THREE.Mesh(g, starMat); star.add(m);
  manager.itemEnd('star');
}).catch(() => manager.itemEnd('star'));

/* ==================================================================
   LAYOUTS — one per section. k = progress inside the section (0→1)
================================================================== */
const SVC = [6, 0, 3];                 // tarot (strategy), sofa (website = home), coffee (every-day support)
const IND = [4, 1, 10, 2, 7];          // keyring, basket, travel, yoga, sneakers
let hoverInd = -1, time = 0;

// mobile stages: reserved boxes in the page; returns centre (world y) and height (world units)
const stageEls = {}; $$('[data-stage]').forEach(el => stageEls[el.dataset.stage] = el);
function stage(name, always = false) {
  const el = stageEls[name]; if (!el || (!mobile && !always)) return null;
  const r = el.getBoundingClientRect(); if (!r.height) return null;
  return { cy: (0.5 - (r.top + r.height / 2) / innerHeight) * H, h: r.height / innerHeight * H };
}
const OFF = (i) => S((rnd(i, 30) - .5) * W, -1.2 * H, -3, base() * .5, rnd(i, 31), 0);
const base = () => mobile ? Math.min(0.2 * H, 0.3 * W) : 0.2 * H;
const S = (x, y, z, s, rz = 0, o = 1, rx = 0, ry = 0) => ({ x, y, z, s, rz, o, rx, ry });

const L = {
  hero(k) {
    const sg = stage('hero');
    if (sg) {
      const sz = sg.h * .25;
      return {
        st: stickers.map((_, i) => {
          const a = i / N * Math.PI * 2 + time * 0.07 + k * 1.4;
          return S(Math.cos(a) * .3 * W, sg.cy + Math.sin(a) * sg.h * .3, Math.sin(a + 1.3) * 1.2 - .2,
            sz * (0.8 + rnd(i, 1) * 0.35), (rnd(i, 2) - .5) * .7, 1, 0, Math.sin(a) * .25);
        }),
        star: { x: 0, y: sg.cy, z: .4, s: sg.h * .4, rx: .35, ry: time * .5 + k * 3 }
      };
    }
    const B = base(), cx = mobile ? 0 : 0.25 * W, cy = mobile ? 0.29 * H : -0.03 * H;
    const rx = (mobile ? 0.42 * W : 0.235 * W) * (1 + k * 0.35), ry = (mobile ? 0.09 * H : 0.31 * H) * (1 + k * 0.25);
    return {
      st: stickers.map((_, i) => {
        const a = i / N * Math.PI * 2 + time * 0.07 + k * 1.4;
        return S(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, Math.sin(a + 1.3) * 1.5 - .2,
          B * (0.78 + rnd(i, 1) * 0.42) * (mobile ? .58 : 1), (rnd(i, 2) - .5) * .7, 1, 0, Math.sin(a) * .25);
      }),
      star: { x: cx, y: cy, z: .4, s: mobile ? 0.24 * W : 0.27 * H, rx: .35 + mouse.sy * .3, ry: time * .5 + k * 3 }
    };
  },
  manifesto(k) {
    const B = base(), c = (N - 1) / 2, sp = (mobile ? 0.082 : 0.056) * W * (0.75 + k * 0.45);
    return {
      st: stickers.map((_, i) => {
        const d = i - c;
        return S(d * sp, -0.31 * H - d * d * 0.0045 * H + Math.sin(time + i) * .02, i * 0.04,
          B * (mobile ? .82 : .92), -d * (0.06 + k * 0.05), 1, 0, 0);
      }),
      star: { x: mobile ? 0.33 * W : 0.38 * W, y: mobile ? 0.36 * H : 0.3 * H, z: 0, s: mobile ? .09 * H : .11 * H, rx: .3, ry: time * .7 }
    };
  },
  numbers(k) {
    const B = base(), ex = mobile ? 0.42 * W : 0.47 * W, ey = mobile ? 0.44 * H : 0.41 * H;
    return {
      st: stickers.map((_, i) => {
        // walk around a rectangle frame
        if (mobile) {
          const side = i % 2 ? 1 : -1, j = Math.floor(i / 2);
          return S(side * .41 * W, (j - 2.5) * .19 * H + (k - .5) * .25 * H, -.6, .13 * W, (rnd(i, 3) - .5) * .7, i < 10 ? 1 : 0);
        }
        let u = ((i / N + k * 0.18 + time * 0.004) % 1) * 4, x, y;
        if (u < 1) { x = lerp(-ex, ex, u); y = ey; } else if (u < 2) { x = ex; y = lerp(ey, -ey, u - 1); }
        else if (u < 3) { x = lerp(ex, -ex, u - 2); y = -ey; } else { x = -ex; y = lerp(-ey, ey, u - 3); }
        return S(x, y, -.6, B * (mobile ? .5 : .62), (rnd(i, 3) - .5) * .9, 1);
      }),
      star: { x: 0, y: 0, z: -2, s: 0, rx: 0, ry: time }
    };
  },
  services(k) {
    const B = base(), f = Math.min(2, Math.floor(k * 3)), sub = k * 3 - f, fi = SVC[f];
    const fx = mobile ? 0 : 0.235 * W, fy = mobile ? 0.27 * H : 0;
    let j = 0;
    return {
      st: stickers.map((_, i) => {
        if (i === fi) return S(fx, fy, 1.2, B * (mobile ? 1.25 : 2.1), -0.05 + Math.sin(time * .8) * .03, 1, Math.sin(time * .6) * .06, (sub - .5) * .55);
        if (mobile) return OFF(i);
        const a = (j++) / (N - 1) * Math.PI * 2 + k * 2.2 + time * .05;
        return S(fx + Math.cos(a) * (mobile ? .52 * W : .255 * W), fy + Math.sin(a) * (mobile ? .2 * H : .42 * H), -3.2,
          B * .85, (rnd(i, 4) - .5), mobile ? .55 : .9, 0, 0);
      }),
      star: { x: fx + (mobile ? .26 * W : .16 * W), y: fy + (mobile ? .14 * H : .26 * H), z: 1.8, s: mobile ? .06 * H : .08 * H, rx: .2, ry: time * .9 }
    };
  },
  industries(k) {
    const sg = stage('industries');
    if (sg) return {
      st: stickers.map((_, i) => {
        const p = IND.indexOf(i); if (p < 0) return OFF(i);
        const on = p === hoverInd;
        return S((p - 2) * .19 * W, sg.cy + (on ? sg.h * .08 : 0), on ? .6 : 0, Math.min(.17 * W, sg.h * .62) * (on ? 1.2 : 1),
          on ? 0 : (p % 2 ? .1 : -.1), 1, 0, on ? Math.sin(time * 2) * .15 : 0);
      }),
      star: { x: 0, y: 0, z: -3, s: 0, rx: 0, ry: time }
    };
    const B = base(), rowY = mobile ? 0.3 * H : -0.2 * H, step = mobile ? 0.19 * W : 0.165 * W;
    return {
      st: stickers.map((_, i) => {
        const p = IND.indexOf(i);
        if (p < 0) return S((rnd(i, 5) - .5) * W, 1.1 * H, -4, B * .6, rnd(i, 6), 0);
        const on = p === hoverInd;
        if (mobile) return S((p - 2) * step, rowY + (on ? .04 * H : 0) + Math.sin(time * 1.3 + p) * .03,
          on ? .8 : 0, .16 * W * (on ? 1.25 : 1), on ? 0 : (p % 2 ? .1 : -.1), 1, 0, on ? Math.sin(time * 2) * .15 : 0);
        // desktop: a loose zig-zag column on the right; the hovered one steps forward
        return S(0.31 * W + (p % 2 ? .07 * W : -.03 * W) - (on ? .1 * W : 0), (2 - p) * .16 * H - .03 * H + Math.sin(time * 1.3 + p) * .03,
          on ? 1.4 : -p * .05, B * .95 * (on ? 1.2 : 1), on ? 0 : (p % 2 ? .12 : -.1), 1, 0, on ? Math.sin(time * 2) * .15 : 0);
      }),
      star: { x: 0, y: 0, z: -3, s: 0, rx: 0, ry: time }
    };
  },
  work(k) {
    return {
      st: stickers.map((_, i) => OFF(i)),
      star: { x: mobile ? .36 * W : .43 * W, y: mobile ? .4 * H : .38 * H, z: 0, s: 0, rx: .3, ry: time * .8 + k * 6 }
    };
  },
  process(k) {
    const B = base(), cx = mobile ? 0 : 0.25 * W, cy = mobile ? 0.32 * H : -0.02 * H;
    const shown = k * 1.12 * N;
    return {
      st: stickers.map((_, i) => {
        const z = i * .045;
        if (i < shown) return S(cx + (rnd(i, 7) - .5) * (mobile ? .3 : .16) * W, cy + (rnd(i, 8) - .5) * (mobile ? .06 : .16) * H, z,
          B * (mobile ? .85 : 1.3), (rnd(i, 9) - .5) * 1.1, 1);
        return S(cx + (rnd(i, 7) - .5) * .4 * W, cy + 0.95 * H, z, B * 1.2, rnd(i, 9) * 2, 1);
      }),
      star: { x: cx + (mobile ? .2 * W : .1 * W), y: cy + .17 * H, z: 1, s: k > .86 ? (mobile ? .07 * H : .1 * H) : 0, rx: .3, ry: time * .8 }
    };
  },
  studio(k) {
    if (mobile) return { st: stickers.map((_, i) => OFF(i)), star: { x: 0, y: 0, z: -3, s: 0, rx: 0, ry: time } };
    const B = base();
    return {
      st: stickers.map((_, i) => {
        const side = i % 2 ? 1 : -1, j = Math.floor(i / 2);
        const x = mobile ? side * .46 * W : .41 * W + side * .05 * W;
        return S(x, j * .42 * H - .95 * H + k * .7 * H + (side > 0 ? .2 * H : 0), mobile ? -2.4 : -.4,
          B * (mobile ? .6 : .78), (rnd(i, 10) - .5) * .8, mobile ? .25 : 1);
      }),
      star: { x: 0, y: 0, z: -3, s: 0, rx: 0, ry: time }
    };
  },
  clients(k) {
    if (mobile) return { st: stickers.map((_, i) => OFF(i)), star: { x: 0, y: 0, z: -3, s: 0, rx: 0, ry: time } };
    const B = base();
    return {
      st: stickers.map((_, i) => S((rnd(i, 11) - .5) * 1.05 * W, (rnd(i, 12) - .5) * 1.05 * H + (k - .5) * .5 * H, -3.5 - rnd(i, 13) * 2.5,
        B * .75, (rnd(i, 14) - .5) * 2, mobile ? .3 : .4)),
      star: { x: 0, y: 0, z: -3, s: 0, rx: 0, ry: time }
    };
  },
  faq(k) {
    // desktop: a small sticker cluster under the heading; mobile: clear
    if (mobile) return { st: stickers.map((_, i) => OFF(i)), star: { x: 0, y: 0, z: -3, s: 0, rx: 0, ry: time } };
    const B = base();
    return {
      st: stickers.map((_, i) => {
        if (i > 5) return OFF(i);
        const col = i % 2, row = Math.floor(i / 2);
        return S(-.36 * W + col * .12 * W + (row % 2 ? .04 * W : 0), -.15 * H - row * .14 * H + (k - .5) * .08 * H, -.4, B * .52, (rnd(i, 40) - .5) * .7, 1);
      }),
      star: { x: 0, y: 0, z: -3, s: 0, rx: 0, ry: time }
    };
  },
  contact(k) {
    const sg = stage('contact', true);
    if (sg) return {
      st: stickers.map((_, i) => {
        const a = i / N * Math.PI * 2 - time * .1;
        return S(Math.cos(a) * (mobile ? .38 : .2) * W, sg.cy + Math.sin(a) * sg.h * .32, Math.sin(a) * 1.1, sg.h * (mobile ? .2 : .19), (rnd(i, 15) - .5) * .6, 1);
      }),
      star: { x: 0, y: sg.cy, z: .2, s: sg.h * .36, rx: .3, ry: time * .9 }
    };
    const B = base(), cy = mobile ? .3 * H : .27 * H;
    return {
      st: stickers.map((_, i) => {
        const a = i / N * Math.PI * 2 - time * .1;
        return S(Math.cos(a) * (mobile ? .4 * W : .2 * W), cy + Math.sin(a) * (mobile ? .085 * H : .13 * H), Math.sin(a) * 1.2,
          B * (mobile ? .44 : .52), (rnd(i, 15) - .5) * .6, 1);
      }),
      star: { x: 0, y: cy, z: .2, s: mobile ? .17 * W : .16 * H, rx: .3 + mouse.sy * .3, ry: time * .9 }
    };
  }
};

/* ---------- section geometry ---------- */
const sections = $$('[data-scene]');
let secInfo = [];
function measure() {
  const y = scrollY;
  secInfo = sections.map(el => {
    const r = el.getBoundingClientRect();
    return { el, name: el.dataset.scene, top: r.top + y, h: r.height, bg: new THREE.Color(el.dataset.bg), dark: el.dataset.theme === 'dark' };
  });
}

function sceneState(y) {
  const vh = innerHeight;
  let i = 0;
  for (let n = 0; n < secInfo.length; n++) if (y >= secInfo[n].top - vh * .5) i = n;
  // Transition between section i and i+1 happens as i+1 enters viewport
  const a = secInfo[i], b = secInfo[i + 1];
  const local = s => clamp((y - s.top) / Math.max(1, s.h - vh));
  let t = 0;
  if (b) t = ease(clamp((y - (b.top - vh * .95)) / (vh * .95)));
  // when inside a's first half-window we may also still be blending from previous
  const A = L[a.name](local(a));
  if (!b || t <= 0) return { st: A, t: 0, a, b: a };
  const B = L[b.name](local(b));
  return { mix: [A, B], t, a, b };
}

const tmp = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 0, o: 0 };
function mixInto(out, A, B, t) { for (const k in A) out[k] = B ? lerp(A[k], B[k], t) : A[k]; return out; }

/* ---------- section UI driven by scroll ---------- */
const svcEls = $$('.svc'), svcNum = $('#svcNum'), svcBar = $('#svcBar'), stepEls = $$('#steps li');
const nav = $('#nav'); let lastY = 0;
const root = document.documentElement;
const bgCol = new THREE.Color();

function uiUpdate(y) {
  const vh = innerHeight;
  const get = n => secInfo.find(s => s.name === n);
  // services
  const sv = get('services'); if (sv) {
    const k = clamp((y - sv.top) / (sv.h - vh)), f = Math.min(2, Math.floor(k * 3));
    svcEls.forEach((el, i) => { el.classList.toggle('is-active', i === f); el.classList.toggle('is-past', i < f); });
    svcNum.textContent = '0' + (f + 1); svcBar.style.transform = `scaleX(${k})`;
  }
  // process
  const pr = get('process'); if (pr) {
    const k = clamp((y - pr.top) / (pr.h - vh)), f = Math.min(4, Math.floor(k * 5));
    stepEls.forEach((el, i) => el.classList.toggle('on', i === f));
  }
  // manifesto scrub
  const mf = get('manifesto'); if (mf) {
    const k = clamp((y - mf.top + vh * .4) / (mf.h - vh * .6));
    const n = Math.round(k * manWords.length * 1.05);
    manWords.forEach((w, i) => w.classList.toggle('on', i < n));
  }
  // background colour blend + nav theme
  let i = 0; for (let n = 0; n < secInfo.length; n++) if (y >= secInfo[n].top - vh) i = n;
  const cur = secInfo[i], prev = secInfo[i - 1];
  const t = prev ? ease(clamp((y - (cur.top - vh)) / (vh * .7))) : 1;
  bgCol.copy(prev ? prev.bg : cur.bg).lerp(cur.bg, t);
  const hex = '#' + bgCol.getHexString();
  root.style.setProperty('--bg', hex); root.style.background = hex;
  const atNav = secInfo.filter(s => y + 40 >= s.top).pop();
  nav.classList.toggle('dark', !!atNav?.dark);
  nav.classList.toggle('hide', y > lastY + 2 && y > vh * .8 && !document.body.classList.contains('menu-open'));
  if (y < lastY - 2) nav.classList.remove('hide');
  lastY = y;
}

/* Portfolio: vertical scroll drives a horizontal track on desktop; native swipe on mobile */
const workSec = $('#work'), track = $('#workTrack'), workNum = $('#workNum');
const workCards = $$('.work__card', track);
let workDist = 0;
function workSize() {
  if (innerWidth <= 900) { workSec.style.height = ''; workDist = 0; return; }
  workDist = Math.max(0, track.scrollWidth - innerWidth);
  workSec.style.height = (innerHeight + workDist) + 'px';
}
function workUpdate(y) {
  if (!workDist) return;
  const top = workSec.offsetTop, k = clamp((y - top) / workDist);
  track.style.transform = `translate3d(${-k * workDist}px,0,0)`;
  workNum.textContent = '0' + Math.min(6, 1 + Math.round(k * 5));
}
function workGo(dir) {
  const n = Math.min(6, Math.max(1, +workNum.textContent + dir)) - 1;
  const y = workSec.offsetTop + (n / 5) * workDist;
  lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: 'smooth' });
}
$('#workPrev').addEventListener('click', () => workGo(-1));
$('#workNext').addEventListener('click', () => workGo(1));
addEventListener('keydown', e => {
  const r = workSec.getBoundingClientRect(); if (r.top > 10 || r.bottom < innerHeight - 10 || !workDist) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); workGo(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); workGo(-1); }
});
addEventListener('resize', workSize); window.addEventListener('load', workSize); workSize();

/* FAQ accordion (one open at a time) */
$$('.faq__q').forEach(btn => btn.addEventListener('click', () => {
  const item = btn.parentElement, open = !item.classList.contains('open');
  $$('.faq__item.open').forEach(it => { it.classList.remove('open'); $('.faq__q', it).setAttribute('aria-expanded', 'false'); });
  if (open) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
  setTimeout(() => { measure(); lenis?.resize(); }, 650);
}));

/* industries hover */
$$('#indList li').forEach(li => {
  li.addEventListener('mouseenter', () => hoverInd = +li.dataset.i);
  li.addEventListener('mouseleave', () => hoverInd = -1);
});
// on touch: auto-highlight the industry nearest the centre
function indAuto() {
  if (fine) return;
  const mid = innerHeight * .62; let best = -1, bd = 1e9;
  $$('#indList li').forEach(li => { const r = li.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - mid); if (d < bd && d < 160) { bd = d; best = +li.dataset.i; } });
  hoverInd = best; $$('#indList li').forEach(li => li.classList.toggle('on', +li.dataset.i === best));
}

/* ---------- hover raycast on stickers ---------- */
const ray = new THREE.Raycaster(); const v2 = new THREE.Vector2();
let hovered = null;
function pick() {
  if (!fine) return;
  v2.set(mouse.px, mouse.py); ray.setFromCamera(v2, camera);
  const hits = ray.intersectObjects(stickers.map(s => s.mesh), false);
  hovered = hits.length ? stickers.find(s => s.mesh === hits[0].object) : null;
}

/* ==================================================================
   LOOP
================================================================== */
let last = performance.now(), running = true, booted = false;
document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { last = performance.now(); requestAnimationFrame(loop); } });

function loop(now) {
  if (!running) return;
  const dt = Math.min(.05, (now - last) / 1000); last = now; time += reduced ? dt * .25 : dt;
  lenis?.raf(now);
  const y = lenis ? lenis.scroll : scrollY;

  uiUpdate(y); indAuto(); workUpdate(y);
  mouse.sx = lerp(mouse.sx, mouse.x, 1 - Math.exp(-dt * 3)); mouse.sy = lerp(mouse.sy, mouse.y, 1 - Math.exp(-dt * 3));
  world.rotation.y = mouse.sx * .08; world.rotation.x = -mouse.sy * .05;
  cpos.x = lerp(cpos.x, cpos.tx, 1 - Math.exp(-dt * 18)); cpos.y = lerp(cpos.y, cpos.ty, 1 - Math.exp(-dt * 18));
  cursor.style.transform = `translate3d(${cpos.x}px,${cpos.y}px,0)`;

  if (secInfo.length) {
    const st = sceneState(y);
    const A = st.mix ? st.mix[0] : st.st, B = st.mix ? st.mix[1] : null, t = st.t;
    const damp = 1 - Math.exp(-dt * (booted ? (mobile ? 11 : 5.5) : 2.2));
    pick();
    stickers.forEach((s, i) => {
      const tg = mixInto(tmp, A.st[i], B && B.st[i], t);
      const c = s.cur;
      for (const k in tg) c[k] = lerp(c[k], tg[k], damp);
      s.hover = lerp(s.hover, hovered === s ? 1 : 0, 1 - Math.exp(-dt * 8));
      const bob = reduced ? 0 : Math.sin(time * 1.1 + i * 1.7) * .035;
      s.mesh.position.set(c.x, c.y + bob + s.hover * .06, c.z + s.hover * .5);
      const vx = (c.x - s.prevX) / Math.max(dt, 1e-3), vy = (c.y - s.prevY) / Math.max(dt, 1e-3);
      s.prevX = c.x; s.prevY = c.y;
      s.bend = lerp(s.bend, reduced ? 0 : clamp(vx * .045 + Math.sin(time * .9 + i) * .04, -.45, .45), 1 - Math.exp(-dt * 6));
      s.mesh.rotation.set(c.rx + clamp(vy * .03, -.4, .4), c.ry + clamp(vx * .04, -.6, .6), c.rz * (1 - s.hover * .6));
      const sc = Math.max(.0001, c.s * (1 + s.hover * .08));
      s.mesh.scale.setScalar(sc);
      s.mat.uniforms.uBend.value = s.bend; s.shMat.uniforms.uBend.value = s.bend;
      s.mat.uniforms.uPeel.value = s.hover * .9; s.shMat.uniforms.uPeel.value = s.hover * .9;
      s.mat.uniforms.uOpacity.value = c.o; s.shMat.uniforms.uOpacity.value = c.o;
      s.mesh.visible = !!s.mat.uniforms.map.value && c.s > .01 && c.o > .02;
    });
    const sA = A.star, sB = B && B.star;
    const tgS = mixInto({}, sA, sB, t);
    for (const k in tgS) starCur[k] = k === 'ry' ? tgS[k] : lerp(starCur[k], tgS[k], damp);
    star.position.set(starCur.x, starCur.y + Math.sin(time * 1.4) * .04, starCur.z);
    star.rotation.set(starCur.rx, starCur.ry, Math.sin(time * .5) * .1);
    star.scale.setScalar(Math.max(.0001, starCur.s));
    star.visible = starCur.s > .01;
  }
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

/* ---------- boot ---------- */
addEventListener('resize', () => { workSize(); resize(); });
new ResizeObserver(() => measure()).observe(document.body);
resize();
// stickers start below the screen and rise in after loading
stickers.forEach((s, i) => { s.cur.y = -H * .9 - rnd(i, 20) * H; s.cur.x = (rnd(i, 21) - .5) * W; s.cur.s = base() * .6; s.cur.o = 1; });
requestAnimationFrame(loop);

const loader = $('#loader');
const pctTick = () => { pctShown = lerp(pctShown, pctTarget, .12); pctEl.textContent = Math.round(pctShown); if (!booted) requestAnimationFrame(pctTick); };
pctTick();
let loaded = false;
manager.onLoad = () => { loaded = true; };
const finish = () => {
  if (booted) return; booted = true; pctEl.textContent = '100';
  loader.classList.add('done'); document.body.classList.remove('loading');
  setTimeout(() => { $$('.hero .split, .hero .reveal').forEach(el => el.classList.add('in')); observeAll(); measure(); }, 350);
};
const waitLoad = () => (loaded && pctShown > 96) ? setTimeout(finish, 250) : requestAnimationFrame(waitLoad);
waitLoad();
setTimeout(finish, 7000); // never trap anyone behind the loader
document.fonts?.ready.then(() => { workSize(); measure(); });
