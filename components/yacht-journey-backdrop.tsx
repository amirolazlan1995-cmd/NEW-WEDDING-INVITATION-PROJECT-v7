"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, type MutableRefObject, type RefObject } from "react";
import * as THREE from "three";

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const x = clamp01((value - edge0) / (edge1 - edge0));
  return x * x * (3 - 2 * x);
}

function useScrollProgress() {
  const progress = useRef(0);

  useEffect(() => {
    function update() {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.current = clamp01(window.scrollY / max);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return progress;
}

function JourneyCamera({ progress }: { progress: MutableRefObject<number> }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const desired = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const p = progress.current;
    const t = clock.elapsedTime;
    const orbit = p * Math.PI * 1.8;
    const radius = THREE.MathUtils.lerp(8.8, 5.2, smoothstep(0.05, 0.55, p));
    const height = THREE.MathUtils.lerp(2.0, 4.3, smoothstep(0.18, 0.55, p)) - smoothstep(0.65, 1, p) * 1.2;

    desired.set(Math.sin(orbit) * radius, height, Math.cos(orbit) * radius - 0.8);
    desired.x += Math.sin(t * 0.12) * 0.18;
    desired.y += Math.sin(t * 0.16) * 0.06;
    camera.position.lerp(desired, 0.035);

    target.set(THREE.MathUtils.lerp(-0.35, 0.2, p), THREE.MathUtils.lerp(0.58, 0.95, smoothstep(0.1, 0.8, p)), -1.15);
    camera.lookAt(target);
  });

  return null;
}

function JourneyOcean({ progress }: { progress: MutableRefObject<number> }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uNight: { value: 0 },
      uDeep: { value: new THREE.Color("#183644") },
      uGold: { value: new THREE.Color("#e9ad60") },
      uNightSea: { value: new THREE.Color("#081423") }
    }),
    []
  );

  useFrame(({ clock }) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = clock.elapsedTime;
    material.current.uniforms.uNight.value = smoothstep(0.48, 0.76, progress.current);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.82, 0]}>
      <planeGeometry args={[130, 130, 144, 144]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        transparent
        vertexShader={`
          uniform float uTime;
          varying float vWave;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec3 p = position;
            float waveA = sin(p.x * 0.26 + uTime * 0.52) * 0.16;
            float waveB = cos(p.y * 0.34 + uTime * 0.45) * 0.11;
            float waveC = sin((p.x - p.y) * 0.15 + uTime * 0.28) * 0.08;
            p.z += waveA + waveB + waveC;
            vWave = p.z;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uNight;
          uniform vec3 uDeep;
          uniform vec3 uGold;
          uniform vec3 uNightSea;
          varying float vWave;
          varying vec2 vUv;
          void main() {
            float horizon = smoothstep(0.16, 0.92, vUv.y);
            float reflection = 1.0 - smoothstep(0.0, 0.22, abs(vUv.x - 0.5));
            vec3 sunset = mix(uGold, uDeep, horizon);
            sunset = mix(sunset, uGold, reflection * 0.34);
            vec3 night = mix(vec3(0.05, 0.1, 0.17), uNightSea, horizon);
            night += vec3(0.75, 0.62, 0.38) * reflection * 0.12;
            vec3 color = mix(sunset, night, uNight);
            color += vWave * mix(0.16, 0.05, uNight);
            gl_FragColor = vec4(color, 0.92);
          }
        `}
      />
    </mesh>
  );
}

