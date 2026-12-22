import { useEffect, useState } from 'react'

const MOVEMENT_KEYS = new Set([
  'w',
  'a',
  's',
  'd',
  'arrowup',
  'arrowleft',
  'arrowdown',
  'arrowright',
])

export default function useHeroControls() {
  const [pressedKeys, setPressedKeys] = useState(() => new Set())

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase()

      if (!MOVEMENT_KEYS.has(key)) {
        return
      }

      event.preventDefault()
      setPressedKeys((current) => {
        if (current.has(key)) {
          return current
        }

        const next = new Set(current)
        next.add(key)
        return next
      })
    }

    const handleKeyUp = (event) => {
      const key = event.key.toLowerCase()

      if (!MOVEMENT_KEYS.has(key)) {
        return
      }

      event.preventDefault()
      setPressedKeys((current) => {
        if (!current.has(key)) {
          return current
        }

        const next = new Set(current)
        next.delete(key)
        return next
      })
    }

    const clearKeys = () => setPressedKeys(new Set())

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', clearKeys)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', clearKeys)
    }
  }, [])

  return pressedKeys
}
