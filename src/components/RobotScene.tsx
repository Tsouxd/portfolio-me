import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

type Tag = { name: string; color: string; rx: number; rz: number; y: number; speed: number; phase: number }

const TAGS: Tag[] = [
  { name: 'Flask', color: '#6ea2ff', rx: 1.9, rz: 1.2, y: 1.95, speed: 0.22, phase: 3.9 },
  { name: 'Git', color: '#f09bf0', rx: 1.5, rz: 1.1, y: 1.75, speed: 0.28, phase: 5.2 },
  { name: 'PostgreSQL', color: '#6fe8a0', rx: 2.0, rz: 1.2, y: 1.45, speed: 0.2, phase: 0.4 },
  { name: 'Symfony', color: '#6fe8a0', rx: 1.8, rz: 1.1, y: 0.95, speed: 0.25, phase: 2.6 },
  { name: 'Python', color: '#9a8cff', rx: 1.7, rz: 1.2, y: 0.55, speed: 0.23, phase: 3.2 },
  { name: 'React', color: '#e2a0ff', rx: 1.6, rz: 1.2, y: 1.85, speed: 0.24, phase: 1.5 },
  { name: 'Vue.js', color: '#7be0b0', rx: 1.7, rz: 1.1, y: 1.2, speed: 0.21, phase: 1.1 },
]

const CUBES = [
  { c: 0x9dc9ff, p: [0.1, 2.6, -0.3], s: 0.11 },
  { c: 0x9af0b8, p: [1.3, 2.35, 0.2], s: 0.12 },
  { c: 0xc9b2ff, p: [-1.5, 2.3, -0.2], s: 0.13 },
  { c: 0xe2c8ff, p: [1.9, 0.9, 0.6], s: 0.08 },
  { c: 0x9dc9ff, p: [-1.5, 0.35, 0.9], s: 0.07 },
] as const

const PURPLE = 0x7c4dff
const PURPLE_DARK = 0x5a35cc
const WHITE = 0xf1eefc
const YELLOW = 0xf3d98a
const DARK = 0x2a2540

function mat(color: number, rough = 0.55) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.05 })
}

function rbox(w: number, h: number, d: number, color: number, r = 0.05) {
  return new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat(color))
}

function buildRobot() {
  const robot = new THREE.Group()

  // jambes
  for (const x of [-0.16, 0.16]) {
    const leg = rbox(0.2, 0.3, 0.22, PURPLE, 0.06)
    leg.position.set(x, 0.18, 0.02)
    robot.add(leg)
    const foot = rbox(0.24, 0.1, 0.32, PURPLE_DARK, 0.04)
    foot.position.set(x, 0.05, 0.07)
    robot.add(foot)
  }

  // corps
  const body = rbox(0.5, 0.36, 0.38, PURPLE, 0.08)
  body.position.y = 0.5
  robot.add(body)

  // tête : moitié haute blanche, moitié basse violette
  const head = new THREE.Group()
  head.position.y = 1.02
  const headLow = rbox(0.86, 0.36, 0.74, PURPLE, 0.1)
  headLow.position.y = -0.2
  const headTop = rbox(0.86, 0.42, 0.74, WHITE, 0.1)
  headTop.position.y = 0.18
  head.add(headLow, headTop)

  const face = rbox(0.5, 0.5, 0.06, YELLOW, 0.05)
  face.position.set(0, -0.02, 0.37)
  head.add(face)
  for (const x of [-0.11, 0.11]) {
    const eye = rbox(0.06, 0.11, 0.02, DARK, 0.02)
    eye.position.set(x, 0.05, 0.4)
    head.add(eye)
  }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.017, 8, 20, Math.PI), mat(DARK))
  smile.rotation.z = Math.PI
  smile.position.set(0, -0.08, 0.4)
  head.add(smile)

  // antenne
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 10), mat(DARK))
  stem.position.y = 0.5
  const ball = rbox(0.17, 0.17, 0.17, PURPLE, 0.05)
  ball.position.y = 0.66
  head.add(stem, ball)
  robot.add(head)

  // bras : pivot à l'épaule, le bras pend le long de -Y
  const makeArm = (side: 1 | -1) => {
    const pivot = new THREE.Group()
    pivot.position.set(0.37 * side, 0.62, 0)
    const sleeve = rbox(0.22, 0.2, 0.22, WHITE, 0.06)
    sleeve.position.y = -0.1
    const hand = rbox(0.18, 0.16, 0.18, PURPLE, 0.06)
    hand.position.y = -0.27
    pivot.add(sleeve, hand)
    robot.add(pivot)
    return pivot
  }
  const armL = makeArm(-1)
  const armR = makeArm(1)

  // stylo à droite
  const pen = rbox(0.06, 0.62, 0.06, PURPLE, 0.02)
  pen.position.set(0.78, 0.4, 0.12)
  const penCap = rbox(0.08, 0.08, 0.08, WHITE, 0.02)
  penCap.position.set(0.78, 0.74, 0.12)
  robot.add(pen, penCap)

  return { robot, head, armL, armR }
}

