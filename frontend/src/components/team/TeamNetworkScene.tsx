import { Html, Line, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";
import { teams, soloParticipants, type TeamNode } from "../../data/experience";

const roleColor: Record<string, string> = {
  Frontend: "#67d4ff",
  Backend: "#b09fcb",
  DevOps: "#ff9f43",
  Design: "#ff7bd5",
  AI: "#9cb53e"
};

const positions: Record<string, [number, number, number]> = {
  signal: [-2.4, 0.4, 0],
  pulse: [2.3, 0.2, -0.5],
  neon: [0.2, 0.7, 1.9]
};

function TeamOrb({ team, selected, onSelect }: { team: TeamNode; selected: boolean; onSelect: (team: TeamNode) => void }) {
  const mesh = useRef<Mesh>(null);
  const position = positions[team.id];

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.14;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.35;
  });

  return (
    <group>
      <mesh ref={mesh} position={position} onClick={() => onSelect(team)}>
        <icosahedronGeometry args={[selected ? 0.58 : 0.48, 2]} />
        <meshStandardMaterial color="#b4dcea" emissive={selected ? "#9cb53e" : "#b4dcea"} emissiveIntensity={selected ? 1.1 : 0.55} metalness={0.55} roughness={0.16} />
      </mesh>
      <Html position={[position[0], position[1] + 0.82, position[2]]} center>
        <div className="holo-label">{team.name}</div>
      </Html>
      {team.members.map((member, index) => {
        const angle = (Math.PI * 2 * index) / Math.max(team.members.length, 1);
        const memberPosition: [number, number, number] = [position[0] + Math.cos(angle) * 0.9, position[1] - 0.18, position[2] + Math.sin(angle) * 0.9];
        const color = roleColor[member.role] ?? "#ffffff";
        return (
          <group key={member.name}>
            <mesh position={memberPosition}>
              <sphereGeometry args={[0.13, 20, 20]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.65} />
            </mesh>
            <Line points={[position, memberPosition]} color={color} lineWidth={1.1} transparent opacity={0.65} />
          </group>
        );
      })}
    </group>
  );
}

export function TeamNetworkScene({ selectedTeam, onSelect }: { selectedTeam: TeamNode | null; onSelect: (team: TeamNode) => void }) {
  return (
    <Canvas camera={{ position: [0, 4.3, 6.4], fov: 45 }} dpr={[1, 1.6]}>
      <color attach="background" args={["#07090d"]} />
      <ambientLight intensity={0.6} />
      <pointLight position={[2, 4, 5]} color="#b4dcea" intensity={4.5} />
      <pointLight position={[-3, 2, -2]} color="#b09fcb" intensity={2.2} />
      <Stars radius={30} depth={18} count={900} factor={1.8} fade speed={0.35} />
      <gridHelper args={[8, 16, "#273244", "#151d2c"]} position={[0, -0.45, 0]} />
      {teams.map((team) => <TeamOrb key={team.id} team={team} selected={selectedTeam?.id === team.id} onSelect={onSelect} />)}
      <group position={[3.4, 0.2, 1.8]}>
        <Html position={[0, 0.72, 0]} center><div className="holo-label">Ищу команду</div></Html>
        {soloParticipants.map((person, index) => {
          const angle = (Math.PI * 2 * index) / soloParticipants.length;
          const color = roleColor[person.role] ?? "#ffffff";
          return (
            <mesh key={person.name} position={[Math.cos(angle) * 0.55, Math.sin(index) * 0.12, Math.sin(angle) * 0.55]}>
              <sphereGeometry args={[0.12, 18, 18]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} />
            </mesh>
          );
        })}
      </group>
      <OrbitControls enablePan={false} minDistance={4.8} maxDistance={8.5} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}
