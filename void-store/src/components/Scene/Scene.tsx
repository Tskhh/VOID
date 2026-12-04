import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Html,
  ContactShadows,
  Environment,
  Lightformer,
} from '@react-three/drei';

import ClothingRack from '../ClothingRack/ClothingRack';

function Scene() {
  return (
    <div
      style={{
        width: '100%',
        height: '500px',
      }}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{
          position: [0, 0.7, 4],
          fov: 45,
        }}
      >
        <color
          attach="background"
          args={['#eeeeee']}
        />

        <ambientLight intensity={0.45} />

        <directionalLight
          position={[-3, 5, 5]}
          intensity={1.8}
          color="#fff4e8"
        />

        <directionalLight
          position={[4, 2, 3]}
          intensity={0.8}
          color="#ffffff"
        />

        <directionalLight
          position={[0, 4, -4]}
          intensity={1.2}
          color="#ffffff"
        />

        <Suspense
          fallback={
            <Html center>
              <div>Loading...</div>
            </Html>
          }
        >
          <Environment resolution={256}>
            <Lightformer
              intensity={2}
              position={[0, 5, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[6, 6, 1]}
            />

            <Lightformer
              intensity={1.5}
              position={[-5, 2, 3]}
              rotation={[0, -Math.PI / 3, 0]}
              scale={[4, 6, 1]}
            />

            <Lightformer
              intensity={1}
              position={[5, 2, 3]}
              rotation={[0, Math.PI / 3, 0]}
              scale={[4, 6, 1]}
            />
          </Environment>

          <ClothingRack />

          <ContactShadows
            position={[0, -1.55, 0]}
            opacity={0.45}
            scale={12}
            blur={2.8}
            far={4}
            resolution={512}
            color="#333333"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Scene;