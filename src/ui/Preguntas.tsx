import { useEffect } from 'react'
import type { Sala } from '../data/salas'
import { salas } from '../data/salas'
import { getEstado, setEstado, useEstado } from '../lib/store'
import { cuandoTermine, detener, reproducirTexto } from '../lib/audioguia'
import { reproducirGuiado } from '../lib/recorrido'
import { irASala } from '../lib/navegacion'
import { BIENVENIDA, DESPEDIDA, textoPregunta } from '../data/narracion'

// Visita guiada automática: da la bienvenida, pregunta si comenzar y, al terminar
// cada sala, pregunta si pasar a la siguiente.

const dos = (n: number) => String(n).padStart(2, '0')

export function Preguntas({ sala }: { sala: Sala }) {
  const pregunta = useEstado((e) => e.pregunta)
  const dentro = useEstado((e) => e.dentro)

  // al terminar la audioguía de la sala durante la visita, se pregunta si seguir
  useEffect(
    () =>
      cuandoTermine((eraGuiado) => {
        const e = getEstado()
        if (!e.visita || !eraGuiado) return
        const hay = e.sala < salas.length
        setEstado({ pregunta: hay ? 'siguiente' : 'fin' })
        // la guía hace la pregunta en voz alta
        setTimeout(() => {
          if (getEstado().pregunta === null) return
          if (hay) reproducirTexto(textoPregunta(e.sala), `salas/${dos(e.sala)}/pregunta.mp3`, 'La guía pregunta')
          else reproducirTexto(DESPEDIDA, 'salas/00/despedida.mp3', 'Despedida')
        }, 500)
      }),
    [],
  )

  if (!dentro || !pregunta) return null
  const siguiente = salas[sala.numero] // la sala n+1 está en el índice n

  const comenzar = () => {
    detener()
    setEstado({ visita: true, pregunta: null })
    reproducirGuiado(sala)
  }
  const explorar = () => {
    detener()
    setEstado({ visita: false, pregunta: null })
  }
  const seguir = () => {
    detener()
    setEstado({ pregunta: null })
    irASala(siguiente.numero, true)
  }
  const reiniciar = () => {
    detener()
    setEstado({ pregunta: null, visita: false })
    irASala(1)
  }

  return (
    <div className="pregunta" role="dialog" aria-live="polite">
      {pregunta === 'bienvenida' && (
        <>
          <p className="volada">Visita guiada</p>
          <p className="pregunta__texto">Bienvenido al museo. La guía te acompaña sala por sala y tú decides cuándo avanzar. ¿Estás listo para comenzar?</p>
          <div className="pregunta__botones">
            <button className="boton-flotante boton-flotante--lleno" onClick={comenzar}>Comenzar la visita guiada</button>
            <button className="boton-flotante" onClick={explorar}>Explorar por mi cuenta</button>
          </div>
        </>
      )}
      {pregunta === 'siguiente' && siguiente && (
        <>
          <p className="volada">Sala {sala.numero} terminada</p>
          <p className="pregunta__texto">¿Quieres pasar a la Sala {siguiente.numero}, {siguiente.nombre}?</p>
          <div className="pregunta__botones">
            <button className="boton-flotante boton-flotante--lleno" onClick={seguir}>Pasar a la siguiente sala</button>
            <button className="boton-flotante" onClick={() => { detener(); setEstado({ pregunta: null, panel: 'objetos' }) }}>Ver los objetos de esta sala</button>
            <button className="boton-flotante" onClick={explorar}>Quedarme aquí</button>
          </div>
        </>
      )}
      {pregunta === 'fin' && (
        <>
          <p className="volada">Fin del recorrido</p>
          <p className="pregunta__texto">Del fuego al lienzo: del alimento colocado sobre una piedra al plato construido como una obra. Gracias por tu visita.</p>
          <div className="pregunta__botones">
            <button className="boton-flotante boton-flotante--lleno" onClick={reiniciar}>Volver a la Sala 1</button>
            <button className="boton-flotante" onClick={() => setEstado({ pregunta: null, panel: 'mapa' })}>Ver el mapa del museo</button>
          </div>
        </>
      )}
    </div>
  )
}

/** Narración de bienvenida al entrar (grabación salas/00/bienvenida.mp3 o voz provisional). */
export function darBienvenida() {
  setEstado({ pregunta: 'bienvenida' })
  reproducirTexto(BIENVENIDA, 'salas/00/bienvenida.mp3', 'Bienvenida')
}
