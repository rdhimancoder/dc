import React, { Component, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type ScreenMode = 'ERP' | 'CODE';
export type StudioPropId = 'lamp' | 'monitor' | 'laptop' | 'notebook' | 'mug';

interface StudioScene3DProps {
  isDark: boolean;
  lampOn: boolean;
  screenMode: ScreenMode;
  onPropInteract: (propId: StudioPropId) => void;
  onToggleLamp: () => void;
  onToggleMonitor: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function drawMonitorCanvas(canvas: HTMLCanvasElement, mode: ScreenMode) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#0b0c0f';
  ctx.fillRect(0, 0, 512, 320);

  // Header strip
  ctx.fillStyle = '#181b22';
  ctx.fillRect(0, 0, 512, 36);
  ctx.fillStyle = '#60a5fa';
  ctx.font = 'bold 14px monospace';
  ctx.fillText(
    mode === 'ERP' ? 'DHIMAN ERP // LIVE OPERATIONS' : 'STUDIO // DeskScene.tsx (R3F)',
    16,
    23
  );

  if (mode === 'ERP') {
    const cols = ['#2563eb', '#059669', '#60a5fa'];
    const labels = ['UPTIME', 'REVENUE', 'ACTIVE BATCHES'];
    const vals = ['99.9%', '₹18.4L', '1,420'];

    for (let i = 0; i < 3; i++) {
      const x = 16 + i * 162;
      ctx.fillStyle = '#14161b';
      ctx.fillRect(x, 52, 150, 74);
      ctx.fillStyle = cols[i];
      ctx.fillRect(x, 52, 150, 4);
      ctx.fillStyle = '#9ca3af';
      ctx.font = '10px monospace';
      ctx.fillText(labels[i], x + 12, 74);
      ctx.fillStyle = '#f4f4f5';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(vals[i], x + 12, 108);
    }

    ctx.fillStyle = '#14161b';
    ctx.fillRect(16, 142, 480, 158);
    for (let b = 0; b < 12; b++) {
      const h = 38 + ((b * 37) % 92);
      ctx.fillStyle = b % 3 === 0 ? '#60a5fa' : '#2563eb';
      ctx.fillRect(36 + b * 37, 282 - h, 22, h);
    }
  } else {
    const lines = [
      'import { Canvas, useFrame } from "@react-three/fiber";',
      'import { DeskSetup } from "./StudioScene3D";',
      '',
      'export function StudioHero({ lampOn }: Props) {',
      '  return (',
      '    <Canvas shadows camera={{ fov: 45 }}>',
      '      <DeskSetup lamp={lampOn} mode="ERP" />',
      '      <ScrollCameraRig dollySpeed={3.4} />',
      '    </Canvas>',
      '  );',
      '}',
    ];
    ctx.font = '13px monospace';
    lines.forEach((ln, idx) => {
      ctx.fillStyle = idx < 2 ? '#60a5fa' : idx === 6 || idx === 7 ? '#34d399' : '#e4e4e7';
      ctx.fillText(ln, 20, 68 + idx * 21);
    });
  }
}

function drawLaptopCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#090b10';
  ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(0, 0, 256, 20);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 10px monospace';
  ctx.fillText('CLIENT PORTFOLIO // LIVE', 10, 14);
  ctx.fillStyle = '#161b24';
  ctx.fillRect(12, 30, 110, 56);
  ctx.fillRect(134, 30, 110, 56);
  ctx.fillStyle = '#60a5fa';
  ctx.fillRect(12, 98, 232, 48);
  ctx.fillStyle = '#0b0c0f';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('Brotherss Travels · ERP', 24, 126);
}

interface DeskSceneContentProps {
  isDark: boolean;
  lampOn: boolean;
  screenMode: ScreenMode;
  onPropInteract: (propId: StudioPropId) => void;
}

