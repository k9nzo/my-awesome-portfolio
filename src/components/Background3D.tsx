import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";

function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
  } catch {
    return false;
  }
}

interface BubbleProps {
  position: [number, number, number];
  size: number;
  speed: number;
  distort: number;
  color: string;
  opacity: number;
}

const Bubble = ({ position, size, speed, distort, color, opacity }: BubbleProps) => {
  const ref = useRef<THREE.Mesh>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (ref.current) {
      // Gentle bobbing motion
      ref.current.position.y = initialY + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3;
      ref.current.rotation.x = state.clock.elapsedTime * speed * 0.1;
      ref.current.rotation.z = state.clock.elapsedTime * speed * 0.08;
    }
  });

  return (
    <Float speed={speed * 0.8} rotationIntensity={0.2} floatIntensity={0.8}>
      <Sphere ref={ref} args={[size, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={opacity}
          distort={distort}
          speed={1.5}
          roughness={0.05}
          metalness={0.95}
          envMapIntensity={1}
        />
      </Sphere>
      {/* Inner glow sphere */}
      <Sphere args={[size * 0.85, 32, 32]} position={position}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={opacity * 0.3}
          roughness={0}
          metalness={1}
          emissive={color}
          emissiveIntensity={0.1}
        />
      </Sphere>
    </Float>
  );
};

const FloatingParticles = () => {
  const count = 50;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.015;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#60a5fa" size={0.03} transparent opacity={0.35} sizeAttenuation />
    </points>
  );
};

const Background3D = () => {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (!isWebGLAvailable()) setSupported(false);
  }, []);

  if (!supported) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.4} color="#93c5fd" />
        <pointLight position={[-4, 3, 4]} intensity={0.3} color="#3b82f6" />
        <pointLight position={[4, -2, 3]} intensity={0.2} color="#60a5fa" />

        {/* Large hero bubble - top right */}
        <Bubble position={[3.5, 2, -4]} size={2} speed={0.7} distort={0.25} color="#3b82f6" opacity={0.12} />

        {/* Medium bubble - left */}
        <Bubble position={[-4, -1, -3]} size={1.5} speed={1} distort={0.3} color="#60a5fa" opacity={0.1} />

        {/* Small bubble - center low */}
        <Bubble position={[0.5, -3.5, -5]} size={1.2} speed={1.2} distort={0.2} color="#93c5fd" opacity={0.08} />

        {/* Tiny accent bubble - top left */}
        <Bubble position={[-2.5, 3, -6]} size={0.8} speed={1.5} distort={0.35} color="#3b82f6" opacity={0.1} />

        {/* Medium bubble - far right */}
        <Bubble position={[5, -0.5, -7]} size={1.3} speed={0.9} distort={0.2} color="#60a5fa" opacity={0.07} />

        <FloatingParticles />
      </Canvas>
    </div>
  );
};

export default Background3D;
