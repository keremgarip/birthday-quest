import { useEffect, useRef } from "react";

import {motion, useReducedMotion} from 'motion/react'

import { CheckCircle2, Sparkles } from "lucide-react";

import Card from '../common/Card'
import { celebrate } from "../../utils/celebrate";

function FinalTrophy({ reduceMotion }) {
  return (
    <motion.svg
      viewBox="0 0 240 180"
      className="mx-auto w-full max-w-[240px]"
      aria-hidden="true"
      initial={
        reduceMotion
          ? false
          : { scale: 0.4, rotate: -12 }
      }
      animate={{
        scale: 1,
        rotate: 0,
      }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              type: 'spring',
              stiffness: 160,
              damping: 11,
            }
      }
    >

      <circle
        cx="120"
        cy="85"
        r="75"
        fill="#FACC15"
        opacity="0.08"
      />

      {Array.from({ length: 12 }, (_, index) => {
        const angle = index * Math.PI / 6

        return (
          <motion.line
            key={index}
            x1={120 + 65 * Math.cos(angle)}
            y1={85 + 65 * Math.sin(angle)}
            x2={120 + 78 * Math.cos(angle)}
            y2={85 + 78 * Math.sin(angle)}
            stroke="#EAB308"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.3, 0.8, 0.3] }
            }
            transition={{
              duration: 2,
              delay: index * 0.1,
              repeat: reduceMotion ? 0 : Infinity,
            }}
          />
        )
      })}

      <path
        d="
          M81 43H56V58Q56 87 86 87
          M159 43H184V58Q184 87 154 87
        "
        fill="none"
        stroke="#FACC15"
        strokeWidth="9"
        strokeLinejoin="round"
      />

      <path
        d="
          M81 30H159V79
          Q159 113 120 122
          Q81 113 81 79Z
        "
        fill="#EAB308"
      />

      <path
        d="M109 114H131V145H109Z"
        fill="#CA8A04"
      />

      <rect
        x="87"
        y="141"
        width="66"
        height="13"
        rx="4"
        fill="#FACC15"
      />

      <rect
        x="75"
        y="154"
        width="90"
        height="13"
        rx="4"
        fill="#A16207"
      />

      <path
        d="
          M120 42L129 62L151 65
          L135 80L139 102L120 91
          L101 102L105 80L89 65
          L111 62Z
        "
        fill="#FFF0B5"
      />

      <path
        d="M91 41V76"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.35"
      />

    </motion.svg>
  )
}

function QuestComplete({
  stage,
  data,
  stageState = {},
  onStageStateChange,
}) {
  const { content } = stage

  const reduceMotion = useReducedMotion()
  const celebrated = useRef(false)

  const hasCelebrated =
    stageState.celebrated ?? false

  const previousStages = data.stages.filter(
    item => item.enabled && item.id !== stage.id
  )

  useEffect(() => {
    if (hasCelebrated || celebrated.current) return

    const timer = setTimeout(() => {
      celebrated.current = true

      onStageStateChange({
        celebrated: true,
      })

      celebrate(data.theme)
    }, 400)

    return () => clearTimeout(timer)

  }, [
    data.theme,
    hasCelebrated,
    onStageStateChange,
  ])

  return (
    <Card glow className="
      flex flex-col items-center
      gap-6 text-center
    ">

      <div className="
        flex items-center justify-center
        gap-2 text-quest-primary
      ">
        <Sparkles
          size={16}
          className="shrink-0"
        />

        <p className="
          font-heading text-xs
          font-semibold uppercase
          tracking-[0.2em]
        ">
          {content.eyebrow}
        </p>

        <Sparkles
          size={16}
          className="shrink-0"
        />
      </div>

      <FinalTrophy reduceMotion={reduceMotion} />

      <div className="space-y-3">

        <h1 className="
          font-heading text-4xl sm:text-5xl
          font-bold text-quest-primary
        ">
          {stage.title}
        </h1>

        <p className="
          mx-auto max-w-md
          leading-relaxed text-quest-muted
        ">
          {content.description}
        </p>

      </div>

      <div className="
        w-full max-w-md space-y-4
        rounded-2xl border
        border-quest-border
        bg-quest-primary/5
        p-5 text-left
      ">

        <h2 className="
          font-heading text-sm
          font-semibold text-center
          uppercase tracking-wider
          text-quest-primary
        ">
          {content.summaryLabel}
        </h2>

        {previousStages.map((item, index) => (
          <motion.div
            key={item.id}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -8 }
            }
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
              delay: reduceMotion
                ? 0
                : Math.min(index * 0.1, 0.8),
            }}
            className="
              flex items-center gap-3
            "
          >
            <CheckCircle2
              size={18}
              className="
                shrink-0 text-quest-primary
              "
            />

            <span className="
              text-sm text-quest-text
            ">
              {item.title}
            </span>

          </motion.div>
        ))}

      </div>

      <div className="
        w-full space-y-3
        border-t border-quest-border
        pt-6
      ">

        <p className="
          text-base sm:text-lg
          font-semibold text-quest-text
        ">
          {content.closing}
        </p>

        <motion.h2
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.9 }
          }
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            delay: reduceMotion ? 0 : 0.5,
          }}
          className="
            font-heading text-3xl
            sm:text-4xl font-bold
            text-quest-primary
          "
        >
          {content.finalMessage}
        </motion.h2>

        <p className="
          text-xs italic text-quest-muted
        ">
          {content.signature}
        </p>

      </div>

    </Card>
  )
}

export default QuestComplete