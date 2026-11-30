// Textos que narra la guía fuera de las audioguías de sala.
// herramientas/voz/textos.json se genera a partir de aquí, de salas y de datos.
import { salas } from './salas'

export const BIENVENIDA =
  'Bienvenido a Del fuego al lienzo, un museo de arte gastronómico. En doce salas vas a recorrer cómo ha cambiado la forma de presentar los alimentos, desde la piedra caliente junto a la hoguera hasta el plato blanco de la alta cocina. ¿Estás listo para comenzar la visita guiada?'

/** Lo que dice la guía al terminar la sala n (grabación salas/NN/pregunta.mp3). */
export function textoPregunta(n: number) {
  const s = salas[n] // la sala n+1
  return `Así termina esta sala. ¿Quieres pasar a la Sala ${s.numero}, ${s.nombre}? Si prefieres, quédate un momento y mira los objetos de esta época.`
}

export const DESPEDIDA =
  'Llegamos al final del recorrido. Del fuego al lienzo: del alimento colocado sobre una piedra al plato construido como una obra. Gracias por tu visita, y buen provecho.'
