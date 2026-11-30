import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { CheckCircle2, Sparkles } from 'lucide-react'

import Card from '../common/Card'
import { celebrate } from '../../utils/celebrate'

function LevelUp({ stage, data }) {
  const content = stage.content
  const reduceMotion = useReducedMotion()
  const celebrated = useRef(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!celebrated.current) {
        celebrated.current = true
        celebrate(data.theme)
      }
    }, 450)

    return () => clearTimeout(timer)
  }, [data.theme])

  return (
    <Card
      glow
      className="
        flex flex-col items-center
        gap-5 text-center sm:gap-6
      "
    >

      <div className="flex items-center gap-2 text-quest-primary">
        <Sparkles size={16} />

        <p
          className="
            font-heading text-xs
            font-semibold uppercase
            tracking-[0.2em]
          "
        >
          {content.eyebrow}
        </p>

        <Sparkles size={16} />
      </div>

      <motion.svg
        viewBox="0 0 200 175"
        className="w-44 sm:w-52"
        aria-hidden="true"
        initial={
          reduceMotion
            ? false
            : { scale: 0.3, rotate: -25 }
        }
        animate={{ scale: 1, rotate: 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                type: 'spring',
                stiffness: 180,
                damping: 12,
              }
        }
      >
        <circle
          cx="100"
          cy="85"
          r="68"
          fill="var(--quest-primary)"
          opacity="0.08"
        />

        {Array.from({ length: 12 }, (_, index) => {
          const angle = index * Math.PI / 6

          return (
            <line
              key={index}
              x1={100 + 65 * Math.cos(angle)}
              y1={85 + 65 * Math.sin(angle)}
              x2={100 + 76 * Math.cos(angle)}
              y2={85 + 76 * Math.sin(angle)}
              stroke="var(--quest-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.5"
            />
          )
        })}

        <path
          d="M100 19L151 48V107L100 139L49 107V48Z"
          fill="var(--quest-primary)"
          stroke="var(--quest-secondary)"
          strokeWidth="4"
        />

        <path
          d="M100 29L141 53V102L100 128L59 102V53Z"
          fill="var(--quest-secondary)"
        />

        <path
          d="
            M100 43L111 67L138 70L118 88L124 116
            L100 102L76 116L82 88L62 70L89 67Z
          "
          fill="var(--quest-accent)"
          stroke="var(--quest-primary)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

      </motion.svg>

      {/* Main message */}
      <div className="space-y-3">

        <h1
          className="
            text-3xl sm:text-4xl
            font-heading font-bold
            text-quest-primary
          "
        >
          {content.heading}
        </h1>

        <p className="text-quest-muted">
          {content.description}
        </p>

      </div>

      <div
        className="
          w-full max-w-md space-y-3
          rounded-2xl border border-quest-border
          bg-quest-primary/5 p-4
        "
      >
        <div
          className="
            flex items-center justify-between
            text-sm font-semibold
            text-quest-primary
          "
        >
          <span>{content.xpLabel}</span>
          <span>100%</span>
        </div>

        <div
          className="
            h-3 overflow-hidden
            rounded-full bg-quest-border
          "
        >
          <motion.div
            initial={{ width: reduceMotion ? '100%' : '0%' }}
            animate={{ width: '100%' }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              ease: 'easeOut',
            }}
            className="
              h-full rounded-full
              bg-quest-primary
            "
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2">

        {content.rewards.map((reward, index) => (
          <motion.div
            key={reward}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reduceMotion ? 0 : 0.4 + index * 0.2,
              duration: reduceMotion ? 0 : 0.3,
            }}
            className="
              flex items-center gap-2
              rounded-full border border-quest-border
              bg-quest-primary/5
              px-3 py-2 text-xs
              text-quest-primary
            "
          >
            <CheckCircle2 size={14} />
            {reward}
          </motion.div>
        ))}

      </div>

    </Card>
  )
}

export default LevelUp