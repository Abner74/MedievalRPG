import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SCENE_CONFIG } from '../../core/config/gameConfig.js'
import {
  calculateNewPosition,
  calculateOrientation,
  smoothRotation,
} from '../../game/heroMovement.js'
import { getTerrainSurfaceAt } from '../../world/terrainHeight.js'
import HeroModel from './HeroModel.jsx'
import useHeroControls from './useHeroControls.js'

export default function PlayerHero() {
  const positionGroupRef = useRef()
  const walkYawGroupRef = useRef()
  const terrainAlignmentRef = useRef()
  const pressedKeys = useHeroControls()
  const heroConfig = SCENE_CONFIG.hero
  const terrainConfig = SCENE_CONFIG.terrain
  const position = useRef(
    new THREE.Vector3(
      heroConfig.initialPosition[0],
      heroConfig.initialPosition[1],
      heroConfig.initialPosition[2],
    ),
  )
  const rotation = useRef(heroConfig.initialRotation)
  const alignmentQuaternion = useRef(new THREE.Quaternion())
  const yawQuaternion = useRef(new THREE.Quaternion())
  const targetYawQuaternion = useRef(new THREE.Quaternion())
  const targetAlignmentQuaternion = useRef(new THREE.Quaternion())
  const combinedQuaternion = useRef(new THREE.Quaternion())
  const normalLocal = useRef(new THREE.Vector3(0, 1, 0))
  const normalWorld = useRef(new THREE.Vector3(0, 1, 0))
  const yawInverse = useRef(new THREE.Quaternion())
  const forwardLocal = useRef(new THREE.Vector3())
  const rightLocal = useRef(new THREE.Vector3())
  const basisMatrix = useRef(new THREE.Matrix4())
  const supportPoint = useRef(new THREE.Vector3())

  useFrame((_, frameDelta) => {
    if (
      !positionGroupRef.current ||
      !walkYawGroupRef.current ||
      !terrainAlignmentRef.current
    ) {
      return
    }

    const delta = Math.min(frameDelta, heroConfig.maxDelta)
    const direction = {
      x:
        (pressedKeys.has('d') || pressedKeys.has('arrowright') ? 1 : 0) -
        (pressedKeys.has('a') || pressedKeys.has('arrowleft') ? 1 : 0),
      z:
        (pressedKeys.has('s') || pressedKeys.has('arrowdown') ? 1 : 0) -
        (pressedKeys.has('w') || pressedKeys.has('arrowup') ? 1 : 0),
    }

    const bounds = {
      minX: -terrainConfig.width / 2 + heroConfig.boundsMargin,
      maxX: terrainConfig.width / 2 - heroConfig.boundsMargin,
      minZ: -terrainConfig.depth / 2 + heroConfig.boundsMargin,
      maxZ: terrainConfig.depth / 2 - heroConfig.boundsMargin,
    }
    const nextPosition = calculateNewPosition(
      position.current,
      direction,
      heroConfig.speed,
      delta,
      bounds,
    )

    position.current.x = nextPosition.x
    position.current.z = nextPosition.z

    const targetRotation = calculateOrientation(direction)
    rotation.current = smoothRotation(
      rotation.current,
      targetRotation,
      delta,
      heroConfig.rotationSpeed,
    )

    targetYawQuaternion.current.setFromAxisAngle(
      new THREE.Vector3(0, 1, 0),
      rotation.current,
    )
    yawQuaternion.current.slerp(
      targetYawQuaternion.current,
      1 - Math.exp(-heroConfig.rotationSpeed * delta),
    )
    walkYawGroupRef.current.quaternion.copy(yawQuaternion.current)

    const surface = getTerrainSurfaceAt(
      position.current.x,
      position.current.z,
    )
    normalWorld.current.set(
      surface.normal.x,
      surface.normal.y,
      surface.normal.z,
    )

    yawInverse.current.copy(yawQuaternion.current).invert()
    normalLocal.current
      .copy(normalWorld.current)
      .applyQuaternion(yawInverse.current)
      .normalize()

    forwardLocal.current.set(0, 0, 1)
    forwardLocal.current.addScaledVector(
      normalLocal.current,
      -forwardLocal.current.dot(normalLocal.current),
    )
    if (forwardLocal.current.lengthSq() < 0.0001) {
      forwardLocal.current.set(0, 0, 1)
    }
    forwardLocal.current.normalize()

    rightLocal.current
      .crossVectors(normalLocal.current, forwardLocal.current)
      .normalize()
    forwardLocal.current
      .crossVectors(rightLocal.current, normalLocal.current)
      .normalize()

    basisMatrix.current.makeBasis(
      rightLocal.current,
      normalLocal.current,
      forwardLocal.current,
    )
    targetAlignmentQuaternion.current.setFromRotationMatrix(
      basisMatrix.current,
    )
    alignmentQuaternion.current.slerp(
      targetAlignmentQuaternion.current,
      1 -
        Math.exp(
          -(heroConfig.alignmentSpeed ?? 10) * delta,
        ),
    )
    terrainAlignmentRef.current.quaternion.copy(
      alignmentQuaternion.current,
    )

    combinedQuaternion.current
      .copy(yawQuaternion.current)
      .multiply(alignmentQuaternion.current)
    let supportOffsetSum = 0
    for (const foot of heroConfig.footSupportPoints) {
      supportPoint.current.set(foot.x, 0, foot.z)
      supportPoint.current.applyQuaternion(
        combinedQuaternion.current,
      )

      supportOffsetSum +=
        surface.height -
        (
          normalWorld.current.x * supportPoint.current.x +
          normalWorld.current.y * supportPoint.current.y +
          normalWorld.current.z * supportPoint.current.z
        ) /
          normalWorld.current.y
    }
    position.current.y =
      supportOffsetSum / heroConfig.footSupportPoints.length
    positionGroupRef.current.position.copy(position.current)
  })

  return (
    <group ref={positionGroupRef} castShadow>
      <group ref={walkYawGroupRef}>
        <group ref={terrainAlignmentRef}>
          <HeroModel />
        </group>
      </group>
    </group>
  )
}
