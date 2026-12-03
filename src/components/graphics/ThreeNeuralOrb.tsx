import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ThreeNeuralOrbProps {
  className?: string;
  accentHex?: string;
  interactive?: boolean;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export function ThreeNeuralOrb({
  className = '',
  accentHex = '#22D3EE',
  interactive = true,
}: ThreeNeuralOrbProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const accentRef = useRef(accentHex);
  accentRef.current = accentHex;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 5.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-point balanced studio lighting rig
    const keyLight = new THREE.DirectionalLight(0x93c5fd, 2.4);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa855f7, 2.1);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const hemiLight = new THREE.HemisphereLight(0x22d3ee, 0x080d1b, 0.9);
    scene.add(hemiLight);

    // Composite Multi-Part 3D Neural Core Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Part 1: Crystalline Inner Core
    const coreGeo = new THREE.IcosahedronGeometry(0.92, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      roughness: 0.14,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Part 2: Glowing Neural Lattice Wireframe Shell
    const latticeGeo = new THREE.IcosahedronGeometry(1.16, 2);
    const latticeMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.55,
      wireframe: true,
      roughness: 0.3,
      metalness: 0.8,
      transparent: true,
      opacity: 0.42,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    coreGroup.add(latticeMesh);

    // Part 3-5: Three Precision Gyroscopic Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(1.52, 0.032, 16, 96);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      emissiveIntensity: 0.5,
      metalness: 0.92,
      roughness: 0.16,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 3, 0.3, 0);
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.76, 0.025, 16, 96);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.45,
      metalness: 0.88,
      roughness: 0.22,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.4, -0.4, 0.2);
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(1.98, 0.018, 12, 96);
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.95,
      roughness: 0.12,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI / 2.1, 0.1, 0);
    coreGroup.add(ring3);

    // Part 6: Instanced Synaptic Orbiting Nodes (42 nodes)
    const nodeCount = 42;
    const nodeGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.4,
    });
    const synapticNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    synapticNodes.frustumCulled = false;

    const nodeSeeds = Array.from({ length: nodeCount }, (_, i) => ({
      radius: 1.38 + (i % 5) * 0.16,
      theta: (i / nodeCount) * Math.PI * 2,
      phi: ((i * 1.6180339) % 1) * Math.PI - Math.PI / 2,
      speed: 0.22 + (i % 4) * 0.09,
      scale: 0.7 + (i % 3) * 0.22,
      tint: i % 3 === 0 ? 0x22d3ee : i % 3 === 1 ? 0x3b82f6 : 0x8b5cf6,
    }));

    nodeSeeds.forEach((seed, i) => {
      _color.setHex(seed.tint);
      synapticNodes.setColorAt(i, _color);
    });
    if (synapticNodes.instanceColor) {
      synapticNodes.instanceColor.needsUpdate = true;
    }
    coreGroup.add(synapticNodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    let smoothRotX = 0;
    let smoothRotY = 0;

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        coreMesh.rotation.y += delta * 0.38;
        coreMesh.rotation.x += delta * 0.16;
        latticeMesh.rotation.y -= delta * 0.24;

        ring1.rotation.z += delta * 0.35;
        ring2.rotation.z -= delta * 0.28;
        ring3.rotation.y += delta * 0.2;

        const targetX = interactive ? pointerRef.current.y * 0.32 : 0;
        const targetY = interactive ? pointerRef.current.x * 0.42 : 0;
        smoothRotX = THREE.MathUtils.damp(smoothRotX, targetX, 5, delta);
        smoothRotY = THREE.MathUtils.damp(smoothRotY, targetY, 5, delta);
        coreGroup.rotation.x = smoothRotX;
        coreGroup.rotation.y = smoothRotY;
      }

      for (let i = 0; i < nodeCount; i++) {
        const s = nodeSeeds[i];
        const angle = s.theta + (prefersReducedMotion ? 0 : elapsed * s.speed);
        const x = s.radius * Math.cos(s.phi) * Math.cos(angle);
        const y = s.radius * Math.sin(s.phi + Math.sin(elapsed * 0.5 + i) * 0.08);
        const z = s.radius * Math.cos(s.phi) * Math.sin(angle);
        _dummy.position.set(x, y, z);
        _dummy.scale.setScalar(s.scale);
        _dummy.updateMatrix();
        synapticNodes.setMatrixAt(i, _dummy.matrix);
      }
      synapticNodes.instanceMatrix.needsUpdate = true;

      _color.set(accentRef.current);
      latticeMat.color.lerp(_color, 0.08);
      latticeMat.emissive.lerp(_color, 0.08);

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive || !container) return;
      const rect = container.getBoundingClientRect();
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive]);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D AI Neural Core"
      className={`relative w-full h-full select-none ${className}`}
    />
  );
}
