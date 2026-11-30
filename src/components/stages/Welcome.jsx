import { motion, useReducedMotion } from 'motion/react'
import { CalendarDays } from 'lucide-react'

import Card from '../common/Card'

function Welcome({ stage }) {
  const content = stage.content
  const reduceMotion = useReducedMotion()

  return (
    <Card
      glow
      className="
        flex flex-col items-center
        gap-5 text-center sm:gap-6
      "
    >
      <p
        className="
          text-xs font-heading font-semibold
          uppercase tracking-[0.25em]
          text-quest-primary
        "
      >
        {content.eyebrow}
      </p>

      <div className="relative w-full max-w-[260px]">

        <motion.svg
          viewBox="0 0 240 210"
          className="w-full"
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -7, 0] }
          }
          transition={{
            duration: 3,
            repeat: reduceMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        >
          <circle
            cx="120"
            cy="108"
            r="89"
            fill="var(--quest-primary)"
            opacity="0.06"
          />

          <circle
            cx="120"
            cy="108"
            r="70"
            fill="var(--quest-primary)"
            opacity="0.06"
          />

          <ellipse
            cx="120"
            cy="192"
            rx="67"
            ry="8"
            fill="var(--quest-primary)"
            opacity="0.12"
          />

          {[
            [31, 61],
            [199, 46],
            [38, 149],
            [195, 142],
            [120, 15],
            [65, 22],
            [177, 181],
          ].map(([x, y], index) => (
            <motion.path
              key={index}
              d={`
                M ${x} ${y - 6}
                Q ${x + 1} ${y - 1} ${x + 6} ${y}
                Q ${x + 1} ${y + 1} ${x} ${y + 6}
                Q ${x - 1} ${y + 1} ${x - 6} ${y}
                Q ${x - 1} ${y - 1} ${x} ${y - 6}
              `}
              fill="var(--quest-primary)"
              opacity="0.5"
              animate={
                reduceMotion
                  ? undefined
                  : { opacity: [0.3, 0.9, 0.3] }
              }
              transition={{
                duration: 2,
                delay: index * 0.2,
                repeat: reduceMotion ? 0 : Infinity,
              }}
            />
          ))}

          <rect
            x="61"
            y="91"
            width="118"
            height="92"
            rx="8"
            fill="var(--quest-primary)"
          />

          <path
            d="M61 104H179V118H61Z"
            fill="#000000"
            opacity="0.09"
          />

          <rect
            x="109"
            y="91"
            width="22"
            height="92"
            fill="var(--quest-accent)"
          />

          <motion.g
            exit={
              reduceMotion
                ? undefined
                : {
                    y: -36,
                    rotate: -8,
                    opacity: 0,
                  }
            }
            transition={{ duration: 0.25 }}
          >
            <path
              d="
                M120 78
                C68 76 71 20 101 39
                Q117 50 120 78
                M120 78
                C172 76 169 20 139 39
                Q123 50 120 78
              "
              stroke="var(--quest-accent)"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
            />

            <rect
              x="51"
              y="75"
              width="138"
              height="28"
              rx="5"
              fill="var(--quest-secondary)"
            />

            <rect
              x="109"
              y="75"
              width="22"
              height="28"
              fill="var(--quest-accent)"
            />
          </motion.g>

          <path
            d="M70 123V167"
            stroke="#FFFFFF"
            strokeWidth="3"
            opacity="0.2"
            strokeLinecap="round"
          />

        </motion.svg>
      </div>

      <div className="space-y-3">
        <h1
          className="
            font-heading text-3xl sm:text-5xl
            font-bold text-quest-primary
          "
        >
          {content.heading}
        </h1>

        <p
          className="
            mx-auto max-w-md
            text-base sm:text-lg
            text-quest-muted
          "
        >
          {content.description}
        </p>
      </div>

      <div
        className="
          inline-flex items-center gap-2
          rounded-full border border-quest-border
          bg-quest-primary/5
          px-4 py-2
          text-sm text-quest-primary
        "
      >
        <CalendarDays size={16} />
        {content.dateLabel}
      </div>

      <p className="max-w-sm text-sm italic text-quest-muted">
        {content.hint}
      </p>

    </Card>
  )
}

export default Welcome