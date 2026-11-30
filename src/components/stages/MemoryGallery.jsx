import {useState} from 'react'
import {motion, useReducedMotion} from 'motion/react'

import {Images, ImageOff} from 'lucide-react'

import Card from '../common/Card'

function MemoryImage({src, alt, className = '',}) {
    const [failed, setFailed] = useState(false)

    if (!src || failed) {
        return(
            <div className="flex h-full w-full items-center justify-center bg-quest-primary/10 text-quest-muted">
                <ImageOff size={36} strokeWidth={1.5} aria-hidden="true"/>
            </div>
        )
    }

    return (
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} />
    )
}

function MemoryGallery({stage}) {
    const {content} = stage
    const items = content.items ?? []

    const reduceMotion = useReducedMotion()

    return(
        <Card glow className="space-y-8">
            <div className="space-y-3 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-quest-primary/10">
                    <Images size={32} strokeWidth={1.5} className="text-quest-primary"/>
                </div>
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-quest-primary">
                    {stage.title}
                </h1>
                <p className="text-quest-muted">
                    {content.description}
                </p>
            </div>

            {items.length === 0 && (
                <div className="rounded-2xl border border-dashed border-quest-border p-8 text-center text-quest-muted">
                    <Images size={40} className="mx-auto mb-4"/>
                    <p>{content.emptyMessage}</p>
                </div>
            )}
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
                {items.map((item, index) => (
                    <motion.article
                      key={`${item.title}-${index}`}
                      initial={
                        reduceMotion
                        ? false
                        : {opacity:0, y:15}
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.35,
                        delay: reduceMotion
                          ? 0
                          : Math.min(index * 0.12, 0.8),
                      }}
                      className="group overflow-hidden rounded-2xl border border-quest-border bg-quest-primary/5 transition-colors hover:border-quest-primary/50">

                        <div className="relative aspect-[4/3] overflow-hidden bg-quest-primary/10">
                            <MemoryImage key={item.image} src={item.image} alt={item.title} className="h-full w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-105"/>
                        </div>

                        <div className="space-y-2 p-4">
                            <span className="font-heading text-xs font-semibold text-quest-primary">
                                {item.date}
                            </span>
                            <h2 className="font-heading text-lg font-bold text-quest-text wrap-break-word">
                                {item.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-quest-muted wrap-break-word">
                                {item.description}
                            </p>
                        </div>
                      </motion.article>
                ))}
            </div>
        </Card>
    )
}

export default MemoryGallery