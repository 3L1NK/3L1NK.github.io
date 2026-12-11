import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import Developer from './Developer.jsx';
import CanvasLoader from './Loading.jsx';

const ExperienceScene = ({ animationName }) => (
  <Canvas>
    <ambientLight intensity={7} />
    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
    <directionalLight position={[10, 10, 10]} intensity={1} />
    <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />

    <Suspense fallback={<CanvasLoader />}>
      <Developer position-y={-3} scale={3} animationName={animationName} />
    </Suspense>
  </Canvas>
);

export default ExperienceScene;
