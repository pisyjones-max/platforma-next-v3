'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Line } from '@react-three/drei'
import * as THREE from 'three'
import './window-trim.css'

// 1 единица сцены = 100 мм
const W = 9      // внутренняя ширина окна 900
const H = 12     // внутренняя высота окна 1200
const T = 0.5    // толщина стены (условно)
const FL = 0.89  // наличник 89 мм
const CH = 0.5   // высота канала под сайдинг
const TH = 0.06  // толщина металла/винила
const EX = 0.7   // запас 70 мм
const LP = 0.2   // лепесток 20 мм
const LEN = 1.0  // длина лепестка вниз (условно)

const STEPS = [
  { t: 'Окно в проёме', d: 'Окно стоит в стене, стена утеплена и закрыта мембраной. Теперь оформляем проём планкой.' },
  { t: 'Замер', d: 'Меряем внутренний размер окна: ширину и высоту. От них считаем раскрой всех деталей.' },
  { t: 'Верхняя планка', d: 'Внутренняя часть равна ширине окна. Канал под сайдинг шире на 70 мм с каждой стороны, его концы срезаются под угол.' },
  { t: 'Лепестки', d: 'К внутренней части добавляем лепестки по 20 мм с каждой стороны и загибаем их вниз: они заходят под боковые планки.' },
  { t: 'Боковые планки', d: 'Внутренняя часть равна высоте окна (1200 мм), канал под сайдинг длиннее на 70 мм сверху (1270 мм). Левая идёт налево, правая направо, лепестки остаются под ними.' },
]
const LAST = STEPS.length - 1

const STEEL = '#9DB0B9'
const ACCENT = '#E8531D'

function Wall() {
  const geo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-11, -9); s.lineTo(11, -9); s.lineTo(11, 9); s.lineTo(-11, 9); s.closePath()
    const h = new THREE.Path()
    h.moveTo(-W / 2, -H / 2); h.lineTo(-W / 2, H / 2); h.lineTo(W / 2, H / 2); h.lineTo(W / 2, -H / 2); h.closePath()
    s.holes.push(h)
    const g = new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: false })
    g.translate(0, 0, -T)
    return g
  }, [])
  return <mesh geometry={geo}><meshStandardMaterial color="#8D8A82" /></mesh>
}

function Window() {
  const geo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-W / 2, -H / 2); s.lineTo(W / 2, -H / 2); s.lineTo(W / 2, H / 2); s.lineTo(-W / 2, H / 2); s.closePath()
    const h = new THREE.Path()
    const i = 0.5
    h.moveTo(-W / 2 + i, -H / 2 + i); h.lineTo(-W / 2 + i, H / 2 - i); h.lineTo(W / 2 - i, H / 2 - i); h.lineTo(W / 2 - i, -H / 2 + i); h.closePath()
    s.holes.push(h)
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false })
    g.translate(0, 0, -0.4)
    return g
  }, [])
  return (
    <group>
      <mesh geometry={geo}><meshStandardMaterial color="#FAFBFA" /></mesh>
      <mesh position={[0, 0, -0.25]}>
        <planeGeometry args={[W - 0.9, H - 0.9]} />
        <meshStandardMaterial color="#CFE3EA" transparent opacity={0.45} />
      </mesh>
    </group>
  )
}

// Плавный «влёт» детали из-за кадра
function Slide({ on, from, children }: { on: boolean; from: [number, number, number]; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const to: [number, number, number] = on ? [0, 0, 0] : from
    g.position.x = THREE.MathUtils.damp(g.position.x, to[0], 4, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, to[1], 4, dt)
    g.position.z = THREE.MathUtils.damp(g.position.z, to[2], 4, dt)
    const far = Math.abs(g.position.x - from[0]) + Math.abs(g.position.y - from[1]) + Math.abs(g.position.z - from[2])
    g.visible = on || far > 0.05
  })
  return <group ref={ref} position={from}>{children}</group>
}

function Tag({ pos, children }: { pos: [number, number, number]; children: React.ReactNode }) {
  return <Html position={pos} center zIndexRange={[10, 0]}><div className="wt-tag">{children}</div></Html>
}

