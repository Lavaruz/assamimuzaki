import * as THREE from "three";

/**
 * Hero background: a flat (2D) Three.js field behind the half-body portrait.
 * An orthographic full-card plane draws slow light blobs and a dotted grid that
 * swells around the cursor; a few dots drift upward. `uMode` blends the mint
 * Product Builder field into the charcoal/red Content Creator stage.
 * The photo and the mascot are plain <img>s that crossfade with the mode.
 */
const frag = /* glsl */ `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uMode;
varying vec2 vUv;
float blob(vec2 p, vec2 c, float r){ return smoothstep(r, 0.0, length(p - c)); }
void main(){
  vec2 p = vUv; float a = uRes.x / uRes.y; vec2 q = vec2(p.x * a, p.y);
  float t = uTime * 0.12;
  // builder: soft mint field
  vec3 a0 = mix(vec3(0.945,0.969,0.961), vec3(0.886,0.941,0.922), p.y);
  a0 = mix(a0, vec3(0.80,0.92,0.87), 0.75 * blob(q, vec2(a*(0.25 + 0.12*sin(t*1.3)), 0.72 + 0.08*cos(t)), 0.62));
  a0 = mix(a0, vec3(1.0), 0.8 * blob(q, vec2(a*(0.78 + 0.1*cos(t*0.9)), 0.30 + 0.1*sin(t*1.1)), 0.55));
  a0 = mix(a0, vec3(0.72,0.88,0.81), 0.45 * blob(q, vec2(a*(0.55 + 0.15*sin(t*0.7+2.0)), 0.95), 0.45));
  // creator: charcoal stage with red and amber light
  vec3 a1 = mix(vec3(0.075,0.071,0.078), vec3(0.122,0.106,0.114), p.y);
  a1 = mix(a1, vec3(0.62,0.10,0.09), 0.55 * blob(q, vec2(a*(0.22 + 0.12*sin(t*1.3)), 0.78 + 0.08*cos(t)), 0.62));
  a1 = mix(a1, vec3(0.78,0.52,0.16), 0.38 * blob(q, vec2(a*(0.80 + 0.1*cos(t*0.9)), 0.26 + 0.1*sin(t*1.1)), 0.55));
  a1 = mix(a1, vec3(0.30,0.07,0.10), 0.5 * blob(q, vec2(a*(0.55 + 0.15*sin(t*0.7+2.0)), 0.98), 0.45));
  vec3 col = mix(a0, a1, uMode);
  vec2 g = q * 26.0; vec2 cell = fract(g) - 0.5;
  float d = length(q - vec2(uMouse.x * a, uMouse.y));
  float swell = 0.06 + 0.07 * smoothstep(0.45, 0.0, d) + 0.015 * sin(uTime * 1.5 - d * 18.0);
  float dotm = smoothstep(swell, swell - 0.03, length(cell));
  vec3 dotc = mix(vec3(0.059,0.478,0.325), vec3(1.0,0.86,0.70), uMode);
  col = mix(col, dotc, dotm * mix(0.13, 0.10, uMode));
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
precision highp float; varying float vA; uniform vec3 uCol;
void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
  gl_FragColor = vec4(uCol, vA * smoothstep(0.5, 0.1, d)); }`;

const SPARK = [new THREE.Color(0.059, 0.478, 0.325), new THREE.Color(0.96, 0.7, 0.25)];

export function initHero({ canvas, card, images, mode = "builder", reduced }) {
  for (const img of images) {
    const show = () => img.classList.add("in");
    if (img.complete && img.naturalWidth) show();
    else img.addEventListener("load", show, { once: true });
  }
  const target = () => (mode === "creator" ? 1 : 0);
  let mix = target();

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const u = {
    uRes: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.6) },
    uMode: { value: mix },
  };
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
  const su = { uTime: { value: 0 }, uPx: { value: 1 }, uCol: { value: SPARK[0].clone().lerp(SPARK[1], mix) } };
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
  const api = {
    setMode(m) {
      mode = m;
      if (reduced) {
        mix = target();
        u.uMode.value = mix;
        su.uCol.value.copy(SPARK[0]).lerp(SPARK[1], mix);
        renderer.render(scene, camera);
      }
    },
  };
  if (reduced) return api;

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
    mix += (target() - mix) * 0.05;
    u.uMode.value = mix;
    su.uCol.value.copy(SPARK[0]).lerp(SPARK[1], mix);
    const tf = `translate(${(m.x - 0.5) * -10}px, ${Math.sin(t * 0.8) * 3}px)`;
    for (const img of images) if (img.classList.contains("in") && img.dataset.fade === mode) img.style.transform = tf;
    renderer.render(scene, camera);
  }
  loop();
  return api;
}
