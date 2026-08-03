// components/CyberpunkMeshBG.jsx
'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function InteractiveMeshOverlay() {
  const meshRef = useRef(null);
  const mousePos = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePos.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const shaderData = useMemo(() => {
    return {
      uniforms: {
        uMouse: { value: new THREE.Vector2(-999, -999) },
        uTime: { value: 0 },
        uBaseColor: { value: new THREE.Color('#2e1065') }, // Deep dark violet grid lines
        uGlowColor: { value: new THREE.Color('#c084fc') }, // Bright neon purple glow
      },
      vertexShader: `
        uniform vec2 uMouse;
        uniform float uTime;
        varying float vDist;

        void main() {
          vec3 pos = position;

          float dist = distance(pos.xy, uMouse);
          vDist = dist;

          float maxDist = 3.5;
          if (dist < maxDist) {
            float factor = (1.0 - dist / maxDist);
            pos.z += sin(factor * 3.14159) * 0.6;
          }

          pos.z += sin(pos.x * 1.5 + uTime * 0.8) * 0.05;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uBaseColor;
        uniform vec3 uGlowColor;
        varying float vDist;

        void main() {
          float glowRadius = 3.0;
          float glowIntensity = 0.0;

          if (vDist < glowRadius) {
            glowIntensity = pow(1.0 - (vDist / glowRadius), 2.0);
          }

          vec3 finalColor = mix(uBaseColor, uGlowColor, glowIntensity);
          float alpha = mix(0.2, 0.9, glowIntensity);

          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
      transparent: true,
    };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const material = meshRef.current.material;

    material.uniforms.uTime.value = state.clock.elapsedTime;

    const targetX = (mousePos.current.x * state.viewport.width) / 2;
    const targetY = (mousePos.current.y * state.viewport.height) / 2;

    material.uniforms.uMouse.value.x += (targetX - material.uniforms.uMouse.value.x) * 0.15;
    material.uniforms.uMouse.value.y += (targetY - material.uniforms.uMouse.value.y) * 0.15;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[20, 12, 50, 50]} />
      <shaderMaterial args={[shaderData]} wireframe={true} />
    </mesh>
  );
}

export default function CyberpunkMeshBG({ bgUrl }) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* 1. HD Background Image (Dimmed further with a deep purple overlay) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 mix-blend-luminosity"
        style={{ backgroundImage: `url(${bgUrl})` }}
      />

      {/* Deep Purple & Dark Gradient Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-950/60 to-black/90" />

      {/* 2. Interactive Purple Wireframe Mesh Layer */}
      <div className="absolute inset-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <InteractiveMeshOverlay />
        </Canvas>
      </div>
    </div>
  );
}