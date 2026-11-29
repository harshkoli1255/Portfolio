import React, { Component, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import DeveloperCharacter from './DeveloperCharacter';
import Workspace from './Workspace';
import CameraRig from './CameraRig';
import StudioFallback from './StudioFallback';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <StudioFallback />;
    }
    return this.props.children;
  }
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('webgl2')));
  } catch {
    return false;
  }
}

export default function StudioScene({ scrollProgressRef, reducedMotion = false }) {
  const [contextLost, setContextLost] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [webglSupported] = useState(() => isWebGLAvailable());
  const lampLightRef = useRef();
  const ambientRef = useRef();

  useEffect(() => {
    const onVisibility = () => setIsHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (!webglSupported || contextLost) {
    return <StudioFallback />;
  }

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <Canvas
          shadows="percentage"
          dpr={[1, 2]}
          frameloop={isHidden ? 'never' : reducedMotion ? 'demand' : 'always'}
          camera={{ position: [2.65, 2.05, 3.6], fov: 40, near: 0.1, far: 60 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setContextLost(true);
              },
              false
            );
          }}
        >
          <color attach="background" args={['#F6EEE3']} />
          <fog attach="fog" args={['#F6EEE3', 9, 22]} />

          <ambientLight ref={ambientRef} intensity={0.75} color="#FFF6EA" />
          <hemisphereLight args={['#9BC9E1', '#E8DCCB', 0.65]} />
          <directionalLight
            position={[4.5, 6.5, 4.5]}
            intensity={1.85}
            color="#FFF4E0"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-4, 3, 2]} intensity={0.45} color="#9BC9E1" />

          <group position={[0, -0.35, 0]}>
            <Workspace lampLightRef={lampLightRef} />
            <DeveloperCharacter reducedMotion={reducedMotion} />
          </group>

          <CameraRig
            scrollProgressRef={scrollProgressRef}
            lampLightRef={lampLightRef}
            ambientRef={ambientRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
