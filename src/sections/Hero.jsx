import { lazy, Suspense } from 'react';
import { useMediaQuery } from 'react-responsive';

import Button from '../components/Button.jsx';
import { calculateSizes } from '../constants/index.js';

const HeroScene = lazy(() => import('../components/HeroScene.jsx'));

const meteors = Array.from({ length: 20 }, (_, index) => ({
  left: `${3 + ((index * 37) % 93)}%`,
  top: `${9 + ((index * 23) % 77)}%`,
  '--meteor-angle': `${21 + (index % 5) * 3}deg`,
  '--meteor-duration': `${12 + (index % 5)}s`,
  '--meteor-delay': `-${index * 0.73}s`,
  '--meteor-width': `${42 + (index % 6) * 9}px`,
}));

const Hero = () => {
  // Use media queries to determine screen size
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

  const sizes = calculateSizes(isSmall, isMobile, isTablet);

  return (
    <section className="hero relative flex w-full flex-col" id="home">
      <div className="hero-sky" aria-hidden="true">
        {meteors.map((meteor) => (
          <span key={meteor['--meteor-delay']} className="hero-meteor-track" style={meteor}>
            <span className="hero-meteor" />
          </span>
        ))}
      </div>
      <div className="hero-copy c-space relative z-10 mx-auto flex w-full min-w-0 flex-col gap-3">
        <p className="sm:text-3xl text-xl font-medium text-white text-center font-generalsans">
          Hi, I am Eric <span className="waving-hand">👋</span>
        </p>
        <h1 className="hero_tag max-w-full break-words text-gray_gradient">Applied AI Engineer</h1>
        <p className="hero_subtag max-w-2xl mx-auto text-gray-300 text-center break-words">
          I build voice agents and the software that makes them useful in day-to-day operations.
        </p>
      </div>

      <div className="w-full h-full absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene isMobile={isMobile} sizes={sizes} />
        </Suspense>
      </div>

      <div className="hero-story c-space relative z-10 mt-auto w-full">
        <Button href="#about" name="Here’s my story" isBeam containerClass="sm:w-fit w-full sm:min-w-96" />
      </div>
    </section>
  );
};

export default Hero;
