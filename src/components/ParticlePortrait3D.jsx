import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  uniform float uPixelRatio;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 0.5);
    gl_PointSize = aSize * uPixelRatio * (11.5 / dist);
    gl_PointSize = clamp(gl_PointSize, 1.0, 4.2);

    // Crisp visibility across the entire portrait
    vAlpha = clamp(1.05 - (dist - 4.0) * 0.1, 0.65, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Sharp micro-dot so facial features stay crisp and clear
    float core = smoothstep(0.5, 0.2, d);
    gl_FragColor = vec4(vColor, core * vAlpha);
  }
`;

export default function ParticlePortrait3D({
  src,
  name = "Ahtisham Ul Hassan",
  subtitle = "Software Engineer · Accountant · Management Systems",
  alt = "Ahtisham Ul Hassan 3D Dots Portrait",
}) {
  const containerRef = useRef(null);
  const scatterFnRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !src) return;

    let disposed = false;
    let animId = 0;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.setAttribute("aria-label", alt);
    renderer.domElement.style.cursor = "pointer";
    container.appendChild(renderer.domElement);

    const portraitGroup = new THREE.Group();
    scene.add(portraitGroup);

    // Interaction state (no rotation — fixed front view with hover ripple & click burst)
    const pointer = new THREE.Vector2(999, 999);
    const raycaster = new THREE.Raycaster();
    const hitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const mouseWorld = new THREE.Vector3(999, 999, 0);
    const localMouse = new THREE.Vector3(999, 999, 0);

    let hoverActive = false;
    let burstEnergy = 0;
    let introProgress = 0;

    // Load image & build crisp micro-dot portrait
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    let geometry = null;
    let material = null;
    let points = null;

    let count = 0;
    let positions = null;
    let homePositions = null;
    let swirlPositions = null;
    let velocities = null;
    let burstDirs = null;

    img.onload = () => {
      if (disposed) return;

      const sampleSize = 235;
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleSize;
      offscreen.height = sampleSize;
      const ctx = offscreen.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, sampleSize, sampleSize);

      const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);

      const tempPos = [];
      const tempSwirl = [];
      const tempCol = [];
      const tempSize = [];
      const tempBurst = [];

      const scaleX = 3.65;
      const scaleY = 3.65;

      for (let y = 0; y < sampleSize; y++) {
        for (let x = 0; x < sampleSize; x++) {
          const i = (y * sampleSize + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          if (luma < 14) continue;
          if (luma < 26 && Math.random() > 0.55) continue;

          const nx = x / (sampleSize - 1) - 0.5;
          const ny = 0.5 - y / (sampleSize - 1);

          const jx = (Math.random() - 0.5) * 0.004;
          const jy = (Math.random() - 0.5) * 0.004;

          const px = nx * scaleX + jx;
          const py = ny * scaleY + jy;

          // Subtle Z-depth relief so dots feel dimensional without distorting the face
          const pz = (luma / 255) * 0.26 - 0.1;

          tempPos.push(px, py, pz);

          const tParam = (x / sampleSize + y / sampleSize) * Math.PI * 3.0;
          const ribbonR =
            1.15 + Math.sin(tParam * 2.0) * 0.55 + (Math.random() - 0.5) * 0.28;
          tempSwirl.push(
            Math.cos(tParam) * ribbonR,
            Math.sin(tParam * 0.8) * 1.35 + (Math.random() - 0.5) * 0.25,
            Math.sin(tParam) * ribbonR * 0.8
          );

          const bx = px + (Math.random() - 0.5) * 0.9;
          const by = py + (Math.random() - 0.5) * 0.9;
          const bz = pz + (Math.random() - 0.3) * 1.2;
          const blen = Math.hypot(bx, by, bz) || 1;
          const speed = 0.6 + Math.random() * 1.35;
          tempBurst.push(
            (bx / blen) * speed,
            (by / blen) * speed,
            (bz / blen) * speed
          );

          // Faithful tones so facial features read unmistakably
          tempCol.push(
            Math.min(1, r / 245),
            Math.min(1, g / 245),
            Math.min(1, b / 245)
          );

          // Small crisp dots
          tempSize.push(0.45 + (luma / 255) * 0.55);
        }
      }

      count = tempPos.length / 3;
      positions = new Float32Array(tempSwirl);
      homePositions = new Float32Array(tempPos);
      swirlPositions = new Float32Array(tempSwirl);
      velocities = new Float32Array(count * 3);
      burstDirs = new Float32Array(tempBurst);

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute(
        "aColor",
        new THREE.BufferAttribute(new Float32Array(tempCol), 3)
      );
      geometry.setAttribute(
        "aSize",
        new THREE.BufferAttribute(new Float32Array(tempSize), 1)
      );

      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      points = new THREE.Points(geometry, material);
      portraitGroup.add(points);
      setReady(true);
    };

    scatterFnRef.current = () => {
      burstEnergy = 1.0;
    };

    const dom = renderer.domElement;

    const updatePointer = (e) => {
      const rect = dom.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerEnter = (e) => {
      hoverActive = true;
      updatePointer(e);
    };

    const onPointerLeave = () => {
      hoverActive = false;
      pointer.set(999, 999);
    };

    const onPointerMove = (e) => {
      hoverActive = true;
      updatePointer(e);
    };

    const onPointerDown = (e) => {
      updatePointer(e);
      burstEnergy = 0.95;
    };

    dom.addEventListener("pointerenter", onPointerEnter);
    dom.addEventListener("pointerleave", onPointerLeave);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerdown", onPointerDown);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (material) {
        material.uniforms.uPixelRatio.value = Math.min(
          window.devicePixelRatio,
          2
        );
      }
    };
    window.addEventListener("resize", handleResize);

    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (points && geometry && positions) {
        if (introProgress < 1) {
          introProgress = Math.min(1, introProgress + 0.018);
        }
        const ease = 1 - Math.pow(1 - introProgress, 3);

        if (hoverActive) {
          raycaster.setFromCamera(pointer, camera);
          raycaster.ray.intersectPlane(hitPlane, mouseWorld);
          localMouse.copy(mouseWorld);
        } else {
          localMouse.set(999, 999, 0);
        }

        const repelRadius = 0.56;
        const repelRadiusSq = repelRadius * repelRadius;
        const repelStrength = 0.1;
        const spring = 0.11;
        const damping = 0.79;

        const posAttr = geometry.attributes.position;
        const arr = posAttr.array;

        for (let i = 0; i < count; i++) {
          const i3 = i * 3;

          const tx =
            swirlPositions[i3] + (homePositions[i3] - swirlPositions[i3]) * ease;
          const ty =
            swirlPositions[i3 + 1] +
            (homePositions[i3 + 1] - swirlPositions[i3 + 1]) * ease;
          const tz =
            swirlPositions[i3 + 2] +
            (homePositions[i3 + 2] - swirlPositions[i3 + 2]) * ease;

          let px = arr[i3];
          let py = arr[i3 + 1];
          let pz = arr[i3 + 2];

          let vx = velocities[i3];
          let vy = velocities[i3 + 1];
          let vz = velocities[i3 + 2];

          vx += (tx - px) * spring;
          vy += (ty - py) * spring;
          vz += (tz - pz) * spring;

          if (burstEnergy > 0.01) {
            vx += burstDirs[i3] * burstEnergy * 0.2;
            vy += burstDirs[i3 + 1] * burstEnergy * 0.2;
            vz += burstDirs[i3 + 2] * burstEnergy * 0.2;
          }

          if (hoverActive && introProgress > 0.65) {
            const dx = px - localMouse.x;
            const dy = py - localMouse.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < repelRadiusSq && dSq > 0.0001) {
              const d = Math.sqrt(dSq);
              const force = (1 - d / repelRadius) * repelStrength;
              vx += (dx / d) * force;
              vy += (dy / d) * force;
              vz += force * 0.5;
            }
          }

          vx *= damping;
          vy *= damping;
          vz *= damping;

          px += vx;
          py += vy;
          pz += vz;

          arr[i3] = px;
          arr[i3 + 1] = py;
          arr[i3 + 2] = pz;

          velocities[i3] = vx;
          velocities[i3 + 1] = vy;
          velocities[i3 + 2] = vz;
        }

        burstEnergy *= 0.85;
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      dom.removeEventListener("pointerenter", onPointerEnter);
      dom.removeEventListener("pointerleave", onPointerLeave);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", handleResize);
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [src, alt]);

  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      {/* Subtle warm halo behind portrait */}
      <div className="pointer-events-none absolute top-10 h-80 w-80 rounded-full bg-[#ff6b35]/[0.1] blur-[110px] sm:h-[420px] sm:w-[420px]" />

      {/* Crisp Fixed-View Micro-Dots Canvas */}
      <div
        ref={containerRef}
        className={`relative z-10 h-[400px] w-full transition-opacity duration-500 sm:h-[480px] lg:h-[540px] ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Prominent Name directly under portrait */}
      <div className="relative z-20 -mt-5 flex flex-col items-center text-center">
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {name}
        </h2>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff9a6c]">
          {subtitle}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
          <span className="rounded-full border border-white/10 bg-[#0d0d11]/85 px-3 py-1 font-mono text-[10px] tracking-wide text-zinc-300 backdrop-blur-md">
            Hover · Click to pulse
          </span>
          <button
            type="button"
            onClick={() => scatterFnRef.current?.()}
            className="rounded-full border border-[#ff6b35]/40 bg-[#ff6b35]/15 px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#ffb490] backdrop-blur-md transition hover:border-[#ff6b35] hover:bg-[#ff6b35] hover:text-white"
          >
            Pulse Dots
          </button>
        </div>
      </div>
    </div>
  );
}
