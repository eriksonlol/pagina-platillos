import { useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import type { Escena as TEscena, P3 } from '../data/salas'
import { mundo } from './Escena'

// Vitrinas de los objetos de época, construidas en 3D dentro de la sala.
// El objeto se levanta en relieve con su mapa de profundidad (como el platillo
// principal) y gira apenas para mostrar su volumen. Pedestal y cristal toman el
// color de la propia sala, con un sombreado fijo por cara, para que la luz sea
// la misma del render y no la de una lámpara añadida.

export const VITRINA_EVENTO = 'vitrina'

function sombra() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 64)
  r.addColorStop(0, 'rgba(0,0,0,0.6)')
  r.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

/** Color medio del render alrededor de un punto (para teñir pedestal y cristal). */
function colorDeSala(img: HTMLImageElement, x: number, y: number, ancho: number) {
  const c = document.createElement('canvas')
  c.width = 24
  c.height = 24
  const g = c.getContext('2d')!
  const k = img.width / ancho
  g.drawImage(img, (x - 90) * k, (y - 160) * k, 180 * k, 200 * k, 0, 0, 24, 24)
  const d = g.getImageData(0, 0, 24, 24).data
  let r = 0, gg = 0, b = 0
  for (let i = 0; i < d.length; i += 4) (r += d[i]), (gg += d[i + 1]), (b += d[i + 2])
  const n = d.length / 4
  return new THREE.Color(r / n / 255, gg / n / 255, b / n / 255)
}

const vert = /* glsl */ `
uniform sampler2D prof;
uniform float relieve;
varying vec2 vUv;
varying float vN;
void main() {
  vUv = uv;
  float n = texture2D(prof, uv).r;
  vN = n;
  vec3 p = position + vec3(0.0, 0.0, n * relieve);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`
const frag = /* glsl */ `
uniform sampler2D mapa;
uniform vec3 tinte;
varying vec2 vUv;
varying float vN;
void main() {
  vec4 c = texture2D(mapa, vUv);
  if (c.a < 0.35) discard;
  // el objeto toma un poco del color y la penumbra de la sala; los bordes se oscurecen
  vec3 col = c.rgb * mix(vec3(1.0), tinte, 0.22) * (0.78 + 0.22 * smoothstep(0.0, 0.5, vN));
  gl_FragColor = vec4(col, 1.0);
}
`

