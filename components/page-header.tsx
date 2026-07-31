'use client'

import { useLanguage, type Bilingual } from '@/lib/i18n'

export function PageHeader({
  title,
  subtitle,
}: {
  title: Bilingual
  subtitle?: Bilingual
}) {
  const { t } = useLanguage()
  return (
    <section className="border-b border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-16">
        <span aria-hidden className="font-serif text-2xl text-primary">
          ॐ
        </span>
        <h1 className="mt-2 text-balance font-serif text-4xl text-accent sm:text-5xl">
          {t(title)}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            {t(subtitle)}
          </p>
        )}
        <div className="om-divider mt-6" aria-hidden />
      </div>
    </section>
  )
}
