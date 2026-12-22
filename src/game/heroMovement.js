export function normalizeDirection(direction) {
  const length = Math.hypot(direction.x, direction.z)

  if (length === 0) {
    return { x: 0, z: 0 }
  }

  return {
    x: direction.x / length,
    z: direction.z / length,
  }
}

export function calculateNewPosition(position, direction, speed, delta, bounds) {
  const normalized = normalizeDirection(direction)
  const movement = speed * Math.min(delta, 0.05)

  return {
    x: Math.max(
      bounds.minX,
      Math.min(bounds.maxX, position.x + normalized.x * movement),
    ),
    z: Math.max(
      bounds.minZ,
      Math.min(bounds.maxZ, position.z + normalized.z * movement),
    ),
  }
}

export function calculateOrientation(direction) {
  const normalized = normalizeDirection(direction)

  if (normalized.x === 0 && normalized.z === 0) {
    return null
  }

  return Math.atan2(normalized.x, normalized.z)
}

export function smoothRotation(current, target, delta, rotationSpeed) {
  if (target === null) {
    return current
  }

  let difference = target - current

  while (difference > Math.PI) difference -= Math.PI * 2
  while (difference < -Math.PI) difference += Math.PI * 2

  return current + difference * (1 - Math.exp(-rotationSpeed * delta))
}