function Sky({ progress }: { progress: MutableRefObject<number> }) {
  const sun = useRef<THREE.Mesh>(null);
  const stars = useRef<THREE.Points>(null);
  const clouds = useRef<THREE.Group>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(420 * 3);
    for (let index = 0; index < 420; index += 1) {
      values[index * 3] = (Math.random() - 0.5) * 34;
      values[index * 3 + 1] = 2.8 + Math.random() * 10;
      values[index * 3 + 2] = -12 - Math.random() * 18;
    }
    return values;
  }, []);

  useFrame(({ clock }) => {
    const night = smoothstep(0.48, 0.76, progress.current);
    if (sun.current) {
      sun.current.position.y = THREE.MathUtils.lerp(2.15, -0.35, night);
      const material = sun.current.material as THREE.MeshBasicMaterial;
      material.opacity = THREE.MathUtils.lerp(0.78, 0.08, night);
    }
    if (stars.current) {
      const material = stars.current.material as THREE.PointsMaterial;
      material.opacity = THREE.MathUtils.lerp(0, 0.78, night);
    }
    if (clouds.current) clouds.current.position.x = Math.sin(clock.elapsedTime * 0.05) * 0.7;
  });

  return (
    <group>
      <mesh ref={sun} position={[0.2, 2.15, -9]}>
        <circleGeometry args={[1.08, 64]} />
        <meshBasicMaterial color="#f2a95d" transparent opacity={0.78} />
      </mesh>
      <mesh position={[0.2, 2.15, -9.03]}>
        <ringGeometry args={[1.08, 2.45, 64]} />
        <meshBasicMaterial color="#e8b56f" transparent opacity={0.14} side={THREE.DoubleSide} />
      </mesh>
      <points ref={stars}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#fff7d6" size={0.035} transparent opacity={0} depthWrite={false} />
      </points>
      <group ref={clouds} position={[-2.6, 2.85, -7.4]}>
        {Array.from({ length: 7 }).map((_, index) => (
          <mesh key={index} position={[index * 0.72, Math.sin(index) * 0.12, index * -0.08]} scale={[1.35 + index * 0.08, 0.18, 0.08]}>
            <sphereGeometry args={[0.42, 16, 8]} />
            <meshBasicMaterial color="#f8d6b2" transparent opacity={0.22} />
          </mesh>
        ))}
      </group>
      <group position={[-7.8, -0.32, -10]}>
        <mesh scale={[3.8, 0.48, 0.26]}>
          <sphereGeometry args={[1, 18, 8]} />
          <meshStandardMaterial color="#1d2a34" roughness={0.9} transparent opacity={0.52} />
        </mesh>
        <mesh position={[3.6, -0.05, -0.6]} scale={[2.6, 0.36, 0.22]}>
          <sphereGeometry args={[1, 18, 8]} />
          <meshStandardMaterial color="#1d2a34" roughness={0.9} transparent opacity={0.42} />
        </mesh>
      </group>
    </group>
  );
}

function Birds({ progress }: { progress: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.position.x = Math.sin(clock.elapsedTime * 0.12) * 1.5;
    group.current.visible = progress.current < 0.52;
  });

  return (
    <group ref={group} position={[2.6, 2.8, -6.8]}>
      {Array.from({ length: 5 }).map((_, index) => (
        <mesh key={index} position={[index * 0.44, Math.sin(index) * 0.12, -index * 0.16]} rotation={[0, 0, Math.sin(index) * 0.3]}>
          <coneGeometry args={[0.025, 0.13, 3]} />
          <meshBasicMaterial color="#fff0d5" transparent opacity={0.58} />
        </mesh>
      ))}
    </group>
  );
}

function GoldAtmosphere({ progress }: { progress: MutableRefObject<number> }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(96 * 3);
    for (let index = 0; index < 96; index += 1) {
      const angle = index * 2.399963;
      const radius = 2.4 + (index % 17) * 0.38;
      values[index * 3] = Math.cos(angle) * radius;
      values[index * 3 + 1] = 0.4 + ((index * 19) % 44) * 0.065;
      values[index * 3 + 2] = -2.5 - ((index * 11) % 70) * 0.13;
    }
    return values;
  }, []);

  useFrame(({ clock }) => {
    if (!points.current) return;
    points.current.rotation.y = Math.sin(clock.elapsedTime * 0.04) * 0.08;
    const material = points.current.material as THREE.PointsMaterial;
    material.opacity = THREE.MathUtils.lerp(0.42, 0.14, smoothstep(0.52, 0.82, progress.current));
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#d8bd7f" size={0.026} transparent opacity={0.42} depthWrite={false} />
    </points>
  );
}

