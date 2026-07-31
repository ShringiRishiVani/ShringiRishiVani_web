'use client'

import Image from 'next/image'
import { Play, Headphones, Clock } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'
import type { Discourse } from '@/lib/content'

export function DiscourseCard({
  item,
  media,
}: {
  item: Discourse
  media: 'video' | 'audio'
}) {
  const { lang, t } = useLanguage()
  const Icon = media === 'video' ? Play : Headphones

  const formattedDate = new Date(item.date).toLocaleDateString(
    lang === 'hi' ? 'hi-IN' : 'en-IN',
    { year: 'numeric', month: 'long', day: 'numeric' },
  )

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={item.image || '/placeholder.svg'}
          alt={t(item.title)}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
          {t(item.category)}
        </span>
        <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white">
          <Clock className="h-3 w-3" aria-hidden /> {item.duration}
        </span>
        <button
          type="button"
          aria-label={
            media === 'video'
              ? `${lang === 'hi' ? 'देखें' : 'Play'} ${t(item.title)}`
              : `${lang === 'hi' ? 'सुनें' : 'Listen'} ${t(item.title)}`
          }
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-background/90 text-accent shadow-lg transition-transform group-hover:scale-110">
            <Icon className="h-6 w-6" aria-hidden />
          </span>
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl text-accent">{t(item.title)}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {t(item.description)}
        </p>
        <p className="mt-4 text-xs text-muted-foreground">{formattedDate}</p>
      </div>
    </article>
  )
}
