import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

import { MailOpen, CheckCircle2, Sparkles } from 'lucide-react'

import Card from '../common/Card'
import Button from '../common/Button'

function Envelope({ reduceMotion }) {
    return (
        <motion.svg
            viewBox="0 0 280 210"
            className="mx-auto w-full max-w-[300px]"
            aria-hidden="true"
            animate={
                reduceMotion
                    ? undefined
                    : { y: [0, -6, 0] }
            }
            transition={{
                duration: 3,
                repeat: reduceMotion ? 0 : Infinity,
                ease: 'easeInOut',
            }}
        >

            <circle
                cx="140"
                cy="103"
                r="96"
                fill="var(--quest-primary)"
                opacity="0.06"
            />

            <ellipse
                cx="140"
                cy="188"
                rx="96"
                ry="8"
                fill="var(--quest-primary)"
                opacity="0.12"
            />

            {[
                [30, 45],
                [239, 39],
                [255, 141],
                [44, 161],
                [140, 15],
            ].map(([x, y], index) => (
                <motion.path
                    key={index}
                    d={`M${x - 5} ${y}h10
              M${x} ${y - 5}v10`}
                    stroke="var(--quest-primary)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.5"
                    animate={
                        reduceMotion
                            ? undefined
                            : { opacity: [0.3, 0.8, 0.3] }
                    }
                    transition={{
                        duration: 2,
                        delay: index * 0.2,
                        repeat: reduceMotion ? 0 : Infinity,
                    }}
                />
            ))}

            <rect
                x="36"
                y="55"
                width="208"
                height="126"
                rx="10"
                fill="var(--quest-secondary)"
            />

            <path
                d="
          M36 65L140 137L244 65
          V171Q244 181 234 181
          H46Q36 181 36 171Z
        "
                fill="var(--quest-primary)"
            />

            <path
                d="M38 175L140 101L242 175"
                fill="var(--quest-secondary)"
                stroke="var(--quest-primary)"
                strokeWidth="1.5"
            />

            <path
                d="
          M36 62L128 132
          Q140 142 152 132
          L244 62Q244 55 234 55
          H46Q36 55 36 62Z
        "
                fill="var(--quest-accent)"
            />

            <circle
                cx="140"
                cy="132"
                r="20"
                fill="var(--quest-primary)"
                stroke="var(--quest-accent)"
                strokeWidth="2"
            />

            <path
                d="
          M140 120L144 128L153 130
          L146 136L147 145L140 140
          L133 145L134 136L127 130
          L136 128Z
        "
                fill="var(--quest-accent)"
            />

        </motion.svg>
    )
}

function Letter({ stage, stageState = {}, onStageStateChange, }) {
    const { content } = stage
    const reduceMotion = useReducedMotion()

    const isOpened = stageState.opened ?? false

    function openLetter() {
        if (isOpened) return

        onStageStateChange({
            opened: true,
        })
    }

    return (
        <Card glow className="space-y-6">
            <div className="space-y-3 text-center">
                <div className="flex items-center justify-center gap-2 text-quest-primary">
                    <Sparkles size={16} />

                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em]">
                        {content.eyebrow}
                    </p>

                    <Sparkles size={16} />

                    <h1 className="font-heading text-3xl sm:text-4xl font-bold text-quest-primary">
                        {stage.title}
                    </h1>
                </div>

                <AnimatePresence mode="wait">
                    {!isOpened ? (
                        <motion.div key="envelope"
                            initial={false}
                            exit={
                                reduceMotion ? { opacity: 1 }
                                    : { opacity: 0, scale: 0.85, y: -15 }
                            }
                            transition={{
                                duration: reduceMotion ? 0 : 0.3,
                            }}
                            className="flex flex-col items-center gap-6 text-center">

                            <Envelope reduceMotion={reduceMotion} />

                            <p className="max-w-md text-quest-muted leading-relaxed">
                                {content.description}
                            </p>

                            <Button size="lg" onClick={openLetter} className="w-full sm:w-auto">
                                <MailOpen size={20} />
                                {content.buttonLabel}
                            </Button>
                        </motion.div>
                    ) : (
                        <motion.div key="letter"
                            initial={
                                reduceMotion
                                    ? false
                                    : { opacity: 0, y: 25, scale: 0.97 }
                            }
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.5,
                                ease: 'easeOut',
                            }}
                            className="space-y-5">

                            <article className="relative overflow-hidden rounded-2xl border border-quest-border p-5 sm:p-8 shadow-lg"
                                style={{
                                    backgroundColor: 'var(--quest-paper)',
                                    color: 'var(--quest-ink)',
                                }}>

                                <div className="absolute inset-x-0 top-0 h-1.5 bg-quest-primary" />

                                <p className="text-right text-xs font-semibold opacity-65">
                                    {content.dateLabel}
                                </p>

                                <h2 className="mt-6 font-heading text-2xl sm:text-3xl font-semibold">
                                    {content.salutatio}
                                </h2>

                                <div className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.9] wrap-break-word">
                                    {content.paragraphs.map(
                                        (paragraph, index) => (
                                            <motion.p key={index}
                                                initial={
                                                    reduceMotion
                                                        ? false
                                                        : { opacity: 0, y: 8 }
                                                }
                                                animate={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                transition={{
                                                    duration: reduceMotion ? 0 : 0.4,
                                                    delay: reduceMotion ? 0
                                                        : Math.min(index * 0.12, 0.6),
                                                }}
                                                className="whitespace-pre-wrap">
                                                {paragraph}
                                            </motion.p>
                                        )
                                    )}
                                </div>

                                <div className="mt-8 space-y-2 border-t border-quest-primary/20 pt-6">
                                    <p className="italic">
                                        {content.closing}
                                    </p>

                                    <p className="font-heading text-xl font-semibold">
                                        {content.signature}
                                    </p>

                                </div>

                            </article>

                            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-quest-primary">
                                <CheckCircle2 size={18}/>
                                {content.openedLabel}
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </Card>
    )
}

export default Letter
