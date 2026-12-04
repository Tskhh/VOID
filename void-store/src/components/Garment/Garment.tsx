import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Center, Resize } from '@react-three/drei';
import { Mesh, MeshStandardMaterial } from 'three';
import type { Group } from 'three';

type GarmentProps = {
  position: [number, number, number];
  color: string;
  selected: boolean;
  onSelect: () => void;
  modelPath: string;
};

function Garment({
  position,
  color,
  selected,
  onSelect,
  modelPath,
}: GarmentProps) {
  const groupRef = useRef<Group>(null);

  const isDragging = useRef(false);
  const hasDragged = useRef(false);
  const lastX = useRef(0);
  const startX = useRef(0);
  const targetRotation = useRef(0);

  const { scene } = useGLTF(modelPath);

  const model = useMemo(() => {
    const clonedModel = scene.clone(true);

    clonedModel.traverse((child) => {
      if (child instanceof Mesh) {
        const updateMaterial = (
          material: MeshStandardMaterial
        ) => {
          const clonedMaterial = material.clone();

          clonedMaterial.color.set(color);
          clonedMaterial.roughness = 0.75;
          clonedMaterial.metalness = 0;

          return clonedMaterial;
        };

        if (Array.isArray(child.material)) {
          child.material = child.material.map((material) =>
            material instanceof MeshStandardMaterial
              ? updateMaterial(material)
              : material
          );
        } else if (
          child.material instanceof MeshStandardMaterial
        ) {
          child.material = updateMaterial(child.material);
        }

        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return clonedModel;
  }, [scene, color]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const targetZ = selected ? 0.8 : 0;
    const targetScale = selected ? 1.15 : 1;
    const speed = 1 - Math.exp(-delta * 5);

    groupRef.current.position.z +=
      (targetZ - groupRef.current.position.z) * speed;

    const scale =
      groupRef.current.scale.x +
      (targetScale - groupRef.current.scale.x) * speed;

    groupRef.current.scale.setScalar(scale);

    if (!selected) {
      targetRotation.current = 0;
      isDragging.current = false;
    }

    groupRef.current.rotation.y +=
      (targetRotation.current -
        groupRef.current.rotation.y) * speed;
  });

  return (
    <group position={position}>
      <group
        ref={groupRef}
        onClick={(event) => {
          event.stopPropagation();

          if (!hasDragged.current) {
            onSelect();
          }

          hasDragged.current = false;
        }}
        onPointerDown={(event) => {
          hasDragged.current = false;

          if (!selected || event.button !== 0) return;

          event.stopPropagation();

          isDragging.current = true;
          startX.current = event.clientX;
          lastX.current = event.clientX;

          (event.target as Element).setPointerCapture(
            event.pointerId
          );
        }}
        onPointerMove={(event) => {
          if (!selected || !isDragging.current) return;

          event.stopPropagation();

          const movement = event.clientX - lastX.current;

          if (
            Math.abs(event.clientX - startX.current) > 4
          ) {
            hasDragged.current = true;
          }

          targetRotation.current += movement * 0.015;
          lastX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (!isDragging.current) return;

          event.stopPropagation();

          isDragging.current = false;

          const target = event.target as Element;

          if (target.hasPointerCapture(event.pointerId)) {
            target.releasePointerCapture(event.pointerId);
          }
        }}
        onPointerCancel={() => {
          isDragging.current = false;
          hasDragged.current = false;
        }}
      >
        <group position={[0, -0.9, 0]}>
          <group scale={1.15}>
            <Resize height>
              <Center>
                <primitive object={model} />
              </Center>
            </Resize>
          </group>
        </group>
      </group>
    </group>
  );
}

export default Garment;