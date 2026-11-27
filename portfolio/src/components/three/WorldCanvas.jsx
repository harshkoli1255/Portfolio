import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import SceneExperience from './SceneExperience';

function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function WorldCanvas({
  scrollProgress = 0,
  chapter = 0,
  isNight = true,
  quality = 'balanced',
  exploreMode = false,
  projects = [],
  onSelectProject,
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [webglSupported] = useState(() => (typeof window !== 'undefined' ? checkWebGLSupport() : true));

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    const handleVisibility = () => setIsTabHidden(document.hidden);

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-gradient-to-b from-[#0A192F] via-[#12131A] to-[#0E0F16] pointer-events-none"
      />
    );
  }

  const dpr = quality === 'cinematic' ? [1, 2] : quality === 'performance' ? 1 : [1, 1.5];

  return (
    <div
      className={`fixed inset-0 overflow-hidden transition-all duration-300 ${
        exploreMode ? 'pointer-events-auto z-30 bg-[#0A192F]/85 backdrop-blur-xs' : 'pointer-events-none z-0'
      }`}
    >
      <Canvas
        shadows={quality === 'performance' ? false : 'percentage'}
        dpr={dpr}
        frameloop={isTabHidden ? 'never' : 'always'}
        camera={{
          position: [0, isMobile ? 0.2 : 0, isMobile ? 14.5 : 11],
          fov: isMobile ? 48 : 44,
        }}
        gl={{
          antialias: quality !== 'performance',
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <SceneExperience
            scrollProgress={scrollProgress}
            chapter={chapter}
            mousePos={mousePos}
            isNight={isNight}
            quality={quality}
            exploreMode={exploreMode}
            projects={projects}
            onSelectProject={onSelectProject}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
