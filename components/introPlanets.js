import { bodies, solarTexture } from './introLayout'

export function createPlanets(T, canvas) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setClearColor(0x000000, 0)
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, .1, 1500)
  camera.position.z = 900

  const geometry = new T.SphereGeometry(1, 48, 36)
  const loading = new T.TextureLoader()
  const textures = []
  const materials = []
  const source = new T.DirectionalLight(0xffdfbe, 2.12)
  source.position.set(-3, 1, 2)
  scene.add(source, new T.AmbientLight(0xa8bce2, .79), new T.HemisphereLight(0xa9cfff, 0x644254, .28))

  function texture(id) {
    const map = loading.load(solarTexture(id))
    map.colorSpace = T.SRGBColorSpace
    textures.push(map)
    return map
  }

  const meshes = bodies.map(body => {
    const map = texture(body.id)
    const material = body.id === 'sun'
      ? new T.MeshBasicMaterial({ map, color: 0xffce8a })
      : new T.MeshPhongMaterial({ map, shininess: body.id === 'earth' ? 12 : 5, specular: 0x151a24 })
    materials.push(material)
    const mesh = new T.Mesh(geometry, material)
    scene.add(mesh)
    return mesh
  })

  const ringGeometry = new T.RingGeometry(1.22, 2.12, 96, 5)
  const vertices = ringGeometry.attributes.position
  const uv = ringGeometry.attributes.uv
  for (let i = 0; i < vertices.count; i++) {
    const radius = Math.hypot(vertices.getX(i), vertices.getY(i))
    uv.setXY(i, (radius - 1.22) / .9, .5)
  }
  const ringMaterial = new T.MeshBasicMaterial({ map: texture('rings'), transparent: true,
    opacity: .86, side: T.DoubleSide, depthWrite: false, color: 0xe2c69b })
  materials.push(ringMaterial)
  const rings = new T.Mesh(ringGeometry, ringMaterial)
  rings.rotation.set(1.10, -.14, .20)
  scene.add(rings)

  function resize(width, height, ratio) {
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    camera.left = 0
    camera.right = width
    camera.top = height
    camera.bottom = 0
    camera.updateProjectionMatrix()
  }

  function render(width, height, time, planets) {
    for (const [index, planet] of planets.entries()) {
      const mesh = meshes[index]
      mesh.position.set(planet.x, height - planet.y, 0)
      mesh.scale.setScalar(planet.size)
      mesh.rotation.set(.08, 1.5 + index * .77 + time * (.15 + index * .012), index === 3 ? .29 : -.12)
      if (planet.id === 'saturn') {
        rings.position.copy(mesh.position)
        rings.scale.setScalar(planet.size)
      }
    }
    renderer.render(scene, camera)
  }

  function close() {
    geometry.dispose()
    ringGeometry.dispose()
    for (const material of materials) material.dispose()
    for (const map of textures) map.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
  return { resize, render, close }
}
