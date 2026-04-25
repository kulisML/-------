import { Environment, OrbitControls, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { CoreNode } from "./CoreNode";
import { DataLinks } from "./DataLinks";
import { InfraNodes } from "./InfraNodes";

function ArenaFallback() {
  return (
    <div className="scene-fallback" aria-hidden="true">
      <div />
    </div>
  );
}

export function ArenaScene() {
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    return <ArenaFallback />;
  }

  return (
    <Canvas camera={{ position: [0, 0.55, 6.8], fov: 46 }} dpr={[1, 1.6]}>
      <color attach="background" args={["#07090d"]} />
      <fog attach="fog" args={["#07090d", 7, 13]} />
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 4, 5]} intensity={6} color="#b4dcea" />
      <pointLight position={[-4, -2, 3]} intensity={3.5} color="#9cb53e" />
      <Suspense fallback={null}>
        <Stars radius={42} depth={22} count={1300} factor={2.2} saturation={0} fade speed={0.45} />
        <CoreNode />
        <InfraNodes />
        <DataLinks />
        <Environment preset="city" />
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} enableDamping autoRotate autoRotateSpeed={0.36} />
    </Canvas>
  );
}
