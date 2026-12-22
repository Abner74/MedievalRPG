import { useMemo } from 'react'
import * as THREE from 'three'
import { SCENE_CONFIG } from '../core/config/gameConfig.js'

function createTerrainGeometry() {
  const { width, depth, widthSegments, depthSegments, colors: colorStrings } =
    SCENE_CONFIG.terrain
  const baseGeometry = new THREE.PlaneGeometry(
    width,
    depth,
    widthSegments,
    depthSegments,
  )
  const geometry = baseGeometry.toNonIndexed()
  baseGeometry.dispose()

  const positions = geometry.attributes.position
  const terrainColors = colorStrings.map(
    (color) => new THREE.Color(color),
  )
  const colorValues = new Float32Array(positions.count * 3)

  for (let vertex = 0; vertex < positions.count; vertex += 1) {
    const x = positions.getX(vertex)
    const y = positions.getY(vertex)
    const distanceFromCenter = Math.min(
      1,
      Math.sqrt(x * x + y * y) / 13,
    )
    const edgeFade = 1 - distanceFromCenter * 0.22
    const height =
      (Math.sin(x * 0.72) + Math.cos(y * 0.58)) * 0.18 +
      Math.sin((x + y) * 0.34) * 0.12

    positions.setZ(vertex, height * edgeFade)
  }

  for (let index = 0; index < positions.count; index += 3) {
    const faceHeight =
      (positions.getZ(index) +
        positions.getZ(index + 1) +
        positions.getZ(index + 2)) /
      3
    const faceX =
      (positions.getX(index) +
        positions.getX(index + 1) +
        positions.getX(index + 2)) /
      3
    const faceY =
      (positions.getY(index) +
        positions.getY(index + 1) +
        positions.getY(index + 2)) /
      3

    const colorIndex =
      Math.abs(
        Math.floor(faceX * 0.73 + faceY * 0.91 + faceHeight * 2),
      ) % terrainColors.length
    const faceColor = terrainColors[colorIndex]

    for (let vertex = index; vertex < index + 3; vertex += 1) {
      const colorOffset = vertex * 3
      colorValues[colorOffset] = faceColor.r
      colorValues[colorOffset + 1] = faceColor.g
      colorValues[colorOffset + 2] = faceColor.b
    }
  }

  geometry.setAttribute(
    'color',
    new THREE.Float32BufferAttribute(colorValues, 3),
  )
  geometry.computeVertexNormals()
  geometry.rotateX(-Math.PI / 2)

  return geometry
}

export default function LowPolyTerrain() {
  const geometry = useMemo(() => createTerrainGeometry(), [])
  const { base } = SCENE_CONFIG.terrain

  return (
    <group>
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial
          vertexColors
          flatShading
          roughness={0.92}
          metalness={0}
        />
      </mesh>
      <mesh
        receiveShadow
        position={[0, base.height, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[base.width, base.depth]} />
        <meshStandardMaterial color={base.color} roughness={1} />
      </mesh>
    </group>
  )
}
