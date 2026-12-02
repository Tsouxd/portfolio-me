import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const PURPLE = '#7c5cff'
const BLUE = '#2f8bff'
const ORANGE = '#ff8a3d'
const PINK = '#ff4fa3'

const body = { color: '#f6f4ff', roughness: 0.28, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.15 }

/** Petit robot « Bolt » : tête, visière, antenne, bras qui salue, propulseur. Aucune sphère. */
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

    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, x * 0.5, 1 - Math.pow(0.001, dt))
      head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, -y * 0.25, 1 - Math.pow(0.001, dt))
    }
    if (eyes.current) {
      eyes.current.position.x = THREE.MathUtils.lerp(eyes.current.position.x, x * 0.08, 0.15)
      eyes.current.position.y = THREE.MathUtils.lerp(eyes.current.position.y, y * 0.05, 0.15)
      if (t > blinkAt.current) {
        const k = (t - blinkAt.current) / 0.15
        eyes.current.scale.y = k < 1 ? 1 - Math.sin(k * Math.PI) * 0.9 : 1
        if (k >= 1) blinkAt.current = t + 2 + Math.random() * 3
      }
    }
    if (armR.current) armR.current.rotation.z = -2.5 + Math.sin(t * 6) * 0.35
    if (armL.current) armL.current.rotation.z = 0.25 + Math.sin(t * 1.6) * 0.08
    if (flame.current) {
      const s = 1 + Math.sin(t * 25) * 0.18
      flame.current.scale.set(1, s, 1)
    }
    if (tip.current) {
      tip.current.rotation.y = t * 1.5
      tip.current.position.y = 0.72 + Math.sin(t * 3) * 0.04
    }
  })

  return (
    <group>
      {/* Tête */}
      <group ref={head} position={[0, 0.95, 0]}>
        <RoundedBox args={[1.45, 1.05, 1.05]} radius={0.3} smoothness={6}>
          <meshPhysicalMaterial {...body} />
        </RoundedBox>
        {/* Visière */}
        <RoundedBox args={[1.2, 0.72, 0.1]} radius={0.22} smoothness={5} position={[0, 0, 0.5]}>
          <meshPhysicalMaterial color="#14122b" roughness={0.1} metalness={0.4} clearcoat={1} />
        </RoundedBox>
        <group ref={eyes} position={[0, 0.05, 0.57]}>
          {[-0.27, 0.27].map((x) => (
            <RoundedBox key={x} args={[0.17, 0.27, 0.04]} radius={0.07} smoothness={4} position={[x, 0, 0]}>
              <meshStandardMaterial color="#7ff3ff" emissive="#35e0ff" emissiveIntensity={2.2} />
            </RoundedBox>
          ))}
          <mesh position={[0, -0.24, 0]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.1, 0.022, 8, 18, Math.PI]} />
            <meshStandardMaterial color="#7ff3ff" emissive="#35e0ff" emissiveIntensity={1.8} />
          </mesh>
        </group>
        {/* Oreilles */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.78, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
              <meshStandardMaterial color={s < 0 ? PURPLE : ORANGE} roughness={0.35} />
            </mesh>
          </group>
        ))}
        {/* Antenne */}
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 12]} />
          <meshStandardMaterial color="#cfcaf5" />
        </mesh>
        <mesh ref={tip} position={[0, 0.72, 0]}>
          <octahedronGeometry args={[0.13]} />
          <meshStandardMaterial color={PINK} emissive={PINK} emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* Cou */}
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.16, 20]} />
        <meshStandardMaterial color="#cfcaf5" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* Corps */}
      <RoundedBox args={[1.05, 1.0, 0.8]} radius={0.3} smoothness={6} position={[0, -0.2, 0]}>
        <meshPhysicalMaterial {...body} />
      </RoundedBox>
      {/* Écran poitrine, barres aux couleurs du dégradé */}
      <RoundedBox args={[0.7, 0.4, 0.06]} radius={0.1} smoothness={4} position={[0, -0.1, 0.4]}>
        <meshStandardMaterial color="#14122b" roughness={0.2} />
      </RoundedBox>
      {[PURPLE, BLUE, ORANGE].map((c, i) => (
        <RoundedBox key={c} args={[0.1 + i * 0.12, 0.06, 0.04]} radius={0.025} smoothness={3} position={[-0.2 + (0.1 + i * 0.12) / 2, -0.02 - i * 0.09, 0.44]}>
          <meshStandardMaterial color={c} emissive={c} emissiveIntensity={1.4} />
        </RoundedBox>
      ))}
      <mesh position={[0, -0.5, 0.41]}>
        <boxGeometry args={[0.5, 0.05, 0.02]} />
        <meshStandardMaterial color={PINK} emissive={PINK} emissiveIntensity={1.2} />
      </mesh>

      {/* Bras gauche */}
      <group ref={armL} position={[-0.68, 0.15, 0]}>
        <mesh position={[0, -0.32, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 14]} />
          <meshPhysicalMaterial {...body} />
        </mesh>
        <RoundedBox args={[0.22, 0.22, 0.22]} radius={0.08} smoothness={4} position={[0, -0.68, 0]}>
          <meshStandardMaterial color={PURPLE} roughness={0.4} />
        </RoundedBox>
      </group>
      {/* Bras droit qui salue */}
      <group ref={armR} position={[0.68, 0.15, 0]}>
        <mesh position={[0, -0.32, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 14]} />
          <meshPhysicalMaterial {...body} />
        </mesh>
        <RoundedBox args={[0.22, 0.22, 0.22]} radius={0.08} smoothness={4} position={[0, -0.68, 0]}>
          <meshStandardMaterial color={ORANGE} roughness={0.4} />
        </RoundedBox>
      </group>

      {/* Propulseur */}
      <mesh position={[0, -0.82, 0]}>
        <cylinderGeometry args={[0.32, 0.2, 0.2, 24]} />
        <meshStandardMaterial color="#cfcaf5" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh ref={flame} position={[0, -1.1, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.17, 0.5, 20]} />
        <meshStandardMaterial color={ORANGE} emissive="#ff6a1a" emissiveIntensity={2.5} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, -1.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.03, 8, 40]} />
        <meshStandardMaterial color={PURPLE} emissive={PURPLE} emissiveIntensity={1.2} transparent opacity={0.5} />
      </mesh>
    </group>
  )
}
