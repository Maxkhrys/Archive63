import { useReducedMotion as useFramerReducedMotion } from 'framer-motion'

/**
 * Thin wrapper over Framer Motion's reduced-motion hook so every
 * animation in the app can branch on a single import.
 * Returns `true` when the user prefers reduced motion.
 */
export function useReducedMotion() {
  return useFramerReducedMotion() ?? false
}

export default useReducedMotion
