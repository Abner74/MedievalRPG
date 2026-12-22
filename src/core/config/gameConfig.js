export const GAME_TITLE = 'MedievalRPG'

export const SCENE_CONFIG = {
  camera: {
    position: [10, 12, 14],
    fov: 45,
    target: [0, 0, 0],
  },
  terrain: {
    width: 24,
    depth: 18,
    widthSegments: 12,
    depthSegments: 9,
    colors: [
      '#547a3a',
      '#66884a',
      '#769b55',
      '#4d7137',
      '#7f9c58',
    ],
    base: {
      width: 32,
      depth: 26,
      height: -0.48,
      color: '#9b9368',
    },
  },
  lighting: {
    hemisphereIntensity: 1.25,
    sunIntensity: 2,
    sunPosition: [8, 14, 10],
    shadowMapSize: 1024,
    shadowCamera: {
      left: -16,
      right: 16,
      top: 13,
      bottom: -13,
      near: 1,
      far: 40,
    },
  },
}
