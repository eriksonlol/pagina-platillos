import { useEffect, useState } from 'react'
import type { Sala } from '../data/salas'
import { objetos } from '../data/datos'
import { getEstado, setEstado, useEstado } from '../lib/store'
import { salas } from '../data/salas'
import { reproducirTexto } from '../lib/audioguia'

// Mamparas con objetos de la época: imagen, dato curioso y un audio corto propio,
// independiente del recorrido guiado.
const nn = (n: number) => String(n).padStart(2, '0')

function Imagen({ src, alt }: { src: string; alt: string }) {
  const [ok, setOk] = useState(true)
  useEffect(() => setOk(true), [src])
  if (!ok) return null
  return <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />
}

export function Objetos({ sala }: { sala: Sala }) {
  const abierto = useEstado((e) => e.panel === 'objetos')
  const cerrar = () => {
    const e = getEstado()
    // en la visita guiada, al cerrar los objetos se vuelve a ofrecer la siguiente sala
    setEstado({ panel: null, ...(e.visita && !e.audio.activo ? { pregunta: e.sala < salas.length ? ('siguiente' as const) : ('fin' as const) } : {}) })
  }
  const lista = objetos[sala.numero] ?? []
  return (
    <>
      <div className={`velo ${abierto ? 'visible' : ''}`} onClick={cerrar} />
      <aside className={`ficha objetos ${abierto ? 'abierta' : ''}`} aria-hidden={!abierto}>
        <button className="ficha__cerrar" onClick={cerrar} aria-label="Cerrar">×</button>
        <div className="ficha__texto">
          <p className="volada">Sala {sala.numero} · {sala.nombre}</p>
          <h2>Objetos de la época</h2>
          <p className="ficha__lema">Piezas que acompañaban la mesa de su tiempo y un dato curioso de cada una.</p>
          {lista.map((o, i) => (
            <article key={o.titulo} className="mampara">
              <figure className="mampara__figura">
                <Imagen src={`salas/${nn(sala.numero)}/objeto-${i + 1}.webp`} alt={o.titulo} />
              </figure>
              <p className="mampara__epoca">{o.epoca}</p>
              <h3 className="mampara__titulo">{o.titulo}</h3>
              <p>{o.dato}</p>
              <button
                className="boton-flotante"
                onClick={() => reproducirTexto(o.dato, `salas/${nn(sala.numero)}/dato-${i + 1}.mp3`, `Dato curioso · ${o.titulo}`)}
              >
                ▸ Escuchar el dato
              </button>
            </article>
          ))}
        </div>
      </aside>
    </>
  )
}