function buildPlatform() {
  const g = new THREE.Group()
  const base = rbox(2.9, 0.26, 2.0, 0xe9cb7c, 0.09)
  base.position.y = -0.13
  const top = rbox(2.55, 0.06, 1.65, 0x34323f, 0.03)
  top.position.y = 0.01
  g.add(base, top)
  for (const [x, z, r] of [[-0.9, 0.6, 0.07], [0.95, 0.55, 0.05], [-0.7, -0.5, 0.05], [0.5, -0.55, 0.08]] as const) {
    const dot = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.02, 16), mat(0x24222d))
    dot.position.set(x, 0.045, z)
    g.add(dot)
  }
  return g
}

function shadowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')!
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62)
  grad.addColorStop(0, 'rgba(0,0,0,0.5)')
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

export function RobotScene() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([])
  const jumpRef = useRef<() => void>(() => {})

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
    camera.position.set(0, 2.3, 7.4)
    camera.lookAt(0, 0.95, 0)

    scene.add(new THREE.HemisphereLight(0xdcd2ff, 0x2a2050, 1.5))
    const sun = new THREE.DirectionalLight(0xffffff, 2.6)
    sun.position.set(3, 5, 4)
    scene.add(sun)
    const rim = new THREE.PointLight(0x8a63ff, 60, 0, 2)
    rim.position.set(-3, 2.2, -2)
    scene.add(rim)

    const stage = new THREE.Group()
    scene.add(stage)
    stage.add(buildPlatform())

    const { robot, head, armL, armR } = buildRobot()
    robot.position.y = 0.04
    stage.add(robot)

    const blob = new THREE.Mesh(
      new THREE.PlaneGeometry(1.4, 1.4),
      new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
    )
    blob.rotation.x = -Math.PI / 2
    blob.position.y = 0.05
    stage.add(blob)

    const cubes = CUBES.map((d, i) => {
      const m = new THREE.Mesh(new RoundedBoxGeometry(d.s * 2, d.s * 2, d.s * 2, 3, d.s * 0.3), mat(d.c, 0.35))
      m.position.set(d.p[0], d.p[1], d.p[2])
      stage.add(m)
      return { m, base: d.p[1], i }
    })

    const anchors = TAGS.map(() => {
      const a = new THREE.Object3D()
      stage.add(a)
      return a
    })

    // saut
    let jumpT = -1
    jumpRef.current = () => {
      if (jumpT < 0) jumpT = 0
    }

    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const hit = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      ray.setFromCamera(ndc, camera)
      return ray.intersectObject(robot, true).length > 0
    }
    const onDown = (e: PointerEvent) => {
      if (hit(e)) jumpRef.current()
    }
    const onMoveCanvas = (e: PointerEvent) => {
      canvas.style.cursor = hit(e) ? 'pointer' : 'default'
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMoveCanvas)

    const pointer = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let w = 1
    let h = 1
    const resize = () => {
      const r = wrap.getBoundingClientRect()
      w = Math.max(1, r.width)
      h = Math.max(1, r.height)
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.fov = w / h < 1 ? 40 : 32
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    resize()

    let visible = true
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
    })
    io.observe(wrap)

    const clock = new THREE.Clock()
    const v = new THREE.Vector3()
    let raf = 0
    let orbitT = 0
    let smoothX = 0
    let smoothY = 0

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible || document.hidden) {
        clock.getDelta()
        return
      }
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime
      if (!reduced) orbitT += dt

      // parallaxe + rotation lente de la scène
      smoothX += (pointer.x - smoothX) * 0.06
      smoothY += (pointer.y - smoothY) * 0.06
      stage.rotation.y = (reduced ? 0 : Math.sin(orbitT * 0.45) * 0.3) + smoothX * 0.35
      stage.rotation.x = smoothY * 0.06

      // robot au repos
      const idleBob = reduced ? 0 : Math.sin(t * 2.2) * 0.018
      let jy = 0
      let squash = 1
      let spin = 0
      let raise = 0
      if (jumpT >= 0) {
        jumpT += dt / 0.95
        const u = Math.min(jumpT, 1)
        jy = 4 * 0.95 * u * (1 - u)
        if (u < 0.12) squash = 1 - 0.14 * Math.sin((u / 0.12) * Math.PI * 0.5)
        else if (u > 0.9) squash = 1 - 0.12 * Math.sin(((u - 0.9) / 0.1) * Math.PI)
        else squash = 1.06
        spin = Math.PI * 2 * (u * u * (3 - 2 * u))
        raise = Math.sin(u * Math.PI)
        if (jumpT >= 1) jumpT = -1
      }
      robot.position.y = 0.04 + idleBob + jy
      robot.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash))
      robot.rotation.y = spin
      const s = 1 - Math.min(jy / 1.6, 0.5)
      blob.scale.setScalar(s)
      ;(blob.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.65 * s

      head.rotation.y = smoothX * 0.35
      head.rotation.x = smoothY * 0.18
      head.rotation.z = reduced ? 0 : Math.sin(t * 1.3) * 0.035
      const wave = reduced ? 0 : Math.sin(t * 4) * 0.3
      armL.rotation.z = -(1.15 + wave) - raise * 1.3
      armR.rotation.z = 0.3 + (reduced ? 0 : Math.sin(t * 1.6) * 0.06) + raise * 1.6

      for (const c of cubes) {
        c.m.rotation.x = reduced ? 0.4 : t * 0.6 + c.i
        c.m.rotation.y = reduced ? 0.6 : t * 0.8 + c.i * 2
        c.m.position.y = c.base + (reduced ? 0 : Math.sin(t * 1.1 + c.i * 1.7) * 0.08)
      }

      // étiquettes en orbite, projetées en 2D
      TAGS.forEach((tag, i) => {
        const a = tag.phase + orbitT * tag.speed * 2
        anchors[i].position.set(Math.cos(a) * tag.rx, tag.y + (reduced ? 0 : Math.sin(t * 1.4 + tag.phase) * 0.06), Math.sin(a) * tag.rz)
        anchors[i].getWorldPosition(v)
        const depth = v.z
        v.project(camera)
        const el = tagRefs.current[i]
        if (!el) return
        const front = depth > 0.1
        const k = 0.8 + 0.3 * THREE.MathUtils.clamp((depth + 1.3) / 2.6, 0, 1)
        el.style.transform = `translate3d(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px, 0) translate(-50%, -50%) scale(${k.toFixed(3)})`
        el.style.opacity = front ? '1' : '0.7'
        el.style.zIndex = front ? '3' : '1'
      })

      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMoveCanvas)
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose()
          const m = o.material as THREE.Material | THREE.Material[]
          for (const mm of Array.isArray(m) ? m : [m]) {
            ;(mm as THREE.MeshBasicMaterial).map?.dispose()
            mm.dispose()
          }
        }
      })
      renderer.dispose()
    }
  }, [])

  return (
    <div className="robot" ref={wrapRef} role="img" aria-label="Petit robot en 3D entouré des technologies que j’utilise : Flask, Git, PostgreSQL, Symfony, Python, React, Vue.js">
      <canvas ref={canvasRef} />
      {TAGS.map((t, i) => (
        <span
          key={t.name}
          ref={(el) => {
            tagRefs.current[i] = el
          }}
          className="tech-tag"
          style={{ ['--c' as string]: t.color }}
          aria-hidden
        >
          <i />
          {t.name}
        </span>
      ))}
      <button type="button" className="robot-hint" onClick={() => jumpRef.current()}>
        Cliquez sur le personnage pour le faire sauter
      </button>
    </div>
  )
}