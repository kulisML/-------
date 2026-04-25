import { Html, Line, OrbitControls, OrthographicCamera, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Mesh } from "three";
import { venueZones, type VenueZone } from "../../data/experience";

type Props = {
  selectedZone: VenueZone | null;
  hoveredZone: string | null;
  visibleCategories: Set<VenueZone["category"]>;
  routeEnabled: boolean;
  zoom: number;
  onHover: (id: string | null) => void;
  onSelect: (zone: VenueZone) => void;
};

const buildingRotation: [number, number, number] = [0, -Math.PI / 5.1, 0];

function ZoneBlock({ zone, active, muted, onHover, onSelect }: {
  zone: VenueZone;
  active: boolean;
  muted: boolean;
  onHover: (id: string | null) => void;
  onSelect: (zone: VenueZone) => void;
}) {
  const mesh = useRef<Mesh>(null);
  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.position.y = zone.position[1] + Math.sin(state.clock.elapsedTime * 2 + zone.position[0]) * 0.015;
  });

  return (
    <group>
      <mesh
        ref={mesh}
        position={zone.position}
        onClick={() => onSelect(zone)}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(zone.id);
        }}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={zone.size} />
        <meshStandardMaterial
          color={zone.color}
          emissive={zone.color}
          emissiveIntensity={active ? 1.2 : 0.42}
          transparent
          opacity={muted ? 0.18 : 0.82}
          metalness={0.34}
          roughness={0.18}
        />
      </mesh>
      {active && (
        <Html position={[zone.position[0], zone.position[1] + 0.48, zone.position[2]]} center>
          <div className="holo-label">{zone.name}</div>
        </Html>
      )}
    </group>
  );
}

function VenueBuilding() {
  return (
    <group rotation={buildingRotation}>
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[6.5, 0.22, 2.55]} />
        <meshStandardMaterial color="#151b27" emissive="#0b3040" emissiveIntensity={0.28} metalness={0.55} roughness={0.28} transparent opacity={0.86} />
      </mesh>
      <mesh position={[-3.1, 0.08, -1.18]}>
        <boxGeometry args={[1.05, 0.28, 0.82]} />
        <meshStandardMaterial color="#111722" emissive="#9cb53e" emissiveIntensity={0.16} transparent opacity={0.82} />
      </mesh>
      <mesh position={[2.9, 0.12, -1.08]}>
        <boxGeometry args={[0.95, 0.32, 0.6]} />
        <meshStandardMaterial color="#1c2432" emissive="#b4dcea" emissiveIntensity={0.42} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[6.62, 0.035, 2.66]} />
        <meshStandardMaterial color="#b4dcea" emissive="#b4dcea" emissiveIntensity={0.22} transparent opacity={0.16} />
      </mesh>
      <gridHelper args={[6.4, 10, "#b4dcea", "#273244"]} position={[0, 0.23, 0]} />
    </group>
  );
}

export function VenueMapScene({ selectedZone, hoveredZone, visibleCategories, routeEnabled, zoom, onHover, onSelect }: Props) {
  const route = useMemo<Array<[number, number, number]>>(() => {
    const target = selectedZone?.position ?? [2.6, 0.18, -1.1];
    return [[3.4, 0.45, -1.6], [2.4, 0.5, -1.1], [target[0], 0.52, target[2]]];
  }, [selectedZone]);

  return (
    <Canvas dpr={[1, 1.6]}>
      <OrthographicCamera makeDefault position={[5.8, 6.2, 6.8]} zoom={zoom} />
      <color attach="background" args={["#0b1020"]} />
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 5, 4]} color="#b4dcea" intensity={5} />
      <pointLight position={[-4, 3, -3]} color="#ff9f43" intensity={2.5} />
      <Stars radius={28} depth={16} count={650} factor={1.8} saturation={0} fade speed={0.35} />
      <gridHelper args={[12, 24, "#2c4058", "#172033"]} position={[0, -0.08, 0]} />
      <mesh position={[-4.8, 0.01, -1.9]} rotation={[0, -0.2, 0]}>
        <boxGeometry args={[0.35, 0.03, 5.8]} />
        <meshStandardMaterial color="#ff9f43" emissive="#ff9f43" emissiveIntensity={0.55} transparent opacity={0.72} />
      </mesh>
      <VenueBuilding />
      <group rotation={buildingRotation}>
        {venueZones.map((zone) => (
          <ZoneBlock
            key={zone.id}
            zone={zone}
            active={hoveredZone === zone.id || selectedZone?.id === zone.id}
            muted={!visibleCategories.has(zone.category)}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}
        <Line points={route} color="#9cb53e" lineWidth={3} transparent opacity={routeEnabled && selectedZone ? 0.95 : 0.18} />
        <Html position={[3.4, 0.65, -1.6]} center>
          <div className="you-are-here">Вы здесь</div>
        </Html>
      </group>
      <OrbitControls enablePan={false} enableRotate minZoom={58} maxZoom={110} maxPolarAngle={Math.PI / 2.35} minPolarAngle={Math.PI / 4.2} />
    </Canvas>
  );
}
