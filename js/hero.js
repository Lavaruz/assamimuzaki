import * as THREE from "three";

/**
 * Hero background: a flat (2D) Three.js field behind the half-body portrait.
 * An orthographic full-card plane draws slow mint light blobs and a dotted grid
 * that swells around the cursor; a few brand-green dots drift upward.
 * The portrait itself is a plain <img> — no 3D, it only glides a few pixels
 * with the cursor.
 */
const frag = /* glsl */ `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse;
varying vec2 vUv;
float blob(vec2 p, vec2 c, float r){ return smoothstep(r, 0.0, length(p - c)); }
void main(){
  vec2 p = vUv; float a = uRes.x / uRes.y; vec2 q = vec2(p.x * a, p.y);
  float t = uTime * 0.12;
  vec3 col = mix(vec3(0.945,0.969,0.961), vec3(0.886,0.941,0.922), p.y);
  col = mix(col, vec3(0.80,0.92,0.87), 0.75 * blob(q, vec2(a*(0.25 + 0.12*sin(t*1.3)), 0.72 + 0.08*cos(t)), 0.62));
  col = mix(col, vec3(1.0), 0.8 * blob(q, vec2(a*(0.78 + 0.1*cos(t*0.9)), 0.30 + 0.1*sin(t*1.1)), 0.55));
  col = mix(col, vec3(0.72,0.88,0.81), 0.45 * blob(q, vec2(a*(0.55 + 0.15*sin(t*0.7+2.0)), 0.95), 0.45));
  vec2 g = q * 26.0; vec2 cell = fract(g) - 0.5;
  float d = length(q - vec2(uMouse.x * a, uMouse.y));
  float swell = 0.06 + 0.07 * smoothstep(0.45, 0.0, d) + 0.015 * sin(uTime * 1.5 - d * 18.0);
  float dotm = smoothstep(swell, swell - 0.03, length(cell));
  col = mix(col, vec3(0.059,0.478,0.325), dotm * 0.13);
  gl_FragColor = vec4(col, 1.0);
}`;
const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const sparkVert = /* glsl */ `
attribute float aSeed; uniform float uTime; uniform float uPx;
varying float vA;
void main(){
  vec3 p = position;
  p.y = mod(p.y + 1.0 + uTime * (0.03 + aSeed * 0.05), 2.0) - 1.0;
  p.x += sin(uTime * 0.5 + aSeed * 30.0) * 0.03;
  vA = (0.25 + 0.5 * aSeed) * smoothstep(1.0, 0.6, abs(p.y));
  gl_PointSize = (2.0 + aSeed * 4.0) * uPx;
  gl_Position = vec4(p.xy, 0.0, 1.0);
}`;
const sparkFrag = /* glsl */ `
precision highp float; varying float vA;
void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
  gl_FragColor = vec4(0.059, 0.478, 0.325, vA * smoothstep(0.5, 0.1, d)); }`;

export function initHero({ canvas, card, portrait, reduced }) {
  const show = () => portrait.classList.add("in");
  if (portrait.complete) show();
  else portrait.addEventListener("load", show, { once: true });

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const u = { uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0.5, 0.6) } };
  scene.add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: frag, depthTest: false }),
    ),
  );

  const N = 46,
    pos = new Float32Array(N * 3),
    seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos.set([Math.random() * 2 - 1, Math.random() * 2 - 1, 0], i * 3);
    seed[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const su = { uTime: { value: 0 }, uPx: { value: 1 } };
  scene.add(
    new THREE.Points(
      g,
      new THREE.ShaderMaterial({ uniforms: su, vertexShader: sparkVert, fragmentShader: sparkFrag, transparent: true, depthTest: false }),
    ),
  );

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    u.uRes.value.set(w, h);
    su.uPx.value = renderer.getPixelRatio();
    if (reduced) renderer.render(scene, camera);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  if (reduced) return;

  const m = { x: 0.5, y: 0.6, tx: 0.5, ty: 0.6 };
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    m.tx = (e.clientX - r.left) / r.width;
    m.ty = 1 - (e.clientY - r.top) / r.height;
  });
  card.addEventListener("pointerleave", () => {
    m.tx = 0.5;
    m.ty = 0.6;
  });

  let visible = true,
    raf = 0;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) loop();
  });
  io.observe(card);
  const clock = new THREE.Clock();
  function loop() {
    cancelAnimationFrame(raf);
    if (!visible) return;
    raf = requestAnimationFrame(loop);
    const t = clock.getElapsedTime();
    m.x += (m.tx - m.x) * 0.06;
    m.y += (m.ty - m.y) * 0.06;
    u.uTime.value = t;
    su.uTime.value = t;
    u.uMouse.value.set(m.x, m.y);
    if (portrait.classList.contains("in")) portrait.style.transform = `translate(${(m.x - 0.5) * -10}px, ${Math.sin(t * 0.8) * 3}px)`;
    renderer.render(scene, camera);
  }
  loop();
}
