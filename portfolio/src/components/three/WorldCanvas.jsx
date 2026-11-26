import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import SceneExperience from './SceneExperience';

export default function WorldCanvas({ scrollProgress = 0, chapter = 0 }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, isMobile ? 0.2 : 0, isMobile ? 14.5 : 11],
          fov: isMobile ? 48 : 44
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <Suspense fallback={null}>
          <SceneExperience
            scrollProgress={scrollProgress}
            chapter={chapter}
            mousePos={mousePos}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
