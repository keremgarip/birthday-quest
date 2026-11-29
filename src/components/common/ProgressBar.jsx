import { motion, useReducedMotion } from 'motion/react'

function ProgressBar({
    currentIndex,
    totalStages,
    stageTitle,
    stepLabel
}) {
    const reduceMotion = useReducedMotion()

    return (
        <div className="w-full space-y-3">

            <div className="flex items-center justify-between gap-3">

                <span className="
                    font-heading text-xs sm:text-sm
                    font-semibold uppercase
                    tracking-[0.2em]
                    text-quest-primary">
                    Birthday Quest
                </span>

                <span className="font-heading text-sm tabular-nums text-quest-muted">
                    {String(currentIndex + 1).padStart(2, '0')}
                    {' / '}
                    {String(totalStages).padStart(2, '0')}
                </span>

            </div>

            <div className="flex gap-1.5"
                role="progressbar"
                aria-label={stepLabel}
                aria-valuemin={0}
                aria-valuemax={totalStages}
                aria-valuenow={currentIndex + 1}>
                {Array.from({ length: totalStages }, (_, index) => (
                    <div
                        key={index}
                        className="h-1.5 flex-1
                                 overflow-hidden rounded-full
                                 bg-quest-border">
                        <motion.div
                          initial={false}
                          animate={{
                            width: index <= currentIndex ? '100%' : '0%',
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.35,
                          }}
                          className={`
                            h-full rounded-full
                            ${
                                index === currentIndex
                                ? 'bg-quest-primary'
                                : 'bg-quest-primary/70'
                            }`} />
                    </div>
                ))}
            </div>

            <p className="text-center text-xs text-quest-muted">
                {stageTitle}
            </p>

        </div>
    )
}

export default ProgressBar