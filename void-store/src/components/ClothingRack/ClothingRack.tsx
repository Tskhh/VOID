import RackItem from '../RackItem/RackItem';
import { products } from '../../data/products';
import { useShopStore } from '../../store/useShopStore';

type PipeProps = {
  position: [number, number, number];
  rotation?: [number, number, number];
  length: number;
};

function Pipe({
  position,
  rotation = [0, 0, 0],
  length,
}: PipeProps) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <cylinderGeometry
        args={[0.035, 0.035, length, 32]}
      />

      <meshStandardMaterial
        color="#252525"
        metalness={0.8}
        roughness={0.3}
      />
    </mesh>
  );
}

function ClothingRack() {
  const selectedId = useShopStore(
    (state) => state.selectedId
  );

  const selectProduct = useShopStore(
    (state) => state.selectProduct
  );

  const selectedIndex = products.findIndex(
    (item) => item.id === selectedId
  );

  return (
    <group>

      {/* Левая вертикальная труба */}
      <Pipe
        position={[-2.5, 0, 0]}
        length={3}
      />

      {/* Правая вертикальная труба */}
      <Pipe
        position={[2.5, 0, 0]}
        length={3}
      />

      {/* Верхняя перекладина */}
      <Pipe
        position={[0, 1.5, 0]}
        rotation={[0, 0, Math.PI / 2]}
        length={5}
      />

      {/* Левая ножка */}
      <Pipe
        position={[-2.5, -1.5, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        length={1.4}
      />

      {/* Правая ножка */}
      <Pipe
        position={[2.5, -1.5, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        length={1.4}
      />

      {/* Одежда */}
      {products.map((item, index) => {
        let x = (index - 2) * 0.95;

        if (selectedIndex !== -1) {
          if (index < selectedIndex) {
            x -= 0.25;
          }

          if (index > selectedIndex) {
            x += 0.25;
          }
        }

        return (
          <RackItem
            key={item.id}
            x={x}
            color={item.color}
            selected={selectedId === item.id}
            onSelect={() => selectProduct(item.id)}
            modelPath={item.modelPath}
          />
        );
      })}

    </group>
  );
}

export default ClothingRack;