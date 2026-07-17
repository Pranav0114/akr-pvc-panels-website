import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, PerspectiveCamera, Edges } from '@react-three/drei'
import * as THREE from 'three'

const PANEL_DATA = [
  { position: [0,    0,    0],    rotation: [0.08,  0.25,  0.04],  size: [2.2, 3.8, 0.12], color: '#F0EDEA', floatSpeed: 1.4, floatIntensity: 0.5 },
  { position: [-2.9, 0.8, -1.5], rotation: [-0.05, 0.55,  0.10],  size: [1.8, 3.2, 0.10], color: '#E8E5E0', floatSpeed: 1.8, floatIntensity: 0.6 },
  { position: [2.9, -0.5, -1.0], rotation: [0.10, -0.40, -0.07],  size: [2.0, 3.4, 0.10], color: '#F5F2EF', floatSpeed: 1.2, floatIntensity: 0.4 },
  { position: [-1.0,-2.2, -2.5], rotation: [0.15,  0.30,  0.06],  size: [2.8, 1.4, 0.08], color: '#EDE9E4', floatSpeed: 2.0, floatIntensity: 0.7 },
  { position: [1.4,  2.4, -3.0], rotation: [-0.10,-0.20,  0.09],  size: [1.5, 2.8, 0.09], color: '#F8F5F2', floatSpeed: 1.6, floatIntensity: 0.55 },
]

function Panel({ position, rotation, size, color, floatSpeed, floatIntensity }) {
  return (
    <Float
      speed={floatSpeed}
      rotationIntensity={0.25}
      floatIntensity={floatIntensity}
    >
      <mesh position={position} rotation={rotation} castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={color}
          metalness={0.06}
          roughness={0.82}
          envMapIntensity={0.8}
        />
        <Edges
          scale={1.002}
          threshold={15}
          color="rgba(0,0,0,0.06)"
        />
      </mesh>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 9]} fov={48} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 8, 5]} intensity={1.1} castShadow />
      <pointLight position={[-5, 6, 4]}  intensity={0.9} color="#FBC02D" />
      <pointLight position={[5,  -4, 3]} intensity={0.5} color="#E53935" />
      <Environment preset="apartment" />

      {PANEL_DATA.map((p, i) => (
        <Panel key={i} {...p} />
      ))}
    </>
  )
}

export default function FloatingPanels({ className = '' }) {
  return (
    <Canvas
      className={className}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      shadows
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}
