'use client'

import Image from 'next/image'
import { Play, Pause, Clock } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { useLanguage } from '@/lib/i18n'
import { audioPravachans } from '@/lib/content'
import { cn } from '@/lib/utils'

export default function AudioPage() {
  const { lang, t } = useLanguage()
  const [playing, setPlaying] = useState<string | null>(null)

  return (
    <>
      <PageHeader
        title={{ hi: 'ऑडियो वाणी', en: 'Audio Teachings' }}
        subtitle={{
          hi: 'कहीं भी, कभी भी गुरुदेव की अमृतवाणी का श्रवण करें।',
          en: 'Listen to the nectar-like teachings of Gurudev anywhere, anytime.',
        }}
      />

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ul className="space-y-4">
          {audioPravachans.map((item) => {
            const isPlaying = playing === item.id
            const date = new Date(item.date).toLocaleDateString(
              lang === 'hi' ? 'hi-IN' : 'en-IN',
              { year: 'numeric', month: 'long', day: 'numeric' },
            )
            return (
              <li
                key={item.id}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={item.image || '/placeholder.svg'}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-accent">
                      {t(item.category)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" aria-hidden /> {item.duration}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate font-serif text-lg text-accent">
                    {t(item.title)}
                  </h3>
                  <p className="truncate text-sm text-muted-foreground">
                    {t(item.description)}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{date}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaying(isPlaying ? null : item.id)}
                  aria-label={`${
                    isPlaying
                      ? lang === 'hi'
                        ? 'रोकें'
                        : 'Pause'
                      : lang === 'hi'
                        ? 'सुनें'
                        : 'Play'
                  } ${t(item.title)}`}
                  className={cn(
                    'flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors',
                    isPlaying
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90',
                  )}
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" aria-hidden />
                  ) : (
                    <Play className="h-5 w-5" aria-hidden />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          {lang === 'hi'
            ? 'ऑडियो फ़ाइलें शीघ्र ही उपलब्ध होंगी।'
            : 'Audio files will be available soon.'}
        </p>
      </section>
    </>
  )
}
