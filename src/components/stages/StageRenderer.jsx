import Welcome from './Welcome'
import LevelUp from './LevelUp'
import Timeline from './Timeline'
import Achievements from './Achievements'
import MemoryGallery from './MemoryGallery'
import LootBox from './LootBox'
import MakeAWish from './MakeAWish'
import Letter from './Letter'
import QuestComplete from './QuestComplete'

const stageComponents = {
  welcome: Welcome,
  'level-up': LevelUp,
  timeline: Timeline,
  achievements: Achievements,
  gallery: MemoryGallery,
  'loot-box': LootBox,
  'make-a-wish': MakeAWish,
  letter: Letter,
  complete: QuestComplete
}

function StageRenderer({ stage, data, stageState, onStageStateChange, }) {
  const StageComponent = stageComponents[stage.id]

  if (!StageComponent) {
    return null
  }

  return (
    <StageComponent 
      stage={stage}
      data={data}
      stageState={stageState}
      onStageStateChange={onStageStateChange}/>
  )
}

export default StageRenderer