import { SCENE_CONFIG } from '../core/config/gameConfig.js'

export function getTerrainVertexHeight(x, terrainY) {
  const distanceFromCenter = Math.min(
    1,
    Math.sqrt(x * x + terrainY * terrainY) / 13,
  )
  const edgeFade = 1 - distanceFromCenter * 0.22
  const height =
    (Math.sin(x * 0.72) + Math.cos(terrainY * 0.58)) * 0.18 +
    Math.sin((x + terrainY) * 0.34) * 0.12

  return height * edgeFade
}

function getBarycentricWeight(pointX, pointY, first, second, third) {
  const denominator =
    (second.y - third.y) * (first.x - third.x) +
    (third.x - second.x) * (first.y - third.y)

  if (denominator === 0) {
    return [1, 0, 0]
  }

  const firstWeight =
    ((second.y - third.y) * (pointX - third.x) +
      (third.x - second.x) * (pointY - third.y)) /
    denominator
  const secondWeight =
    ((third.y - first.y) * (pointX - third.x) +
      (first.x - third.x) * (pointY - third.y)) /
    denominator

  return [firstWeight, secondWeight, 1 - firstWeight - secondWeight]
}

function createWorldFace(first, second, third) {
  const vertices = [
    { x: first.x, y: getTerrainVertexHeight(first.x, first.y), z: -first.y },
    { x: second.x, y: getTerrainVertexHeight(second.x, second.y), z: -second.y },
    { x: third.x, y: getTerrainVertexHeight(third.x, third.y), z: -third.y },
  ]

  const edgeA = {
    x: vertices[1].x - vertices[0].x,
    y: vertices[1].y - vertices[0].y,
    z: vertices[1].z - vertices[0].z,
  }
  const edgeB = {
    x: vertices[2].x - vertices[0].x,
    y: vertices[2].y - vertices[0].y,
    z: vertices[2].z - vertices[0].z,
  }
  let normal = {
    x: edgeA.y * edgeB.z - edgeA.z * edgeB.y,
    y: edgeA.z * edgeB.x - edgeA.x * edgeB.z,
    z: edgeA.x * edgeB.y - edgeA.y * edgeB.x,
  }

  if (normal.y < 0) {
    normal = { x: -normal.x, y: -normal.y, z: -normal.z }
  }

  const normalLength = Math.hypot(normal.x, normal.y, normal.z)
  if (normalLength > 0) {
    normal = {
      x: normal.x / normalLength,
      y: normal.y / normalLength,
      z: normal.z / normalLength,
    }
  }

  return { vertices, normal }
}

export function getTerrainSurfaceAt(x, z) {
  const { width, depth, widthSegments, depthSegments } =
    SCENE_CONFIG.terrain
  const localY = -z
  const segmentWidth = width / widthSegments
  const segmentDepth = depth / depthSegments

  const clampedX = Math.max(-width / 2, Math.min(width / 2, x))
  const clampedLocalY = Math.max(
    -depth / 2,
    Math.min(depth / 2, localY),
  )

  const cellX = Math.max(
    0,
    Math.min(
      widthSegments - 1,
      Math.floor((clampedX + width / 2) / segmentWidth),
    ),
  )
  const cellY = Math.max(
    0,
    Math.min(
      depthSegments - 1,
      Math.floor((clampedLocalY + depth / 2) / segmentDepth),
    ),
  )

  const firstX = -width / 2 + cellX * segmentWidth
  const firstY = -depth / 2 + cellY * segmentDepth
  const secondX = firstX + segmentWidth
  const secondY = firstY + segmentDepth

  const u = (clampedX - firstX) / segmentWidth
  const v = (clampedLocalY - firstY) / segmentDepth
  let triangle
  let weights

  if (u + v <= 1) {
    triangle = [
      { x: firstX, y: firstY },
      { x: firstX, y: secondY },
      { x: secondX, y: firstY },
    ]
  } else {
    triangle = [
      { x: firstX, y: secondY },
      { x: secondX, y: secondY },
      { x: secondX, y: firstY },
    ]
  }

  weights = getBarycentricWeight(
    clampedX,
    clampedLocalY,
    triangle[0],
    triangle[1],
    triangle[2],
  )
  const face = createWorldFace(triangle[0], triangle[1], triangle[2])
  const height =
    weights[0] * face.vertices[0].y +
    weights[1] * face.vertices[1].y +
    weights[2] * face.vertices[2].y

  return {
    height,
    normal: face.normal,
    vertices: face.vertices,
  }
}

export function getTerrainHeightAt(x, z) {
  return getTerrainSurfaceAt(x, z).height
}
