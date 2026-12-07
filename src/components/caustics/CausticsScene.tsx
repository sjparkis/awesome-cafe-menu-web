import * as THREE from 'three'
import { useRef, useState, useEffect, Component } from 'react'
import type { ReactNode, ErrorInfo } from 'react'
import { easing } from 'maath'
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import {
  useGLTF,
  Center,
  Caustics,
  Environment,
  Lightformer,
  RandomizedLight,
  PerformanceMonitor,
  AccumulativeShadows,
  MeshTransmissionMaterial,
} from '@react-three/drei'
import type { GLTF } from 'three-stdlib'

type GLTFResult = GLTF & {
  nodes: {
    cake: THREE.Mesh
    straw_1: THREE.Mesh
    straw_2: THREE.Mesh
    straw001_1: THREE.Mesh
    straw001_2: THREE.Mesh
    flowers: THREE.Mesh
    fork: THREE.Mesh
    glass: THREE.Mesh
    glass_back: THREE.Mesh
    glass_inner: THREE.Mesh
  }
  materials: {
    FruitCakeSlice_u1_v1: THREE.MeshStandardMaterial
    straw_2: THREE.MeshStandardMaterial
    straw_1: THREE.MeshStandardMaterial
    'draifrawer_u1_v1.001': THREE.MeshStandardMaterial
    ForkAndKnivesSet001_1K: THREE.MeshStandardMaterial
  }
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

const innerMaterial = new THREE.MeshStandardMaterial({
  transparent: true,
  opacity: 1,
  color: 'black',
  roughness: 0,
  side: THREE.FrontSide,
  blending: THREE.AdditiveBlending,
  polygonOffset: true,
  polygonOffsetFactor: 1,
  envMapIntensity: 2,
})

const causticsLegacyProps = {
  backfaces: true,
  focus: [0, -1.2, 0] as [number, number, number],
  frustum: 1.75,
  backfaceIor: 1.26,
}

function Scene({ visible, ...props }: ThreeElements['group'] & { visible: boolean }) {
  const groupRef = useRef<THREE.Group>(null!)
  const { nodes, materials } = useGLTF('/glass-transformed.glb') as unknown as GLTFResult
  const [environment, setEnvironment] = useState<THREE.Texture | null>(null)

  useFrame(({ scene }, delta) => {
    if (scene.environment !== environment) setEnvironment(scene.environment)
    if (groupRef.current) {
      const target = visible ? 1 : 0
      groupRef.current.scale.setScalar(
        THREE.MathUtils.damp(groupRef.current.scale.x, target, 3, delta)
      )
    }
  })

  return (
    <group ref={groupRef} scale={0} {...props} dispose={null}>
      <mesh castShadow rotation={[0, -0.5, 0]} geometry={nodes.cake.geometry} material={materials.FruitCakeSlice_u1_v1} />
      <mesh castShadow geometry={nodes.straw_1.geometry} material={materials.straw_2} />
      <mesh castShadow geometry={nodes.straw_2.geometry} material={materials.straw_1} />
      <mesh castShadow position={[0, -0.005, 0]} geometry={nodes.straw001_1.geometry} material={materials.straw_2} />
      <mesh castShadow position={[0, -0.005, 0]} geometry={nodes.straw001_2.geometry} material={materials.straw_1} />
      <Center rotation={[0, -0.4, 0]} position={[-1, -0.01, -2]} top>
        <mesh scale={1.2} castShadow geometry={nodes.flowers.geometry} material={materials['draifrawer_u1_v1.001']} />
      </Center>
      <mesh castShadow geometry={nodes.fork.geometry} material={materials.ForkAndKnivesSet001_1K} material-color="#999" />
      <Caustics
        causticsOnly={false}
        backside={false}
        color={[1, 0.8, 0.8]}
        lightSource={[-1.2, 3, -2]}
        intensity={0.003}
        worldRadius={0.26 / 10}
        ior={0.9}
        {...causticsLegacyProps}
      >
        <mesh castShadow receiveShadow geometry={nodes.glass.geometry}>
          <MeshTransmissionMaterial
            backside
            backsideThickness={0.1}
            thickness={0.05}
            chromaticAberration={0.05}
            anisotropicBlur={1}
            clearcoat={1}
            clearcoatRoughness={1}
            envMap={environment}
            envMapIntensity={2}
          />
        </mesh>
      </Caustics>
      <mesh scale={[0.95, 1, 0.95]} geometry={nodes.glass_back.geometry} material={innerMaterial} material-envMap={environment} />
      <mesh geometry={nodes.glass_inner.geometry} material={innerMaterial} material-envMap={environment} />
    </group>
  )
}

function Env({ perfSucks }: { perfSucks: boolean }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state, delta) => {
    if (!perfSucks) {
      easing.damp3(
        ref.current.rotation as unknown as THREE.Vector3,
        [Math.PI / 2, 0, state.clock.elapsedTime / 5 + state.pointer.x],
        0.2,
        delta,
      )
      easing.damp3(
        state.camera.position,
        [Math.sin(state.pointer.x / 4) * 9, 1.25 + state.pointer.y, Math.cos(state.pointer.x / 4) * 9],
        0.5,
        delta,
      )
      state.camera.lookAt(0, 0, 0)
    }
  })
  return (
    <Environment frames={perfSucks ? 1 : Infinity} preset="city" resolution={256} background backgroundBlurriness={0.8}>
      <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={[10, 10, 1]} />
      <group rotation={[Math.PI / 2, 1, 0]}>
        {[2, -2, 2, -4, 2, -5, 2, -9].map((x, i) => (
          <Lightformer key={i} intensity={1} rotation={[Math.PI / 4, 0, 0]} position={[x, 4, i * 4]} scale={[4, 1, 1]} />
        ))}
        <Lightformer intensity={0.5} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={[50, 2, 1]} />
        <Lightformer intensity={0.5} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={[50, 2, 1]} />
        <Lightformer intensity={0.5} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[50, 2, 1]} />
      </group>
      <group ref={ref}>
        <Lightformer intensity={5} form="ring" color="red" rotation-y={Math.PI / 2} position={[-5, 2, -1]} scale={[10, 10, 1]} />
      </group>
    </Environment>
  )
}

