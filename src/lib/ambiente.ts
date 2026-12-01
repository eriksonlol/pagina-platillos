// Sonido ambiente de cada sala, generado en el navegador (sin archivos):
// capas de ruido filtrado (fuego, viento, agua, mar, murmullo) y eventos sueltos
// (chasquidos de leña, cuerdas pulsadas, gotas, aves, copas, grillos).
// Al cambiar de sala, un ambiente se funde con el siguiente.

let ctx: AudioContext | null = null
let master: GainNode | null = null
let actual: { bus: GainNode; parar: () => void } | null = null
let salaActual = 0

type Ctx = AudioContext

function ruido(c: Ctx, tipo: 'blanco' | 'rosa' | 'marron', seg = 4) {
  const b = c.createBuffer(1, c.sampleRate * seg, c.sampleRate)
  const d = b.getChannelData(0)
  let u = 0, b0 = 0, b1 = 0, b2 = 0
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1
    if (tipo === 'blanco') d[i] = w * 0.5
    else if (tipo === 'marron') { u = (u + 0.02 * w) / 1.02; d[i] = u * 3.2 }
    else { b0 = 0.997 * b0 + w * 0.029; b1 = 0.985 * b1 + w * 0.032; b2 = 0.95 * b2 + w * 0.048; d[i] = (b0 + b1 + b2 + w * 0.02) * 0.9 }
  }
  return b
}

/** Capa continua: ruido → filtro → ganancia, con un vaivén lento opcional (viento, olas). */
function capa(c: Ctx, bus: AudioNode, o: { tipo: 'blanco' | 'rosa' | 'marron'; filtro: BiquadFilterType; f: number; q?: number; g: number; vaiven?: [number, number] }) {
  const s = c.createBufferSource()
  s.buffer = ruido(c, o.tipo)
  s.loop = true
  const fl = c.createBiquadFilter()
  fl.type = o.filtro
  fl.frequency.value = o.f
  fl.Q.value = o.q ?? 0.7
  const g = c.createGain()
  g.gain.value = o.g
  s.connect(fl).connect(g).connect(bus)
  const extra: AudioScheduledSourceNode[] = [s]
  if (o.vaiven) {
    const lfo = c.createOscillator()
    lfo.frequency.value = o.vaiven[0]
    const lg = c.createGain()
    lg.gain.value = o.g * o.vaiven[1]
    lfo.connect(lg).connect(g.gain)
    const lf2 = c.createGain()
    lf2.gain.value = o.f * 0.35 * o.vaiven[1]
    lfo.connect(lf2).connect(fl.frequency)
    lfo.start()
    extra.push(lfo)
  }
  s.start()
  return () => extra.forEach((x) => x.stop())
}

/** Cuerda pulsada (Karplus-Strong): lira, arpa, guqin, laúd. */
function cuerda(c: Ctx, bus: AudioNode, f: number, g: number, brillo = 0.5) {
  const n = Math.round(c.sampleRate / f)
  const b = c.createBuffer(1, c.sampleRate * 2.5, c.sampleRate)
  const d = b.getChannelData(0)
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1
  const k = 0.5 * (0.996 - (1 - brillo) * 0.01)
  for (let i = n; i < d.length; i++) d[i] = k * (d[i - n] + d[i - n + 1])
  const s = c.createBufferSource()
  s.buffer = b
  const gg = c.createGain()
  gg.gain.value = g
  s.connect(gg).connect(bus)
  s.start()
}

/** Tono que decae: gota, copa, campanilla, piano lejano. */
function tono(c: Ctx, bus: AudioNode, f: number, g: number, dur: number, caida = 1, tipo: OscillatorType = 'sine') {
  const o = c.createOscillator()
  o.type = tipo
  const t = c.currentTime
  o.frequency.setValueAtTime(f, t)
  if (caida !== 1) o.frequency.exponentialRampToValueAtTime(f * caida, t + dur * 0.5)
  const gg = c.createGain()
  gg.gain.setValueAtTime(0.0001, t)
  gg.gain.exponentialRampToValueAtTime(g, t + 0.008)
  gg.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(gg).connect(bus)
  o.start(t)
  o.stop(t + dur + 0.05)
}

function chasquido(c: Ctx, bus: AudioNode, g: number) {
  const b = c.createBuffer(1, c.sampleRate * 0.03, c.sampleRate)
  const d = b.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4)
  const s = c.createBufferSource()
  s.buffer = b
  const bp = c.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.value = 1800 + Math.random() * 3000
  const gg = c.createGain()
  gg.gain.value = g * (0.3 + Math.random())
  s.connect(bp).connect(gg).connect(bus)
  s.start()
}

function golpe(c: Ctx, bus: AudioNode, f: number, g: number) {
  tono(c, bus, f, g, 0.5, 0.5)
}

const azar = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)]

/** Repite `fn` a intervalos aleatorios entre min y max ms. */
function cada(min: number, max: number, fn: () => void) {
  let vivo = true
  const tic = () => {
    if (!vivo) return
    fn()
    setTimeout(tic, min + Math.random() * (max - min))
  }
  setTimeout(tic, Math.random() * max)
  return () => (vivo = false)
}

// escalas (Hz) para las cuerdas
const PENTA = [293.7, 329.6, 370, 440, 493.9, 587.3]
const DORICA = [220, 246.9, 261.6, 293.7, 329.6, 370, 392, 440]
const MAYOR = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3]