function CoupleSilhouettes({ veil, dress }: { veil: RefObject<THREE.Mesh | null>; dress: RefObject<THREE.Mesh | null> }) {
  const groomShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.12, -0.38);
    shape.lineTo(-0.18, 0.08);
    shape.quadraticCurveTo(-0.13, 0.32, -0.06, 0.42);
    shape.quadraticCurveTo(-0.12, 0.58, 0.0, 0.67);
    shape.quadraticCurveTo(0.12, 0.58, 0.06, 0.42);
    shape.quadraticCurveTo(0.13, 0.3, 0.18, 0.08);
    shape.lineTo(0.12, -0.38);
    shape.lineTo(0.04, -0.38);
    shape.lineTo(0.02, 0.06);
    shape.lineTo(-0.02, 0.06);
    shape.lineTo(-0.04, -0.38);
    shape.closePath();
    return shape;
  }, []);
  const brideShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.28, -0.42);
    shape.bezierCurveTo(-0.18, -0.08, -0.12, 0.18, -0.06, 0.38);
    shape.quadraticCurveTo(-0.12, 0.58, 0.0, 0.68);
    shape.quadraticCurveTo(0.12, 0.58, 0.06, 0.38);
    shape.bezierCurveTo(0.14, 0.18, 0.2, -0.08, 0.3, -0.42);
    shape.closePath();
    return shape;
  }, []);

  return (
    <group position={[-1.55, 0.9, 0.03]} scale={0.74}>
      <mesh position={[-0.16, 0, 0]} castShadow>
        <shapeGeometry args={[groomShape]} />
        <meshStandardMaterial color="#11100f" roughness={0.54} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={dress} position={[0.18, -0.02, 0.015]} castShadow>
        <shapeGeometry args={[brideShape]} />
        <meshPhysicalMaterial color="#fff8ee" roughness={0.42} clearcoat={0.24} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.0, 0.08, 0.03]} rotation={[0, 0, Math.PI / 2]}>
        <planeGeometry args={[0.26, 0.025]} />
        <meshStandardMaterial color="#c69b75" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={veil} position={[0.42, 0.16, -0.03]} rotation={[0.25, -0.9, 0.18]}>
        <planeGeometry args={[0.66, 1.16, 18, 18]} />
        <meshPhysicalMaterial color="#fffdf8" transparent opacity={0.42} roughness={0.28} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function SignatureYacht({ progress }: { progress: MutableRefObject<number> }) {
  const yacht = useRef<THREE.Group>(null);
  const mainsail = useRef<THREE.Mesh>(null);
  const frontSail = useRef<THREE.Mesh>(null);
  const veil = useRef<THREE.Mesh>(null);
  const dress = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (yacht.current) {
      yacht.current.position.x = Math.sin(t * 0.11) * 0.28 + progress.current * 0.28;
      yacht.current.position.y = Math.sin(t * 0.72) * 0.055;
      yacht.current.rotation.z = Math.sin(t * 0.38) * 0.018;
      yacht.current.rotation.y = THREE.MathUtils.lerp(-0.18, 0.32, smoothstep(0.14, 0.64, progress.current));
      yacht.current.scale.setScalar(THREE.MathUtils.lerp(1.08, 0.72, smoothstep(0.78, 1, progress.current)));
    }
    if (mainsail.current) mainsail.current.rotation.y = Math.sin(t * 1.25) * 0.045;
    if (frontSail.current) frontSail.current.rotation.y = Math.sin(t * 1.1 + 0.5) * 0.055;
    if (veil.current) {
      veil.current.rotation.z = Math.sin(t * 2.1) * 0.12;
      veil.current.scale.y = 1 + Math.sin(t * 2.4) * 0.055;
    }
    if (dress.current) dress.current.scale.x = 1 + Math.sin(t * 1.7) * 0.025;
  });

  return (
    <group ref={yacht} position={[0, -0.38, -1.2]} rotation={[0, -0.18, 0]} scale={1.08}>
      <mesh castShadow>
        <capsuleGeometry args={[0.52, 4.5, 12, 36]} />
        <meshPhysicalMaterial color="#f6f1e8" roughness={0.32} clearcoat={0.86} />
      </mesh>
      <mesh position={[0.24, 0.34, 0]}>
        <boxGeometry args={[2.65, 0.5, 0.86]} />
        <meshPhysicalMaterial color="#fffdf8" roughness={0.25} clearcoat={0.88} />
      </mesh>
      <mesh position={[1.46, 0.74, 0]}>
        <boxGeometry args={[1.0, 0.32, 0.62]} />
        <meshPhysicalMaterial color="#e8dcc5" roughness={0.24} clearcoat={0.78} />
      </mesh>
      <mesh position={[-1.92, 0.13, 0]} rotation={[0, 0, -0.08]}>
        <boxGeometry args={[1.55, 0.055, 0.045]} />
        <meshStandardMaterial color="#d8bd7f" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0.1, 1.18, 0]}>
        <cylinderGeometry args={[0.025, 0.035, 2.55, 12]} />
        <meshStandardMaterial color="#f7efe2" metalness={0.28} roughness={0.32} />
      </mesh>
      <mesh ref={mainsail} position={[0.42, 1.58, -0.02]} rotation={[0, 0.04, -0.08]}>
        <shapeGeometry
          args={[
            new THREE.Shape([
              new THREE.Vector2(0, -1.06),
              new THREE.Vector2(0.92, -0.9),
              new THREE.Vector2(0.12, 1.0)
            ])
          ]}
        />
        <meshPhysicalMaterial color="#f8efe0" transparent opacity={0.74} roughness={0.52} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={frontSail} position={[-0.58, 1.38, 0.01]} rotation={[0, -0.08, 0.08]}>
        <shapeGeometry
          args={[
            new THREE.Shape([
              new THREE.Vector2(0, -0.84),
              new THREE.Vector2(-0.72, -0.72),
              new THREE.Vector2(0.08, 0.9)
            ])
          ]}
        />
        <meshPhysicalMaterial color="#fff6e7" transparent opacity={0.68} roughness={0.52} side={THREE.DoubleSide} />
      </mesh>
      <CoupleSilhouettes veil={veil} dress={dress} />
      <mesh position={[0, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.4, 1.1]} />
        <meshBasicMaterial color="#f2b86d" transparent opacity={0.13} depthWrite={false} />
      </mesh>
    </group>
  );
}

