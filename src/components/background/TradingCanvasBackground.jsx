import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { appConfig } from '../../config/appConfig';
import './TradingCanvasBackground.css';

/**
 * 1. Smooth multi-layered 3D price-action wave curves & soft trend ribbons.
 */
function createPriceWavesScene(scene, camera) {
  camera.position.set(0, 0.8, 14);
  camera.lookAt(0, 0, 0);

  const disposables = [];
  const lineSpecs = [
    { color: 0x059669, opacity: 0.42, amp: 1.45, freq: 0.24, speed: 0.65, yBase: 0.6, z: -1.5 },
    { color: 0x10b981, opacity: 0.34, amp: 1.15, freq: 0.3, speed: 0.85, yBase: -0.2, z: -0.4 },
    { color: 0x0f172a, opacity: 0.16, amp: 0.95, freq: 0.2, speed: 0.5, yBase: -0.9, z: 0.6 },
    { color: 0x34d399, opacity: 0.28, amp: 1.65, freq: 0.18, speed: 0.42, yBase: 1.3, z: -2.6 },
    { color: 0x64748b, opacity: 0.14, amp: 0.75, freq: 0.34, speed: 0.72, yBase: -1.6, z: 1.2 },
  ];

  const segments = 96;
  const span = 28;
  const lines = lineSpecs.map((spec, idx) => {
    const positions = new Float32Array((segments + 1) * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.LineBasicMaterial({
      color: spec.color,
      transparent: true,
      opacity: spec.opacity,
    });

    const line = new THREE.Line(geometry, material);
    scene.add(line);
    disposables.push(geometry, material);
    return { line, spec, phaseOffset: idx * 1.15 };
  });

  // Subtle floating price-tick dots along the primary emerald curve
  const dotCount = 14;
  const dotGeo = new THREE.SphereGeometry(0.085, 12, 12);
  const dotMat = new THREE.MeshBasicMaterial({
    color: 0x059669,
    transparent: true,
    opacity: 0.48,
  });
  disposables.push(dotGeo, dotMat);

  const dots = [];
  for (let i = 0; i < dotCount; i += 1) {
    const mesh = new THREE.Mesh(dotGeo, dotMat);
    scene.add(mesh);
    dots.push({ mesh, xRatio: (i + 0.5) / dotCount });
  }

  return {
    update(elapsed, pointer) {
      lines.forEach(({ line, spec, phaseOffset }) => {
        const attr = line.geometry.attributes.position;
        for (let i = 0; i <= segments; i += 1) {
          const t = i / segments;
          const x = -span / 2 + t * span;
          const y =
            spec.yBase +
            Math.sin(x * spec.freq + elapsed * spec.speed + phaseOffset) * spec.amp +
            Math.cos(x * spec.freq * 0.55 - elapsed * 0.45) * (spec.amp * 0.45);
          attr.setXYZ(i, x, y, spec.z);
        }
        attr.needsUpdate = true;
      });

      const primary = lines[0];
      dots.forEach(({ mesh, xRatio }) => {
        const x = -span / 2 + xRatio * span;
        const y =
          primary.spec.yBase +
          Math.sin(x * primary.spec.freq + elapsed * primary.spec.speed) * primary.spec.amp +
          Math.cos(x * primary.spec.freq * 0.55 - elapsed * 0.45) * (primary.spec.amp * 0.45);
        mesh.position.set(x, y, primary.spec.z);
      });

      camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.03;
      camera.position.y += (0.8 + pointer.y * 0.5 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}

/**
 * 2. Undulating 3D liquidity / volatility wireframe surface wave.
 */
function createMarketMeshScene(scene, camera) {
  camera.position.set(0, 5.5, 13.5);
  camera.lookAt(0, -0.8, 0);

  const geometry = new THREE.PlaneGeometry(34, 20, 46, 28);
  geometry.rotateX(-Math.PI / 2.25);

  const basePositions = new Float32Array(geometry.attributes.position.array);
  const material = new THREE.MeshBasicMaterial({
    color: 0x059669,
    wireframe: true,
    transparent: true,
    opacity: 0.16,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = -2.1;
  scene.add(mesh);

  return {
    update(elapsed, pointer) {
      const attr = geometry.attributes.position;
      for (let i = 0; i < attr.count; i += 1) {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];
        const wave =
          Math.sin(bx * 0.35 + elapsed * 0.9) * 0.65 +
          Math.cos(bz * 0.45 + elapsed * 0.7) * 0.45;
        attr.setY(i, by + wave);
      }
      attr.needsUpdate = true;

      camera.position.x += (pointer.x * 1.1 - camera.position.x) * 0.03;
      camera.position.y += (5.5 + pointer.y * 0.6 - camera.position.y) * 0.03;
      camera.lookAt(0, -0.8, 0);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}

/**
 * 3. Connected market nodes constellation drifting gently in 3D space.
 */
function createParticleNetworkScene(scene, camera) {
  camera.position.set(0, 0, 14);
  camera.lookAt(0, 0, 0);

  const nodeCount = 52;
  const nodes = [];
  const positions = new Float32Array(nodeCount * 3);

  for (let i = 0; i < nodeCount; i += 1) {
    const x = (Math.random() - 0.5) * 24;
    const y = (Math.random() - 0.5) * 13;
    const z = (Math.random() - 0.5) * 6;
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    nodes.push({
      vx: (Math.random() - 0.5) * 0.014,
      vy: (Math.random() - 0.5) * 0.012,
    });
  }

  const pointGeo = new THREE.BufferGeometry();
  pointGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pointMat = new THREE.PointsMaterial({
    color: 0x059669,
    size: 0.16,
    transparent: true,
    opacity: 0.52,
  });
  const points = new THREE.Points(pointGeo, pointMat);
  scene.add(points);

  const maxLines = nodeCount * nodeCount;
  const linePositions = new Float32Array(maxLines * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.18,
  });
  const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(linesMesh);

  return {
    update(_elapsed, pointer) {
      const pAttr = pointGeo.attributes.position;
      for (let i = 0; i < nodeCount; i += 1) {
        let x = pAttr.getX(i) + nodes[i].vx;
        let y = pAttr.getY(i) + nodes[i].vy;
        if (x > 12 || x < -12) nodes[i].vx *= -1;
        if (y > 6.5 || y < -6.5) nodes[i].vy *= -1;
        x = Math.max(-12, Math.min(12, x));
        y = Math.max(-6.5, Math.min(6.5, y));
        pAttr.setXY(i, x, y);
      }
      pAttr.needsUpdate = true;

      let lineIdx = 0;
      const threshold = 3.6;
      for (let i = 0; i < nodeCount; i += 1) {
        const ax = pAttr.getX(i);
        const ay = pAttr.getY(i);
        const az = pAttr.getZ(i);
        for (let j = i + 1; j < nodeCount; j += 1) {
          const bx = pAttr.getX(j);
          const by = pAttr.getY(j);
          const bz = pAttr.getZ(j);
          const dist = Math.hypot(ax - bx, ay - by, az - bz);
          if (dist < threshold) {
            linePositions[lineIdx++] = ax;
            linePositions[lineIdx++] = ay;
            linePositions[lineIdx++] = az;
            linePositions[lineIdx++] = bx;
            linePositions[lineIdx++] = by;
            linePositions[lineIdx++] = bz;
          }
        }
      }
      lineGeo.setDrawRange(0, lineIdx / 3);
      lineGeo.attributes.position.needsUpdate = true;

      camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.03;
      camera.position.y += (pointer.y * 0.5 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
    },
    dispose() {
      pointGeo.dispose();
      pointMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
    },
  };
}

/**
 * 4. Minimalist drifting candlestick horizon without heavy 3D grid clutter.
 */
function createCandlestickHorizonScene(scene, camera) {
  camera.position.set(0, 1.2, 15);
  camera.lookAt(0, 0, 0);

  const count = 24;
  const spacing = 1.05;
  const startX = -((count - 1) * spacing) / 2;

  const bodyGeo = new THREE.BoxGeometry(0.26, 1, 0.26);
  const wickGeo = new THREE.BoxGeometry(0.035, 1, 0.035);
  const bullMat = new THREE.MeshBasicMaterial({ color: 0x059669, transparent: true, opacity: 0.34 });
  const bearMat = new THREE.MeshBasicMaterial({ color: 0xe11d48, transparent: true, opacity: 0.28 });

  const candles = [];
  for (let i = 0; i < count; i += 1) {
    const bull = i % 3 !== 1;
    const mat = bull ? bullMat : bearMat;
    const body = new THREE.Mesh(bodyGeo, mat);
    const wick = new THREE.Mesh(wickGeo, mat);
    const x = startX + i * spacing;
    const baseY = -1.8 + Math.sin(i * 0.4) * 1.1 + i * 0.08;
    const baseH = 0.5 + (i % 4) * 0.32;
    body.position.set(x, baseY, 0);
    wick.position.set(x, baseY, 0);
    scene.add(body, wick);
    candles.push({ body, wick, baseY, baseH, phase: i * 0.45 });
  }

  return {
    update(elapsed, pointer) {
      candles.forEach((c) => {
        const h = Math.max(0.3, c.baseH + Math.sin(elapsed * 1.1 + c.phase) * 0.25);
        const y = c.baseY + Math.cos(elapsed * 0.7 + c.phase) * 0.18;
        c.body.scale.y = h;
        c.body.position.y = y;
        c.wick.scale.y = h + 0.7;
        c.wick.position.y = y;
      });
      camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.03;
      camera.position.y += (1.2 + pointer.y * 0.4 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
    },
    dispose() {
      bodyGeo.dispose();
      wickGeo.dispose();
      bullMat.dispose();
      bearMat.dispose();
    },
  };
}

const ANIMATION_BUILDERS = {
  'price-waves': createPriceWavesScene,
  'market-mesh': createMarketMeshScene,
  'particle-network': createParticleNetworkScene,
  'candlestick-horizon': createCandlestickHorizonScene,
};

/**
 * Full-viewport Three.js WebGL background supporting selectable trading animations.
 */
export function TradingCanvasBackground({ variant = appConfig.backgroundAnimation }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf8fafc, 0.035);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const buildScene = ANIMATION_BUILDERS[variant] || createPriceWavesScene;
    const controller = buildScene(scene, camera);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const nextWidth = container.clientWidth || window.innerWidth;
      const nextHeight = container.clientHeight || window.innerHeight;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    if (prefersReducedMotion) {
      controller.update(0, pointer);
      renderer.render(scene, camera);
    } else {
      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        controller.update(clock.getElapsedTime(), pointer);
        renderer.render(scene, camera);
      };
      animate();
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      controller.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div className="tc-three-bg" aria-hidden="true">
      <div ref={containerRef} className="tc-three-bg__canvas" />
      <div className="tc-three-bg__vignette" />
    </div>
  );
}
