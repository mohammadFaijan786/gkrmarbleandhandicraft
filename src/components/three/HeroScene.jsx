import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import SceneCanvas from './SceneCanvas'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Small deterministic PRNG (mulberry32) so render stays pure. */
function seededRandom(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/* ---------------- shared pointer (smoothed, -1..1) ---------------- */
function usePointer() {
  const target = useRef(new THREE.Vector2(0, 0))
  const current = useRef(new THREE.Vector2(0, 0))
  useEffect(() => {
    const onMove = (e) => {
      target.current.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return { target, smooth: current }
}

/* ---------------- marble photo plane (parallax + light sweep) ---------------- */
const planeVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const planeFrag = /* glsl */ `
  uniform sampler2D uTex;
  uniform float uTime;
  uniform vec2  uMouse;
  uniform float uScroll;
  uniform float uAspect;
  uniform float uImgAspect;
  varying vec2 vUv;

  void main() {
    // "object-fit: cover" UV math
    vec2 s = uAspect > uImgAspect ? vec2(1.0, uImgAspect / uAspect) : vec2(uAspect / uImgAspect, 1.0);
    vec2 uv = (vUv - 0.5) * s * (1.0 - 0.07 * uScroll) + 0.5;

    // fake depth: bright (near) areas shift more than dark (far) ones when the pointer moves
    float l0 = dot(texture2D(uTex, uv).rgb, vec3(0.299, 0.587, 0.114));
    vec3 col = texture2D(uTex, uv + uMouse * (l0 - 0.45) * 0.02).rgb;
    float lum = dot(col, vec3(0.299, 0.587, 0.114));

    // slow golden glint travelling across the highlights only
    float band  = vUv.x * 0.85 + vUv.y * 0.35;
    float t     = fract(uTime * 0.085) * 2.6 - 0.7;
    float sweep = exp(-pow((band - t) * 7.0, 2.0));
    col += vec3(1.0, 0.82, 0.5) * sweep * smoothstep(0.55, 0.95, lum) * 0.3;

    gl_FragColor = vec4(col, 1.0);
  }
`

function PhotoPlane({ image, scrollRef, pointer, reduce }) {
  const mesh = useRef(null)
  const material = useRef(null)
  const texture = useTexture(image)

  const uniforms = useMemo(
    () => ({
      uTex: { value: texture },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uScroll: { value: 0 },
      uAspect: { value: 1 },
      uImgAspect: { value: texture.image.width / texture.image.height },
    }),
    [texture],
  )

  useFrame(({ clock, viewport }, delta) => {
    const m = mesh.current
    const u = material.current?.uniforms
    if (!m || !u) return
    const k = 1 - Math.pow(0.0008, delta) // frame-rate independent smoothing
    pointer.smooth.current.lerp(pointer.target.current, reduce ? 0 : k)
    const t = reduce ? 0 : clock.elapsedTime
    const p = scrollRef.current
    const px = pointer.smooth.current.x
    const py = pointer.smooth.current.y

    u.uTime.value = t
    u.uScroll.value = p
    u.uMouse.value.set(px, py)
    u.uAspect.value = viewport.width / viewport.height

    // real 3D tilt: the plane leans toward the pointer and drifts while idle
    const scale = 1.14 + p * 0.1
    m.scale.set(viewport.width * scale, viewport.height * scale, 1)
    m.position.set(px * 0.08, py * 0.05 + Math.sin(t * 0.6) * 0.02 + p * 0.35, 0)
    m.rotation.set(-py * 0.045 + Math.sin(t * 0.4) * 0.006, px * 0.06, 0)
  })

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={planeVert} fragmentShader={planeFrag} />
    </mesh>
  )
}

/* ---------------- drifting gold dust ---------------- */
const dustVert = /* glsl */ `
  attribute float aSeed;
  attribute vec3  aRand;
  uniform float uTime;
  uniform vec2  uView;
  uniform float uPixel;
  uniform vec2  uMouse;
  uniform float uScroll;
  varying float vAlpha;

  void main() {
    float t = uTime * (0.018 + aRand.z * 0.035) + aSeed;
    float y = fract(aRand.y + t);
    float x = aRand.x + sin(uTime * 0.4 + aSeed * 6.2831) * 0.015;
    vec3 p = vec3((x - 0.5) * uView.x * 1.05, (y - 0.5) * uView.y * 1.05 + uScroll * 0.5, 0.4 + aRand.z * 0.9);
    p.xy += uMouse * (0.05 + aRand.z * 0.22);

    vAlpha = smoothstep(0.0, 0.15, y) * smoothstep(1.0, 0.8, y) * (0.55 + 0.45 * sin(uTime * 1.4 + aSeed * 20.0));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = (4.0 + aRand.z * 9.0) * uPixel * (4.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const dustFrag = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vAlpha;
    gl_FragColor = vec4(1.0, 0.8, 0.42, a);
  }
`

function GoldDust({ count = 90, scrollRef, pointer, reduce }) {
  const material = useRef(null)

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const seed = new Float32Array(count)
    const rand = new Float32Array(count * 3)
    const random = seededRandom(7) // deterministic: same dust layout every render
    for (let i = 0; i < count; i++) {
      seed[i] = random() * 6.2831
      rand[i * 3] = random()
      rand[i * 3 + 1] = random()
      rand[i * 3 + 2] = random()
    }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 3))
    return g
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uView: { value: new THREE.Vector2(1, 1) },
      uPixel: { value: 1 },
      uMouse: { value: new THREE.Vector2() },
      uScroll: { value: 0 },
    }),
    [],
  )

  useFrame(({ clock, viewport, gl }) => {
    const u = material.current?.uniforms
    if (!u) return
    u.uTime.value = reduce ? 3 : clock.elapsedTime
    u.uView.value.set(viewport.width, viewport.height)
    u.uPixel.value = gl.getPixelRatio()
    u.uMouse.value.copy(pointer.smooth.current)
    u.uScroll.value = scrollRef.current
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={dustVert}
        fragmentShader={dustFrag}
        transparent
        depthWrite={false}
      />
    </points>
  )
}

/**
 * Hero 3D: the temple photo on a tilting plane (pointer + scroll driven) with a golden light
 * sweep and floating gold dust. The parent keeps a plain <img> poster underneath, so the hero is
 * never blank while three.js loads or if WebGL is unavailable.
 *
 * scrollRef: { current: 0..1 }, written by GSAP ScrollTrigger in Home.
 */
export default function HeroScene({ image, scrollRef, className }) {
  const wrap = useRef(null)
  const [visible, setVisible] = useState(true)
  const [ready, setReady] = useState(false)
  const [reduce] = useState(() => prefersReducedMotion())
  const pointer = usePointer()

  // Stop rendering entirely while the hero is off screen.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={wrap}
      className={`${className ?? ''} transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
    >
      <SceneCanvas
        camera={{ position: [0, 0, 5], fov: 35 }}
        frameloop={reduce ? 'demand' : visible ? 'always' : 'never'}
        onCreated={() => setReady(true)}
      >
        <Suspense fallback={null}>
          <PhotoPlane image={image} scrollRef={scrollRef} pointer={pointer} reduce={reduce} />
        </Suspense>
        <GoldDust scrollRef={scrollRef} pointer={pointer} reduce={reduce} />
      </SceneCanvas>
    </div>
  )
}