function YachtJourneyScene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <>
      <JourneyCamera progress={progress} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 5]} intensity={2.6} color="#ffd79d" castShadow />
      <pointLight position={[-3, 2.4, 2.2]} intensity={0.75} color="#d8bd7f" />
      <Sky progress={progress} />
      <Birds progress={progress} />
      <GoldAtmosphere progress={progress} />
      <JourneyOcean progress={progress} />
      <SignatureYacht progress={progress} />
      <EffectComposer>
        <Bloom intensity={0.28} luminanceThreshold={0.22} mipmapBlur />
        <DepthOfField focusDistance={0.04} focalLength={0.04} bokehScale={2.0} />
        <Vignette darkness={0.34} offset={0.18} />
      </EffectComposer>
    </>
  );
}

export function YachtJourneyBackdrop() {
  const progress = useScrollProgress();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-[#071019]">
      <Canvas shadows dpr={[1, 1.6]} camera={{ fov: 42, position: [0, 2.0, 8.8] }} gl={{ antialias: true, alpha: false }}>
        <color attach="background" args={["#120d0a"]} />
        <fog attach="fog" args={["#201612", 8, 28]} />
        <YachtJourneyScene progress={progress} />
      </Canvas>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,6,.08),rgba(8,7,6,.36)_58%,rgba(8,7,6,.78))]" />
    </div>
  );
}
