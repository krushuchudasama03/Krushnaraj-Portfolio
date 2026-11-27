import React, { Component, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getAccentHex, useTheme } from "../../contexts/ThemeContext";

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uVelocity;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Topographic harmonic waves driven by time, scroll depth, and scroll velocity
    float wave1 = sin(pos.x * 0.42 + uTime * 0.45 + uScroll * 6.0) * 0.48;
    float wave2 = cos(pos.y * 0.38 - uTime * 0.35 + uScroll * 4.5) * 0.42;
    float ripple = sin((pos.x + pos.y) * 0.25 + uTime * 0.6) * (0.22 + abs(uVelocity) * 0.15);

    float elevation = wave1 + wave2 + ripple;
    pos.z += elevation;
    vElevation = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    // Crisp procedural 3D perspective grid lines
    vec2 gridUv = vUv * 42.0;
    vec2 grid = abs(fract(gridUv - 0.5) - 0.5) / 0.055;
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    // Radial edge fade so the 3D terrain melts seamlessly into the page
    float dist = distance(vUv, vec2(0.5));
    float radialFade = smoothstep(0.52, 0.14, dist);

    // Subtle crest highlight on wave peaks
    float crest = smoothstep(-0.4, 0.9, vElevation) * 0.55 + 0.45;

    float alpha = line * radialFade * crest * uOpacity;
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(uColor, alpha);
  }
`;

function PerspectiveWaveGrid({
  scrollRef,
  velocityRef,
  accentHex,
  isDark,
  reducedMotion,
}: {
  scrollRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
  accentHex: string;
  isDark: boolean;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uVelocity: { value: 0 },
      uColor: { value: new THREE.Color(accentHex) },
      uOpacity: { value: isDark ? 0.52 : 0.34 },
    }),
    []
  );

  useEffect(() => {
    uniforms.uColor.value.set(accentHex);
    uniforms.uOpacity.value = isDark ? 0.52 : 0.34;
  }, [accentHex, isDark, uniforms]);

  useFrame((state, delta) => {
    const p = scrollRef.current;
    const damp = Math.min(1, delta * 4);

    if (!reducedMotion) {
      uniforms.uTime.value = state.clock.elapsedTime;
    }
    uniforms.uScroll.value = THREE.MathUtils.lerp(uniforms.uScroll.value, p, damp);
    uniforms.uVelocity.value = THREE.MathUtils.lerp(
      uniforms.uVelocity.value,
      velocityRef.current,
      damp
    );
    velocityRef.current *= 0.92;

    if (meshRef.current) {
      // Shift 3D perspective plane smoothly with scroll & pointer
      const targetRotX = -Math.PI * 0.34 + p * 0.24 + (reducedMotion ? 0 : -pointer.y * 0.06);
      const targetRotZ = p * 0.35 + (reducedMotion ? 0 : pointer.x * 0.08);
      const targetY = -1.6 + Math.sin(p * Math.PI) * 0.6;

      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotX,
        damp
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        targetRotZ,
        damp
      );
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        targetY,
        damp
      );
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={[0, -1.6, -3.5]}
      rotation={[-Math.PI * 0.34, 0, 0]}
    >
      <planeGeometry args={[32, 32, 72, 72]} />
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function ScrollScene3D() {
  const { theme, accent, reducedMotion } = useTheme();
  const scrollRef = useRef(0);
  const velocityRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const accentHex = getAccentHex(theme, accent);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      scrollRef.current =
        maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      velocityRef.current = Math.min(
        2.5,
        Math.max(-2.5, (y - lastScrollYRef.current) * 0.04)
      );
      lastScrollYRef.current = y;
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Ambient Radial Glows */}
      <div
        className="absolute -top-48 -left-48 h-[520px] w-[520px] rounded-full opacity-20 blur-[140px] transition-colors duration-700"
        style={{ background: "var(--brand)" }}
      />
      <div
        className="absolute -bottom-48 -right-48 h-[480px] w-[480px] rounded-full opacity-15 blur-[140px] transition-colors duration-700"
        style={{ background: "var(--brand-glow)" }}
      />

      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 1.2, 7.2], fov: 48 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <PerspectiveWaveGrid
            scrollRef={scrollRef}
            velocityRef={velocityRef}
            accentHex={accentHex}
            isDark={theme === "dark"}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
