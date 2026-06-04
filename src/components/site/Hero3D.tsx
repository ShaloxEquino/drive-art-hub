import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

/**
 * Abstract sculptural 3D scene: rotating chrome torus + faceted gem,
 * volumetric purple lighting, particles. No GLB asset required.
 */

function ChromeForm() {
  const grp = useRef<THREE.Group>(null!);
  useFrame((state, dt) => {
    grp.current.rotation.y += dt * 0.25;
    const m = state.mouse;
    grp.current.rotation.x = THREE.MathUtils.lerp(grp.current.rotation.x, -m.y * 0.25, 0.06);
    grp.current.position.x = THREE.MathUtils.lerp(grp.current.position.x, m.x * 0.4, 0.06);
  });
  return (
    <group ref={grp}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh castShadow>
          <torusKnotGeometry args={[1.1, 0.32, 220, 32, 2, 3]} />
          <meshStandardMaterial
            color="#0a0a0a"
            metalness={1}
            roughness={0.12}
            envMapIntensity={1.4}
          />
        </mesh>
      </Float>
      <Float speed={0.8} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh position={[1.8, -0.4, 0.4]}>
          <icosahedronGeometry args={[0.55, 0]} />
          <MeshTransmissionMaterial
            color="#B366FF"
            thickness={1.5}
            roughness={0.05}
            transmission={1}
            ior={1.6}
            chromaticAberration={0.4}
            distortion={0.2}
          />
        </mesh>
      </Float>
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh position={[-1.9, 0.6, -0.6]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#7B2EFF" emissive="#7B2EFF" emissiveIntensity={1.4} />
        </mesh>
      </Float>
    </group>
  );
}

function Particles({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    return arr;
  }, [count]);
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#B366FF" sizeAttenuation transparent opacity={0.85} />
    </points>
  );
}

export function Hero3D() {
  return (
    <section className="relative h-[100svh] min-h-[720px] w-full overflow-hidden">
      {/* sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 110%, oklch(0.32 0.22 295) 0%, oklch(0.12 0.08 295) 40%, var(--ink) 75%)",
        }}
      />
      {/* horizon haze */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--ink)] via-[var(--ink)]/40 to-transparent z-10 pointer-events-none" />

      {/* gigantic text — behind canvas */}
      <div className="absolute inset-0 flex items-center justify-center z-[1] select-none pointer-events-none">
        <h1
          className="font-display text-[22vw] leading-none text-stroke whitespace-nowrap"
          style={{ textShadow: "0 0 80px oklch(0.55 0.27 295 / 0.4)" }}
        >
          ART IN MOTION
        </h1>
      </div>

      {/* 3D canvas */}
      <Canvas
        className="!absolute inset-0 z-[2]"
        camera={{ position: [0, 0.2, 5.2], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <spotLight position={[5, 6, 4]} angle={0.5} penumbra={1} intensity={50} color="#B366FF" />
          <spotLight position={[-6, -2, 2]} angle={0.6} penumbra={1} intensity={30} color="#7B2EFF" />
          <pointLight position={[0, -3, 2]} intensity={15} color="#ffffff" />
          <ChromeForm />
          <Particles />
          <Environment preset="night" />
        </Suspense>
      </Canvas>

      {/* foreground text + CTAs */}
      <div className="absolute inset-x-0 bottom-0 z-20 pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="max-w-2xl"
          >
            <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)] mb-4">
              Vol. 01 · Cinematic Series
            </div>
            <p className="text-xl lg:text-2xl text-foreground/85 leading-relaxed">
              Limited-run automotive posters, rendered with the obsession of a
              <span className="text-[var(--violet-glow)]"> coachbuilder</span> and the
              soul of a film still.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 rounded-full text-sm tracking-[0.2em] uppercase font-medium hover:bg-[var(--violet-glow)] transition-colors"
              >
                Shop Posters
                <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </Link>
              <a
                href="#collection"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full text-sm tracking-[0.2em] uppercase border border-white/15 hover:border-[var(--violet-glow)] hover:text-[var(--violet-glow)] transition"
              >
                Explore Collection
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 right-8 z-20 hidden lg:flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-muted-foreground">
        <span>Scroll</span>
        <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[var(--violet-glow)]" />
      </div>
    </section>
  );
}
