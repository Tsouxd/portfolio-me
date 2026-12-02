import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { C, Ink } from './toon'

/** Robot « Bolt » en illustration plate : formes simples, contours épais, palette sobre. */
export function Robot() {
  const head = useRef<THREE.Group>(null)
  const eyes = useRef<THREE.Group>(null)
  const armR = useRef<THREE.Group>(null)
  const armL = useRef<THREE.Group>(null)
  const flame = useRef<THREE.Mesh>(null)
  const tip = useRef<THREE.Mesh>(null)
  const blinkAt = useRef(2)

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const { x, y } = state.pointer
    const k = 1 - Math.pow(0.001, dt)
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, x * 0.5, k)
      head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, -y * 0.25, k)
    }
    if (eyes.current) {
      eyes.current.position.x = THREE.MathUtils.lerp(eyes.current.position.x, x * 0.08, 0.15)
      eyes.current.position.y = THREE.MathUtils.lerp(eyes.current.position.y, y * 0.05, 0.15)
      if (t > blinkAt.current) {
        const b = (t - blinkAt.current) / 0.15
        eyes.current.scale.y = b < 1 ? 1 - Math.sin(b * Math.PI) * 0.9 : 1
        if (b >= 1) blinkAt.current = t + 2 + Math.random() * 3
      }
    }
    if (armR.current) armR.current.rotation.z = -2.5 + Math.sin(t * 6) * 0.35
    if (armL.current) armL.current.rotation.z = 0.25 + Math.sin(t * 1.6) * 0.08
    if (flame.current) flame.current.scale.set(1, 1 + Math.sin(t * 25) * 0.18, 1)
    if (tip.current) {
      tip.current.rotation.y = t * 1.5
      tip.current.position.y = 0.72 + Math.sin(t * 3) * 0.04
    }
  })

  return (
    <group>
      {/* Tête */}
      <group ref={head} position={[0, 0.95, 0]}>
        <RoundedBox args={[1.45, 1.05, 1.05]} radius={0.28} smoothness={5}>
          <meshToonMaterial color={C.cream} />
          <Ink />
        </RoundedBox>
        <RoundedBox args={[1.2, 0.72, 0.1]} radius={0.2} smoothness={4} position={[0, 0, 0.5]}>
          <meshToonMaterial color={C.ink} />
          <Ink t={0.02} />
        </RoundedBox>
        <group ref={eyes} position={[0, 0.05, 0.57]}>
          {[-0.27, 0.27].map((x) => (
            <RoundedBox key={x} args={[0.17, 0.27, 0.04]} radius={0.07} smoothness={4} position={[x, 0, 0]}>
              <meshBasicMaterial color={C.mustard} />
            </RoundedBox>
          ))}
          <mesh position={[0, -0.24, 0]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.1, 0.022, 8, 18, Math.PI]} />
            <meshBasicMaterial color={C.mustard} />
          </mesh>
        </group>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
            <meshToonMaterial color={s < 0 ? C.slate : C.green} />
            <Ink t={0.03} />
          </mesh>
        ))}
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.4, 12]} />
          <meshToonMaterial color={C.slate} />
          <Ink t={0.025} />
        </mesh>
        <mesh ref={tip} position={[0, 0.72, 0]}>
          <octahedronGeometry args={[0.14]} />
          <meshToonMaterial color={C.mustard} />
          <Ink t={0.03} />
        </mesh>
      </group>

      {/* Cou */}
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.16, 20]} />
        <meshToonMaterial color={C.slate} />
        <Ink t={0.025} />
      </mesh>

      {/* Corps */}
      <RoundedBox args={[1.05, 1.0, 0.8]} radius={0.28} smoothness={5} position={[0, -0.2, 0]}>
        <meshToonMaterial color={C.cream} />
        <Ink />
      </RoundedBox>
      <RoundedBox args={[0.7, 0.4, 0.06]} radius={0.1} smoothness={4} position={[0, -0.1, 0.4]}>
        <meshToonMaterial color={C.ink} />
        <Ink t={0.02} />
      </RoundedBox>
      {[C.mustard, C.green, C.sky].map((c, i) => (
        <mesh key={c} position={[-0.2 + (0.1 + i * 0.12) / 2, -0.02 - i * 0.09, 0.44]}>
          <boxGeometry args={[0.1 + i * 0.12, 0.06, 0.04]} />
          <meshBasicMaterial color={c} />
        </mesh>
      ))}
      <mesh position={[0, -0.5, 0.41]}>
        <boxGeometry args={[0.5, 0.05, 0.02]} />
        <meshToonMaterial color={C.slate} />
      </mesh>

      {/* Bras */}
      <group ref={armL} position={[-0.68, 0.15, 0]}>
        <mesh position={[0, -0.32, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 14]} />
          <meshToonMaterial color={C.cream} />
          <Ink t={0.03} />
        </mesh>
        <RoundedBox args={[0.24, 0.24, 0.24]} radius={0.08} smoothness={3} position={[0, -0.68, 0]}>
          <meshToonMaterial color={C.slate} />
          <Ink t={0.03} />
        </RoundedBox>
      </group>
      <group ref={armR} position={[0.68, 0.15, 0]}>
        <mesh position={[0, -0.32, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 14]} />
          <meshToonMaterial color={C.cream} />
          <Ink t={0.03} />
        </mesh>
        <RoundedBox args={[0.24, 0.24, 0.24]} radius={0.08} smoothness={3} position={[0, -0.68, 0]}>
          <meshToonMaterial color={C.mustard} />
          <Ink t={0.03} />
        </RoundedBox>
      </group>

      {/* Propulseur */}
      <mesh position={[0, -0.82, 0]}>
        <cylinderGeometry args={[0.32, 0.2, 0.2, 24]} />
        <meshToonMaterial color={C.slate} />
        <Ink t={0.03} />
      </mesh>
      <mesh ref={flame} position={[0, -1.1, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.17, 0.5, 20]} />
        <meshToonMaterial color={C.mustard} />
        <Ink t={0.03} />
      </mesh>
      <mesh position={[0, -1.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.035, 8, 40]} />
        <meshBasicMaterial color={C.ink} transparent opacity={0.25} />
      </mesh>
    </group>
  )
}
