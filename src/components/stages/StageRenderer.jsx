import {
  Gift,
  Star,
  History,
  Trophy,
  Images,
  PackageOpen,
  Cake,
  Mail,
  PartyPopper,
} from 'lucide-react'

import Card from '../common/Card'

import Welcome from './Welcome'
import LevelUp from './LevelUp'
import Timeline from './Timeline'
import Achievements from './Achievements'
import MemoryGallery from './MemoryGallery'
import LootBox from './LootBox'
import MakeAWish from './MakeAWish'

const stageComponents = {
  welcome: Welcome,
  'level-up': LevelUp,
  timeline: Timeline,
  achievements: Achievements,
  gallery: MemoryGallery,
  'loot-box': LootBox,
  'make-a-wish': MakeAWish,
}

const stageIcons = {
  welcome: Gift,
  'level-up': Star,
  timeline: History,
  achievements: Trophy,
  gallery: Images,
  'loot-box': PackageOpen,
  'make-a-wish': Cake,
  letter: Mail,
  complete: PartyPopper,
}

function StageRenderer({ stage, data, stageState, onStageStateChange, }) {
  const StageComponent = stageComponents[stage.id]

  if(StageComponent) {
    return (
      <StageComponent stage={stage} data={data} stageState={stageState} onStageStateChange={onStageStateChange}/>
    )
  }

  const StageIcon = stageIcons[stage.id] ?? Gift
  const isEnglish = data.language === 'en'

  return (
    <Card
      glow
      className="
        flex min-h-[360px] sm:min-h-[420px]
        flex-col items-center justify-center
        gap-6 text-center
      "
    >

      <div
        className="
          flex h-28 w-28
          items-center justify-center
          rounded-full
          bg-quest-primary/10
        "
      >
        <StageIcon
          size={56}
          strokeWidth={1.5}
          className="text-quest-primary"
        />
      </div>

      <h1
        className="
          font-heading text-3xl
          sm:text-4xl font-bold
          text-quest-primary
        "
      >
        {stage.title}
      </h1>

      <p className="max-w-md text-quest-muted">
        {isEnglish
          ? 'Something special is waiting for beloved bestie.'
          : 'Burada seni özel bir sürpriz bekliyor. :D'}
      </p>

      <span
        className="
          rounded-full border border-quest-border
          bg-quest-primary/5
          px-4 py-2 text-xs
          text-quest-muted
        "
      >
        {isEnglish
          ? 'Coming soon'
          : 'Çok yakında'}
      </span>

    </Card>
  )
}

export default StageRenderer