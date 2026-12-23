const COLORS = [
  '#FC9842',
  '#589DFF',
  '#5865F2',
  '#FFD84A',
  '#FFFFFF',
  '#F06292',
]
const BURST_COLORS = [
  '#FFD84A',
  '#FF5C93',
  '#3DDC84',
  '#B78BFF',
  '#FFFFFF',
  '#FF9F45',
]
const SHAPES = ['ribbon', 'bone', 'paw'] as const
const BURST_SHAPES = ['dot', 'square', 'curl', 'curl', 'bone', 'paw'] as const
const SPREAD = 24
const LIFE_MS = 2200
const POP_PIECES = 18
const POP_MS = 700
const POP_SIDE = 40
const POP_REACH = 120
const POP_ABOVE = 12
const POP_BELOW = 8
const POP_EDGE = 8
const BURST_PIECES = 42
const BURST_MS = 1700
const BURST_REACH = 260
const FADE = 'radial-gradient(closest-side, black 70%, transparent)'
const DRIZZLE_AREA = 36000
const DRIZZLE_MIN = 10
const DRIZZLE_MAX = 26
const DRIZZLE_TOP = 0.08
const DRIZZLE_BOTTOM = 0.2
const DRIZZLE_INTRO_MS = 1200

type Piece = {
  x: number
  y: number
  speedX: number
  speedY: number
  spin: number
  angle: number
  size: number
  color: string
  shape: (typeof SHAPES)[number] | (typeof BURST_SHAPES)[number]
  flip?: number
}

type Flake = Piece & {
  home: number
  fall: number
  sway: number
  swing: number
  phase: number
  turn: number
  tumble: number
  alpha: number
}

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function celebrate(host: HTMLElement | null) {
  if (!host || reducedMotion()) return
  const width = host.offsetWidth + SPREAD * 2
  const height = host.offsetHeight
  const canvas = document.createElement('canvas')
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = width * ratio
  canvas.height = height * ratio
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, {
    position: 'absolute',
    left: `-${SPREAD}px`,
    top: '0',
    width: `${width}px`,
    height: `${height}px`,
    pointerEvents: 'none',
    maskImage: FADE,
    webkitMaskImage: FADE,
  })
  host.appendChild(canvas)
  const context = canvas.getContext('2d')
  if (!context) return
  context.scale(ratio, ratio)

  const scale = Math.min(1, Math.max(0.4, width / 520))
  const pieces: Piece[] = Array.from({ length: 90 }, () => {
    const angle = Math.random() * Math.PI * 2
    const force = (2 + Math.random() * 6) * scale
    return {
      x: width / 2,
      y: height * 0.45,
      speedX: Math.cos(angle) * force,
      speedY: Math.sin(angle) * force - 3 * scale,
      spin: (Math.random() - 0.5) * 0.3,
      angle: Math.random() * Math.PI,
      size: (6 + Math.random() * 8) * Math.max(scale, 0.7),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    }
  })

  const started = performance.now()
  const frame = (now: number) => {
    const elapsed = now - started
    context.clearRect(0, 0, width, height)
    context.globalAlpha = Math.max(0, 1 - elapsed / LIFE_MS)
    for (const piece of pieces) {
      piece.speedY += 0.12 * scale
      piece.speedX *= 0.985
      piece.x += piece.speedX
      piece.y += piece.speedY
      piece.angle += piece.spin
      draw(context, piece)
    }
    if (elapsed < LIFE_MS) requestAnimationFrame(frame)
    else canvas.remove()
  }
  requestAnimationFrame(frame)
}

