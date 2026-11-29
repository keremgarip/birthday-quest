import { useState } from "react"

export function useQuest(stages) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [attempt, setAttempt] = useState(0)

    const activeStages = stages.filter(stage => stage.enabled)

    const totalStages = activeStages.length
    const currentStage = activeStages[currentIndex]

    const isFirst = currentIndex === 0
    const isLast = currentIndex === totalStages - 1

    const progress = totalStages > 0
       ? ((currentIndex + 1) / totalStages) * 100
       : 0
       
    function goNext() {
        setCurrentIndex(previous =>
            Math.min(previous + 1, Math.max(0, totalStages - 1))
        )
    }

    function goBack() {
        setCurrentIndex(previous =>
            Math.max(previous - 1, 0)
        )
    }

    function restart() {
        setCurrentIndex(0)
        setAttempt(previous => previous + 1)
    }

    return {
        activeStages,
        currentStage,
        currentIndex,
        totalStages,
        isFirst,
        isLast,
        progress,
        attempt,
        goNext,
        goBack,
        restart,
    }
}