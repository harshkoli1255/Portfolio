import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import ConnectedSystems from './ConnectedSystems';
import useReducedMotion from '../../hooks/useReducedMotion';

function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return !!context;
  } catch {
    return false;
  }
}

class CanvasBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function WorldCanvas({ scrollProgressRef }) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(typeof document !== 'undefined' ? document.hidden : false);
  const [inView, setInView] = useState(true);
  const [webgl] = useState(checkWebGLSupport);

  useEffect(() => {
    const onMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    const onVis = () => setHidden(document.hidden);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      observer.disconnect();
    };
  }, []);

  const fallback = (
    <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#111411]">
      <div className="space-y-2">
        <div className="w-8 h-8 mx-auto rounded border border-[#292E2A] bg-[#161917] flex items-center justify-center">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#A8C5AD]" />
        </div>
        <p className="text-xs font-mono text-[#7D877F]">Connected Systems Architecture</p>
      </div>
    </div>
  );

  if (!webgl) return fallback;

  return (
    <div ref={containerRef} className="w-full h-full relative" aria-hidden="true">
      <CanvasBoundary fallback={fallback}>
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 40 }}
          dpr={[1, 1.5]}
          frameloop={hidden || !inView ? 'never' : reducedMotion ? 'demand' : 'always'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ConnectedSystems
              mousePos={mousePos}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </Canvas>
      </CanvasBoundary>
    </div>
  );
}
