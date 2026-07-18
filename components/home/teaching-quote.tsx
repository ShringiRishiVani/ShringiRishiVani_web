'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/lib/i18n'
import { teachings } from '@/lib/content'

export function TeachingQuote() {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % teachings.length),
      7000,
    )
    return () => clearInterval(id)
  }, [])

  return (
    <section className="bg-accent text-accent-foreground">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <span aria-hidden className="font-serif text-3xl text-primary-foreground/70">
          ❝
        </span>
        <blockquote
          key={index}
          className="mt-4 text-balance font-serif text-2xl italic leading-relaxed sm:text-3xl"
        >
          {t(teachings[index])}
        </blockquote>
        <div className="mt-8 flex justify-center gap-2" aria-hidden>
          {teachings.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-8 bg-primary-foreground' : 'w-2 bg-primary-foreground/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
