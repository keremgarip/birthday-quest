import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'

import Button from './Button'

function Navigation({
    navigation,
    isFirst,
    isLast,
    onNext,
    onBack,
    onRestart,
    nextDisabled = false,
}) {
    return (
        <nav className="flex items-center gap-3">
            {!isFirst && (
                <Button
                    variant="secondary"
                    onClick={onBack}>
                    <ArrowLeft size={18} />
                    {navigation.back}
                </Button>
            )}

            {isLast ? (
                <Button className="flex-1" onClick={onRestart}>
                    <RotateCcw size={18} />
                    {navigation.restart}
                </Button>
            ) : (
                <Button
                    className="flex-1"
                    onClick={onNext}
                    disabled={nextDisabled}
                >
                    {isFirst
                        ? navigation.start
                        : navigation.next}

                    <ArrowRight size={18} />
                </Button>
            )}
        </nav>
    )
}

export default Navigation