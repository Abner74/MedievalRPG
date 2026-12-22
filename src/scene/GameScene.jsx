import { Canvas } from '@react-three/fiber'
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { SCENE_CONFIG } from '../core/config/gameConfig.js'
import LowPolyTerrain from '../world/LowPolyTerrain.jsx'
import SceneLighting from './SceneLighting.jsx'

function CameraSetup() {
  const camera = useThree((state) => state.camera)
  const { target } = SCENE_CONFIG.camera

  useEffect(() => {
    camera.lookAt(target[0], target[1], target[2])
  }, [camera, target])

  return null
}

export default function GameScene() {
  const { camera } = SCENE_CONFIG

  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      frameloop="always"
      shadows="pcf"
      gl={{ antialias: true }}
      camera={{
        position: camera.position,
        fov: camera.fov,
        near: 0.1,
        far: 100,
      }}
    >
      <color attach="background" args={['#b9d7df']} />
      <CameraSetup />
      <fog attach="fog" args={['#b9d7df', 24, 44]} />
      <SceneLighting />
      <LowPolyTerrain />
    </Canvas>
  )
}