const LS: React.CSSProperties = {
  position: 'absolute',
  fontFamily: '"Inter var", "Inter", sans-serif',
  fontFeatureSettings: '"cv02","cv03","cv04","cv11"',
  fontWeight: 800,
  fontSize: 'clamp(60px, 14vw, 240px)',
  lineHeight: 1,
  color: '#666',
  userSelect: 'none',
  pointerEvents: 'none',
  zIndex: 10,
}

function CausticsLetters() {
  return (
    <>
      <span style={{ ...LS, top: '-0.12em', left: '-0.05em' }}>T</span>
      <span style={{ ...LS, top: '-0.12em', left: '20vw' }}>H</span>
      <span style={{ ...LS, top: '-0.12em', left: '52vw' }}>A</span>
      <span style={{ ...LS, top: '36%', left: '-0.05em' }}>N</span>
      <span style={{ ...LS, bottom: '-0.12em', right: '22vw' }}>K</span>
      <span style={{ ...LS, bottom: '-0.12em', right: '-0.05em' }}>S</span>
    </>
  )
}

function CausticsFallback() {
  return (
    <div className="relative w-full overflow-hidden bg-espresso/5" style={{ height: '100vh' }}>
      <CausticsLetters />
      <div className="absolute bottom-10 left-10 pointer-events-none select-none" style={{ zIndex: 20, color: '#2C2C2C' }}>
        <p className="text-sm leading-relaxed opacity-60 italic">
          Coffee, which makes the politician wise,<br />
          And see through all things with his half-shut eyes.
        </p>
        <p className="text-xs opacity-40 mt-2 tracking-widest not-italic">
          — ALEXANDER POPE, THE RAPE OF THE LOCK
        </p>
      </div>
    </div>
  )
}

class CausticsErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true }
  }

  componentDidCatch(_: Error, __: ErrorInfo) {}

  render() {
    if (this.state.hasError) return <CausticsFallback />
    return this.props.children
  }
}

export function CausticsScene() {
  const [perfSucks, degrade] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [webglSupported] = useState(() => isWebGLAvailable())
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (!webglSupported) return <CausticsFallback />

  return (
    <CausticsErrorBoundary>
      <div ref={containerRef} className="relative w-full overflow-hidden" style={{ height: '100vh' }}>
        <CausticsLetters />

        <Canvas
          shadows
          dpr={[1, perfSucks ? 1.5 : 2]}
          camera={{ position: [20, 0.9, 20], fov: 26 }}
          eventSource={mounted ? containerRef.current ?? undefined : undefined}
          eventPrefix="client"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }}
          onCreated={({ gl }) => {
            gl.debug.checkShaderErrors = false
          }}
        >
          <PerformanceMonitor onDecline={() => degrade(true)} />
          <group position={[0, -0.5, 0]} rotation={[0, -0.75, 0]}>
            <Scene visible={visible} />
            <AccumulativeShadows
              frames={100}
              alphaTest={0.75}
              opacity={0.8}
              color="red"
              scale={20}
              position={[0, -0.005, 0]}
            >
              <RandomizedLight
                amount={8}
                radius={6}
                ambient={0.5}
                intensity={Math.PI}
                position={[-1.5, 2.5, -2.5]}
                bias={0.001}
              />
            </AccumulativeShadows>
          </group>
          <Env perfSucks={perfSucks} />
        </Canvas>

        <div className="absolute bottom-10 left-10 pointer-events-none select-none" style={{ zIndex: 20, color: '#2C2C2C' }}>
          <p className="text-sm leading-relaxed opacity-60 italic">
            Coffee, which makes the politician wise,<br />
            And see through all things with his half-shut eyes.
          </p>
          <p className="text-xs opacity-40 mt-2 tracking-widest not-italic">
            — ALEXANDER POPE, THE RAPE OF THE LOCK
          </p>
        </div>
      </div>
    </CausticsErrorBoundary>
  )
}
