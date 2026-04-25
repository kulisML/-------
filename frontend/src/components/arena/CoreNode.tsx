import { Float, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

export function CoreNode() {
  const coreRef = useRef<Mesh>(null);
  const shellRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.35;
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }
    if (shellRef.current) {
      shellRef.current.rotation.z = -state.clock.elapsedTime * 0.22;
      shellRef.current.rotation.y = state.clock.elapsedTime * 0.18;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.55}>
      <mesh ref={shellRef}>
        <torusKnotGeometry args={[1.42, 0.035, 180, 12]} />
        <meshStandardMaterial color="#b09fcb" emissive="#b09fcb" emissiveIntensity={0.48} metalness={0.85} roughness={0.16} />
      </mesh>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.05, 4]} />
        <meshStandardMaterial color="#b4dcea" emissive="#9cb53e" emissiveIntensity={0.7} metalness={0.55} roughness={0.14} />
      </mesh>
      <Text position={[0, -1.7, 0]} fontSize={0.3} color="#f6f8fb" anchorX="center" anchorY="middle">
        KOD+ 2027
      </Text>
    </Float>
  );
}