export function pop(host: HTMLElement | null) {
  const button = host?.firstElementChild
  if (!host || !(button instanceof HTMLElement) || reducedMotion()) return
  const width = button.offsetWidth + POP_SIDE + POP_REACH
  const height = button.offsetHeight + POP_ABOVE + POP_BELOW
  const canvas = document.createElement('canvas')
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = width * ratio
  canvas.height = height * ratio
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, {
    position: 'absolute',
    left: `${button.offsetLeft - POP_SIDE}px`,
    top: `${button.offsetTop - POP_ABOVE}px`,
    width: `${width}px`,
    height: `${height}px`,
    pointerEvents: 'none',
  })
  host.prepend(canvas)
  const context = canvas.getContext('2d')
  if (!context) return
  context.scale(ratio, ratio)

  const pieces: Piece[] = Array.from({ length: POP_PIECES }, () => {
    const side = Math.random() < 0.7 ? 1 : -1
    const angle = Math.PI * (Math.random() * 0.4 - 0.3)
    const force = 3 + Math.random() * 3
    return {
      x: POP_SIDE + button.offsetWidth / 2,
      y: POP_ABOVE + button.offsetHeight / 2,
      speedX: Math.cos(angle) * force * side,
      speedY: Math.sin(angle) * force * 0.5,
      spin: (Math.random() - 0.5) * 0.4,
      angle: Math.random() * Math.PI,
      size: 5 + Math.random() * 3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    }
  })

  const started = performance.now()
  const frame = (now: number) => {
    const elapsed = now - started
    const fade = Math.max(0, 1 - (elapsed / POP_MS) ** 2)
    context.clearRect(0, 0, width, height)
    for (const piece of pieces) {
      piece.speedY += 0.06
      piece.speedX *= 0.94
      piece.x += piece.speedX
      piece.y += piece.speedY
      piece.angle += piece.spin
      const edge = Math.min(piece.x, width - piece.x, piece.y, height - piece.y)
      context.globalAlpha = fade * Math.max(0, Math.min(1, edge / POP_EDGE))
      draw(context, piece)
    }
    context.clearRect(
      POP_SIDE,
      POP_ABOVE,
      button.offsetWidth,
      button.offsetHeight,
    )
    if (elapsed < POP_MS) requestAnimationFrame(frame)
    else canvas.remove()
  }
  requestAnimationFrame(frame)
}

export function burst(host: HTMLElement | null) {
  if (!host || reducedMotion()) return
  const side = BURST_REACH * 2
  const canvas = document.createElement('canvas')
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = side * ratio
  canvas.height = side * ratio
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, {
    position: 'absolute',
    left: `-${BURST_REACH}px`,
    top: `-${BURST_REACH}px`,
    width: `${side}px`,
    height: `${side}px`,
    maxWidth: 'none',
    pointerEvents: 'none',
    maskImage: FADE,
    webkitMaskImage: FADE,
  })
  host.appendChild(canvas)
  const context = canvas.getContext('2d')
  if (!context) return
  context.scale(ratio, ratio)

  const pieces: Piece[] = Array.from({ length: BURST_PIECES }, () => {
    const angle = -Math.PI / 4 + (Math.random() - 0.5) * 1.5
    const force = 3 + Math.random() * 6
    return {
      x: BURST_REACH,
      y: BURST_REACH,
      speedX: Math.cos(angle) * force,
      speedY: Math.sin(angle) * force,
      spin: (Math.random() - 0.5) * 0.35,
      angle: Math.random() * Math.PI,
      size: 8 + Math.random() * 6,
      color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
      shape: BURST_SHAPES[Math.floor(Math.random() * BURST_SHAPES.length)],
    }
  })

  const started = performance.now()
  const frame = (now: number) => {
    const elapsed = now - started
    context.clearRect(0, 0, side, side)
    context.globalAlpha = Math.max(0, 1 - (elapsed / BURST_MS) ** 2)
    for (const piece of pieces) {
      piece.speedY += 0.13
      piece.speedX *= 0.97
      piece.speedY *= 0.985
      piece.x += piece.speedX
      piece.y += piece.speedY
      piece.angle += piece.spin
      draw(context, piece)
    }
    if (elapsed < BURST_MS) requestAnimationFrame(frame)
    else canvas.remove()
  }
  requestAnimationFrame(frame)
}

const between = (low: number, high: number) =>
  low + Math.random() * (high - low)

function flake(width: number, height: number, anywhere: boolean): Flake {
  const size = between(8, 13)
  return {
    x: 0,
    y: anywhere ? between(0, height) : -size,
    home: between(0, width),
    fall: between(16, 34),
    sway: between(6, 16),
    swing: between(0.6, 1.4),
    phase: between(0, Math.PI * 2),
    speedX: 0,
    speedY: 0,
    spin: between(0.4, 1.2) * (Math.random() < 0.5 ? -1 : 1),
    angle: between(0, Math.PI),
    turn: between(0, Math.PI * 2),
    tumble: between(1, 2.5),
    size,
    alpha: between(0.85, 1),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
  }
}

