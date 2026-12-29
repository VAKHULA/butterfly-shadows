import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { GUI } from 'three/addons/libs/lil-gui.module.min.js'

const WINGS = 10
const SPREAD = 6 // side of the square the wings are scattered over
const WALL = 10 // side of the wall
const LIGHT_SWING = 3 // how far the lights move to each side
const BULB_SWING = 0.5 // how far the bulb tilts, in radians
const FOV = 45
const DISTANCE = 15 // from the camera to the wall
const MIN_VIEW_WIDTH = 7.5 // narrow screens zoom out until this much of the wall fits

const colors = { light1: '#ffbf00', light2: '#06a8c4' }

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200)
camera.position.z = DISTANCE

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
document.getElementById('scene').append(renderer.domElement)

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true

const white = new THREE.MeshStandardMaterial({ color: 'white' })

const wall = new THREE.Mesh(new THREE.PlaneGeometry(WALL, WALL), white)
wall.receiveShadow = true
scene.add(wall)

function addLight(color) {
  const light = new THREE.PointLight(color, 30)
  light.position.set(0, -2, 4)
  light.castShadow = true
  scene.add(light)
  return light
}

const light1 = addLight(colors.light1)
const light2 = addLight(colors.light2)

const gui = new GUI({ title: 'Colours' })
gui.addColor(colors, 'light1').name('Light 1').onChange((color) => light1.color.set(color))
gui.addColor(colors, 'light2').name('Light 2').onChange((color) => light2.color.set(color))
if (window.innerWidth < 600) gui.close()

// The bulb hangs from this point and swings around it.
const pendulum = new THREE.Group()
pendulum.position.y = 3
scene.add(pendulum)

function resize() {
  const { innerWidth: width, innerHeight: height } = window
  const viewHeight = 2 * DISTANCE * Math.tan(THREE.MathUtils.degToRad(FOV / 2))
  camera.aspect = width / height
  camera.zoom = Math.min(1, (viewHeight * camera.aspect) / MIN_VIEW_WIDTH)
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(width, height)
}

window.addEventListener('resize', resize)
resize()

renderer.setAnimationLoop((time) => {
  const swing = Math.sin(time / 1000)
  pendulum.rotation.z = swing * BULB_SWING
  light1.position.x = swing * LIGHT_SWING
  light2.position.x = -swing * LIGHT_SWING // the opposite way, so each wing gets a shadow on both sides
  controls.update()
  renderer.render(scene, camera)
})

const random = (range) => (Math.random() - 0.5) * range

try {
  const loader = new GLTFLoader()
  const [bulb, wing] = await Promise.all([
    loader.loadAsync('assets/bulb.glb'),
    loader.loadAsync('assets/wing.glb')
  ])

  bulb.scene.position.z = 3
  bulb.scene.scale.setScalar(4)
  pendulum.add(bulb.scene)

  // Only one wing each: it sticks out of the wall, and the lights draw the pair.
  const { geometry } = wing.scene.getObjectByName('Plane')
  for (let i = 0; i < WINGS; i++) {
    const mesh = new THREE.Mesh(geometry, white)
    mesh.position.set(random(SPREAD), random(SPREAD), 0)
    mesh.rotation.set(-Math.PI / 2, random(1), Math.PI / 2)
    mesh.scale.setScalar(0.5)
    mesh.castShadow = true
    scene.add(mesh)
  }
} catch (error) {
  console.error('Could not load the models:', error)
}
