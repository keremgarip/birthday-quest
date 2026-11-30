import { motion, useReducedMotion } from 'motion/react'

import {
  Trophy,
  HeartHandshake,
  Bird,
  MessagesSquare,
  UsersRound,
  Swords,
  Flag,
  Palette,
  Cake,
  Star,
  Crown,
  Gamepad2,
  Heart,
  Sparkles,
  Zap,
  Award,
  Camera,
  Laugh,
  Globe,
  Gift,
  CheckCircle2,
} from 'lucide-react'

import Card from '../common/Card'

const achievementIcons = {
  friendship: HeartHandshake,
  twitter: Bird,
  discord: MessagesSquare,
  duo: UsersRound,
  trophy: Trophy,
  swords: Swords,
  flag: Flag,
  art: Palette,
  cake: Cake,
  star: Star,
  crown: Crown,
  game: Gamepad2,
  heart: Heart,
  sparkles: Sparkles,
  zap: Zap,
  award: Award,
  camera: Camera,
  laugh: Laugh,
  globe: Globe,
  gift: Gift,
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

function Achievements({ stage, data }) {
  const { content } = stage
  const reduceMotion = useReducedMotion()

  const themeMode =
    data.theme.name === 'orange-dark'
      ? 'dark'
      : 'light'

  return (
    <Card glow className="space-y-8">

      <div className="space-y-3 text-center">

        <div className="
          mx-auto flex h-16 w-16
          items-center justify-center
          rounded-full bg-quest-primary/10
        ">
          <Trophy
            size={32}
            strokeWidth={1.5}
            className="text-quest-primary"
          />
        </div>

        <h1 className="
          font-heading text-3xl sm:text-4xl
          font-bold text-quest-primary
        ">
          {stage.title}
        </h1>

        <p className="text-quest-muted">
          {content.description}
        </p>

      </div>

      <div className="
        grid grid-cols-1 min-[420px]:grid-cols-2
        gap-4
      ">

        {content.items.map((achievement, index) => {
          const AchievementIcon =
            achievementIcons[achievement.icon] ?? Star

          const rarity =
            rarityColors[achievement.rarity] ??
            rarityColors.rare

          const color = rarity[themeMode]

          return (
            <motion.div
              key={`${achievement.title}-${index}`}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.9, y: 12 }
              }
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -5 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                delay: reduceMotion
                  ? 0
                  : Math.min(index * 0.12, 0.8),
              }}
              style={{
                borderColor: `${color}55`,
                backgroundColor: `${color}08`,
              }}
              className="
                relative flex flex-col
                items-center justify-center
                gap-3 rounded-2xl border
                px-4 py-6 text-center
                overflow-hidden
              "
            >

              {achievement.rarity === 'legendary' && (
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -top-12 left-1/2
                    h-32 w-32 -translate-x-1/2
                    rounded-full blur-3xl
                  "
                  style={{
                    backgroundColor: `${color}25`,
                  }}
                />
              )}

              <div
                className="
                  relative flex h-16 w-16
                  items-center justify-center
                  rounded-2xl border
                "
                style={{
                  color,
                  backgroundColor: `${color}15`,
                  borderColor: `${color}44`,
                }}
              >
                <AchievementIcon
                  size={30}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>

              <span
                className="
                  relative font-heading
                  text-[11px] font-semibold
                  uppercase tracking-[0.15em]
                "
                style={{ color }}
              >
                {
                  content.rarityLabels[
                    achievement.rarity
                  ] ?? achievement.rarity
                }
              </span>

              <h2 className="
                relative font-heading
                text-lg font-bold text-quest-text
              ">
                {achievement.title}
              </h2>

              <p className="
                relative text-sm
                leading-relaxed text-quest-muted
              ">
                {achievement.description}
              </p>

            </motion.div>
          )
        })}

      </div>

      <div className="
        flex items-center justify-center
        gap-2 rounded-xl
        border border-quest-border
        bg-quest-primary/5
        px-4 py-3
        text-sm font-semibold
        text-quest-primary
      ">
        <CheckCircle2 size={18} />

        <span>
          {content.items.length}
          {' / '}
          {content.items.length}
          {' '}
          {content.unlockedLabel}
        </span>
      </div>

    </Card>
  )
}

export default Achievements