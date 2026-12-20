import { useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, RoundedBox, useTexture } from '@react-three/drei'
import SceneCanvas from './SceneCanvas'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

//const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Foundation smoke test: marble slab with a gold inlay. Proves three + fiber + drei work. Replace in the hero phase. */
function Slab() {
  const group = useRef(null)
  // colour space is set in the load callback, not by mutating the returned value during render
  const texture = useTexture('/images/IMG_9790.webp', (t) => {
    t.colorSpace = THREE.SRGBColorSpace
  })

  // matchMedia ek baar check kar, har frame nahi
  const reduce = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  useFrame((_, delta) => {
    if (group.current && !reduce) group.current.rotation.y += delta * 0.25
  })

  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.6}>
      <group ref={group} rotation={[0.1, -0.5, 0]}>
        <RoundedBox args={[1.3, 2.2, 0.5]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#EDE5D8" roughness={0.35} metalness={0.05} />
        </RoundedBox>

        {/* Front image */}
        <mesh position={[0, 0, 0.26]}>
          <planeGeometry args={[1.15, 1.95]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>

        {/* Back image (optional, nahi chahiye to delete kar) */}
        <mesh position={[0, 0, -0.26]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.15, 1.95]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  )
}

export default function MarbleScene() {
  return (
    <SceneCanvas>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 5]} intensity={2} />
      {/* Metals need something to reflect. Lightformers build a studio environment locally (no HDR download). frames={1} bakes it once instead of every frame. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -4]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 2]} scale={[8, 3, 1]} color="#ffe9c4" />
        <Lightformer form="rect" intensity={2} position={[5, 0, 3]} scale={[6, 3, 1]} />
      </Environment>
      <Slab />
    </SceneCanvas>
  )
}
