import { useMemo } from 'react';
import { Shape, Vector3, CatmullRomCurve3 } from 'three';

type HangerProps = {
  position: [number, number, number];
};

function Hanger({ position }: HangerProps) {
  const shape = useMemo(() => {
    const shape = new Shape();

    shape.moveTo(-0.4, -0.39);

    shape.bezierCurveTo(
      -0.44, -0.37,
      -0.36, -0.32,
      -0.25, -0.27
    );

    shape.quadraticCurveTo(-0.1, -0.17, 0, -0.17);
    shape.quadraticCurveTo(0.1, -0.17, 0.25, -0.27);

    shape.bezierCurveTo(
      0.36, -0.32,
      0.44, -0.37,
      0.4, -0.39
    );

    shape.quadraticCurveTo(0.2, -0.33, 0, -0.23);
    shape.quadraticCurveTo(-0.2, -0.33, -0.4, -0.39);

    shape.closePath();

    return shape;
  }, []);

  const hook = useMemo(() => {
    return new CatmullRomCurve3([
      new Vector3(0, -0.19, 0),
      new Vector3(0, -0.09, 0),
      new Vector3(-0.055, -0.055, 0),
      new Vector3(-0.075, 0.015, 0),
      new Vector3(-0.025, 0.075, 0),
      new Vector3(0.045, 0.06, 0),
      new Vector3(0.075, 0.005, 0),
    ]);
  }, []);

  return (
    <group position={position}>

      <mesh position={[0, 0, -0.025]} castShadow receiveShadow>
        <extrudeGeometry
          args={[
            shape,
            {
              depth: 0.05,
              bevelEnabled: true,
              bevelThickness: 0.012,
              bevelSize: 0.012,
              bevelSegments: 4,
              curveSegments: 32,
              steps: 1,
            },
          ]}
        />

        <meshStandardMaterial
          color="#493326"
          roughness={0.45}
          metalness={0}
        />
      </mesh>

      <mesh castShadow>
        <tubeGeometry args={[hook, 64, 0.012, 12, false]} />

        <meshStandardMaterial
          color="#b5b5b5"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

    </group>
  );
}

export default Hanger;