import { useEffect, useRef } from "react";
import * as THREE from "three";

// Convert latitude/longitude to 3D Cartesian point on a sphere
function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export default function Globe3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.1);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Root globe group (rotated to face Gujranwala <-> London region initially)
    const globeGroup = new THREE.Group();
    globeGroup.rotation.y = -2.25;
    globeGroup.rotation.x = 0.52;
    scene.add(globeGroup);

    const RADIUS = 1.85;

    // 1. Inner dark obsidian core sphere
    const coreGeo = new THREE.SphereGeometry(RADIUS - 0.04, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x050b18,
      transparent: true,
      opacity: 0.9,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // 2. Subtle geodesic wireframe shell
    const wireGeo = new THREE.SphereGeometry(RADIUS, 28, 20);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1e3a5f,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. Fibonacci dotted sphere surface
    const dotCount = 1500;
    const dotPositions = new Float32Array(dotCount * 3);
    const dotColors = new Float32Array(dotCount * 3);
    const cCyan = new THREE.Color(0x22d3ee);
    const cBlue = new THREE.Color(0x3b82f6);
    const cEmerald = new THREE.Color(0x34d399);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      dotPositions[i * 3] = x * (RADIUS + 0.015);
      dotPositions[i * 3 + 1] = y * (RADIUS + 0.015);
      dotPositions[i * 3 + 2] = z * (RADIUS + 0.015);

      const mix = (Math.sin(x * 3.1 + y * 2.4) + Math.cos(z * 2.8)) * 0.5 + 0.5;
      const col = mix > 0.65 ? cCyan : mix > 0.35 ? cBlue : cEmerald;
      dotColors[i * 3] = col.r;
      dotColors[i * 3 + 1] = col.g;
      dotColors[i * 3 + 2] = col.b;
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));
    dotGeo.setAttribute("color", new THREE.BufferAttribute(dotColors, 3));
    const dotMat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
    });
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    // 4. Gujranwala & London beacons + Flight Arc
    const gujranwalaPos = latLonToVector3(32.1877, 74.1945, RADIUS + 0.03);
    const londonPos = latLonToVector3(51.5072, -0.1276, RADIUS + 0.03);

    const createBeacon = (pos, colorHex, scale = 1) => {
      const group = new THREE.Group();
      group.position.copy(pos);
      group.lookAt(0, 0, 0);

      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.065 * scale, 16, 16),
        new THREE.MeshBasicMaterial({ color: colorHex })
      );
      group.add(dot);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.095 * scale, 0.135 * scale, 32),
        new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.75,
          side: THREE.DoubleSide,
        })
      );
      group.add(ring);

      return { group, ring };
    };

    const pkBeacon = createBeacon(gujranwalaPos, 0x34d399, 1);
    const ukBeacon = createBeacon(londonPos, 0xfbbf24, 1.15);
    globeGroup.add(pkBeacon.group);
    globeGroup.add(ukBeacon.group);

    // Curved arc between Gujranwala & London
    const midPoint = gujranwalaPos
      .clone()
      .add(londonPos)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(RADIUS + 0.92);

    const arcCurve = new THREE.QuadraticBezierCurve3(
      gujranwalaPos,
      midPoint,
      londonPos
    );
    const arcPoints = arcCurve.getPoints(80);
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
    const arcMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.9,
    });
    globeGroup.add(new THREE.Line(arcGeo, arcMat));

    // Glowing flying pulse (Universal Air Express flight beacon)
    const flyerMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.058, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    const flyerHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 16, 16),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.45,
      })
    );
    flyerMesh.add(flyerHalo);
    globeGroup.add(flyerMesh);

    // 5. Tilted Orbital Rings
    const orbit1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.008, 12, 120),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.32,
      })
    );
    orbit1.rotation.x = Math.PI * 0.42;
    orbit1.rotation.y = Math.PI * 0.14;
    scene.add(orbit1);

    const orbit2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.62, 0.006, 12, 120),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.2,
      })
    );
    orbit2.rotation.x = -Math.PI * 0.36;
    orbit2.rotation.y = Math.PI * 0.22;
    scene.add(orbit2);

    // 6. Ambient starfield particles
    const starCount = 260;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 3.2 + Math.random() * 2.8;
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.025,
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Interaction state (drag-to-rotate)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velocityX = 0;
    let velocityY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velocityY = dx * 0.0055;
      velocityX = dy * 0.0045;
      globeGroup.rotation.y += velocityY;
      globeGroup.rotation.x = Math.max(
        -0.9,
        Math.min(1.1, globeGroup.rotation.x + velocityX)
      );
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        // Gentle idle rotation + momentum decay
        velocityX *= 0.94;
        velocityY *= 0.94;
        globeGroup.rotation.y += 0.0022 + velocityY;
        globeGroup.rotation.x = Math.max(
          -0.9,
          Math.min(1.1, globeGroup.rotation.x + velocityX)
        );
      }

      // Pulse beacon rings
      const pulse = 1 + Math.sin(t * 3.2) * 0.28;
      pkBeacon.ring.scale.set(pulse, pulse, 1);
      pkBeacon.ring.material.opacity = 0.85 - Math.sin(t * 3.2) * 0.35;

      const pulse2 = 1 + Math.cos(t * 3.2) * 0.28;
      ukBeacon.ring.scale.set(pulse2, pulse2, 1);
      ukBeacon.ring.material.opacity = 0.85 - Math.cos(t * 3.2) * 0.35;

      // Move flying beacon smoothly along Gujranwala -> London arc
      const progress = (t * 0.32) % 1;
      const flyPos = arcCurve.getPoint(progress);
      flyerMesh.position.copy(flyPos);

      // Slow ring & starfield drift
      orbit1.rotation.z = t * 0.14;
      orbit2.rotation.z = -t * 0.09;
      stars.rotation.y = t * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="relative flex h-[340px] w-full items-center justify-center sm:h-[420px] lg:h-[500px]">
      {/* Soft radial ambient glow behind globe */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-cyan-500/20 blur-[90px] sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute right-8 top-12 h-40 w-40 rounded-full bg-amber-400/15 blur-[70px]" />

      {/* Three.js mount container */}
      <div ref={containerRef} className="relative z-10 h-full w-full" />

      {/* Floating telemetry badges */}
      <div className="pointer-events-none absolute left-2 top-6 z-20 hidden rounded-xl border border-emerald-400/25 bg-slate-950/75 px-3 py-2 backdrop-blur-md sm:block">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
            Origin
          </span>
        </div>
        <p className="mt-0.5 text-xs font-medium text-white">
          GIFT Univ. · Gujranwala
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-10 right-2 z-20 hidden rounded-xl border border-amber-400/30 bg-slate-950/75 px-3 py-2 backdrop-blur-md sm:block">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
            Base · UK
          </span>
        </div>
        <p className="mt-0.5 text-xs font-medium text-white">
          Universal Air Express · London
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-1 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-400 backdrop-blur-md">
        Drag edges to rotate globe
      </div>
    </div>
  );
}
