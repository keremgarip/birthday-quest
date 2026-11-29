import Background from './Background'
import ProgressBar from './ProgressBar'
import Navigation from './Navigation'

import { getThemeStyles } from '../../utils/getThemeStyles'

function QuestLayout({
  data,
  quest,
  children,
  nextDisabled = false,
}) {
  const isEnglish = data.language === 'en'

  return (
    <main
      style={getThemeStyles(data.theme)}
      className="
        relative isolate min-h-dvh
        bg-quest-bg text-quest-text
        flex items-center justify-center
        px-4 py-8 sm:px-6 sm:py-12
      "
    >
      <Background />

      <div
        className="
          relative z-10
          flex w-full max-w-2xl
          flex-col gap-5 sm:gap-6
        "
      >

        <ProgressBar
          currentIndex={quest.currentIndex}
          totalStages={quest.totalStages}
          stageTitle={quest.currentStage.title}
          stepLabel={data.navigation.step}
        />

        {/* Dynamic stage content */}
        <section className="relative min-w-0">
          {children}
        </section>

        <Navigation
          navigation={data.navigation}
          isFirst={quest.isFirst}
          isLast={quest.isLast}
          onNext={quest.goNext}
          onBack={quest.goBack}
          onRestart={quest.restart}
          nextDisabled={nextDisabled}
        />

        {/* Footer */}
        <footer
          className="
            text-center text-xs
            text-quest-muted
          "
        >
          {isEnglish
            ? 'Made especially for my beloved bestie.'
            : 'Senin için özel olarak hazırlandı. :)'}
        </footer>

      </div>

    </main>
  )
}

export default QuestLayout