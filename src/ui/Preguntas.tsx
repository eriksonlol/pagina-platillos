import { useEffect } from 'react'
import type { Sala } from '../data/salas'
import { salas } from '../data/salas'
import { getEstado, setEstado, useEstado } from '../lib/store'
import { cuandoTermine, detener, reproducirTexto } from '../lib/audioguia'
import { reproducirGuiado } from '../lib/recorrido'
import { irASala } from '../lib/navegacion'

// Visita guiada automática: da la bienvenida, pregunta si comenzar y, al terminar
// cada sala, pregunta si pasar a la siguiente.

export const BIENVENIDA =
  'Bienvenido a Del fuego al lienzo, un museo de arte gastronómico. En doce salas vas a recorrer cómo ha cambiado la forma de presentar los alimentos, desde la piedra caliente junto a la hoguera hasta el plato blanco de la alta cocina. ¿Estás listo para comenzar la visita guiada?'

export function Preguntas({ sala }: { sala: Sala }) {
  const pregunta = useEstado((e) => e.pregunta)
  const dentro = useEstado((e) => e.dentro)

  // al terminar la audioguía de la sala durante la visita, se pregunta si seguir
  useEffect(
    () =>
      cuandoTermine((eraGuiado) => {
        const e = getEstado()
        if (e.visita && eraGuiado) setEstado({ pregunta: e.sala < salas.length ? 'siguiente' : 'fin' })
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
    setEstado({ pregunta: null })
    irASala(siguiente.numero, true)
  }
  const reiniciar = () => {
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
            <button className="boton-flotante" onClick={() => setEstado({ pregunta: null, panel: 'objetos' })}>Ver los objetos de esta sala</button>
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
