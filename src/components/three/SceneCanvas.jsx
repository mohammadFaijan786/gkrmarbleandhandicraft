import { Canvas } from '@react-three/fiber'

/**
 * Shared R3F shell: sane DPR cap, transparent background, decorative by default.
 * Every future 3D scene (hero, experience centre walkthrough) should render inside this.
 * Import it lazily (React.lazy) so three.js stays out of the initial bundle.
 */
export default function SceneCanvas({ children, camera = { position: [0, 0, 5], fov: 35 }, className, ...props }) {
  return (
    <Canvas
      className={className}
      dpr={[1, 1.75]}
      camera={camera}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
      {...props}
    >
      {children}
    </Canvas>
  )
}
