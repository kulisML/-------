import { Float, Text } from "@react-three/drei";

const nodes = [
  { label: "React", position: [-3.4, 1.25, -0.8], color: "#b4dcea" },
  { label: "API", position: [3.2, 1.05, -0.4], color: "#b09fcb" },
  { label: "DB", position: [-2.8, -1.45, 0.2], color: "#9cb53e" },
  { label: "Docker", position: [2.9, -1.35, -0.2], color: "#b4dcea" },
  { label: "Teams", position: [0, 2.3, -1], color: "#b09fcb" }
];

export function InfraNodes() {
  return (
    <>
      {nodes.map((node, index) => (
        <Float key={node.label} speed={1 + index * 0.12} rotationIntensity={0.22} floatIntensity={0.35}>
          <group position={node.position as [number, number, number]}>
            <mesh>
              <boxGeometry args={[0.92, 0.52, 0.24]} />
              <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.3} metalness={0.52} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, -0.16]}>
              <boxGeometry args={[1.08, 0.66, 0.04]} />
              <meshStandardMaterial color="#ffffff" transparent opacity={0.12} />
            </mesh>
            <Text position={[0, -0.52, 0]} fontSize={0.16} color="#f6f8fb" anchorX="center" anchorY="middle">
              {node.label}
            </Text>
          </group>
        </Float>
      ))}
    </>
  );
}