function TopPlank({ step }: { step: number }) {
  const kanal = useMemo(() => {
    const a = W / 2 + EX
    const s = new THREE.Shape()
    s.moveTo(-a, 0); s.lineTo(a, 0); s.lineTo(a - CH, CH); s.lineTo(-a + CH, CH); s.closePath()
    const g = new THREE.ExtrudeGeometry(s, { depth: TH, bevelEnabled: false })
    g.rotateX(Math.PI / 2)
    g.translate(0, TH, 0)
    return g
  }, [])
  const tab0 = useRef<THREE.Group>(null)
  const tab1 = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    const target = step >= 3 ? 0 : -Math.PI / 2
    for (const r of [tab0, tab1]) {
      if (r.current) r.current.rotation.x = THREE.MathUtils.damp(r.current.rotation.x, target, 5, dt)
    }
  })
  const y0 = H / 2
  return (
    <Slide on={step >= 2} from={[0, 6, 2]}>
      {/* внутренняя часть (по ширине окна) */}
      <mesh position={[0, y0 + FL / 2, TH / 2]}>
        <boxGeometry args={[W, FL, TH]} />
        <meshStandardMaterial color={STEEL} />
      </mesh>
      {/* канал под сайдинг: ширина окна + 70 мм с каждой стороны, концы под углом */}
      <mesh geometry={kanal} position={[0, y0 + FL, 0]}>
        <meshStandardMaterial color={STEEL} />
      </mesh>
      {/* лепестки */}
      {[-1, 1].map((sd, i) => (
        <group key={sd} ref={i === 0 ? tab0 : tab1} position={[sd * (W / 2 + LP / 2), y0, -TH / 2]} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh position={[0, -LEN / 2, 0]}>
            <boxGeometry args={[LP, LEN, TH]} />
            <meshStandardMaterial color={ACCENT} />
          </mesh>
        </group>
      ))}
      {step === 2 && <Tag pos={[0, y0 + FL + 1, 0.5]}>канал: 900 + 2×70 = 1040 мм, срез под углом</Tag>}
      {step === 3 && <Tag pos={[W / 2 + 1.6, y0 + 0.6, 0.5]}>лепесток 20 мм</Tag>}
    </Slide>
  )
}

function SidePlank({ side, on, show }: { side: -1 | 1; on: boolean; show: boolean }) {
  return (
    <Slide on={on} from={[side * 8, 0, 2]}>
      {/* внутренняя часть: по высоте окна */}
      <mesh position={[side * (W / 2 + FL / 2), 0, TH * 1.5]}>
        <boxGeometry args={[FL, H, TH]} />
        <meshStandardMaterial color={STEEL} />
      </mesh>
      {/* канал под сайдинг: высота окна */}
      <mesh position={[side * (W / 2 + FL), 0, CH / 2 + TH]}>
        <boxGeometry args={[TH, H, CH]} />
        <meshStandardMaterial color={STEEL} />
      </mesh>
      {/* запас 70 мм сверху */}
      <mesh position={[side * (W / 2 + FL), H / 2 + EX / 2, CH / 2 + TH]}>
        <boxGeometry args={[TH, EX, CH]} />
        <meshStandardMaterial color={ACCENT} />
      </mesh>
      {show && side === 1 && <Tag pos={[W / 2 + FL + 2, 1, 0.8]}>канал: 1200 + 70 = 1270 мм</Tag>}
    </Slide>
  )
}

function Dimensions() {
  const wy = H / 2 + 1.4
  const hx = -W / 2 - 1.6
  return (
    <group position={[0, 0, 0.1]}>
      <Line points={[[-W / 2, wy, 0], [W / 2, wy, 0]]} color={ACCENT} lineWidth={2} />
      <Line points={[[hx, -H / 2, 0], [hx, H / 2, 0]]} color={ACCENT} lineWidth={2} />
      <Tag pos={[0, wy + 0.6, 0]}>внутренняя ширина 900 мм</Tag>
      <Tag pos={[hx - 1.6, 0, 0]}>высота 1200 мм</Tag>
    </group>
  )
}

function Scene({ step }: { step: number }) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[8, 10, 14]} intensity={1.6} />
      <Wall />
      <Window />
      {step === 1 && <Dimensions />}
      <TopPlank step={step} />
      <SidePlank side={-1} on={step >= 4} show={false} />
      <SidePlank side={1} on={step >= 4} show={step === 4} />
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3} maxPolarAngle={(2 * Math.PI) / 3} minAzimuthAngle={-Math.PI / 3} maxAzimuthAngle={Math.PI / 3} />
    </>
  )
}

export function WindowTrimAnimation() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      if (step < LAST) setStep(step + 1)
      else setPlaying(false)
    }, 3200)
    return () => clearTimeout(t)
  }, [playing, step])

  const play = () => { if (step >= LAST) setStep(0); setPlaying(p => !p) }

  return (
    <div className="wt">
      <div className="wt-stage">
        <div className="wt-canvas" role="img" aria-label="3D-схема монтажа околооконной планки: замер, верхняя планка, лепестки, боковые планки">
          <Canvas camera={{ position: [7, 3, 22], fov: 38 }} dpr={[1, 2]}>
            <Scene step={step} />
          </Canvas>
        </div>
      </div>
      <p className="wt-hint">Тяните схему мышью или пальцем, чтобы повернуть.</p>
      <div className="wt-cap" aria-live="polite">
        <h3>Шаг {step + 1} из {STEPS.length}: {STEPS[step].t}</h3>
        <p>{STEPS[step].d}</p>
      </div>
      <div className="wt-ctl">
        <button disabled={step === 0} onClick={() => { setPlaying(false); setStep(step - 1) }}>← Назад</button>
        <button className="main" onClick={play}>{playing ? 'Пауза' : step >= LAST ? 'Сначала' : '▶ Смотреть'}</button>
        <button disabled={step === LAST} onClick={() => { setPlaying(false); setStep(step + 1) }}>Далее →</button>
        <div className="wt-dots">
          {STEPS.map((s, i) => (
            <button key={i} className={i === step ? 'on' : undefined} aria-label={'Шаг ' + (i + 1) + ': ' + s.t}
              onClick={() => { setPlaying(false); setStep(i) }} />
          ))}
        </div>
      </div>
    </div>
  )
}
