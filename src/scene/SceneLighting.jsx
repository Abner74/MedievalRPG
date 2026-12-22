import { SCENE_CONFIG } from '../core/config/gameConfig.js'

export default function SceneLighting() {
  const { lighting } = SCENE_CONFIG
  const shadowCamera = lighting.shadowCamera

  return (
    <>
      <hemisphereLight
        intensity={lighting.hemisphereIntensity}
        color="#dcecff"
        groundColor="#7a7045"
      />
      <directionalLight
        castShadow
        position={lighting.sunPosition}
        intensity={lighting.sunIntensity}
        color="#fff2ca"
        shadow-mapSize-width={lighting.shadowMapSize}
        shadow-mapSize-height={lighting.shadowMapSize}
        shadow-camera-left={shadowCamera.left}
        shadow-camera-right={shadowCamera.right}
        shadow-camera-top={shadowCamera.top}
        shadow-camera-bottom={shadowCamera.bottom}
        shadow-camera-near={shadowCamera.near}
        shadow-camera-far={shadowCamera.far}
        shadow-bias={-0.0002}
      />
    </>
  )
}
