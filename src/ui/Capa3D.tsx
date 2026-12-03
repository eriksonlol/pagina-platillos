import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import type { P3, Sala } from '../data/salas'
import { camara, mundo } from '../scene/Escena'
import { getEstado, setEstado, useEstado } from '../lib/store'
import { reproducirGuiado } from '../lib/recorrido'
import { irASala } from '../lib/navegacion'
import { montajes, objetos } from '../data/datos'
import { reproducirTexto } from '../lib/audioguia'
import { VITRINA_EVENTO } from '../scene/Vitrinas'

// Todo lo que flota en la sala: puntos de luz, paneles junto a la obra,
// etiquetas de los elementos del platillo. Se anclan a puntos 3D y se
// recolocan en cada cuadro, así que se mueven con la cámara.

type Ancla = { el: HTMLElement; escena: string; en: P3; vista?: string; modo: 'punto' | 'izq' | 'der' | 'fijo' }

export function Capa3D({ sala }: { sala: Sala }) {
  const anclas = useRef<Map<string, Ancla>>(new Map())
  const sobre = useRef(false)
  const vista = useEstado((e) => e.vista)
  const panel = useEstado((e) => e.panel)
  const resaltado = useEstado((e) => e.resaltado)
  const v = useRef(vista)
  const [vitrina, setVitrina] = useState<number | null>(null)
  useEffect(() => setVitrina(null), [sala, vista])
  // al tocar una vitrina 3D se abre su dato y suena su audio
  const abrirVitrina = useRef<(i: number) => void>(() => {})
  abrirVitrina.current = (i: number) => {
    const o = objetos[sala.numero]?.[i]
    if (!o) return
    const abierta = vitrina === i
    setVitrina(abierta ? null : i)
    if (!abierta) reproducirTexto(o.dato, `salas/${String(sala.numero).padStart(2, '0')}/dato-${i + 1}.mp3`, `Objeto de época · ${o.titulo}`)
  }
  useEffect(() => {
    const f = (e: Event) => abrirVitrina.current((e as CustomEvent<number>).detail)
    window.addEventListener(VITRINA_EVENTO, f)
    return () => window.removeEventListener(VITRINA_EVENTO, f)
  }, [])
  v.current = vista

  const reg = (id: string, a: Omit<Ancla, 'el'>) => (el: HTMLElement | null) => {
    if (el) anclas.current.set(id, { ...a, el })
    else anclas.current.delete(id)
  }

  useEffect(() => {
    let id = 0
    const tmp = new THREE.Vector3()
    // posición del cursor: cerca de un punto de luz la cámara deja de seguirlo
    const cursor = { x: -1e4, y: -1e4 }
    const mover = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') (cursor.x = e.clientX), (cursor.y = e.clientY)
    }
    window.addEventListener('pointermove', mover)
    const bucle = () => {
      const cam = camara.obj
      let cerca = false
      if (cam) {
        const movil = camara.ancho < 700
        // con la audioguía abierta, los subtítulos ocupan la franja inferior
        const piso = camara.alto - (getEstado().audio.activo ? 230 : 90)
        for (const a of anclas.current.values()) {
          const e = sala.escenas[a.escena]
          mundo(e, a.en, tmp).project(cam)
          const x = (tmp.x * 0.5 + 0.5) * camara.ancho
          const y = (-tmp.y * 0.5 + 0.5) * camara.alto
          const enVista = !a.vista || a.vista === v.current
          const fijo = a.modo === 'fijo' || (movil && a.modo !== 'punto')
          const ver = a.escena === camara.escena && enVista && !camara.enTransito && tmp.z < 1 &&
            (fijo || (x > -40 && x < camara.ancho + 40 && y > 70 && y < piso))
          a.el.classList.toggle('visible', ver)
          if (fijo) {
            a.el.style.transform = ''
            continue
          }
          const giro = camara.mouse.x * -7
          if (ver && a.el.classList.contains('punto-luz') && Math.hypot(cursor.x - x, cursor.y - y) < 90) cerca = true
          if (movil && a.modo === 'punto' && a.el.classList.contains('elemento')) {
            // en pantallas angostas la etiqueta cambia de lado si se saldría por el borde
            const txt = a.el.querySelector<HTMLElement>('.elemento__texto')
            const izq = a.el.dataset.lado === 'izq'
            const ancho = (txt?.offsetWidth ?? 0) + 44
            const sale = izq ? x - ancho < 4 : x + ancho > camara.ancho - 4
            a.el.classList.toggle('elemento--izq', izq !== sale)
            a.el.classList.toggle('elemento--der', izq === sale)
          }
          if (a.modo === 'punto') a.el.style.transform = `translate3d(${x}px, ${y}px, 0)`
          else if (a.modo === 'izq') a.el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(calc(-100% - 2.4rem), -50%) perspective(900px) rotateY(${12 + giro}deg)`
          else if (a.modo === 'der') a.el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(2.4rem, -50%) perspective(900px) rotateY(${-12 + giro}deg)`
          else a.el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(2.4rem, -50%) perspective(900px) rotateY(${-12 + giro}deg)`
        }
      }
      camara.quieta = cerca || sobre.current
      id = requestAnimationFrame(bucle)
    }
    bucle()
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('pointermove', mover)
    }
  }, [sala])

  // al salir del punto se espera un momento antes de soltar la mirada: si la cámara
  // mueve el punto fuera del cursor mientras se inclina, no rebota
  const soltar = useRef<number | undefined>(undefined)
  const inclinar = (en: P3 | null) => () => {
    clearTimeout(soltar.current)
    // con el cursor sobre un punto la cámara se queda quieta, para que el punto no se escape
    if (en) sobre.current = true
    else soltar.current = window.setTimeout(() => (sobre.current = false), 350)
  }
  const ir = (vista: string) => {
    clearTimeout(soltar.current)
    sobre.current = false
    setEstado({ vista, guiado: false })
  }

  const p = sala.paneles
  const frases = sala.contexto.match(/[^.]+\./g) ?? []

  return (
    <div className={`capa3d ${panel ? 'oculto' : ''}`}>
      {sala.puntos.map((pt) => (
        <button
          key={pt.id}
          ref={reg('p-' + pt.id, { escena: pt.escena, en: pt.en, modo: 'punto', vista: pt.vista === vista ? '__nunca' : undefined })}
          className="punto-luz"
          onPointerEnter={inclinar(pt.en)}
          onPointerLeave={inclinar(null)}
          onClick={() => {
            clearTimeout(soltar.current)
            sobre.current = false
            if (pt.accion === 'audio') reproducirGuiado(sala)
            else if (pt.accion === 'sala') irASala(pt.sala!)
            else ir(pt.vista!)
          }}
        >
          <span className="punto-luz__aro" />
          <span className="punto-luz__texto">{pt.etiqueta}</span>
        </button>
      ))}

      {/* paneles que flotan a los lados del pedestal */}
      <div className="flotantes">
        <article ref={reg('panel-izq', { escena: 'sala', en: p.izq, vista: p.vista, modo: 'izq' })} className="flotante flotante--izq">
          <p className="volada">Sala {sala.numero} · {sala.periodo}</p>
          <h3>{sala.obra}</h3>
          <p className="flotante__montaje"><span>Tipo de montaje</span>{montajes[sala.numero]?.tipo}</p>
          <h4>Análisis de composición</h4>
          <p>{sala.analisis}</p>
        </article>
        <article ref={reg('panel-der', { escena: 'sala', en: p.der, vista: p.vista, modo: 'der' })} className="flotante flotante--der">
          <h4>Contexto</h4>
          <p>{frases.slice(0, 3).join(' ')}</p>
          <div className="flotante__acciones">
            <button className="boton-flotante boton-flotante--lleno" onClick={() => ir('platillo')}>Ver el platillo de cerca</button>
            <button className="boton-flotante" onClick={() => reproducirGuiado(sala)}>Escuchar audioguía</button>
            <button className="boton-flotante" onClick={() => setEstado({ panel: 'ficha' })}>Ficha completa</button>
          </div>
        </article>
      </div>

      {/* vitrinas con los objetos de la época, de pie en la sala */}
      {(sala.vitrinas ?? []).map((en, i) => {
        const o = objetos[sala.numero]?.[i]
        if (!o) return null
        return (
          <div key={'v' + i} ref={reg('vitrina-' + i, { escena: 'sala', en, vista: 'sala', modo: 'punto' })} className={`vitrina ${i === 0 ? 'vitrina--izq' : 'vitrina--der'} ${vitrina === i ? 'vitrina--abierta' : ''}`}>
            <button className="vitrina__placa" onPointerEnter={inclinar(en)} onPointerLeave={inclinar(null)} onClick={() => abrirVitrina.current(i)}>
              <span className="vitrina__epoca">Objeto de época</span>
              <span className="vitrina__titulo">{o.titulo}</span>
            </button>
            {vitrina === i && <p className="vitrina__dato">{o.dato}</p>}
          </div>
        )
      })}

      {/* elementos del platillo, señalados sobre la obra */}
      {sala.elementos.map((el, i) => (
        <div key={i} ref={reg('el-' + i, { escena: 'platillo', en: el.en, vista: 'platillo', modo: 'punto' })} data-lado={el.lado} className={`elemento elemento--${el.lado} ${resaltado === null ? '' : resaltado === i ? 'elemento--activo' : 'elemento--tenue'}`} style={{ transitionDelay: `${0.2 + i * 0.15}s` }}>
          <span className="elemento__punto" />
          <span className="elemento__linea" />
          <span className="elemento__texto">{el.texto}</span>
        </div>
      ))}
      <aside ref={reg('claves', { escena: 'platillo', en: [0, 0, 0], vista: 'platillo', modo: 'fijo' })} className="claves">
        <p className="volada">Cómo está montado</p>
        <dl>
          {sala.claves.map((c) => (
            <div key={c.titulo}>
              <dt>{c.titulo}</dt>
              <dd>{c.texto}</dd>
            </div>
          ))}
        </dl>
      </aside>
      <button ref={reg('volver', { escena: 'platillo', en: [0, 0, 0], vista: 'platillo', modo: 'fijo' })} className="volver" onClick={() => ir('obra')}>
        ← Volver a la sala
      </button>
    </div>
  )
}
