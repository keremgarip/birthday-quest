import {motion, AnimatePresence, useReducedMotion} from 'motion/react'

import {Wind, CheckCircle2, Sparkles} from 'lucide-react'

import Card from '../common/Card'
import Button from '../common/Button'

import {celebrate} from '../../utils/celebrate'

function BirthdayCake({
  candlesBlown,
  reduceMotion,
}) {
  return (
    <svg
      viewBox="0 0 320 245"
      className="mx-auto w-full max-w-[340px]"
      aria-hidden="true"
    >

      <circle
        cx="160"
        cy="125"
        r="110"
        fill="var(--quest-primary)"
        opacity="0.035"
      />

      <circle
        cx="160"
        cy="125"
        r="85"
        fill="var(--quest-primary)"
        opacity="0.045"
      />

      <ellipse
        cx="160"
        cy="220"
        rx="120"
        ry="9"
        fill="var(--quest-primary)"
        opacity="0.14"
      />

      <ellipse
        cx="160"
        cy="211"
        rx="116"
        ry="13"
        fill="var(--quest-accent)"
      />

      <rect
        x="58"
        y="155"
        width="204"
        height="51"
        rx="9"
        fill="var(--quest-primary)"
      />

      <rect
        x="80"
        y="100"
        width="160"
        height="61"
        rx="9"
        fill="var(--quest-secondary)"
      />

      <path
        d="
          M58 164
          Q75 184 92 164
          T126 164
          T160 164
          T194 164
          T228 164
          T262 164
          V155H58Z
        "
        fill="var(--quest-accent)"
      />

      <path
        d="
          M80 109
          Q96 128 112 109
          T144 109
          T176 109
          T208 109
          T240 109
          V100H80Z
        "
        fill="var(--quest-accent)"
      />

      {[83, 115, 147, 179, 211, 243].map(x => (
        <circle
          key={x}
          cx={x}
          cy="189"
          r="4"
          fill="var(--quest-accent)"
        />
      ))}

      {[112, 160, 208].map((x, index) => (
        <g key={x}>

          <rect
            x={x - 5}
            y="58"
            width="10"
            height="42"
            rx="3"
            fill={
              index === 1
                ? 'var(--quest-accent)'
                : 'var(--quest-primary)'
            }
          />

          <path
            d={`
              M${x - 5} 65l10 7
              M${x - 5} 80l10 7
            `}
            stroke="#FFFFFF"
            strokeWidth="3"
            opacity="0.55"
          />

          <path
            d={`M${x} 58V52`}
            stroke="var(--quest-muted)"
            strokeWidth="2"
          />

          <AnimatePresence>

            {!candlesBlown && (
              <motion.g
                key="flame"
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        scale: [1, 0.88, 1.06, 1],
                        opacity: [1, 0.85, 1],
                      }
                }
                exit={{
                  opacity: 0,
                  scale: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.2,
                  repeat: 0,
                }}
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'bottom center',
                }}
              >

                <ellipse
                  cx={x}
                  cy="37"
                  rx="16"
                  ry="22"
                  fill="#FBBF24"
                  opacity="0.15"
                />

                <path
                  d={`
                    M${x} 16
                    Q${x - 20} 42 ${x} 49
                    Q${x + 18} 42 ${x} 16
                  `}
                  fill="#F59E0B"
                />

                <path
                  d={`
                    M${x} 30
                    Q${x - 8} 42 ${x} 46
                    Q${x + 8} 42 ${x} 30
                  `}
                  fill="#FFF2AD"
                />

              </motion.g>
            )}

          </AnimatePresence>

          {candlesBlown && (
            <motion.path
              d={`
                M${x} 48
                Q${x - 12} 37 ${x} 28
                T${x} 10
              `}
              fill="none"
              stroke="var(--quest-muted)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{
                opacity: reduceMotion ? 0 : 0.6,
                y: 0,
              }}
              animate={{
                opacity: 0,
                y: reduceMotion ? 0 : -12,
              }}
              transition={{
                duration: reduceMotion ? 0 : 2,
              }}
            />
          )}

        </g>
      ))}

    </svg>
  )
}

function MakeAWish({stage, data, stageState={}, onStageStateChange,}) {
    const {content} = stage
    const reduceMotion = useReducedMotion()
    const candlesBlown = stageState.candlesBlown ?? false

    function blowOutCandles() {
        if (candlesBlown) return

        onStageStateChange({
            candlesBlown: true,
        })

        celebrate(data.theme)
    }

    return(
        <Card glow className="flex flex-col items-center gap-6 text-center">
            <div className="flex items-center gap-2 text-quest-primary">
                <Sparkles size={16}/>

                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em]">
                    {content.eyebrow}
                </p>

                <Sparkles size={16}/>
            </div>

            <BirthdayCake candlesBlown={candlesBlown} reduceMotion={reduceMotion}/>

            <AnimatePresence mode="wait">
                <motion.div key={candlesBlown ? 'completed' : 'waiting'}
                            initial={reduceMotion ? false : {opacity: 0, y:10}}
                            animate={{opacity: 1, y:0,}}
                            exit={reduceMotion ? undefined : {opacity:0, y: -8}}
                            transition={{duration: reduceMotion ? 0 : 0.25,}}
                            className="space-y-3"
                            aria-live="polite">
                
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-quest-primary">
                    {candlesBlown ? content.completedHeading : content.heading}
                </h1>
                <p className="mx-auto max-w-md leading-relaxed text-quest-muted">
                    {candlesBlown ? content.completedDescription : content.description}
                </p>
                </motion.div>
            </AnimatePresence>

            {!candlesBlown ? (
                <Button size="lg" onClick={blowOutCandles} className="w-full sm:w-auto">
                    <Wind size={20}/>
                    {content.buttonLabel}
                </Button>
            ) : (
                <motion.div initial={reduceMotion ? false : {scale: 0.9, opacity: 0}}
                            animate={{scale: 1, opacity: 1,}}
                            className="flex items-center justify-center gap-2 rounded-xl border border-quest-border bg-quest-primary/10 px-6 py-4 font-semibold text-quest-primary">
                    <CheckCircle2 size={20}/>
                    {content.completedLabel}
                </motion.div>
            )}
            <p className="max-w-sm text-xs italis text-quest-muted">
                {content.hint}
            </p>
        </Card>
    )
}

export default MakeAWish
