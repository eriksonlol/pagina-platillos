import { useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import type { Escena as TEscena, P3 } from '../data/salas'
import { mundo } from './Escena'

// Vitrinas de los objetos de época, construidas en 3D dentro de la sala:
// pedestal, cristal con aristas doradas, el objeto recortado dentro (siempre de
// frente a la cámara) y una luz cálida desde arriba. Su tamaño se calcula con la
// distancia, para que en la vista general midan lo mismo en todas las salas.

export const VITRINA_EVENTO = 'vitrina'

function sombra() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 64)
  r.addColorStop(0, 'rgba(0,0,0,0.75)')
  r.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

function Vitrina({ esc, en, src, i, claro }: { esc: TEscena; en: P3; src: string; i: number; claro: boolean }) {
  const tex = useLoader(THREE.TextureLoader, src)
  const sombraTex = useMemo(sombra, [])
  const obj = useRef<THREE.Mesh>(null)
  const { pos, u, ancho, alto } = useMemo(() => {
    const f = mundo(esc, en)
    const d = f.length()
    const u = d * 0.17
    // un poco hacia la cámara para que la base quede sobre el piso y no dentro del muro
    const pos = f.clone().add(new THREE.Vector3(-f.x, 0, -f.z).normalize().multiplyScalar(u * 0.3))
    const img = tex.image as HTMLImageElement
    const asp = img.width / img.height
    const max = u * 0.38
    const [ancho, alto] = asp > 1 ? [max, max / asp] : [max * asp, max]
    return { pos, u, ancho, alto }
  }, [esc, en, tex])

  const ped = u * 0.55
  const vidrio = u * 0.44
  const lado = u * 0.42
  const caja = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(lado, vidrio, lado)), [lado, vidrio])

  // el objeto mira siempre hacia la cámara (sólo gira en vertical) y flota apenas
  useFrame(({ camera, clock }) => {
    if (!obj.current) return
    const o = obj.current
    const w = o.getWorldPosition(new THREE.Vector3())
    o.rotation.y = Math.atan2(camera.position.x - w.x, camera.position.z - w.z)
    o.position.y = ped + u * 0.03 + alto / 2 + Math.sin(clock.elapsedTime * 0.8 + i * 2) * u * 0.006
  })

  const abrir = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    window.dispatchEvent(new CustomEvent(VITRINA_EVENTO, { detail: i }))
  }
  const cursor = (c: string) => () => (document.body.style.cursor = c)

  return (
    <group position={pos} onClick={abrir} onPointerOver={cursor('pointer')} onPointerOut={cursor('')}>
      {/* sombra en el piso */}
      <mesh rotation-x={-Math.PI / 2} position-y={u * 0.005} renderOrder={1}>
        <planeGeometry args={[lado * 2.2, lado * 2.2]} />
        <meshBasicMaterial map={sombraTex} transparent depthWrite={false} />
      </mesh>
      {/* pedestal */}
      <mesh position-y={ped / 2}>
        <boxGeometry args={[lado * 0.92, ped, lado * 0.92]} />
        <meshStandardMaterial color={claro ? '#e4ddd2' : '#5a4030'} emissive={claro ? '#3a362f' : '#2a1c12'} roughness={0.7} metalness={0.05} />
      </mesh>
      <mesh position-y={ped + u * 0.012}>
        <boxGeometry args={[lado * 1.06, u * 0.024, lado * 1.06]} />
        <meshStandardMaterial color="#6b4a2c" roughness={0.55} metalness={0.3} />
      </mesh>
      {/* objeto */}
      <mesh ref={obj} renderOrder={2}>
        <planeGeometry args={[ancho, alto]} />
        <meshBasicMaterial map={tex} transparent alphaTest={0.08} toneMapped={false} />
      </mesh>
      {/* cristal */}
      <mesh position-y={ped + u * 0.024 + vidrio / 2} renderOrder={3}>
        <boxGeometry args={[lado, vidrio, lado]} />
        <meshPhysicalMaterial color="#fff6ea" transparent opacity={0.1} roughness={0.05} metalness={0} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments geometry={caja} position-y={ped + u * 0.024 + vidrio / 2} renderOrder={4}>
        <lineBasicMaterial color="#e8c48e" transparent opacity={0.7} />
      </lineSegments>
      <pointLight position={[0, ped + vidrio * 1.6, u * 0.2]} intensity={u * u * 6} distance={u * 3} color="#ffd9a8" />
    </group>
  )
}

export function Vitrinas({ esc, vitrinas, numero }: { esc: TEscena; vitrinas: P3[]; numero: number }) {
  const nn = String(numero).padStart(2, '0')
  return (
    <>
      <hemisphereLight args={['#ffe8cc', '#3a2818', 2.2]} />
      <directionalLight position={[2, 4, 3]} intensity={1.4} color="#fff0dc" />
      {vitrinas.map((en, i) => (
        <Vitrina key={i} esc={esc} en={en} i={i} claro={[5, 7, 12].includes(numero)} src={`salas/${nn}/objeto-${i + 1}-recorte.webp`} />
      ))}
    </>
  )
}
