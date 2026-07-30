import * as THREE from "three";

const STATUS_STEPS = [
  "Initializing Secure System...",
  "Loading Modules...",
  "Decrypting Files...",
  "Loading AI Engine...",
  "Connecting To Secure Network...",
  "Verifying Identity...",
  "Launching Interface...",
  "ACCESS GRANTED",
];

function binaryString(len) {
  let s = "";
  for (let i = 0; i < len; i++) s += Math.random() > 0.5 ? "1" : "0";
  return s;
}

function initPreloaderScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 8;

  const count = 900;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0x00e5ff,
    size: 0.035,
    transparent: true,
    opacity: 0.75,
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  let raf;
  const clock = new THREE.Clock();
  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    points.rotation.y = t * 0.05;
    points.rotation.x = t * 0.02;
    renderer.render(scene, camera);
  }
  animate();

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", onResize);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    geo.dispose();
    mat.dispose();
    renderer.dispose();
  };
}

export function initPreloader() {
  return new Promise((resolve) => {
    const el = document.getElementById("preloader");
    const statusEl = document.getElementById("preloader-status");
    const percentEl = document.getElementById("preloader-percent");
    const barFill = document.getElementById("preloader-bar-fill");
    const binaryEl = document.getElementById("preloader-binary");
    const canvas = document.getElementById("preloader-canvas");

    const cleanupScene = initPreloaderScene(canvas);

    let binaryLine = binaryString(140);
    const binaryTimer = setInterval(() => {
      binaryLine = binaryLine.slice(4) + binaryString(4);
      binaryEl.textContent = binaryLine;
    }, 80);

    let step = 0;
    let percent = 0;
    const totalDuration = 3200; // ms
    const stepDuration = totalDuration / STATUS_STEPS.length;

    statusEl.textContent = STATUS_STEPS[0];

    const stepTimer = setInterval(() => {
      step++;
      if (step < STATUS_STEPS.length) {
        statusEl.textContent = STATUS_STEPS[step];
      }
    }, stepDuration);

    const start = performance.now();
    function tick(now) {
      const elapsed = now - start;
      percent = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      percentEl.textContent = `${percent}%`;
      barFill.style.width = `${percent}%`;

      if (elapsed < totalDuration) {
        requestAnimationFrame(tick);
      } else {
        statusEl.textContent = STATUS_STEPS[STATUS_STEPS.length - 1];
        percentEl.textContent = "100%";
        barFill.style.width = "100%";
        clearInterval(stepTimer);
        clearInterval(binaryTimer);

        setTimeout(() => {
          el.classList.add("is-done");
          setTimeout(() => {
            cleanupScene();
            el.remove();
            resolve();
          }, 950);
        }, 450);
      }
    }
    requestAnimationFrame(tick);
  });
}
