import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Custom Shader Material
 * Advanced GLSL shaders for kinetic visual effects
 * Design: Minimalist Brutalism - raw WebGL rendering with computational artifacts
 */

const vertexShader = `
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying float vTime;

  uniform float uTime;

  void main() {
    vPosition = position;
    vNormal = normalize(normalMatrix * normal);
    vTime = uTime;

    // Wave distortion based on position and time
    vec3 pos = position;
    pos.x += sin(position.y * 5.0 + uTime) * 0.1;
    pos.y += cos(position.z * 5.0 + uTime) * 0.1;
    pos.z += sin(position.x * 5.0 + uTime) * 0.05;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying float vTime;

  uniform float uTime;

  void main() {
    // Create color based on position and time
    vec3 color = vec3(0.0, 1.0, 1.0); // Cyan
    
    // Add color variation based on normal
    color += vNormal * 0.3;
    
    // Add time-based pulsing
    float pulse = sin(vTime * 2.0) * 0.5 + 0.5;
    color *= (0.7 + pulse * 0.3);

    // Add glow effect
    float glow = length(vPosition) * 0.5;
    color += vec3(0.0, glow * 0.5, glow) * 0.2;

    gl_FragColor = vec4(color, 0.9);
  }
`;

export const KineticShaderMaterial = shaderMaterial(
  {
    uTime: 0,
  },
  vertexShader,
  fragmentShader
);

// Extend THREE.ShaderMaterial to include our uniforms
declare global {
  namespace JSX {
    interface IntrinsicElements {
      kineticShaderMaterial: any;
    }
  }
}
