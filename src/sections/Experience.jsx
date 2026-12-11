import { lazy, useState } from 'react';

import NearViewport from '../components/NearViewport.jsx';
import { workExperiences } from '../constants/index.js';

const ExperienceScene = lazy(() => import('../components/ExperienceScene.jsx'));

const WorkExperience = () => {
  const [animationName, setAnimationName] = useState('idle');

  return (
    <section className="c-space my-20" id="experience">
      <div className="w-full text-white-600">
        <p className="head-text">My Work Experience</p>

        <div className="work-container">
          <div className="work-canvas relative min-h-40 min-w-0">
            <NearViewport className="absolute inset-0">
              <ExperienceScene animationName={animationName} />
            </NearViewport>
          </div>

          <div
            className="work-content max-h-[70vh] overflow-y-auto overscroll-contain focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 lg:max-h-[42rem]"
            tabIndex={0}
            aria-label="Scrollable work experience"
          >
            <div className="sm:py-10 py-5 sm:px-5 px-2.5">
              {workExperiences.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setAnimationName(item.animation.toLowerCase())}
                  onPointerOver={() => setAnimationName(item.animation.toLowerCase())}
                  onPointerOut={() => setAnimationName('idle')}
                  className="work-content_container group">
                  <div className="flex flex-col h-full justify-start items-center py-2">
                    <div className="work-content_logo">
                      <img className="w-full h-full object-contain" src={item.icon} alt={`${item.name} logo`} />
                    </div>

                    <div className="work-content_bar" />
                  </div>

                  <div className="sm:p-5 px-2.5 py-5">
                    <p className="font-bold text-white-800">{item.name}</p>
                    <p className="text-sm mb-5">
                      {item.pos} -- <span>{item.status ? `${item.status} · ` : ''}{item.duration}</span>
                    </p>
                    <ul className="list-disc pl-4 space-y-2 group-hover:text-white transition-all ease-in-out duration-500">
                      {item.title.map((point, pointIndex) => (
                        <li key={pointIndex} className="text-sm">{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
