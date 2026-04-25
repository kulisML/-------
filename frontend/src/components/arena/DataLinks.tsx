import { Line } from "@react-three/drei";

const links: Array<[[number, number, number], [number, number, number]]> = [
  [[0, 0, 0], [-3.4, 1.25, -0.8]],
  [[0, 0, 0], [3.2, 1.05, -0.4]],
  [[0, 0, 0], [-2.8, -1.45, 0.2]],
  [[0, 0, 0], [2.9, -1.35, -0.2]],
  [[0, 0, 0], [0, 2.3, -1]]
];

export function DataLinks() {
  return (
    <>
      {links.map((points, index) => (
        <Line key={index} points={points} color={index % 2 === 0 ? "#9cb53e" : "#b4dcea"} lineWidth={1.4} transparent opacity={0.58} />
      ))}
    </>
  );
}
