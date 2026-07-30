import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { isReducedMotion, isTouchDevice } from "./utils.js";

const COLORS = {
  blue: 0x00e5ff,
  cyan: 0x00ffff,
  purple: 0x8a2be2,
  green: 0x00ff88,
  bg: 0x050816,
};

/* ---------- Shader: Neon floor grid ---------- */
const gridVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const gridFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float gridLine(vec2 uv, float thickness) {
    vec2 grid = abs(fract(uv - 0.5) - 0.5) / fwidth(uv);
    float line = min(grid.x, grid.y);
    return 1.0 - smoothstep(0.0, thickness, line);
  }

  void main() {
    vec2 uv = vUv * 40.0;
    float g = gridLine(uv, 1.4);
    float pulse = sin(uTime * 0.8 - vUv.y * 12.0) * 0.5 + 0.5;
    vec3 color = mix(uColorA, uColorB, pulse * 0.6);
    float fade = smoothstep(1.0, 0.15, vUv.y);
    float scan = smoothstep(0.0, 0.02, abs(fract(vUv.y * 6.0 - uTime * 0.15) - 0.5) - 0.47);
    float alpha = g * fade * 0.65 + (1.0 - scan) * 0.02;
    gl_FragColor = vec4(color, alpha);
  }
`;

/* ---------- Shader: glowing point particles ---------- */
const particleVertex = /* glsl */ `
  attribute float aScale;
  uniform float uTime;
  varying float vAlpha;
  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.4 + position.x * 0.5) * 0.4;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (180.0 / -mvPosition.z);
    vAlpha = clamp(1.0 - (-mvPosition.z / 40.0), 0.05, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;
const particleFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.0, d) * vAlpha;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function makeUiTexture(lines, accent = "#00e5ff") {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgba(5,8,22,0.85)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);
  ctx.fillStyle = accent;
  ctx.font = "12px monospace";
  lines.forEach((line, i) => ctx.fillText(line, 14, 28 + i * 20));
  // fake bar chart
  for (let i = 0; i < 8; i++) {
    const h = 8 + Math.random() * 40;
    ctx.fillStyle = i % 3 === 0 ? "#8A2BE2" : accent;
    ctx.globalAlpha = 0.7;
    ctx.fillRect(14 + i * 28, canvas.height - 16 - h, 18, h);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function initHeroScene(canvas) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(COLORS.bg, 0.045);

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 2.4, 11);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  // ---------- Lighting ----------
  scene.add(new THREE.AmbientLight(0x1c2740, 1.2));
  const keyLight = new THREE.PointLight(COLORS.blue, 6, 30);
  keyLight.position.set(4, 6, 6);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(COLORS.purple, 5, 30);
  rimLight.position.set(-6, 3, -4);
  scene.add(rimLight);

  // ---------- AI Security Core ----------
  const coreGroup = new THREE.Group();
  const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: COLORS.blue,
    emissive: COLORS.blue,
    emissiveIntensity: 0.6,
    wireframe: true,
    transparent: true,
    opacity: 0.85,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  coreGroup.add(core);

  const coreInnerGeo = new THREE.IcosahedronGeometry(0.85, 0);
  const coreInnerMat = new THREE.MeshBasicMaterial({
    color: COLORS.cyan,
    transparent: true,
    opacity: 0.18,
  });
  coreGroup.add(new THREE.Mesh(coreInnerGeo, coreInnerMat));

  // Rotating cyber shield: layered tori
  const shieldColors = [COLORS.blue, COLORS.purple, COLORS.cyan];
  const shieldRings = [];
  shieldColors.forEach((c, i) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.1 + i * 0.35, 0.015, 8, 96),
      new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55 })
    );
    ring.rotation.x = Math.PI / 2 + i * 0.35;
    ring.rotation.y = i * 0.4;
    coreGroup.add(ring);
    shieldRings.push(ring);
  });

  coreGroup.position.set(0, 1.6, -1);
  scene.add(coreGroup);

  // ---------- Digital Earth (wireframe globe, background right) ----------
  const earthGeo = new THREE.SphereGeometry(2.6, 24, 24);
  const earthMat = new THREE.MeshBasicMaterial({
    color: COLORS.green,
    wireframe: true,
    transparent: true,
    opacity: 0.16,
  });
  const earth = new THREE.Mesh(earthGeo, earthMat);
  earth.position.set(6.5, 2.2, -10);
  scene.add(earth);

  // ---------- Holographic floating windows ----------
  const windows = [];
  const windowData = [
    { lines: ["THREAT_LOG.sh", "> scanning ports..."], pos: [-4.6, 3.2, -3] },
    { lines: ["NET_TRAFFIC", "> 1.2k req/s"], pos: [4.4, 3.6, -4] },
    { lines: ["AUTH_MONITOR", "> 0 anomalies"], pos: [-5.2, 0.6, -6] },
  ];
  windowData.forEach((w) => {
    const tex = makeUiTexture(w.lines);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.9 });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), mat);
    plane.position.set(...w.pos);
    plane.userData.baseY = w.pos[1];
    plane.userData.phase = Math.random() * Math.PI * 2;
    scene.add(plane);
    windows.push(plane);
  });

  // ---------- Server racks (background silhouettes) ----------
  const rackGroup = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const rack = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 2.4, 0.8),
      new THREE.MeshStandardMaterial({
        color: 0x0a1626,
        emissive: COLORS.blue,
        emissiveIntensity: 0.08,
        roughness: 0.6,
      })
    );
    rack.position.set(-9 + i * 1.1, -0.4, -9 - (i % 2) * 1.5);
    rackGroup.add(rack);
  }
  scene.add(rackGroup);

  // ---------- Neon floor grid ----------
  const floorGeo = new THREE.PlaneGeometry(60, 60, 1, 1);
  const floorMat = new THREE.ShaderMaterial({
    vertexShader: gridVertex,
    fragmentShader: gridFragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(COLORS.blue) },
      uColorB: { value: new THREE.Color(COLORS.purple) },
    },
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2.2;
  scene.add(floor);

  // ---------- Particle field ----------
  const particleCount = isTouchDevice ? 700 : 1600;
  const positions = new Float32Array(particleCount * 3);
  const scales = new Float32Array(particleCount);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 40;
    positions[i * 3 + 1] = Math.random() * 14 - 2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    scales[i] = Math.random() * 1.6 + 0.3;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  const particleMat = new THREE.ShaderMaterial({
    vertexShader: particleVertex,
    fragmentShader: particleFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(COLORS.cyan) },
    },
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // ---------- Data stream vertical lines ----------
  const streamGroup = new THREE.Group();
  for (let i = 0; i < 14; i++) {
    const h = Math.random() * 3 + 1.5;
    const geo = new THREE.BoxGeometry(0.02, h, 0.02);
    const mat = new THREE.MeshBasicMaterial({ color: COLORS.green, transparent: true, opacity: 0.45 });
    const bar = new THREE.Mesh(geo, mat);
    bar.position.set((Math.random() - 0.5) * 16, -2.2 + h / 2, (Math.random() - 0.5) * 10 - 4);
    bar.userData.speed = Math.random() * 0.6 + 0.2;
    streamGroup.add(bar);
  }
  scene.add(streamGroup);

  // ---------- Laser scan plane ----------
  const laserGeo = new THREE.PlaneGeometry(20, 0.03);
  const laserMat = new THREE.MeshBasicMaterial({ color: COLORS.cyan, transparent: true, opacity: 0.5 });
  const laser = new THREE.Mesh(laserGeo, laserMat);
  laser.rotation.x = -Math.PI / 2;
  laser.position.y = -2.19;
  scene.add(laser);

  // ---------- Postprocessing (bloom) ----------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.85, // strength
    0.6, // radius
    0.15 // threshold
  );
  composer.addPass(bloomPass);

  // ---------- Mouse parallax ----------
  const mouse = { x: 0, y: 0 };
  const targetRot = { x: 0, y: 0 };
  function onMouseMove(e) {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  }
  if (!isTouchDevice) window.addEventListener("mousemove", onMouseMove);

  // ---------- Resize ----------
  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  }
  window.addEventListener("resize", onResize);

  // ---------- Animate ----------
  const clock = new THREE.Clock();
  let raf;
  let scrollFactor = 0;
  function onScroll() {
    scrollFactor = Math.min(window.scrollY / window.innerHeight, 1);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!isReducedMotion) {
      coreGroup.rotation.y = t * 0.18;
      coreGroup.rotation.x = Math.sin(t * 0.2) * 0.08;
      core.rotation.y -= 0.002;
      shieldRings.forEach((r, i) => {
        r.rotation.z = t * (0.15 + i * 0.05);
      });
      earth.rotation.y = t * 0.05;

      windows.forEach((w) => {
        w.position.y = w.userData.baseY + Math.sin(t * 0.6 + w.userData.phase) * 0.15;
        w.lookAt(camera.position);
      });

      streamGroup.children.forEach((bar) => {
        bar.position.y += bar.userData.speed * 0.01;
        if (bar.position.y > 4) bar.position.y = -2.2;
      });

      laser.position.z = -8 + ((t * 1.2) % 16);

      particleMat.uniforms.uTime.value = t;
      floorMat.uniforms.uTime.value = t;
      particles.rotation.y = t * 0.01;

      keyLight.intensity = 5 + Math.sin(t * 1.4) * 1.2;
      rimLight.intensity = 4 + Math.cos(t * 1.1) * 1.2;
    }

    // Camera: slow auto drift + mouse parallax + scroll dolly
    targetRot.x += (mouse.y * 0.15 - targetRot.x) * 0.04;
    targetRot.y += (-mouse.x * 0.2 - targetRot.y) * 0.04;
    camera.position.x = Math.sin(t * 0.05) * 0.6 + targetRot.y * 2;
    camera.position.y = 2.4 + Math.sin(t * 0.08) * 0.2 - targetRot.x * 1.2 - scrollFactor * 2.2;
    camera.position.z = 11 - scrollFactor * 4;
    camera.lookAt(0, 1.2, -2);

    composer.render();
  }
  animate();

  return function destroy() {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("scroll", onScroll);
    if (!isTouchDevice) window.removeEventListener("mousemove", onMouseMove);
    renderer.dispose();
    composer.dispose();
    [coreGeo, coreInnerGeo, earthGeo, floorGeo, particleGeo, laserGeo].forEach((g) => g.dispose());
    [coreMat, coreInnerMat, earthMat, floorMat, particleMat, laserMat].forEach((m) => m.dispose());
  };
}
