import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { Robot } from './Robot'
import { Floaters } from './Floaters'

export const SECTION_IDS = ['hero', 'about', 'experience', 'skills', 'contact'] as const

type Pose = { x: number; y: number; s: number; ry: number }

// x et y sont des fractions de la demi-largeur / demi-hauteur visible.
const DESKTOP: Pose[] = [
  { x: 0.55, y: 0.0, s: 1.15, ry: -0.35 },
  { x: -0.58, y: 0.0, s: 1.0, ry: 0.4 },
  { x: 0.62, y: 0.05, s: 0.9, ry: -0.4 },
  { x: -0.58, y: 0.0, s: 1.0, ry: 0.4 },
  { x: 0.55, y: 0.0, s: 1.1, ry: -0.3 },
]
const MOBILE: Pose[] = [
  { x: 0.0, y: 0.52, s: 0.62, ry: 0 },
  { x: 0.78, y: 0.8, s: 0.28, ry: -0.3 },
  { x: 0.78, y: 0.8, s: 0.28, ry: -0.3 },
  { x: 0.78, y: 0.8, s: 0.28, ry: -0.3 },
  { x: 0.78, y: 0.8, s: 0.28, ry: -0.3 },
]

const smooth = (t: number) => {
  const c = THREE.MathUtils.clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}

/** Renvoie l'index de section courant et la progression (0..1) vers la suivante. */
function sectionState() {
  const mid = window.scrollY + window.innerHeight * 0.5
  const tops = SECTION_IDS.map((id) => document.getElementById(id)?.offsetTop ?? 0)
  let idx = 0
  for (let i = 0; i < tops.length; i++) if (mid >= tops[i]) idx = i
  const next = tops[idx + 1]
  const frac = next ? (mid - tops[idx]) / (next - tops[idx]) : 0
  return { idx, t: smooth((frac - 0.55) / 0.45) }
}

function Rig() {
  const group = useRef<THREE.Group>(null)
  const { viewport, size } = useThree()
  const spin = useRef(0)

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const mobile = size.width < 820
    const poses = mobile ? MOBILE : DESKTOP
    const { idx, t } = sectionState()
    const a = poses[idx]
    const b = poses[Math.min(idx + 1, poses.length - 1)]
    const lerp = THREE.MathUtils.lerp

    const tx = lerp(a.x, b.x, t) * (viewport.width / 2)
    const ty = lerp(a.y, b.y, t) * (viewport.height / 2)
    const ts = lerp(a.s, b.s, t)
    const tr = lerp(a.ry, b.ry, t) + (idx + t) * Math.PI * 2
    spin.current = lerp(spin.current, tr, 1 - Math.pow(0.0005, dt))

    const k = 1 - Math.pow(0.002, dt)
    g.position.x = lerp(g.position.x, tx, k)
    g.position.y = lerp(g.position.y, ty + Math.sin(state.clock.elapsedTime * 1.4) * 0.12, k)
    g.scale.setScalar(lerp(g.scale.x, ts, k))
    g.rotation.y = spin.current
  })

  return (
    <group ref={group}>
      <Robot />
      <Floaters />
    </group>
  )
}

export default function Scene() {
  return (
    <Canvas
      className="scene"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8], fov: 40 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[-4, 1, 3]} intensity={30} color="#7c5cff" />
      <pointLight position={[4, -2, 3]} intensity={30} color="#ff8a3d" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.5} position={[0, 5, 4]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#b7a8ff" position={[-5, 1, 2]} scale={[3, 6, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#ffc9a0" position={[5, 0, 2]} scale={[3, 6, 1]} />
      </Environment>
      <Rig />
    </Canvas>
  )
}
