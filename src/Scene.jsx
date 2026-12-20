import { createElement, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MathUtils as M } from 'three'
import { S } from './state'

const ACC = '#B94A55'
const MAT = {
  body: { color: '#762632', roughness: 0.3, metalness: 0.48 },
  soft: { color: '#421820', roughness: 0.78, metalness: 0.08 },
  acc: { color: ACC, roughness: 0.3, metalness: 0.62, emissive: ACC, emissiveIntensity: 0.12 },
}

// g: [geometry, args]; dir: where the part travels when exploded
const side = (s) => [
  { g: ['box', [0.16, 0.2, 0.18]], pos: [s * 1.28, -0.02, 0], mat: 'soft', dir: [0, 0.45, 0] },
  { g: ['cylinder', [0.62, 0.62, 0.3, 10]], pos: [s * 1.3, -0.62, 0], rot: [0, 0, Math.PI / 2], mat: 'body', dir: [s * 0.9, 0, 0] },
  { g: ['cylinder', [0.36, 0.36, 0.05, 10]], pos: [s * 1.48, -0.62, 0], rot: [0, 0, Math.PI / 2], mat: 'acc', dir: [s * 1.8, -0.1, 0] },
  { g: ['torus', [0.4, 0.14, 6, 10]], pos: [s * 1.1, -0.62, 0], rot: [0, Math.PI / 2, 0], mat: 'soft', dir: [-s * 0.7, -0.15, 0] },
]
const PARTS = [
  { g: ['torus', [1.28, 0.07, 6, 24, Math.PI]], pos: [0, 0, 0], mat: 'body', dir: [0, 1.3, 0] },
  { g: ['torus', [1.17, 0.1, 5, 10, 1.2]], pos: [0, 0, 0], rot: [0, 0, Math.PI / 2 - 0.6], mat: 'soft', dir: [0, 0.5, 0] },
  ...side(-1),
  ...side(1),
]

// Keyframes at scroll 0 / 25 / 50 / 75 / 100
const K = {
  ry: [0.5, 1.35, 0.6, -0.4, 0], // turn
  rx: [0.15, 0.05, 0.2, 0.1, 0.1], // tilt
  sc: [1, 1.05, 0.9, 1, 1],
  ex: [0, 0, 1, 0, 0], // explode
}
const ease = (t) => t * t * (3 - 2 * t)
const at = (a, p) => {
  const x = Math.min(p, 0.9999) * 4
  const i = Math.floor(x)
  return M.lerp(a[i], a[i + 1], ease(x - i))
}

function Rig() {
  const g = useRef()
  const parts = useRef([])
  const p = useRef(0)

  useEffect(() => {
    const m = (e) => {
      S.mx = (e.clientX / innerWidth) * 2 - 1
      S.my = -((e.clientY / innerHeight) * 2 - 1)
    }
    addEventListener('pointermove', m)
    return () => removeEventListener('pointermove', m)
  }, [])

  useFrame((st, dt) => {
    const { width, height } = st.viewport
    const t = st.clock.elapsedTime
    const calm = S.reduced
    const live = calm ? 0 : 1

    // reduced motion: hold each beat as a still pose, no float, no lean
    p.current = M.damp(p.current, calm ? Math.round(S.p * 4) / 4 : S.p, calm ? 100 : 6, dt)
    const q = p.current

    const narrow = M.clamp((4.5 - width) / 2, 0, 1) // 1 on phones
    const ex = at(K.ex, q)
    const fit = Math.min(width / 3.4, (height * 0.5) / 2.6)
    const grp = g.current
    grp.scale.setScalar(fit * at(K.sc, q) * (1 - 0.3 * ex * narrow))
    grp.position.y = height * 0.1 + Math.sin(t * 0.9) * 0.08 * live

    const k = calm ? 100 : 3
    const ry = at(K.ry, q) + live * (Math.sin(t * 0.3) * 0.2 + S.mx * 0.35)
    const rx = at(K.rx, q) + live * (-S.my * 0.2)
    grp.rotation.y = M.damp(grp.rotation.y, ry, k, dt)
    grp.rotation.x = M.damp(grp.rotation.x, rx, k, dt)

    const xk = 1 - 0.55 * narrow
    const yk = 1 + 0.5 * narrow
    PARTS.forEach((P, i) => {
      const [dx, dy, dz] = P.dir
      parts.current[i].position.set(P.pos[0] + dx * ex * xk, P.pos[1] + dy * ex * yk, P.pos[2] + dz * ex)
    })
  })

  return (
    <group ref={g} scale={0.001}>
      {PARTS.map((P, i) => (
        <mesh key={i} ref={(o) => (parts.current[i] = o)} position={P.pos} rotation={P.rot}>
          {createElement(P.g[0] + 'Geometry', { args: P.g[1] })}
          <meshStandardMaterial flatShading {...MAT[P.mat]} />
        </mesh>
      ))}
    </group>
  )
}

export default function Scene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 32 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} color="#FFE2D6" />
      <directionalLight position={[-4, 1, -3]} intensity={1.8} color="#D18A91" />
      <pointLight position={[0, -2, 3]} intensity={7} color={ACC} />
      <Rig />
    </Canvas>
  )
}