export function drizzle(host: HTMLElement) {
  if (reducedMotion()) return () => undefined
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) return () => undefined
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  })
  host.appendChild(canvas)

  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const flakes: Flake[] = []
  let width = 0
  let height = 0
  let frame = 0
  let last = 0
  let started = 0

  const measure = () => {
    width = host.offsetWidth
    height = host.offsetHeight
    canvas.width = width * ratio
    canvas.height = height * ratio
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    const count = Math.round((width * height) / DRIZZLE_AREA)
    const wanted = Math.min(DRIZZLE_MAX, Math.max(DRIZZLE_MIN, count))
    while (flakes.length < wanted) flakes.push(flake(width, height, true))
    flakes.length = wanted
  }

  const tick = (now: number) => {
    const step = Math.min(50, now - (last || now)) / 1000
    last = now
    started ||= now
    const intro = Math.min(1, (now - started) / DRIZZLE_INTRO_MS)
    context.clearRect(0, 0, width, height)
    for (const piece of flakes) {
      piece.y += piece.fall * step
      piece.phase += piece.swing * step
      piece.angle += piece.spin * step
      piece.turn += piece.tumble * step
      if (piece.y > height + piece.size)
        Object.assign(piece, flake(width, height, false))
      piece.x = piece.home + Math.sin(piece.phase) * piece.sway
      piece.flip = 0.35 + 0.65 * Math.abs(Math.cos(piece.turn))
      const edge = Math.min(
        1,
        piece.y / (height * DRIZZLE_TOP),
        (height - piece.y) / (height * DRIZZLE_BOTTOM),
      )
      context.globalAlpha = piece.alpha * intro * Math.max(0, edge)
      draw(context, piece)
    }
    frame = requestAnimationFrame(tick)
  }

  const play = () => {
    if (frame) return
    last = 0
    frame = requestAnimationFrame(tick)
  }
  const pause = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }
  const resize = new ResizeObserver(measure)
  const watcher = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? play() : pause(),
  )
  measure()
  resize.observe(host)
  watcher.observe(host)

  return () => {
    pause()
    resize.disconnect()
    watcher.disconnect()
    canvas.remove()
  }
}

function draw(context: CanvasRenderingContext2D, piece: Piece) {
  const { size } = piece
  context.save()
  context.translate(piece.x, piece.y)
  context.rotate(piece.angle)
  context.scale(1, piece.flip ?? 1)
  context.fillStyle = piece.color
  context.strokeStyle = 'rgba(15, 23, 42, 0.18)'
  context.lineWidth = 1
  if (piece.shape === 'ribbon') {
    context.fillRect(-size / 2, -size / 4, size, size / 2)
  } else if (piece.shape === 'dot') {
    context.beginPath()
    context.arc(0, 0, size / 3.2, 0, Math.PI * 2)
    context.fill()
  } else if (piece.shape === 'square') {
    context.strokeStyle = piece.color
    context.lineWidth = size / 5
    context.lineJoin = 'round'
    context.strokeRect(-size / 4, -size / 4, size / 2, size / 2)
    context.fillRect(-size / 4, -size / 4, size / 2, size / 2)
  } else if (piece.shape === 'curl') {
    context.strokeStyle = piece.color
    context.lineWidth = size / 3.6
    context.lineCap = 'round'
    context.beginPath()
    context.moveTo(-size * 0.8, 0)
    context.bezierCurveTo(
      -size * 0.4,
      -size * 0.7,
      -size * 0.2,
      size * 0.7,
      size * 0.1,
      0,
    )
    context.bezierCurveTo(
      size * 0.3,
      -size * 0.5,
      size * 0.5,
      size * 0.3,
      size * 0.8,
      -size * 0.1,
    )
    context.stroke()
  } else if (piece.shape === 'bone') {
    const knob = size / 4
    context.fillRect(-size / 2, -knob / 2, size, knob)
    for (const [x, y] of [
      [-size / 2, -knob / 2],
      [-size / 2, knob / 2],
      [size / 2, -knob / 2],
      [size / 2, knob / 2],
    ]) {
      context.beginPath()
      context.arc(x, y, knob / 1.4, 0, Math.PI * 2)
      context.fill()
    }
  } else {
    context.beginPath()
    context.ellipse(0, size / 5, size / 3, size / 4, 0, 0, Math.PI * 2)
    context.fill()
    for (const [x, y] of [
      [-size / 3, -size / 6],
      [-size / 9, -size / 3],
      [size / 9, -size / 3],
      [size / 3, -size / 6],
    ]) {
      context.beginPath()
      context.arc(x, y, size / 9, 0, Math.PI * 2)
      context.fill()
    }
  }
  context.restore()
}
