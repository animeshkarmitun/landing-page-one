import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Scene Component
 * Main Three.js scene with multiple animated geometries, particles, and scroll interactions
 * Design: Minimalist Brutalism - kinetic animations driven by scroll and mouse
 * 
 * Features:
 * - Animated icosahedron with rotating geometry
 * - Particle system with dynamic movement
 * - Multiple light sources (cyan, magenta, green)
 * - Mouse tracking for interactive rotation
 * - Scroll-based camera and scale transformations
 * - Real-time shader-like effects
 */

interface SceneProps {
  // Props can be extended for customization
}

export default function Scene(props: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const meshesRef = useRef<THREE.Mesh[]>([]);
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);
  const lightsRef = useRef<THREE.Light[]>([]);

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Create particle system
  useEffect(() => {
    const particleCount = 1500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 30;
      positions[i + 1] = (Math.random() - 0.5) * 30;
      positions[i + 2] = (Math.random() - 0.5) * 30;

      velocities[i] = (Math.random() - 0.5) * 0.05;
      velocities[i + 1] = (Math.random() - 0.5) * 0.05;
      velocities[i + 2] = (Math.random() - 0.5) * 0.05;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));

    const material = new THREE.PointsMaterial({
      color: 0x00FFFF,
      size: 0.15,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.7,
    });

    const particles = new THREE.Points(geometry, material);
    groupRef.current?.add(particles);
    particlesRef.current = particles;

    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, []);

  // Create main geometries
  useEffect(() => {
    // Main rotating icosahedron
    const geometry1 = new THREE.IcosahedronGeometry(1.5, 5);
    const material1 = new THREE.MeshPhongMaterial({
      color: 0x00FFFF,
      emissive: 0x00FFFF,
      wireframe: false,
      shininess: 100,
      transparent: true,
      opacity: 0.85,
    });

    const mesh1 = new THREE.Mesh(geometry1, material1);
    mesh1.position.z = 0;
    groupRef.current?.add(mesh1);
    meshesRef.current.push(mesh1);

    // Secondary octahedron
    const geometry2 = new THREE.OctahedronGeometry(1, 3);
    const material2 = new THREE.MeshPhongMaterial({
      color: 0xFF00FF,
      emissive: 0xFF00FF,
      wireframe: false,
      shininess: 80,
      transparent: true,
      opacity: 0.6,
    });

    const mesh2 = new THREE.Mesh(geometry2, material2);
    mesh2.position.z = 2;
    groupRef.current?.add(mesh2);
    meshesRef.current.push(mesh2);

    // Tertiary tetrahedron
    const geometry3 = new THREE.TetrahedronGeometry(0.8, 2);
    const material3 = new THREE.MeshPhongMaterial({
      color: 0x00FF00,
      emissive: 0x00FF00,
      wireframe: false,
      shininess: 60,
      transparent: true,
      opacity: 0.5,
    });

    const mesh3 = new THREE.Mesh(geometry3, material3);
    mesh3.position.z = -2;
    groupRef.current?.add(mesh3);
    meshesRef.current.push(mesh3);

    // Add dynamic lighting
    const light1 = new THREE.PointLight(0x00FFFF, 1.5, 100);
    light1.position.set(5, 5, 5);
    groupRef.current?.add(light1);
    lightsRef.current.push(light1);

    const light2 = new THREE.PointLight(0xFF00FF, 1, 100);
    light2.position.set(-5, -5, 5);
    groupRef.current?.add(light2);
    lightsRef.current.push(light2);

    const light3 = new THREE.PointLight(0x00FF00, 0.8, 100);
    light3.position.set(0, 0, -5);
    groupRef.current?.add(light3);
    lightsRef.current.push(light3 as THREE.Light);

    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.5);
    groupRef.current?.add(ambientLight);

    return () => {
      geometry1.dispose();
      material1.dispose();
      geometry2.dispose();
      material2.dispose();
      geometry3.dispose();
      material3.dispose();
    };
  }, []);

  // Animation loop
  useFrame((state) => {
    timeRef.current += 0.016; // ~60fps

    if (groupRef.current) {
      // Rotate based on time and mouse
      groupRef.current.rotation.x += 0.003 + mouseRef.current.y * 0.001;
      groupRef.current.rotation.y += 0.005 + mouseRef.current.x * 0.001;
      groupRef.current.rotation.z = Math.sin(timeRef.current * 0.5) * 0.3;

      // Pulse scale
      const scale = 1 + Math.sin(timeRef.current * 0.5) * 0.15;
      groupRef.current.scale.set(scale, scale, scale);

      // Move based on mouse
      groupRef.current.position.x = mouseRef.current.x * 0.8;
      groupRef.current.position.y = mouseRef.current.y * 0.8;

      // Scroll-based transformations
      const scrollProgress =
        window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      groupRef.current.position.z = scrollProgress * 5 - 2.5;
    }

    // Animate individual meshes
    meshesRef.current.forEach((mesh, index) => {
      mesh.rotation.x += 0.002 + index * 0.001;
      mesh.rotation.y += 0.003 + index * 0.0015;
      mesh.rotation.z += 0.001 + index * 0.0005;

      // Scale oscillation
      const meshScale = 1 + Math.sin(timeRef.current * 0.7 + index) * 0.1;
      mesh.scale.set(meshScale, meshScale, meshScale);

      // Position offset based on time
      mesh.position.z +=
        Math.sin(timeRef.current * 0.3 + index * Math.PI) * 0.01;
    });

    // Animate particles
    if (particlesRef.current) {
      particlesRef.current.rotation.x += 0.0002;
      particlesRef.current.rotation.y += 0.0003;

      const positions = particlesRef.current.geometry.attributes.position
        .array as Float32Array;
      const velocities = particlesRef.current.geometry.attributes.velocity
        .array as Float32Array;

      for (let i = 0; i < positions.length; i += 3) {
        // Apply velocity
        positions[i] += velocities[i];
        positions[i + 1] += velocities[i + 1];
        positions[i + 2] += velocities[i + 2];

        // Wrap around boundaries
        if (Math.abs(positions[i]) > 15) velocities[i] *= -1;
        if (Math.abs(positions[i + 1]) > 15) velocities[i + 1] *= -1;
        if (Math.abs(positions[i + 2]) > 15) velocities[i + 2] *= -1;

        // Add wave motion
        positions[i] += Math.sin(timeRef.current * 0.5 + i) * 0.002;
        positions[i + 1] += Math.cos(timeRef.current * 0.5 + i) * 0.002;
        positions[i + 2] += Math.sin(timeRef.current * 0.3 + i) * 0.001;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Animate lights
    lightsRef.current.forEach((light, index) => {
      const angle = timeRef.current * 0.5 + index * (Math.PI * 2) / 3;
      light.position.x = Math.cos(angle) * 8;
      light.position.y = Math.sin(angle) * 8;
      light.position.z = Math.cos(angle * 0.5) * 5;
    });

    // Update camera based on scroll
    const scrollProgress =
      window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    camera.position.z = 5 + scrollProgress * 3;
    camera.position.x = Math.sin(scrollProgress * Math.PI) * 1;
  });

  return (
    <>
      <group ref={groupRef}>
        {/* All geometries and particles are created in useEffect */}
      </group>
    </>
  );
}
