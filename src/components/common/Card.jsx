import { motion, useReducedMotion } from 'motion/react'

function Card({
  children,
  className = '',
  interactive = false,
  glow = false,
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      whileHover={
        interactive && !reduceMotion
          ? { y: -4 }
          : undefined
      }
      transition={{ duration: 0.2 }}
      className={`
        relative
        rounded-3xl
        border border-quest-border
        bg-quest-surface
        p-5 sm:p-8
        text-quest-text
        shadow-lg
        ${
          glow
            ? 'shadow-quest-glow/10 border-quest-primary/30'
            : 'shadow-black/5'
        }
        ${
          interactive
            ? 'transition-colors hover:border-quest-primary'
            : ''
        }
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}

export default Card