function construir(c: Ctx, bus: GainNode, n: number): () => void {
  const p: (() => void)[] = []
  const fuego = () => {
    p.push(capa(c, bus, { tipo: 'marron', filtro: 'lowpass', f: 420, g: 0.35 }))
    p.push(cada(80, 1500, () => chasquido(c, bus, 0.12)))
  }
  const viento = (g: number, f = 600) => p.push(capa(c, bus, { tipo: 'rosa', filtro: 'bandpass', f, q: 0.6, g, vaiven: [0.07, 0.6] }))
  const sala = (g: number) => p.push(capa(c, bus, { tipo: 'marron', filtro: 'lowpass', f: 250, g }))
  switch (n) {
    case 1: // hoguera en la cueva
      fuego()
      break
    case 2: // viento del desierto y una lira lejana
      viento(0.22, 500)
      p.push(cada(4000, 9000, () => cuerda(c, bus, azar(DORICA), 0.08, 0.4)))
      break
    case 3: // aire cálido del templo y arpa
      viento(0.14, 380)
      sala(0.12)
      p.push(cada(5000, 11000, () => { const f = azar(DORICA) / 2; cuerda(c, bus, f, 0.09, 0.3); setTimeout(() => cuerda(c, bus, f * 1.5, 0.06, 0.3), 350) }))
      break
    case 4: // vapor, guqin y campanillas
      p.push(capa(c, bus, { tipo: 'blanco', filtro: 'highpass', f: 3500, g: 0.035, vaiven: [0.05, 0.5] }))
      sala(0.08)
      p.push(cada(3500, 8000, () => cuerda(c, bus, azar(PENTA) / 2, 0.1, 0.2)))
      p.push(cada(9000, 16000, () => [0, 180, 420].forEach((t, i) => setTimeout(() => tono(c, bus, azar(PENTA) * 4, 0.012 / (i + 1), 2.5), t))))
      break
    case 5: // silencio de piedra
      sala(0.18)
      viento(0.05, 300)
      p.push(cada(9000, 15000, () => tono(c, bus, 1400 + Math.random() * 600, 0.015, 0.25, 0.6)))
      break
    case 6: // fuente del jardín y aves
      p.push(capa(c, bus, { tipo: 'rosa', filtro: 'bandpass', f: 1800, q: 0.5, g: 0.12, vaiven: [0.3, 0.25] }))
      p.push(cada(120, 600, () => tono(c, bus, 700 + Math.random() * 900, 0.012, 0.12, 1.6)))
      p.push(cada(3000, 7000, () => [0, 110, 220].forEach((t) => setTimeout(() => tono(c, bus, 2800 + Math.random() * 1500, 0.02, 0.09, 1.3), t))))
      break
    case 7: // mar y lira del simposio
      p.push(capa(c, bus, { tipo: 'rosa', filtro: 'lowpass', f: 700, g: 0.25, vaiven: [0.09, 0.9] }))
      p.push(cada(4000, 9000, () => cuerda(c, bus, azar(DORICA), 0.08, 0.5)))
      break
    case 8: // murmullo del banquete y copas
      p.push(capa(c, bus, { tipo: 'rosa', filtro: 'bandpass', f: 700, q: 1.2, g: 0.18, vaiven: [0.4, 0.3] }))
      sala(0.1)
      p.push(cada(2500, 6000, () => tono(c, bus, 2200 + Math.random() * 1600, 0.02, 1.2, 1, 'triangle')))
      break
    case 9: // chimenea del gran salón y laúd
      fuego()
      sala(0.12)
      p.push(cada(6000, 12000, () => { const f = azar(DORICA); cuerda(c, bus, f, 0.07, 0.6); setTimeout(() => cuerda(c, bus, f * 1.26, 0.05, 0.6), 260) }))
      break
    case 10: // noche: grillos, copal y un tambor lejano
      viento(0.08, 400)
      p.push(cada(400, 1400, () => [0, 45, 90].forEach((t) => setTimeout(() => tono(c, bus, 4300 + Math.random() * 300, 0.006, 0.04), t))))
      p.push(cada(7000, 14000, () => { golpe(c, bus, 70, 0.12); setTimeout(() => golpe(c, bus, 95, 0.08), 380) }))
      break
    case 11: // palacio en calma y laúd
      sala(0.12)
      p.push(cada(3500, 7000, () => cuerda(c, bus, azar(MAYOR), 0.07, 0.6)))
      break
    default: // salón moderno: aire limpio, piano lejano y copas
      sala(0.07)
      p.push(capa(c, bus, { tipo: 'rosa', filtro: 'bandpass', f: 1200, q: 0.4, g: 0.015 }))
      p.push(cada(5000, 10000, () => { const f = azar(MAYOR); tono(c, bus, f, 0.03, 3); tono(c, bus, f * 2, 0.01, 2) }))
      p.push(cada(8000, 15000, () => tono(c, bus, 3100, 0.012, 1.4, 1, 'triangle')))
  }
  return () => p.forEach((f) => f())
}

export function iniciarAmbiente(sala = 1) {
  if (ctx) return cambiarAmbiente(sala)
  ctx = new AudioContext()
  master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)
  master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 3)
  cambiarAmbiente(sala)
}

export function cambiarAmbiente(sala: number) {
  if (!ctx || !master || sala === salaActual) return
  salaActual = sala
  const c = ctx
  if (actual) {
    const viejo = actual
    viejo.bus.gain.linearRampToValueAtTime(0, c.currentTime + 1.5)
    setTimeout(() => { viejo.parar(); viejo.bus.disconnect() }, 1700)
  }
  const bus = c.createGain()
  bus.gain.value = 0
  bus.connect(master)
  bus.gain.linearRampToValueAtTime(1, c.currentTime + 2)
  actual = { bus, parar: construir(c, bus, sala) }
}

export function volumenAmbiente(v: number) {
  if (ctx && master) master.gain.linearRampToValueAtTime(v, ctx.currentTime + 0.6)
}
