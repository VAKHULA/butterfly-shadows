import * as THREE from 'three'

const THICKNESS = 0.02

// One butterfly wing, fore and hind together. It is drawn flat: x goes away
// from the body, y goes up, and the body would be at x = 0.
function outline() {
  const wing = new THREE.Shape()
  wing.moveTo(0, 0.06)

  // Fore wing: leading edge, rounded tip, outer edge
  wing.bezierCurveTo(0.3, 0.42, 0.78, 0.8, 1.14, 0.82)
  wing.bezierCurveTo(1.27, 0.82, 1.27, 0.68, 1.2, 0.54)
  wing.bezierCurveTo(1.1, 0.36, 1.09, 0.2, 1.02, 0.04)
  wing.bezierCurveTo(0.95, -0.1, 0.78, -0.12, 0.62, -0.1)

  // Hind wing: round top, wavy outer edge, back to the body
  wing.bezierCurveTo(0.8, -0.14, 0.94, -0.26, 0.93, -0.4)
  wing.quadraticCurveTo(0.95, -0.5, 0.87, -0.56)
  wing.quadraticCurveTo(0.88, -0.68, 0.77, -0.72)
  wing.quadraticCurveTo(0.75, -0.84, 0.62, -0.85)
  wing.bezierCurveTo(0.42, -0.9, 0.16, -0.5, 0, -0.08)

  return wing
}

export function createWingGeometry() {
  const geometry = new THREE.ExtrudeGeometry(outline(), { depth: THICKNESS, bevelEnabled: false, curveSegments: 16 })
  geometry.translate(0, 0, -THICKNESS / 2)
  geometry.rotateY(-Math.PI / 2) // stand it on the wall: x now points at the viewer
  return geometry
}
