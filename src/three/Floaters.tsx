import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { C, Ink } from './toon'

function ReactAtom() {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.8
  })
  return (
    <group ref={g} scale={0.55}>
      {[0, Math.PI / 3, -Math.PI / 3].map((r) => (
        <mesh key={r} rotation={[Math.PI / 2.4, 0, r]} scale={[1, 0.42, 1]}>
          <torusGeometry args={[0.6, 0.07, 10, 48]} />
          <meshToonMaterial color={C.slate} />
          <Ink t={0.03} />
        </mesh>
      ))}
      <mesh>
        <octahedronGeometry args={[0.16]} />
        <meshToonMaterial color={C.mustard} />
        <Ink t={0.03} />
      </mesh>
    </group>
  )
}

function FlaskItem() {
  return (
    <group scale={0.55} rotation={[0, 0, 0.2]}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.5, 16]} />
        <meshToonMaterial color={C.paper} />
        <Ink />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <coneGeometry args={[0.5, 0.8, 24]} />
        <meshToonMaterial color={C.paper} />
        <Ink />
      </mesh>
      <mesh position={[0, -0.25, 0]}>
        <coneGeometry args={[0.38, 0.5, 24]} />
        <meshToonMaterial color={C.green} />
      </mesh>
    </group>
  )
}

function Database() {
  return (
    <group scale={0.55}>
      {[0.36, 0, -0.36].map((y, i) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.28, 32]} />
          <meshToonMaterial color={i === 1 ? C.mustard : C.cream} />
          <Ink />
        </mesh>
      ))}
    </group>
  )
}

function Container() {
  return (
    <group scale={0.55}>
      <RoundedBox args={[1.1, 0.7, 0.7]} radius={0.08} smoothness={3}>
        <meshToonMaterial color={C.slate} />
        <Ink />
      </RoundedBox>
      {[-0.35, 0, 0.35].map((x) => (
        <mesh key={x} position={[x, 0, 0.36]}>
          <boxGeometry args={[0.07, 0.5, 0.02]} />
          <meshBasicMaterial color={C.sky} />
        </mesh>
      ))}
    </group>
  )
}

function CodeWindow() {
  return (
    <group scale={0.55} rotation={[0, -0.3, 0]}>
      <RoundedBox args={[1.5, 1.0, 0.08]} radius={0.08} smoothness={3}>
        <meshToonMaterial color={C.ink} />
        <Ink t={0.03} />
      </RoundedBox>
      {[C.clay, C.mustard, C.green].map((c, i) => (
        <mesh key={c} position={[-0.62 + i * 0.13, 0.38, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 12]} />
          <meshBasicMaterial color={c} />
        </mesh>
      ))}
      {[
        [-0.25, 0.12, 0.9, C.mustard],
        [-0.1, -0.05, 0.6, C.sky],
        [-0.25, -0.22, 1.0, C.green],
        [0, -0.39, 0.4, C.cream],
      ].map(([x, y, w, c], i) => (
        <mesh key={i} position={[Number(x), Number(y), 0.05]}>
          <boxGeometry args={[Number(w), 0.08, 0.02]} />
          <meshBasicMaterial color={String(c)} />
        </mesh>
      ))}
    </group>
  )
}

function Spark({ color }: { color: string }) {
  return (
    <mesh scale={[1, 1, 0.35]}>
      <octahedronGeometry args={[0.22]} />
      <meshToonMaterial color={color} />
      <Ink t={0.04} />
    </mesh>
  )
}

const items: { pos: [number, number, number]; speed: number; node: React.ReactNode }[] = [
  { pos: [-1.9, 1.5, 0.3], speed: 1.6, node: <ReactAtom /> },
  { pos: [1.9, 1.9, -0.2], speed: 1.2, node: <FlaskItem /> },
  { pos: [-2.1, -0.4, 0.4], speed: 1.4, node: <Database /> },
  { pos: [2.2, -0.2, 0.2], speed: 1.8, node: <Container /> },
  { pos: [0.1, 2.6, -0.6], speed: 1.1, node: <CodeWindow /> },
  { pos: [1.2, -1.5, 0.6], speed: 2, node: <Spark color={C.mustard} /> },
  { pos: [-1.3, -1.6, 0.5], speed: 2.2, node: <Spark color={C.green} /> },
  { pos: [-0.9, 2.4, 0.8], speed: 2.4, node: <Spark color={C.clay} /> },
]

export function Floaters() {
  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={it.speed} rotationIntensity={0.5} floatIntensity={1.1}>
          <group position={it.pos}>{it.node}</group>
        </Float>
      ))}
    </>
  )
}
