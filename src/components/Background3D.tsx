import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, Icosahedron } from "@react-three/drei";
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

const AnimatedSphere = ({ position, size, speed, distort }: { position: [number, number, number]; size: number; speed: number; distort: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
      ref.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={1.5}>
      <Sphere ref={ref} args={[size, 64, 64]} position={position}>
        <MeshDistortMaterial color="#38bdf8" transparent opacity={0.15} distort={distort} speed={2} roughness={0.2} metalness={0.8} />
      </Sphere>
    </Float>
  );
};

const AnimatedTorus = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.15;
      ref.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={1}>
      <Torus ref={ref} args={[2, 0.3, 32, 64]} position={[4, -1, -6]}>
        <meshStandardMaterial color="#0ea5e9" transparent opacity={0.1} roughness={0.3} metalness={0.9} wireframe />
      </Torus>
    </Float>
  );
};

const AnimatedIcosahedron = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.2;
      ref.current.rotation.z = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={2}>
      <Icosahedron ref={ref} args={[1.2, 1]} position={[-3, 2, -4]}>
        <meshStandardMaterial color="#7dd3fc" transparent opacity={0.08} roughness={0.1} metalness={1} wireframe />
      </Icosahedron>
    </Float>
  );
};

const Particles = () => {
  const count = 80;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#38bdf8" size={0.04} transparent opacity={0.4} sizeAttenuation />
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
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.3} color="#bae6fd" />
        <pointLight position={[-5, -3, 3]} intensity={0.2} color="#0ea5e9" />
        <AnimatedSphere position={[-3, -2, -3]} size={1.8} speed={1.2} distort={0.4} />
        <AnimatedSphere position={[3.5, 1.5, -5]} size={2.2} speed={0.8} distort={0.3} />
        <AnimatedSphere position={[0, -3, -7]} size={1.5} speed={1} distort={0.5} />
        <AnimatedTorus />
        <AnimatedIcosahedron />
        <Particles />
      </Canvas>
    </div>
  );
};

export default Background3D;
