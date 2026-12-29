import * as THREE from 'three'

const CORD = 3.9 // from the hook to the socket
const FILAMENT_LOOPS = 6

// A round part, turned like on a lathe from [radius, height] pairs.
function turned(profile, material) {
  const points = profile.map(([radius, y]) => new THREE.Vector2(radius, y))
  return new THREE.Mesh(new THREE.LatheGeometry(points, 48), material)
}

function createGlass() {
  const profile = new THREE.SplineCurve(
    [[0.1, 0], [0.105, -0.1], [0.17, -0.32], [0.235, -0.58], [0.215, -0.8], [0.12, -0.93], [0.001, -0.97]]
      .map(([radius, y]) => new THREE.Vector2(radius, y))
  )
  const material = new THREE.MeshPhysicalMaterial({
    color: '#ffe9cf',
    roughness: 0.12,
    ior: 1.46,
    transmission: 1,
    side: THREE.DoubleSide
  })
  return new THREE.Mesh(new THREE.LatheGeometry(profile.getPoints(40), 48), material)
}

// A wire that zigzags up and down around the middle of the bulb.
function createFilament() {
  const points = []
  for (let i = 0; i < FILAMENT_LOOPS * 2; i++) {
    const angle = (i / (FILAMENT_LOOPS * 2)) * Math.PI * 2
    const top = i % 2 === 0
    const radius = top ? 0.045 : 0.1
    points.push(new THREE.Vector3(Math.cos(angle) * radius, top ? -0.22 : -0.72, Math.sin(angle) * radius))
  }
  const path = new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.3)
  const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.42, 0.1).multiplyScalar(14) })
  return new THREE.Mesh(new THREE.TubeGeometry(path, 240, 0.007, 6, true), material)
}

function createGlow() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, 'rgb(255 190 110 / 0.9)')
  gradient.addColorStop(0.25, 'rgb(255 160 70 / 0.35)')
  gradient.addColorStop(0.6, 'rgb(255 150 60 / 0.07)')
  gradient.addColorStop(1, 'rgb(255 140 50 / 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 128, 128)

  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  const material = new THREE.SpriteMaterial({ map, blending: THREE.AdditiveBlending, depthWrite: false })
  const glow = new THREE.Sprite(material)
  glow.scale.setScalar(1.5)
  glow.position.y = -0.5
  return glow
}

// The lamp hangs down from y = 0, so turning it swings it around the hook.
export function createLamp() {
  const lamp = new THREE.Group()
  const plastic = new THREE.MeshStandardMaterial({ color: '#17130f', roughness: 0.35 })
  const brass = new THREE.MeshStandardMaterial({ color: '#b08a4a', roughness: 0.35 })

  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, CORD, 8), plastic)
  cord.position.y = -CORD / 2

  const socket = turned(
    [[0.115, -0.3], [0.13, -0.28], [0.13, -0.12], [0.115, -0.1], [0.115, -0.06], [0.05, 0], [0.025, 0.06], [0.001, 0.06]],
    plastic
  )
  socket.position.y = -CORD

  const collar = turned([[0.098, -0.05], [0.108, -0.04], [0.108, 0]], brass)
  collar.position.y = -CORD - 0.3

  const bulb = new THREE.Group()
  bulb.position.y = -CORD - 0.32
  bulb.add(createGlass(), createFilament(), createGlow())

  lamp.add(cord, socket, collar, bulb)
  return lamp
}
