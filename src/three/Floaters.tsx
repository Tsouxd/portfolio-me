import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const PURPLE = '#7c5cff'
const BLUE = '#2f8bff'
const ORANGE = '#ff8a3d'
const PINK = '#ff4fa3'
const TEAL = '#17c9a0'

/** Logo React : trois anneaux croisés + noyau octaédrique. */
function ReactAtom() {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.8
  })
  return (
    <group ref={g} scale={0.55}>
      {[0, Math.PI / 3, -Math.PI / 3].map((r) => (
        <mesh key={r} rotation={[Math.PI / 2.4, 0, r]} scale={[1, 0.42, 1]}>
          <torusGeometry args={[0.6, 0.045, 10, 48]} />
          <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={0.8} />
        </mesh>
      ))}
      <mesh>
        <octahedronGeometry args={[0.14]} />
        <meshStandardMaterial color="#7ff3ff" emissive="#35e0ff" emissiveIntensity={1.5} />
      </mesh>
    </group>
  )
}

/** Fiole : clin d'œil à Flask. */
function FlaskItem() {
  return (
    <group scale={0.55} rotation={[0, 0, 0.2]}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.5, 16]} />
        <meshPhysicalMaterial color="#e8e4ff" transmission={0.4} roughness={0.1} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <coneGeometry args={[0.5, 0.8, 24]} />
        <meshPhysicalMaterial color="#e8e4ff" transmission={0.4} roughness={0.1} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.25, 0]}>
        <coneGeometry args={[0.38, 0.5, 24]} />
        <meshStandardMaterial color={TEAL} emissive={TEAL} emissiveIntensity={0.7} />
      </mesh>
    </group>
  )
}

/** Pile de disques : base de données. */
function Database() {
  return (
    <group scale={0.55}>
      {[0.36, 0, -0.36].map((y, i) => (
        <group key={y} position={[0, y, 0]}>
          <mesh>
            <cylinderGeometry args={[0.5, 0.5, 0.28, 32]} />
            <meshPhysicalMaterial color={i === 1 ? PURPLE : '#eeeaff'} roughness={0.3} clearcoat={1} />
          </mesh>
          <mesh position={[0.3, 0, 0.42]} scale={[1, 1, 0.3]}>
            <boxGeometry args={[0.1, 0.06, 0.1]} />
            <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={1.3} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** Conteneur façon Docker : caisse avec un liseré. */
function Container() {
  return (
    <group scale={0.55}>
      <RoundedBox args={[1.1, 0.7, 0.7]} radius={0.1} smoothness={4}>
        <meshPhysicalMaterial color={BLUE} roughness={0.35} clearcoat={0.8} />
      </RoundedBox>
      {[-0.35, 0, 0.35].map((x) => (
        <mesh key={x} position={[x, 0, 0.36]}>
          <boxGeometry args={[0.06, 0.5, 0.02]} />
          <meshStandardMaterial color="#cfe4ff" />
        </mesh>
      ))}
    </group>
  )
}

/** Fenêtre de code flottante. */
function CodeWindow() {
  return (
    <group scale={0.55} rotation={[0, -0.3, 0]}>
      <RoundedBox args={[1.5, 1.0, 0.08]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#1a1740" roughness={0.3} />
      </RoundedBox>
      {[PINK, ORANGE, TEAL].map((c, i) => (
        <mesh key={c} position={[-0.62 + i * 0.13, 0.38, 0.05]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 12]} />
          <meshStandardMaterial color={c} emissive={c} emissiveIntensity={1} />
        </mesh>
      ))}
      {[
        [-0.1, 0.12, 0.9, PURPLE],
        [0.05, -0.05, 0.6, BLUE],
        [-0.1, -0.22, 1.0, ORANGE],
        [0.15, -0.39, 0.4, TEAL],
      ].map(([x, y, w, c], i) => (
        <mesh key={i} position={[Number(x) - 0.15, Number(y), 0.05]}>
          <boxGeometry args={[Number(w), 0.08, 0.02]} />
          <meshStandardMaterial color={String(c)} emissive={String(c)} emissiveIntensity={0.9} />
        </mesh>
      ))}
    </group>
  )
}

/** Étoile à quatre branches (éclat). */
function Spark({ color }: { color: string }) {
  return (
    <mesh scale={[1, 1, 0.35]}>
      <octahedronGeometry args={[0.22]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
    </mesh>
  )
}

const items: { pos: [number, number, number]; speed: number; node: React.ReactNode }[] = [
  { pos: [-1.9, 1.5, 0.3], speed: 1.6, node: <ReactAtom /> },
  { pos: [1.9, 1.9, -0.2], speed: 1.2, node: <FlaskItem /> },
  { pos: [-2.1, -0.4, 0.4], speed: 1.4, node: <Database /> },
  { pos: [2.2, -0.2, 0.2], speed: 1.8, node: <Container /> },
  { pos: [0.1, 2.6, -0.6], speed: 1.1, node: <CodeWindow /> },
  { pos: [1.2, -1.5, 0.6], speed: 2, node: <Spark color={PINK} /> },
  { pos: [-1.3, -1.6, 0.5], speed: 2.2, node: <Spark color={ORANGE} /> },
  { pos: [-0.9, 2.4, 0.8], speed: 2.4, node: <Spark color={PURPLE} /> },
]

export function Floaters() {
  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={it.speed} rotationIntensity={0.6} floatIntensity={1.2}>
          <group position={it.pos}>{it.node}</group>
        </Float>
      ))}
    </>
  )
}
