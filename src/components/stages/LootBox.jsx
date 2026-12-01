import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

import { PackageOpen, Gamepad2, HeartHandshake, Crown, Palette, Star, Trophy, Gift, Sparkles, Zap, CheckCircle2, HatGlasses, FaceSlightlySmiling } from 'lucide-react'

import Card from '../common/Card'
import { celebrate } from '../../utils/celebrate'

const rewardIcons = {
    game: Gamepad2,
    heart: HeartHandshake,
    fedora: HatGlasses,
    smile: FaceSlightlySmiling,
    crown: Crown,
    art: Palette,
    star: Star,
    trophy: Trophy,
    gift: Gift,
    sparkles: Sparkles,
    zap: Zap,
}

const rarityColors = {
    rare: {
        dark: '#60A5FA',
        light: '#1D4ED8',
    },
    epic: {
        dark: '#C084FC',
        light: '#7E22CE',
    },
    mythic: {
        dark: '#FB7185',
        light: '#BE185D',
    },
    legendary: {
        dark: '#FACC15',
        light: '#A16207',
    },
}

function RewardChest({ color, reduceMotion }) {
    return (
        <motion.svg viewBox="0 0 110 110" className="mx-auto w-24" aria-hidden="true"
            animate={
                reduceMotion
                    ? undefined
                    : { y: [0, -4, 0] }
            }
            transition={{
                duration: 2.5,
                repeat: reduceMotion ? 0 : Infinity,
                ease: 'easeInOut',
            }}>
            <circle cx="55" cy="55" r="48" fill={color} opacity="0.08" />
            <ellipse cx="55" cy="99" rx="35" ry="5" fill={color} opacity="0.15" />
            <rect x="16" y="40" width="78" height="54" rx="10" fill={color} opacity="0.75" />
            <rect x="10" y="28" width="90" height="24" rx="7" fill={color} />
            <rect x="46" y="28" width="18" height="66" fill="#FFFFFF" opacity="0.25" />
            <rect x="44" y="49" width="22" height="21" rx="5" fill="#FFFFFF" opacity="0.85" />
            <path d="M55 55V64" stroke={color} strokeWidth="4" strokeLinecap="round" />

            <path d="M25 58V81" stroke="#FFFFFF" strokeWidth="3" opacity="0.25" strokeLinecap="round" />

        </motion.svg>
    )
}

function LootBox({ stage, data, stageState = {}, onStageStateChange, }) {
    const { content } = stage
    const items = content.items ?? []
    const reduceMotion = useReducedMotion()

    const openedRewards = stageState.openedRewards ?? []

    const openedCount = items.filter(item =>
        openedRewards.includes(item.id)
    ).length

    const allOpened =
        items.length > 0 &&
        openedCount === items.length

    const themeMode = data.theme.name === 'orange-dark' ? 'dark' : 'light'

    const progress = items.length > 0 ? (openedCount / items.length) * 100 : 0

    function openReward(rewardId) {
        if (openedRewards.includes(rewardId)) return

        const updatedRewards = [
            ...openedRewards,
            rewardId,
        ]

        onStageStateChange({
            openedRewards: updatedRewards,
        })

        celebrate(data.theme)
    }

    return (
        <Card glow className="space-y-8">
            <div className="space-y-3 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-quest-primary/10">

                    <PackageOpen size={32} strokeWidth={1.5} className="text-quest-primary" />

                </div>
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-quest-primary">
                    {stage.title}
                </h1>
                <p className="text-quest-muted">
                    {content.description}
                </p>

            </div>
            <div className="space-y-3 rounded-2xl border border-quest-border bg-quest-primary/5 p-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-quest-muted">
                        {content.counterLabel}
                    </span>
                    <span className="font-semibold text-quest-primary tabular-nums">
                        {openedCount} / {items.length}
                    </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-quest-border"
                    role="progressbar"
                    aria-label={content.counterLabel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}>
                    <motion.div initial={false}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: reduceMotion ? 0 : 0.4, }}
                        className="h-full rounded-full bg-quest-primary" />
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {items.map((item, index) => {
                    const isOpened = openedRewards.includes(item.id)
                    const RewardIcon = rewardIcons[item.icon] ?? Star
                    const rarity = rarityColors[item.rarity] ?? rarityColors.rare
                    const color = rarity[themeMode]

                    return (
                        <motion.button key={item.id}
                            type="button"
                            disabled={isOpened}
                            onClick={() => openReward(item.id)}
                            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={isOpened || reduceMotion ? undefined : { y: -5 }}
                            whileTap={isOpened || reduceMotion ? undefined : { scale: 0.95 }}
                            transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : index * 0.1, }}
                            style={{ borderColor: `${color}55`, backgroundColor: `${color}0D`, }}
                            className="relative flex min-h-[260px] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border p-4 text-center">

                            <span className="font-heading text-xs font-semibold uppercase tracking-wider" style={{ color }}>
                                {content.rarityLabels[item.rarity]}
                            </span>

                            <AnimatePresence mode="wait">
                                {!isOpened ? (
                                    <motion.div key="closed"
                                        exit={reduceMotion ? undefined : { scale: 0.6, opacity: 0, }}
                                        className="space-y-3">

                                        <RewardChest color={color} reduceMotion={reduceMotion} />
                                        <p className="text-xs font-semibold" style={{ color }}>
                                            {content.openLabel}
                                        </p>
                                    </motion.div>
                                ) : (
                                    <motion.div key="opened"
                                        initial={reduceMotion ? false : { opacity: 0, scale: 0.5, }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: reduceMotion ? 0 : 0.35 }}
                                        className="flex flex-col items-center gap-3">

                                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border"
                                            style={{
                                                color,
                                                borderColor: `${color}55`,
                                                backgroundColor: `${color}20`,
                                            }}>
                                                <RewardIcon size={30}/>
                                        </div>

                                        <h2 className="font-heading text-lg font-bold text-quest-text">
                                            {item.title}
                                        </h2>
                                        <p className="text-sm leading-relaxed text-quest-muted">
                                            {item.description}
                                        </p>
                                        <span className="flex items-center gap-1 text-xs font-semibold" style={{color}}>
                                            <CheckCircle2 size={14}/>
                                            {content.claimedLabel}
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                        </motion.button>
                    )
                })}
            </div>
            {allOpened && (
                <motion.div
                    initial={
                        reduceMotion
                        ? false
                        : {opacity: 0, y: 10}
                    }
                    animate={{opacity: 1, y: 0}}
                    className="flex items-center justify-center gap-2 rounded-xl border border-quest-border bg-quest-primary/10 p-4 text-center font-semibold text-quest-primary">
                <CheckCircle2 size={20} className="shrink-0"/>
                {content.completedMessage}
                </motion.div>
            )}
            <p className="text-center text-xs italic text-quest-muted">
                {content.hint}
            </p>
        </Card>
    )
}

export default LootBox