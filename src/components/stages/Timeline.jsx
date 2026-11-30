import { motion, useReducedMotion } from 'motion/react'

import {
  MessageCircle,
  MessagesSquare,
  Gamepad2,
  Gift,
  Infinity as InfinityIcon,
  History,
  Bird,
  Star,
  Trophy,
  Heart,
  HeartHandshake,
  Swords,
  Palette,
  Paintbrush,
  UsersRound,
  Camera,
  Laugh,
  Globe,
  Music,
  Sparkles,
  Cake,
  Award,
  Crown,
  Zap,
  MapPin,
  Rocket,
} from 'lucide-react'

import Card from '../common/Card'

const timelineIcons = {
  message: MessageCircle,
  discord: MessagesSquare,
  game: Gamepad2,
  gift: Gift,
  infinity: InfinityIcon,
  history: History,

  // Social media
  twitter: Bird,

  // Friendship and memories
  heart: Heart,
  friendship: HeartHandshake,
  meeting: UsersRound,
  camera: Camera,
  laugh: Laugh,
  globe: Globe,

  // Gaming and achievements
  star: Star,
  trophy: Trophy,
  swords: Swords,
  award: Award,
  crown: Crown,
  zap: Zap,

  // Art and creativity
  art: Palette,
  drawing: Paintbrush,
  music: Music,

  // Special occasions and adventures
  sparkles: Sparkles,
  cake: Cake,
  location: MapPin,
  adventure: Rocket,
}

function Timeline({ stage }) {
  const content = stage.content
  const reduceMotion = useReducedMotion()

  return (
    <Card glow className="space-y-8">

      {/* Section heading */}
      <div className="space-y-3 text-center">

        <div
          className="
            mx-auto flex h-16 w-16
            items-center justify-center
            rounded-full bg-quest-primary/10
          "
        >
          <History
            size={32}
            strokeWidth={1.5}
            className="text-quest-primary"
          />
        </div>

        <h1
          className="
            font-heading text-3xl sm:text-4xl
            font-bold text-quest-primary
          "
        >
          {stage.title}
        </h1>

        <p className="text-quest-muted">
          {content.description}
        </p>

      </div>

      {/* Timeline */}
      <ol
        className="
          relative mx-auto
          max-w-xl space-y-5

          before:absolute
          before:bottom-6 before:top-6
          before:left-5 before:w-px
          before:bg-quest-primary/25
          sm:before:left-6
          before:content-['']
        "
      >

        {content.events.map((event, index) => {
          const EventIcon =
            timelineIcons[event.icon] ?? History

          return (
            <motion.li
              key={`${event.year}-${index}`}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: -12 }
              }
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                delay: reduceMotion
                  ? 0
                  : Math.min(index * 0.15, 0.9),
              }}
              className="
                relative flex
                items-start gap-3 sm:gap-4
              "
            >

              {/* Event icon */}
              <div
                className="
                  relative z-10
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-full
                  border border-quest-primary/30
                  bg-quest-surface
                  text-quest-primary
                  sm:h-12 sm:w-12
                "
              >
                <EventIcon
                  size={21}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              {/* Event content */}
              <div
                className="
                  min-w-0 flex-1
                  space-y-2 rounded-2xl
                  border border-quest-border
                  bg-quest-primary/5
                  p-4
                  transition-colors
                  hover:border-quest-primary/40
                "
              >

                {/* Event date */}
                <span
                  className="
                    font-heading text-xs
                    font-semibold uppercase
                    tracking-wider
                    text-quest-primary
                  "
                >
                  {event.year}
                </span>

                {/* Event title */}
                <h2
                  className="
                    font-heading
                    text-lg font-semibold
                    text-quest-text
                  "
                >
                  {event.title}
                </h2>

                {/* Event description */}
                <p
                  className="
                    text-sm leading-relaxed
                    text-quest-muted
                    wrap-break-word
                  "
                >
                  {event.description}
                </p>

              </div>

            </motion.li>
          )
        })}

      </ol>

    </Card>
  )
}

export default Timeline