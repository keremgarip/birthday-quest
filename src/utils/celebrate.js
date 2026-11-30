import confetti from "canvas-confetti";

export function celebrate(theme) {
    confetti({
        particleCount: 100,
        spread: 80,
        startVelocity: 35,
        origin: {x:0.5, y: 0.65},
        colors: [
            theme.primary,
            theme.secondary,
            theme.accent,
            theme.text,
        ],
        disableForReducedMotion: true,
        zIndex: 100,
    })
}