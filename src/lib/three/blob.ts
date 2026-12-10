import * as THREE from 'three';

interface BlobOptions {
  reduced?: boolean;
}

const noise = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
uniform float uScroll;

varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

${noise}

float fbm(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 3; i++) {
    value += amplitude * snoise(p);
    p *= 2.03;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec3 pos = position;

  float n = fbm(position * 1.4 + vec3(uTime * 0.11, uTime * 0.08, uTime * 0.06));
  vNoise = n;

  float displacement = n * 0.12 + 0.025;

  vec3 pointerDir = normalize(vec3(uPointer * 0.65, 1.0));
  float facing = max(dot(normal, pointerDir), 0.0);
  displacement += facing * 0.07;

  pos += normal * displacement;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mvPosition.xyz);

  gl_Position = projectionMatrix * mvPosition;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColorDeep;
uniform vec3 uColorJade;
uniform vec3 uColorRim;
uniform float uTime;

varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 view = normalize(vView);

  float fresnel = pow(1.0 - clamp(dot(normal, view), 0.0, 1.0), 2.4);
  float band = smoothstep(-0.5, 0.8, vNoise);

  vec3 base = mix(uColorDeep, uColorJade, band * 0.72 + 0.08);

  vec3 lightDir = normalize(vec3(-0.45, 0.85, 0.7));
  float diffuse = clamp(dot(normal, lightDir), 0.0, 1.0);
  base += uColorJade * pow(diffuse, 1.7) * 0.55;
  base += uColorRim * smoothstep(0.5, 0.92, vNoise) * 0.16;

  vec3 halfDir = normalize(lightDir + view);
  float specular = pow(clamp(dot(normal, halfDir), 0.0, 1.0), 26.0);
  base += uColorRim * specular * 0.38;

  float sheen = pow(1.0 - abs(dot(normal, view)), 4.0);
  base += uColorRim * sheen * 0.1;

  vec3 color = mix(base, uColorRim, fresnel * 0.72);

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;

export function mountBlob(container: HTMLElement, options: BlobOptions = {}): () => void {
  const reduced = options.reduced ?? false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 6.2);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.className = 'blob-canvas';
  container.appendChild(renderer.domElement);

  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
    uColorDeep: { value: new THREE.Color('#150c0e') },
    uColorJade: { value: new THREE.Color('#4a3034') },
    uColorRim: { value: new THREE.Color('#ff6b66') },
  };

  const geometry = new THREE.IcosahedronGeometry(1.32, 32);
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
  });

  const blob = new THREE.Mesh(geometry, material);
  const group = new THREE.Group();
  group.add(blob);
  scene.add(group);

  const haloUniforms = {
    uColor: { value: new THREE.Color('#ff6b66') },
  };

  const haloGeometry = new THREE.IcosahedronGeometry(1.46, 3);
  const haloMaterial = new THREE.ShaderMaterial({
    uniforms: haloUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vView = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float fresnel = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0), 3.2);
        gl_FragColor = vec4(uColor, fresnel * 0.16);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
  });

  const halo = new THREE.Mesh(haloGeometry, haloMaterial);
  const haloGroup = new THREE.Group();
  haloGroup.add(halo);
  scene.add(haloGroup);

  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;
  let scroll = 0;
  let visible = true;
  let running = false;
  let frame = 0;
  const startTime = performance.now();
  const elapsed = () => (performance.now() - startTime) / 1000;

  const hero = container.closest<HTMLElement>('.hero') ?? container;

  const resize = () => {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const render = () => {
    if (!running) return;

    const time = elapsed();

    pointerX += (targetX - pointerX) * 0.05;
    pointerY += (targetY - pointerY) * 0.05;

    uniforms.uTime.value = time;
    uniforms.uPointer.value.set(pointerX, -pointerY);
    uniforms.uScroll.value = scroll;

    const heroHeight = hero.clientHeight || window.innerHeight;
    scroll = Math.min(1, Math.max(0, window.scrollY / heroHeight));

    group.rotation.y = time * 0.085 + pointerX * 0.4 + scroll * 0.7;
    group.rotation.x = -0.08 + pointerY * 0.24;
    group.position.y = Math.sin(time * 0.55) * 0.05 - scroll * 0.3;

    haloGroup.rotation.y = -time * 0.05 + pointerX * 0.2;
    haloGroup.rotation.x = -0.04 + pointerY * 0.12;
    haloGroup.position.y = group.position.y;

    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  };

  const start = () => {
    if (running) return;
    running = true;
    render();
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const onPointerMove = (event: PointerEvent) => {
    targetX = (event.clientX / window.innerWidth) * 2 - 1;
    targetY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const onScroll = () => {
    const heroHeight = hero.clientHeight || window.innerHeight;
    scroll = Math.min(1, Math.max(0, window.scrollY / heroHeight));
  };

  const onVisibility = () => {
    if (document.hidden) {
      stop();
    } else if (visible) {
      start();
    }
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) {
        start();
      } else {
        stop();
      }
    },
    { threshold: 0.01 },
  );
  intersectionObserver.observe(container);

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  resize();

  if (reduced) {
    camera.position.set(0, 0, 5.6);
    uniforms.uTime.value = 1.4;
    renderer.render(scene, camera);
  } else {
    start();
  }

  onScroll();

  return () => {
    stop();
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', onVisibility);
    geometry.dispose();
    material.dispose();
    haloGeometry.dispose();
    haloMaterial.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
