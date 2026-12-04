import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import Hanger from '../Hanger/Hanger';
import Garment from '../Garment/Garment';

type RackItemProps = {
  x: number;
  color: string;
  selected: boolean;
  onSelect: () => void;
  modelPath: string;
};

function RackItem({
  x,
  color,
  selected,
  onSelect,
  modelPath,
}: RackItemProps) {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const speed = 1 - Math.exp(-delta * 6);

    groupRef.current.position.x +=
      (x - groupRef.current.position.x) * speed;
  });

  return (
    <group ref={groupRef}>
      <Hanger position={[0, 1.5, 0]} />

      <Garment
        position={[0, 1.5, 0]}
        color={color}
        selected={selected}
        onSelect={onSelect}
        modelPath={modelPath}
      />
    </group>
  );
}

export default RackItem;

