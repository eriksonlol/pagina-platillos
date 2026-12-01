import type { Sala } from '../data/salas'
import { setEstado } from '../lib/store'
import { iniciarAmbiente } from '../lib/ambiente'
import { darBienvenida } from './Preguntas'

export function Entrada({ sala }: { sala: Sala }) {
  const entrar = () => {
    iniciarAmbiente(sala.numero)
    setEstado({ dentro: true })
    // la guía da la bienvenida y pregunta si comenzar la visita
    setTimeout(darBienvenida, 1200)
  }
  return (
    <section className="entrada">
      <div className="entrada__fondo" style={{ backgroundImage: `url(salas/${String(sala.numero).padStart(2, '0')}/espacio.webp)` }} />
      <div className="entrada__caja">
        <p className="volada">Museo virtual de arte gastronómico</p>
        <h1>
          Del fuego <em>al lienzo</em>
        </h1>
        <p className="entrada__bajada">
          Doce salas recorren la evolución del montaje, de la piedra caliente junto a la hoguera a la porcelana blanca
          de la alta cocina.
        </p>
        <div className="entrada__sala">
          <span className="numero">{String(sala.numero).padStart(2, '0')}</span>
          <div>
            <p className="volada">{sala.acto}</p>
            <p className="entrada__nombre">{sala.nombre}</p>
            <p className="entrada__lema">{sala.lema}</p>
          </div>
        </div>
        <button className="boton" onClick={entrar}>
          Entrar a la sala
        </button>
        <ul className="entrada__ayuda">
          <li><kbd>Toca los puntos de luz</kbd> para acercarte a la obra, el atril o la puerta a la siguiente sala</li>
          <li><kbd>Recorrido guiado</kbd> para que la audioguía te lleve por la sala</li>
          <li><kbd>Mueve el cursor</kbd> o arrastra para mirar alrededor</li>
        </ul>
        <p className="nota">12 salas · Con sonido</p>
      </div>
    </section>
  )
}
