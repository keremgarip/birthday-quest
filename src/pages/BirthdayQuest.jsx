import { useParams } from "react-router-dom"
import { Gift } from "lucide-react"
import { getBirthdayData } from "../utils/getBirthdayData"
import NotFound from "./NotFound"

function BirthdayQuest() {
    const { personId } = useParams()

    const data = getBirthdayData(personId)

    if (!data) {
        return <NotFound />
    }

    const { language, theme, stages } = data

    const activeStages = stages.filter(stage => stage.enabled)

    return (
        <main className="min-h-dvh flex flex-col items-center justify-center gap-6 px-6 text-center"
            style={{
                backgroundColor: theme.background,
                color: theme.text,
            }}
        >

            <Gift
                size={80}
                strokeWidth={1.5}
                style={{color: theme.primary}}
            />

            <h1 className="text-4xl md:text-5xl font-bold" style={{color: theme.primary}}>
                Doğum Günü Görevi Şeysi
            </h1>

            <h2 className="text-2xl font-semibold">
                {language === 'en'
                  ? `Welcome, my beloved bestie!`
                  : 'Hoş geldin!'
                }
            </h2>

            <p style={{color: theme.muted}}>
                {language === 'en'
                  ? 'Your birthday adventure awaits you.'
                  : 'Doğum günü maceran seni bekliyor.'
                }
            </p>

            <div className="rounded-2xl border px-6 py-4" style={{backgroundColor: theme.surface, borderColor: theme.border}}>

                <p className="text-sm" style={{color: theme.muted}}>
                    {language === 'en'
                    ? 'Available stages'
                    : 'Mevcut bölümler'
                    }
                </p>

                <p className="text-3xl font-bold mt-2" style={{color: theme.primary}}>
                    {activeStages.length}
                </p>
            </div>

        </main>
    )
}

export default BirthdayQuest