const DeskSceneContent: React.FC<DeskSceneContentProps> = ({
  isDark,
  lampOn,
  screenMode,
  onPropInteract,
}) => {
  const { camera, size, scene, gl } = useThree();
  const [hoveredProp, setHoveredProp] = useState<StudioPropId | null>(null);
  const scrollProgressRef = useRef(0);
  const targetParallaxRef = useRef({ x: 0, y: 0 });
  const currentParallaxRef = useRef({ x: 0, y: 0 });
  const deskGroupRef = useRef<THREE.Group>(null);
  const lampGroupRef = useRef<THREE.Group>(null);
  const notebookGroupRef = useRef<THREE.Group>(null);
  const mugGroupRef = useRef<THREE.Group>(null);
  const scaleTargetRef = useRef(new THREE.Vector3(1, 1, 1));
  const bgColorRef = useRef(new THREE.Color(isDark ? '#0B0C0F' : '#F8F8F6'));
  const lookAtVecRef = useRef(new THREE.Vector3());

  const isMobile = size.width < 1024;

  // Shared geometries & lighter Lambert materials to speed up first-frame shader compilation
  const sharedAssets = useMemo(() => {
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const planeGeo = new THREE.PlaneGeometry(1, 1);
    const cylinderGeo = new THREE.CylinderGeometry(1, 1, 1, 12);
    const coneGeo = new THREE.ConeGeometry(1, 1, 12);

    const screenBezelMat = new THREE.MeshLambertMaterial({ color: '#09090B' });
    const keyboardPadMat = new THREE.MeshLambertMaterial();
    const keyboardBaseMat = new THREE.MeshLambertMaterial({ color: '#27272A' });
    const keyboardKeysMat = new THREE.MeshLambertMaterial({
      color: '#3F3F46',
      emissive: '#2563EB',
      emissiveIntensity: 0.22,
    });
    const notebookSpiralMat = new THREE.MeshLambertMaterial({ color: '#E4E4E7' });
    const coffeeMat = new THREE.MeshLambertMaterial({ color: '#5C3A21' });

    return {
      boxGeo,
      planeGeo,
      cylinderGeo,
      coneGeo,
      screenBezelMat,
      keyboardPadMat,
      keyboardBaseMat,
      keyboardKeysMat,
      notebookSpiralMat,
      coffeeMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      sharedAssets.boxGeo.dispose();
      sharedAssets.planeGeo.dispose();
      sharedAssets.cylinderGeo.dispose();
      sharedAssets.coneGeo.dispose();
      sharedAssets.screenBezelMat.dispose();
      sharedAssets.keyboardPadMat.dispose();
      sharedAssets.keyboardBaseMat.dispose();
      sharedAssets.keyboardKeysMat.dispose();
      sharedAssets.notebookSpiralMat.dispose();
      sharedAssets.coffeeMat.dispose();
    };
  }, [sharedAssets]);

  // Dynamic monitor canvas texture
  const { monitorTexture, monitorCanvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    drawMonitorCanvas(c, 'ERP');
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    return { monitorTexture: tex, monitorCanvas: c };
  }, []);

  const laptopTexture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 160;
    drawLaptopCanvas(c);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      monitorTexture.dispose();
      laptopTexture.dispose();
    };
  }, [monitorTexture, laptopTexture]);

  useEffect(() => {
    drawMonitorCanvas(monitorCanvas, screenMode);
    monitorTexture.needsUpdate = true;
  }, [screenMode, monitorCanvas, monitorTexture]);

  useEffect(() => {
    bgColorRef.current.set(isDark ? '#0B0C0F' : '#F8F8F6');
    scene.background = bgColorRef.current;
    sharedAssets.keyboardPadMat.color.set(isDark ? '#111318' : '#D4D4D8');
  }, [isDark, scene, sharedAssets]);

  useLayoutEffect(() => {
    if (isMobile) {
      camera.position.set(0, 2.35, 6.4);
      lookAtVecRef.current.set(0, 1.45, -0.2);
      camera.lookAt(lookAtVecRef.current);
    } else {
      camera.position.set(2.2, 2.15, 5.4);
      lookAtVecRef.current.set(1.15, 1.35, -0.2);
      camera.lookAt(lookAtVecRef.current);
    }
  }, [camera, isMobile]);

  useEffect(() => {
    document.body.style.cursor = hoveredProp ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredProp]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleScroll = () => {
      const hero = document.getElementById('hero');
      const heroH = hero?.offsetHeight || window.innerHeight || 800;
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / heroH, 0), 1);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      targetParallaxRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.75;
      targetParallaxRef.current.y = (e.clientY / window.innerHeight - 0.5) * -0.42;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (prefersReducedMotion) return;
      if (e.touches && e.touches[0]) {
        targetParallaxRef.current.x = (e.touches[0].clientX / window.innerWidth - 0.5) * 0.55;
        targetParallaxRef.current.y = (e.touches[0].clientY / window.innerHeight - 0.5) * -0.3;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  useFrame((_, delta) => {
    const damping = Math.min(1, delta * 5.5);
    currentParallaxRef.current.x +=
      (targetParallaxRef.current.x - currentParallaxRef.current.x) * damping;
    currentParallaxRef.current.y +=
      (targetParallaxRef.current.y - currentParallaxRef.current.y) * damping;

    const sp = scrollProgressRef.current;

    if (isMobile) {
      const basePos = { x: 0, y: 2.35, z: 6.4 };
      camera.position.x = basePos.x + currentParallaxRef.current.x * 0.65;
      camera.position.y = basePos.y - sp * 0.35 + currentParallaxRef.current.y * 0.5;
      camera.position.z = basePos.z - sp * 2.8;
      lookAtVecRef.current.set(0, 1.45, -0.2);
      camera.lookAt(lookAtVecRef.current);
    } else {
      const basePos = { x: 2.2, y: 2.15, z: 5.4 };
      camera.position.x = basePos.x + currentParallaxRef.current.x - sp * 0.85;
      camera.position.y = basePos.y - sp * 0.45 + currentParallaxRef.current.y;
      camera.position.z = basePos.z - sp * 3.4;
      lookAtVecRef.current.set(1.15, 1.35, -0.2);
      camera.lookAt(lookAtVecRef.current);
    }

    // Subtle hover scale feedback on interactive props
    if (lampGroupRef.current) {
      const targetScale = hoveredProp === 'lamp' ? 1.06 : 1;
      scaleTargetRef.current.set(targetScale, targetScale, targetScale);
      lampGroupRef.current.scale.lerp(scaleTargetRef.current, damping);
    }
    if (notebookGroupRef.current) {
      const targetScale = hoveredProp === 'notebook' ? 1.07 : 1;
      scaleTargetRef.current.set(targetScale, targetScale, targetScale);
      notebookGroupRef.current.scale.lerp(scaleTargetRef.current, damping);
    }
    if (mugGroupRef.current) {
      const targetScale = hoveredProp === 'mug' ? 1.08 : 1;
      scaleTargetRef.current.set(targetScale, targetScale, targetScale);
      mugGroupRef.current.scale.lerp(scaleTargetRef.current, damping);
    }

    void gl;
  });

  const handlePointerOver = (propId: StudioPropId) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHoveredProp(propId);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHoveredProp(null);
  };

  const handleClick = (propId: StudioPropId) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onPropInteract(propId);
  };

  const deskColor = isDark ? '#181B22' : '#E2E2DD';
  const legColor = isDark ? '#0B0C0F' : '#27272A';
  const standColor = isDark ? '#272A34' : '#52525B';
  const gridMain = isDark ? '#3B82F6' : '#2563EB';
  const gridSub = isDark ? '#272A34' : '#D4D4D8';

  return (
    <>
      <ambientLight intensity={isDark ? 0.45 : 0.85} />
      <directionalLight position={[4, 6, 4]} intensity={isDark ? 0.9 : 1.15} color="#E0ECFF" />
      <pointLight position={[-3, 3, -2]} intensity={isDark ? 1.8 : 0.9} distance={14} color="#3B82F6" />

      {/* Floor Grid */}
      <gridHelper args={[16, 16, gridMain, gridSub]} position={[0, 0, 0]} />

      {/* Studio Desk Group */}
      <group
        ref={deskGroupRef}
        position={isMobile ? [0, 0.4, 0] : [1.15, 0, 0]}
      >
        {/* Warm Lamp Point Light */}
        {lampOn && (
          <pointLight
            position={[-1.25, 1.85, 0.1]}
            intensity={3.2}
            distance={7}
            color="#FFB86C"
          />
        )}

        {/* Desk Top */}
        <mesh position={[0, 1.0, 0]} geometry={sharedAssets.boxGeo} scale={[3.8, 0.1, 1.8]}>
          <meshLambertMaterial color={deskColor} />
        </mesh>

        {/* Desk Legs */}
        {[-1.75, 1.75].map((lx) =>
          [-0.75, 0.75].map((lz) => (
            <mesh
              key={`${lx}-${lz}`}
              position={[lx, 0.5, lz]}
              geometry={sharedAssets.boxGeo}
              scale={[0.08, 1.0, 0.08]}
            >
              <meshLambertMaterial color={legColor} />
            </mesh>
          ))
        )}

        {/* Monitor Stand */}
        <mesh position={[0, 1.23, -0.45]} geometry={sharedAssets.boxGeo} scale={[0.16, 0.36, 0.12]}>
          <meshLambertMaterial color={standColor} />
        </mesh>
        <mesh position={[0, 1.06, -0.43]} geometry={sharedAssets.boxGeo} scale={[0.52, 0.025, 0.32]}>
          <meshLambertMaterial color={standColor} />
        </mesh>

        {/* Main Interactive Monitor */}
        <group
          onPointerOver={handlePointerOver('monitor')}
          onPointerOut={handlePointerOut}
          onClick={handleClick('monitor')}
        >
          <mesh
            position={[0, 1.68, -0.4]}
            geometry={sharedAssets.boxGeo}
            scale={[1.72, 1.0, 0.06]}
            material={sharedAssets.screenBezelMat}
          />
          <mesh position={[0, 1.68, -0.365]} geometry={sharedAssets.planeGeo} scale={[1.6, 0.88, 1]}>
            <meshBasicMaterial map={monitorTexture} />
          </mesh>
        </group>

        {/* Side Interactive Laptop */}
        <group
          position={[1.25, 1.07, 0.08]}
          rotation={[0, -0.38, 0]}
          onPointerOver={handlePointerOver('laptop')}
          onPointerOut={handlePointerOut}
          onClick={handleClick('laptop')}
        >
          <mesh position={[0, 0, 0]} geometry={sharedAssets.boxGeo} scale={[0.85, 0.04, 0.58]}>
            <meshLambertMaterial color={standColor} />
          </mesh>
          <group position={[0, 0.27, -0.27]} rotation={[-0.22, 0, 0]}>
            <mesh
              geometry={sharedAssets.boxGeo}
              scale={[0.85, 0.54, 0.03]}
              material={sharedAssets.screenBezelMat}
            />
            <mesh position={[0, 0, 0.018]} geometry={sharedAssets.planeGeo} scale={[0.78, 0.46, 1]}>
              <meshBasicMaterial map={laptopTexture} />
            </mesh>
          </group>
        </group>

        {/* Mechanical Keyboard & Desk Pad */}
        <mesh
          position={[-0.05, 1.055, 0.25]}
          geometry={sharedAssets.boxGeo}
          scale={[1.35, 0.01, 0.56]}
          material={sharedAssets.keyboardPadMat}
        />
        <mesh
          position={[-0.05, 1.08, 0.24]}
          geometry={sharedAssets.boxGeo}
          scale={[0.95, 0.045, 0.34]}
          material={sharedAssets.keyboardBaseMat}
        />
        <mesh
          position={[-0.05, 1.106, 0.24]}
          geometry={sharedAssets.boxGeo}
          scale={[0.88, 0.012, 0.28]}
          material={sharedAssets.keyboardKeysMat}
        />

        {/* Interactive Desk Lamp */}
        <group
          ref={lampGroupRef}
          position={[-1.35, 1.05, -0.2]}
          onPointerOver={handlePointerOver('lamp')}
          onPointerOut={handlePointerOut}
          onClick={handleClick('lamp')}
        >
          <mesh position={[0, 0.025, 0]} geometry={sharedAssets.cylinderGeo} scale={[0.17, 0.05, 0.17]}>
            <meshLambertMaterial color={legColor} />
          </mesh>
          <mesh position={[0, 0.44, 0]} geometry={sharedAssets.cylinderGeo} scale={[0.025, 0.85, 0.025]}>
            <meshLambertMaterial color={standColor} />
          </mesh>
          <mesh position={[0.1, 0.85, 0.15]} rotation={[0.3, 0, -0.5]} geometry={sharedAssets.coneGeo} scale={[0.18, 0.26, 0.18]}>
            <meshLambertMaterial
              color="#FFD29D"
              emissive="#FFA94D"
              emissiveIntensity={lampOn ? 0.95 : 0.06}
            />
          </mesh>
        </group>

        {/* Interactive ERP Ledger Notebook */}
        <group
          ref={notebookGroupRef}
          position={[-0.98, 1.08, 0.34]}
          rotation={[0, 0.22, 0]}
          onPointerOver={handlePointerOver('notebook')}
          onPointerOut={handlePointerOut}
          onClick={handleClick('notebook')}
        >
          <mesh geometry={sharedAssets.boxGeo} scale={[0.42, 0.06, 0.56]}>
            <meshLambertMaterial color="#2563EB" />
          </mesh>
          <mesh
            position={[0.16, 0.04, 0.02]}
            rotation={[0, 0, Math.PI / 2]}
            geometry={sharedAssets.cylinderGeo}
            scale={[0.012, 0.38, 0.012]}
            material={sharedAssets.notebookSpiralMat}
          />
        </group>

        {/* Interactive Coffee Mug */}
        <group
          ref={mugGroupRef}
          position={[0.72, 1.13, 0.42]}
          onPointerOver={handlePointerOver('mug')}
          onPointerOut={handlePointerOut}
          onClick={handleClick('mug')}
        >
          <mesh geometry={sharedAssets.cylinderGeo} scale={[0.09, 0.18, 0.09]}>
            <meshLambertMaterial color={isDark ? '#E4E4E7' : '#18181B'} />
          </mesh>
          <mesh
            position={[0, 0.085, 0]}
            geometry={sharedAssets.cylinderGeo}
            scale={[0.082, 0.015, 0.082]}
            material={sharedAssets.coffeeMat}
          />
        </group>
      </group>
    </>
  );
};

