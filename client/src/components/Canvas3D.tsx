import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import Scene from './Scene';

/**
 * Canvas3D Component
 * Wrapper for React Three Fiber canvas with Three.js rendering
 * Design: Minimalist Brutalism - raw WebGL rendering with kinetic animations
 */

export default function Canvas3D() {
  return (
    <Canvas
      className="w-full h-full"
      camera={{ position: [0, 0, 5], fov: 75 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
