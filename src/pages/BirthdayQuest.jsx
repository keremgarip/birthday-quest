import { useEffect } from 'react'
import { useParams } from 'react-router-dom'

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react'

import { getBirthdayData } from '../utils/getBirthdayData'
import { useQuest } from '../hooks/useQuest'

import QuestLayout from '../components/common/QuestLayout'
import StageRenderer from '../components/stages/StageRenderer'

import NotFound from './NotFound'

function QuestExperience({ data }) {
  const quest = useQuest(data.stages)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.documentElement.lang = data.language
  }, [data.language])

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }, [quest.currentIndex, quest.attempt])

  if (!quest.currentStage) {
    return <NotFound />
  }

  return (
    <QuestLayout data={data} quest={quest}>

      <AnimatePresence mode="wait">

        <motion.div
          key={`${quest.attempt}-${quest.currentStage.id}`}

          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 16,
                  scale: 0.98,
                }
          }

          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}

          exit={
            reduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 0,
                  y: -12,
                  scale: 0.98,
                }
          }

          transition={{
            duration: reduceMotion ? 0 : 0.25,
            ease: 'easeInOut',
          }}
        >

          <StageRenderer
            stage={quest.currentStage}
            data={data}
            stageState={quest.getStageState(
              quest.currentStage.id
            )}
            onStageStateChange={updates =>
              quest.updateStageState(
                quest.currentStage.id,
                updates
              )
            }
          />

        </motion.div>

      </AnimatePresence>

    </QuestLayout>
  )
}

function BirthdayQuest() {
  const { personId } = useParams()
  const data = getBirthdayData(personId)

  if (!data) {
    return <NotFound />
  }

  return (
    <QuestExperience
      key={personId}
      data={data}
    />
  )
}

export default BirthdayQuest