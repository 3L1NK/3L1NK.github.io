import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';

import CanvasLoader from './Loading.jsx';
import DemoComputer from './DemoComputer.jsx';

const ProjectScene = ({ texture }) => (
  <Canvas>
    <ambientLight intensity={Math.PI} />
    <directionalLight position={[10, 10, 5]} />
    <Center>
      <Suspense fallback={<CanvasLoader />}>
        <group scale={2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
          <DemoComputer texture={texture} playbackRate={0.5} />
        </group>
      </Suspense>
    </Center>
    <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} />
  </Canvas>
);

export default ProjectScene;
