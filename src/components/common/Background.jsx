import { motion, useReducedMotion } from 'motion/react'
import { Sparkles } from 'lucide-react'

const particles = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  size: index % 5 === 0 ? 16 : 4,
  delay: (index % 6) * 0.5,
  duration: 4 + (index % 4),
}))

function Background() {
  const reduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Top glow */}
      <div
        className="
          absolute -top-40 -left-40
          h-96 w-96 rounded-full
          bg-quest-glow opacity-15 blur-[120px]
        "
      />

      {/* Bottom glow */}
      <div
        className="
          absolute -bottom-40 -right-40
          h-96 w-96 rounded-full
          bg-quest-secondary opacity-15 blur-[120px]
        "
      />

      {/* Decorative particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute text-quest-primary"
          style={{
            left: particle.left,
            top: particle.top,
          }}
          animate={
            reduceMotion
              ? { opacity: 0.25 }
              : {
                  y: [0, -12, 0],
                  opacity: [0.15, 0.45, 0.15],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: reduceMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        >
          {particle.size === 16 ? (
            <Sparkles size={16} strokeWidth={1.5} />
          ) : (
            <div className="h-1 w-1 rounded-full bg-current" />
          )}
        </motion.div>
      ))}
    </div>
  )
}

export default Background