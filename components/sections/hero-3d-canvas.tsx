"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface RibbonSpec {
  readonly offsetY: number;
  readonly offsetZ: number;
  readonly amplitude: number;
  readonly frequency: number;
  readonly phase: number;
  readonly radius: number;
  readonly kind: "obsidian" | "amber" | "filament";
}

const RIBBON_SPECS: readonly RibbonSpec[] = [
  {
    offsetY: 0.45,
    offsetZ: 0.25,
    amplitude: 1.05,
    frequency: 1.15,
    phase: 0.0,
    radius: 0.18,
    kind: "obsidian",
  },
  {
    offsetY: -0.35,
    offsetZ: -0.35,
    amplitude: 1.15,
    frequency: 1.05,
    phase: 1.4,
    radius: 0.16,
    kind: "obsidian",
  },
  {
    offsetY: 0.12,
    offsetZ: 0.55,
    amplitude: 0.95,
    frequency: 1.25,
    phase: 0.75,
    radius: 0.13,
    kind: "amber",
  },
  {
    offsetY: -0.15,
    offsetZ: -0.1,
    amplitude: 1.1,
    frequency: 1.1,
    phase: 2.35,
    radius: 0.11,
    kind: "amber",
  },
  {
    offsetY: 0.02,
    offsetZ: 0.15,
    amplitude: 0.88,
    frequency: 1.2,
    phase: 1.1,
    radius: 0.042,
    kind: "filament",
  },
];

function createRibbonCurve(spec: RibbonSpec): THREE.CatmullRomCurve3 {
  const points: THREE.Vector3[] = [];
  const count = 28;
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = -5.6 + t * 11.2;
    const y =
      -1.6 +
      t * 3.4 +
      Math.sin(t * Math.PI * spec.frequency + spec.phase) * spec.amplitude +
      spec.offsetY;
    const z =
      Math.cos(t * Math.PI * spec.frequency + spec.phase) * 0.95 +
      spec.offsetZ;
    points.push(new THREE.Vector3(x, y, z));
  }
  return new THREE.CatmullRomCurve3(points);
}

/**
 * Full-bleed Three.js WebGL scene rendering intertwined smoked obsidian glass
 * and molten amber ribbons with a glowing brick-red core filament.
 */
