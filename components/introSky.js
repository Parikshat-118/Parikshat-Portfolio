import { solarTexture } from './introLayout'

const meteors = [
  [.21, .79, .17, .88, 1],
  [.62, .45, .22, .73, .8],
  [1.0, .92, .21, .78, 1],
  [1.9, .24, .28, .67, .65],
  [2.36, .85, .38, .86, 1],
  [2.49, .65, .10, .61, .65],
]
const starColors = ['#ebf3ff', '#e2efff', '#a6c6ff', '#ffd7b9']

export function createSky(canvas) {
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) return null
  let seed = 4128
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }
  const stars = Array.from({ length: 470 }, () => ({
    x: random(), y: random(), size: .43 + random() ** 3 * 1.32,
    phase: random() * 7, speed: .9 + random() * 3.5,
    color: starColors[Math.floor(random() * starColors.length)],
  }))

  const galaxy = new Image()
  galaxy.src = solarTexture('milky-way')

  function glow(x, y, radius, stops) {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
    for (const [position, color] of stops) gradient.addColorStop(position, color)
    context.fillStyle = gradient
    context.fillRect(x - radius, y - radius, 2 * radius, 2 * radius)
  }

  function drawOrbits(width, height, sun) {
    const maximum = Math.max(width, height)
    context.save()
    context.lineWidth = .8
    const tint = context.createLinearGradient(0, height, width, 0)
    tint.addColorStop(0, '#df874732')
    tint.addColorStop(.58, '#a3c4ff39')
    tint.addColorStop(1, '#a3c4ff00')
    context.strokeStyle = tint
    for (const fraction of [.19, .27, .36, .47, .59, .74, .93]) {
      const radius = maximum * fraction
      context.beginPath()
      context.ellipse(sun.x + radius * .40, sun.y - radius * .055, radius, radius * .22, -.245, 0, 2 * Math.PI)
      context.stroke()
    }
    context.restore()
  }

  function drawMeteor(time, w, h, [start, x, y, duration, strength]) {
    const progress = (time - start) / duration
    if (progress < 0 || progress > 1) return
    const distance = Math.min(w, h) * .42
    const headX = x * w - distance * progress
    const headY = y * h + distance * .56 * progress
    const tail = Math.sin(Math.PI * progress) * Math.min(145, w * .28)
    const tailX = headX + tail
    const tailY = headY - tail * .56
    const trail = context.createLinearGradient(tailX, tailY, headX, headY)
    trail.addColorStop(0, '#a1c2ff00')
    trail.addColorStop(.75, '#91beff66')
    trail.addColorStop(1, '#fff3dc')
    context.globalAlpha = Math.min(1, progress * 8, (1 - progress) * 7) * strength
    context.strokeStyle = trail
    context.lineWidth = 1.65
    context.beginPath()
    context.moveTo(tailX, tailY)
    context.lineTo(headX, headY)
    context.stroke()
    glow(headX, headY, 8, [[0, '#fff7e8'], [.22, '#b5cafa94'], [1, '#bacdfa00']])
    context.globalAlpha = 1
  }

  function drawDiscs(planets) {
    for (const { id, x, y, color, size } of planets) {
      if (id === 'saturn') {
        context.strokeStyle = '#e1c69dbd'
        context.lineWidth = size * .24
        context.beginPath()
        context.ellipse(x, y, size * 1.9, size * .58, -.28, 0, Math.PI * 2)
        context.stroke()
      }
      const lighting = context.createRadialGradient(x - size * .45, y - size * .32, 0, x, y, size * 1.08)
      lighting.addColorStop(0, color)
      lighting.addColorStop(.56, color)
      lighting.addColorStop(1, id === 'sun' ? '#eb5a19' : '#11131d')
      context.fillStyle = lighting
      context.beginPath()
      context.arc(x, y, size, 0, Math.PI * 2)
      context.fill()
    }
  }

  function resize(width, height, ratio) {
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  function paint(width, height, time, pointer, planets, textured) {
    context.fillStyle = '#070a17'
    context.fillRect(0, 0, width, height)
    glow(width * .72, height * .40, Math.max(width, height) * .69,
      [[0, '#2b1d4e68'], [.55, '#1c325775'], [1, '#14194400']])
    if (galaxy.complete && galaxy.naturalWidth) {
      context.save()
      context.translate(width * .53 + pointer.x * 12, height * .56 + pointer.y * 9)
      context.rotate(-.25 + time * -.006)
      const scale = Math.max(width / galaxy.width, height / galaxy.height) * 1.47
      const galaxyWidth = galaxy.width * scale
      const galaxyHeight = galaxy.height * scale
      context.globalAlpha = .83
      context.globalCompositeOperation = 'screen'
      context.drawImage(galaxy, -.58 * galaxyWidth - time * 5, -.49 * galaxyHeight, galaxyWidth, galaxyHeight)
      context.restore()
    }

    for (const star of stars) {
      const x = (star.x * width + pointer.x * star.size * 5 + width) % width
      const y = (star.y * height + pointer.y * star.size * 4 + height) % height
      context.fillStyle = star.color
      context.globalAlpha = .24 + .66 * ((Math.sin(star.phase + time * star.speed) + 1) / 2)
      context.fillRect(x, y, star.size, star.size)
      if (star.size > 1.56) {
        const radius = star.size * 2.35
        context.globalAlpha *= .32
        context.fillRect(x - radius, y + .43, radius * 2, .7)
        context.fillRect(x + .43, y - radius, .7, radius * 2)
      }
    }
    context.globalAlpha = 1

    const sun = planets[0]
    glow(sun.x, sun.y, sun.size * 3.1,
      [[0, '#ffd86bf5'], [.27, '#ffac42ce'], [.39, '#ef89295b'], [.67, '#da572c19'], [1, '#f45c2400']])
    drawOrbits(width, height, sun)
    for (const meteor of meteors) drawMeteor(time, width, height, meteor)
    if (!textured) drawDiscs(planets)
  }

  return { resize, paint }
}
