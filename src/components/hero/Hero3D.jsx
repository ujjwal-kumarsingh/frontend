import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, SoftShadows } from "@react-three/drei";
import gsap from "gsap";
import { PrimaryOrb, AccentRings } from "./SceneObjects";

export default function Hero3D() {
  const overlayRef = useRef(null);

  useEffect(() => {
    // Intro timeline
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero-title", { y: 40, opacity: 0, duration: 0.8 }, 0.2)
      .from(".hero-sub", { y: 20, opacity: 0, duration: 0.8 }, 0.3)
      .from(overlayRef.current, { opacity: 0, duration: 1 }, 0);
  }, []);

  return (
    <section className="relative h-[85vh] w-full">
      <Canvas
        shadows
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#0b0f19"]} />
        <SoftShadows size={12} samples={16} focus={0.9} />
        <hemisphereLight intensity={0.6} color={"#ffffff"} groundColor={"#1c2338"} />
        <spotLight
          position={[6, 8, 10]}
          angle={0.25}
          penumbra={0.5}
          intensity={1.2}
          castShadow
        />
        <PrimaryOrb position={[0, 0.2, 0]} />
        <AccentRings />
        <Environment preset="city" />
      </Canvas>

      <div ref={overlayRef} className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <h1 className="hero-title text-5xl md:text-6xl font-extrabold tracking-tight">
            Intelligent Digital Ecosystem
          </h1>
          <p className="hero-sub mt-4 text-lg md:text-xl text-gray-300">
            AI • E‑commerce • CRM • Media • Knowledge — orchestrated with precision
          </p>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex justify-center">
        <a href="#services" className="text-gray-400 hover:text-gray-200 text-sm">Explore services ↓</a>
      </div>
    </section>
  );
}
