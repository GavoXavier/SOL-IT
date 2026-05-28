"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, PerspectiveCamera, TorusKnot } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function DigitalSculpture() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002;
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <TorusKnot ref={meshRef} args={[1, 0.3, 256, 64]} scale={2}>
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.2}
          roughness={0.05}
          transmission={1}
          color="#E5E5E5"
          chromaticAberration={0.05}
          anisotropy={0.1}
        />
      </TorusKnot>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full opacity-40">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />

        <ambientLight intensity={0.2} />
        <spotLight
          position={[5, 5, 5]}
          angle={0.15}
          penumbra={1}
          intensity={2}
          color="#E5E5E5"
          castShadow
        />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#71717A" />

        <DigitalSculpture />
      </Canvas>
    </div>
  );
}