export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const initialWidth = container.clientWidth || window.innerWidth;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, initialWidth < 768 ? 1.25 : 1.5)
    );
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = "block h-full w-full";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.2);
    renderer.setSize(width, height, false);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // Warm studio light rig (strictly Ivory, Amber, and Brick Red)
    const ambientLight = new THREE.AmbientLight(0xfaf7f1, 0.38);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfaf7f1, 1.5);
    keyLight.position.set(-4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe9a15f, 2.4);
    rimLight.position.set(6, 3, -2);
    scene.add(rimLight);

    const coreRedLight = new THREE.PointLight(0xd73525, 5.2, 16);
    coreRedLight.position.set(1.4, 0.1, 1.6);
    scene.add(coreRedLight);

    const sweepAmberLight = new THREE.PointLight(0xe9a15f, 3.6, 15);
    sweepAmberLight.position.set(2.2, 1.2, 3.0);
    scene.add(sweepAmberLight);

    // Sculptural group positioned slightly right-of-center so left copy breathes
    const assemblyGroup = new THREE.Group();
    assemblyGroup.position.set(1.35, -0.05, 0);
    assemblyGroup.rotation.set(0.08, -0.18, 0.04);
    scene.add(assemblyGroup);

    // Materials (MeshStandardMaterial avoids expensive clearcoat shader stalls)
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.14,
      metalness: 0.88,
      transparent: true,
      opacity: 0.94,
    });
    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xe9a15f,
      emissive: 0x8a4b18,
      emissiveIntensity: 0.4,
      roughness: 0.18,
      metalness: 0.6,
      transparent: true,
      opacity: 0.9,
    });
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xd73525,
      emissive: 0xd73525,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.3,
    });
    materials.push(obsidianMat, amberMat, filamentMat);

    const ribbonMeshes: THREE.Mesh[] = [];
    for (const spec of RIBBON_SPECS) {
      const curve = createRibbonCurve(spec);
      const geom = new THREE.TubeGeometry(curve, 72, spec.radius, 14, false);
      geometries.push(geom);

      const mat =
        spec.kind === "obsidian"
          ? obsidianMat
          : spec.kind === "amber"
            ? amberMat
            : filamentMat;

      const mesh = new THREE.Mesh(geom, mat);
      assemblyGroup.add(mesh);
      ribbonMeshes.push(mesh);
    }

    // 7 floating beveled prism shards
    const shardPositions: readonly [number, number, number][] = [
      [-1.8, 1.35, 1.1],
      [2.1, -1.25, 0.9],
      [0.6, 1.85, -0.6],
      [-0.7, -1.55, 1.4],
      [2.85, 0.85, -0.3],
      [-2.6, -0.45, 0.6],
      [1.2, 0.45, 1.9],
    ];
    const shardGeom = new THREE.OctahedronGeometry(0.16, 0);
    geometries.push(shardGeom);

    const shards: {
      mesh: THREE.Mesh;
      baseY: number;
      speed: number;
      phase: number;
    }[] = [];

    shardPositions.forEach((pos, idx) => {
      const mat = idx % 2 === 0 ? amberMat : obsidianMat;
      const shard = new THREE.Mesh(shardGeom, mat);
      shard.position.set(pos[0], pos[1], pos[2]);
      shard.scale.set(1, 1.45, 0.72);
      shard.rotation.set(idx * 0.6, idx * 0.9, idx * 0.3);
      assemblyGroup.add(shard);
      shards.push({
        mesh: shard,
        baseY: pos[1],
        speed: 0.45 + (idx % 3) * 0.18,
        phase: idx * 1.1,
      });
    });

    // 70 warm ivory & amber depth particles
    const particleCount = 70;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const ivoryColor = new THREE.Color(0xfaf7f1);
    const amberColor = new THREE.Color(0xe9a15f);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Deterministic pseudo-random spread for consistent SSR/CSR visual balance
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 24634.6345;
      const s3 = Math.sin(i * 39.425) * 19483.2341;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      particlePositions[i3] = (r1 - 0.5) * 14;
      particlePositions[i3 + 1] = (r2 - 0.5) * 7.5;
      particlePositions[i3 + 2] = (r3 - 0.5) * 6 - 1;

      const c = i % 3 === 0 ? amberColor : ivoryColor;
      particleColors[i3] = c.r;
      particleColors[i3 + 1] = c.g;
      particleColors[i3 + 2] = c.b;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    particleGeom.setAttribute(
      "color",
      new THREE.BufferAttribute(particleColors, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      size: 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    geometries.push(particleGeom);
    materials.push(particleMat);

    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // Ultra-subtle receding dark perspective grid plane along lower floor
    const grid = new THREE.GridHelper(28, 28, 0xe9a15f, 0xe9a15f);
    grid.position.set(0, -3.2, -2);
    const gridMat = grid.material;
    if (Array.isArray(gridMat)) {
      gridMat.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.06;
        materials.push(m);
      });
    } else {
      gridMat.transparent = true;
      gridMat.opacity = 0.06;
      materials.push(gridMat);
    }
    geometries.push(grid.geometry);
    scene.add(grid);

    // Pointer tracking (desktop fine pointer only)
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    function handlePointerMove(event: PointerEvent) {
      if (!isFinePointer || prefersReducedMotion) return;
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Responsive resize handler
    function handleResize() {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      // Center ribbons better on narrow screens
      if (w < 1024) {
        assemblyGroup.position.x = 0.25;
        camera.position.z = 9.4;
      } else {
        assemblyGroup.position.x = 1.35;
        camera.position.z = 8.2;
      }
      renderer.render(scene, camera);
    }

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop (pauses when off-screen or tab is hidden, or single frame for reduced-motion)
    let rafId = 0;
    let isInViewport = true;
    let isPageVisible = !document.hidden;
    const startTime = performance.now();

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function startLoop() {
      if (!prefersReducedMotion && isInViewport && isPageVisible && !rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    function renderFrame() {
      if (!isInViewport || !isPageVisible) {
        rafId = 0;
        return;
      }
      const elapsed = (performance.now() - startTime) * 0.001;

      if (!isFinePointer) {
        targetX = Math.sin(elapsed * 0.45) * 0.7;
        targetY = Math.cos(elapsed * 0.35) * 0.45;
      }

      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;

      // Subtle organic ribbon wave + pointer tilt
      assemblyGroup.rotation.x = 0.08 + currentY * 0.1 + Math.sin(elapsed * 0.35) * 0.03;
      assemblyGroup.rotation.y = -0.18 + currentX * 0.14 + Math.cos(elapsed * 0.28) * 0.04;

      ribbonMeshes.forEach((mesh, idx) => {
        mesh.position.y = Math.sin(elapsed * 0.5 + idx * 0.7) * 0.06;
      });

      shards.forEach((item) => {
        item.mesh.position.y =
          item.baseY + Math.sin(elapsed * item.speed + item.phase) * 0.14;
        item.mesh.rotation.y += 0.004;
        item.mesh.rotation.x += 0.002;
      });

      particles.rotation.y = elapsed * 0.015;

      // Interactive warm light sweep
      sweepAmberLight.position.x = 2.0 + currentX * 2.4;
      sweepAmberLight.position.y = 1.0 + currentY * 1.8;
      coreRedLight.position.x = 1.4 + currentX * 1.1;
      coreRedLight.position.y = 0.1 + currentY * 0.9;

      renderer.render(scene, camera);
      if (isInViewport && isPageVisible && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    }

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isInViewport = entry ? entry.isIntersecting : true;
        if (isInViewport) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    function handleVisibilityChange() {
      isPageVisible = !document.hidden;
      if (isPageVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