function Vitrina({ esc, en, src, prof, i, fondo }: { esc: TEscena; en: P3; src: string; prof: string; i: number; fondo: HTMLImageElement }) {
  const [tex, ptex] = useLoader(THREE.TextureLoader, [src, prof])
  const sombraTex = useMemo(sombra, [])
  const obj = useRef<THREE.Mesh>(null)
  const { pos, u, ancho, alto, giro } = useMemo(() => {
    const f = mundo(esc, en)
    const d = f.length()
    const u = d * 0.17
    // un poco hacia la cámara para que la base quede sobre el piso y no dentro del muro
    const pos = f.clone().add(new THREE.Vector3(-f.x, 0, -f.z).normalize().multiplyScalar(u * 0.3))
    const img = tex.image as HTMLImageElement
    const asp = img.width / img.height
    const max = u * 0.38
    const [ancho, alto] = asp > 1 ? [max, max / asp] : [max * asp, max]
    return { pos, u, ancho, alto, giro: Math.atan2(-pos.x, -pos.z) }
  }, [esc, en, tex])

  // colores de la sala: el pedestal es una versión del tono del lugar, sombreado por cara
  const mats = useMemo(() => {
    const base = colorDeSala(fondo, en[0], en[1], esc.ancho)
    const l = base.getHSL({ h: 0, s: 0, l: 0 })
    const ped = base.clone().setHSL(l.h, Math.min(l.s * 1.15, 0.5), THREE.MathUtils.clamp(l.l * 0.9, 0.12, 0.75))
    const cara = (k: number) => new THREE.MeshBasicMaterial({ color: ped.clone().multiplyScalar(k) })
    // orden de caras de BoxGeometry: +x, -x, +y, -y, +z, -z
    const pedestal = [cara(0.72), cara(0.72), cara(1.15), cara(0.4), cara(0.95), cara(0.6)]
    const borde = ped.clone().lerp(new THREE.Color('#c9a06a'), 0.35)
    const tapa = [borde.clone().multiplyScalar(0.7), borde.clone().multiplyScalar(0.7), borde.clone().multiplyScalar(1.1), borde.clone().multiplyScalar(0.4), borde, borde.clone().multiplyScalar(0.6)].map(
      (c) => new THREE.MeshBasicMaterial({ color: c }),
    )
    const tinte = base.clone().multiplyScalar(1.6)
    const objeto = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: { mapa: { value: tex }, prof: { value: ptex }, relieve: { value: Math.min(ancho, alto) * 0.45 }, tinte: { value: tinte } },
    })
    const vidrio = new THREE.MeshBasicMaterial({ color: base.clone().lerp(new THREE.Color('#ffffff'), 0.6), transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide })
    const aristas = new THREE.LineBasicMaterial({ color: base.clone().lerp(new THREE.Color('#ffffff'), 0.55), transparent: true, opacity: 0.35 })
    return { pedestal, tapa, objeto, vidrio, aristas }
  }, [fondo, en, esc, tex, ptex, ancho, alto])

  const ped = u * 0.55
  const vidrio = u * 0.44
  const lado = u * 0.42
  const caja = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(lado, vidrio, lado)), [lado, vidrio])
  const geo = useMemo(() => new THREE.PlaneGeometry(ancho, alto, 96, 96), [ancho, alto])

  // gira despacio unos grados a cada lado, como sobre una base giratoria, para mostrar el volumen
  useFrame(({ clock }) => {
    if (!obj.current) return
    obj.current.rotation.y = giro + Math.sin(clock.elapsedTime * 0.35 + i * 2) * 0.2
  })

  const abrir = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    window.dispatchEvent(new CustomEvent(VITRINA_EVENTO, { detail: i }))
  }
  const cursor = (c: string) => () => (document.body.style.cursor = c)
  const yCaja = ped + u * 0.024 + vidrio / 2

  return (
    <group position={pos} onClick={abrir} onPointerOver={cursor('pointer')} onPointerOut={cursor('')}>
      {/* sombra en el piso */}
      <mesh rotation-x={-Math.PI / 2} position-y={u * 0.005} renderOrder={1}>
        <planeGeometry args={[lado * 2.2, lado * 2.2]} />
        <meshBasicMaterial map={sombraTex} transparent depthWrite={false} />
      </mesh>
      {/* pedestal y tapa, girados hacia la cámara */}
      <group rotation-y={giro}>
        <mesh position-y={ped / 2} material={mats.pedestal}>
          <boxGeometry args={[lado * 0.92, ped, lado * 0.92]} />
        </mesh>
        <mesh position-y={ped + u * 0.012} material={mats.tapa}>
          <boxGeometry args={[lado * 1.06, u * 0.024, lado * 1.06]} />
        </mesh>
        {/* cristal */}
        <mesh position-y={yCaja} renderOrder={3} material={mats.vidrio}>
          <boxGeometry args={[lado, vidrio, lado]} />
        </mesh>
        <lineSegments geometry={caja} position-y={yCaja} renderOrder={4} material={mats.aristas} />
      </group>
      {/* objeto en relieve */}
      <mesh ref={obj} geometry={geo} material={mats.objeto} position-y={ped + u * 0.026 + alto / 2} renderOrder={2} />
    </group>
  )
}

export function Vitrinas({ esc, vitrinas, numero }: { esc: TEscena; vitrinas: P3[]; numero: number }) {
  const nn = String(numero).padStart(2, '0')
  const fondo = useLoader(THREE.TextureLoader, esc.capas[0].src).image as HTMLImageElement
  return (
    <>
      {vitrinas.map((en, i) => (
        <Vitrina key={i} esc={esc} en={en} i={i} fondo={fondo} src={`salas/${nn}/objeto-${i + 1}-recorte.webp`} prof={`salas/${nn}/objeto-${i + 1}-prof.png`} />
      ))}
    </>
  )
}
