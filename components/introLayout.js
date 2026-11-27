// Radii, spacing and periods are adjusted for a short, illustrative flyby.
export const bodies = [
  { id: 'sun', color: '#ff9443', radius: .128, wide: [.13, .59], tall: [.25, .43] },
  { id: 'mercury', color: '#a7a39b', radius: .010, wide: [.248, .627], tall: [.434, .455] },
  { id: 'venus', color: '#e7bd7e', radius: .019, wide: [.307, .600], tall: [.545, .483] },
  { id: 'earth', color: '#5b95df', radius: .024, wide: [.372, .566], tall: [.668, .52] },
  { id: 'mars', color: '#d27649', radius: .016, wide: [.435, .533], tall: [.795, .549] },
  { id: 'jupiter', color: '#d6a67d', radius: .077, wide: [.545, .537], tall: [.235, .635] },
  { id: 'saturn', color: '#d6bd92', radius: .060, wide: [.705, .507], tall: [.519, .705] },
  { id: 'uranus', color: '#89ccdf', radius: .029, wide: [.850, .452], tall: [.76, .748] },
  { id: 'neptune', color: '#7799e6', radius: .027, wide: [.928, .412], tall: [.883, .782] },
]

export const solarTexture = id => '/media/solar/' + id + '.webp'

export function flyby(width, height, time, pointer) {
  const tall = width / height < .93
  const size = Math.min(width * (tall ? .9 : .83), height * .96)
  return bodies.map((body, index) => {
    const [x, y] = tall ? body.tall : body.wide
    const phase = time * (.36 + .038 * index) + index * .67
    return {
      ...body,
      x: x * width + Math.sin(phase) * (3 + 9 * index / 8) + pointer.x * (5 + index),
      y: y * height + Math.sin(phase + .9) * 4 + pointer.y * (5 + index),
      size: Math.max(3, body.radius * size),
    }
  })
}
