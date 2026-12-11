import { Leva } from 'leva';
import { Suspense } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import Cube from './Cube.jsx';
import Rings from './Rings.jsx';
import ReactLogo from './ReactLogo.jsx';
import Target from './Target.jsx';
import CanvasLoader from './Loading.jsx';
import HeroCamera from './HeroCamera.jsx';
import { HackerRoom } from './HackerRoom.jsx';

const cameraFov = 50;

const HeroObjects = ({ isMobile, sizes }) => {
  const { width, height } = useThree((state) => state.size);
  const aspect = width / Math.max(height, 1);
  const distance = 20 * Math.max(1, 0.68 / Math.max(aspect, 0.1));

  // Keep the floating objects inside the camera frame, including their idle motion.
  const fitInFrame = ([x, y, z], padding) => {
    const halfHeight = (distance - z) * Math.tan((cameraFov * Math.PI) / 360);
    const horizontalLimit = Math.max(0, halfHeight * aspect - padding);
    const verticalLimit = Math.max(0, halfHeight - padding);
    return [
      Math.max(-horizontalLimit, Math.min(x, horizontalLimit)),
      Math.max(-verticalLimit, Math.min(y, verticalLimit)),
      z,
    ];
  };

  return (
    <>
      <Leva hidden />
      <PerspectiveCamera makeDefault fov={cameraFov} position={[0, 0, distance]} />

      <HeroCamera isMobile={isMobile} distance={distance}>
        <HackerRoom scale={sizes.deskScale} position={sizes.deskPosition} rotation={[0.1, -Math.PI, 0]} />
      </HeroCamera>

      <group>
        <Target position={fitInFrame(sizes.targetPosition, 2.5)} />
        <ReactLogo position={fitInFrame(sizes.reactLogoPosition, 1.5)} />
        <Rings position={fitInFrame(sizes.ringPosition, 2.3)} />
        <Cube position={fitInFrame(sizes.cubePosition, 2)} />
      </group>

      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 10]} intensity={0.5} />
    </>
  );
};

const HeroScene = ({ isMobile, sizes }) => (
  <Canvas className="w-full h-full">
    <Suspense fallback={<CanvasLoader />}>
      <HeroObjects isMobile={isMobile} sizes={sizes} />
    </Suspense>
  </Canvas>
);

export default HeroScene;
