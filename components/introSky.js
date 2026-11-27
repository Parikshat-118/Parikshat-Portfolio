import { nightSkyPhoto } from './scenes'

const meteors = [
  { start: .58, duration: .54, x: .73, y: .29, angle: .52 },
  { start: 1.94, duration: .64, x: .38, y: .76, angle: -.30 },
]

export function createSky(canvas) {
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) return null
  const panorama = document.createElement('canvas')
  const source = new Image()
  let panoramaReady = false

  source.onload = () => {
    const grading = panorama.getContext('2d')
    if (!grading) return
    panorama.width = source.naturalWidth
    panorama.height = source.naturalHeight
    grading.drawImage(source, 0, 0)

    // Color blending keeps the photograph's dark sky and the shape of its dust lanes.
    const tint = grading.createLinearGradient(0, 0, panorama.width, 0)
    tint.addColorStop(0, '#366cbca0')
    tint.addColorStop(.28, '#667bd18c')
    tint.addColorStop(.42, '#ac62ad98')
    tint.addColorStop(.51, '#e0a66abc')
    tint.addColorStop(.60, '#c27397ab')
    tint.addColorStop(.70, '#7771d6b5')
    tint.addColorStop(.86, '#477bc0aa')
    tint.addColorStop(1, '#4c628f96')
    grading.globalCompositeOperation = 'color'
    grading.fillStyle = tint
    grading.fillRect(0, 0, panorama.width, panorama.height)
    panoramaReady = true
  }
  source.src = nightSkyPhoto

  let seed = 4128
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }
  const stars = Array.from({ length: 165 }, () => ({
    x: random(), y: random(), radius: .3 + random() ** 4 * .8,
    phase: random() * Math.PI * 2, speed: 1.6 + random() * 3,
  }))
  let vignette

  function resize(width, height, ratio) {
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    const radius = Math.hypot(width, height) / 2
    vignette = context.createRadialGradient(width / 2, height / 2, radius * .19, width / 2, height / 2, radius)
    vignette.addColorStop(0, '#02040800')
    vignette.addColorStop(.72, '#02040813')
    vignette.addColorStop(1, '#0102067a')
  }

  function drawPanorama(width, height, time, pointer) {
    if (!panoramaReady) return
    const tall = width < height
    const turn = tall ? .47 : -.25
    const sine = Math.abs(Math.sin(turn))
    const cosine = Math.cos(turn)
    const coverWidth = width * cosine + height * sine
    const coverHeight = height * cosine + width * sine
    const scale = Math.max(coverWidth / panorama.width, coverHeight / panorama.height) * (1.20 + time * .016)
    const drawWidth = panorama.width * scale
    const drawHeight = panorama.height * scale
    context.save()
    context.translate(width * .5 + pointer.x * 14 - time * 5, height * .46 + pointer.y * 9 + time * 2)
    context.rotate(turn + time * .005)
    context.drawImage(panorama, -drawWidth * (tall ? .60 : .55), -drawHeight * (tall ? .56 : .48), drawWidth, drawHeight)
    context.restore()
  }

  function drawMeteor(width, height, time, meteor) {
    const progress = (time - meteor.start) / meteor.duration
    if (progress <= 0 || progress >= 1) return
    const reach = Math.min(width, height) * .29
    const headX = width * meteor.x - reach * progress
    const headY = height * meteor.y + reach * progress * meteor.angle
    const tail = Math.sin(progress * Math.PI) * Math.min(109, reach * .75)
    const tailX = headX + tail
    const tailY = headY - tail * meteor.angle
    const light = context.createLinearGradient(tailX, tailY, headX, headY)
    light.addColorStop(0, '#f2f1ed00')
    light.addColorStop(.62, '#f2f1ed5e')
    light.addColorStop(1, '#fffdf5')
    context.globalAlpha = Math.sin(Math.PI * progress) ** .67 * .93
    context.strokeStyle = light
    context.lineWidth = 1.04
    context.beginPath()
    context.moveTo(tailX, tailY)
    context.lineTo(headX, headY)
    context.stroke()
    context.globalAlpha = 1
  }

  function paint(width, height, time, pointer) {
    context.fillStyle = '#040507'
    context.fillRect(0, 0, width, height)
    drawPanorama(width, height, time, pointer)
    context.fillStyle = '#f2f0ea'
    for (const star of stars) {
      const x = star.x * width + pointer.x * 13 - time * 4
      const y = star.y * height + pointer.y * 8 + time * 2
      context.globalAlpha = .11 + .54 * ((1 + Math.sin(star.phase + time * star.speed)) / 2) ** 1.6
      context.beginPath()
      context.arc(x, y, star.radius, 0, Math.PI * 2)
      context.fill()
    }
    context.globalAlpha = 1
    context.fillStyle = vignette
    context.fillRect(0, 0, width, height)
    for (const meteor of meteors) drawMeteor(width, height, time, meteor)
  }

  return { resize, paint }
}