export const StudioScene3D: React.FC<StudioScene3DProps> = ({
  isDark,
  lampOn,
  screenMode,
  onPropInteract,
  onToggleLamp,
  onToggleMonitor,
}) => {
  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const isMobileViewport =
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false;

  const fallbackUI = (
    <div className="absolute inset-0 flex items-center justify-end p-6 md:p-12 pointer-events-none">
      <div className="hidden lg:flex w-full max-w-md flex-col gap-4 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 p-6 pointer-events-auto shadow-sm">
        <div className="flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant pb-3">
          <span className="font-mono text-xs uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
            Studio Desk Preview
          </span>
          <span className="font-mono text-xs text-success dark:text-success-bright">
            {lampOn ? 'Lamp Lit' : 'Ambient'}
          </span>
        </div>
        <div className="rounded-lg bg-dark-surface p-4 font-mono text-xs text-dark-on-surface border border-dark-outline-variant">
          {screenMode === 'ERP' ? (
            <div className="space-y-3">
              <div className="text-accent-bright font-semibold">DHIMAN ERP · LIVE OPERATIONS</div>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-dark-surface-container p-2 rounded">
                  <div className="text-[10px] text-dark-on-surface-variant">UPTIME</div>
                  <div className="text-sm font-bold tabular-nums">99.9%</div>
                </div>
                <div className="bg-dark-surface-container p-2 rounded">
                  <div className="text-[10px] text-dark-on-surface-variant">REVENUE</div>
                  <div className="text-sm font-bold tabular-nums">₹18.4L</div>
                </div>
                <div className="bg-dark-surface-container p-2 rounded">
                  <div className="text-[10px] text-dark-on-surface-variant">BATCHES</div>
                  <div className="text-sm font-bold tabular-nums">1,420</div>
                </div>
              </div>
            </div>
          ) : (
            <pre className="text-emerald-400 overflow-x-auto leading-relaxed">
              {`<Canvas shadows camera={{ fov: 45 }}>\n  <DeskSetup lamp={${lampOn}} />\n</Canvas>`}
            </pre>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onToggleLamp}
            className="px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-xs font-mono cursor-pointer"
          >
            Toggle Lamp
          </button>
          <button
            type="button"
            onClick={onToggleMonitor}
            className="px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-xs font-mono cursor-pointer"
          >
            Switch Screen
          </button>
        </div>
      </div>
    </div>
  );

  if (!webglSupported) {
    return fallbackUI;
  }

  return (
    <div id="studio-canvas-wrapper" className="absolute inset-0 w-full h-full">
      <WebGLErrorBoundary fallback={fallbackUI}>
        <Canvas
          dpr={isMobileViewport ? [1, 1.25] : [1, 1.5]}
          camera={{ fov: 45, near: 0.1, far: 100, position: [2.2, 2.15, 5.4] }}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        >
          <DeskSceneContent
            isDark={isDark}
            lampOn={lampOn}
            screenMode={screenMode}
            onPropInteract={onPropInteract}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};