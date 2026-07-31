'use client'

import { CalendarDays, Clock, MapPin } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { useLanguage } from '@/lib/i18n'
import { events } from '@/lib/content'

export default function EventsPage() {
  const { lang, t } = useLanguage()

  const upcoming = events.filter((e) => e.upcoming)
  const past = events.filter((e) => !e.upcoming)

  const fmt = (d: string) =>
    new Date(d).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

  return (
    <>
      <PageHeader
        title={{ hi: 'आयोजन एवं सत्संग', en: 'Events & Satsang' }}
        subtitle={{
          hi: 'आगामी सत्संग, ध्यान शिविर एवं उत्सवों में सम्मिलित होकर सत्संग का लाभ लें।',
          en: 'Join the upcoming satsangs, meditation retreats and celebrations.',
        }}
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h2 className="font-serif text-2xl text-accent">
          {lang === 'hi' ? 'आगामी आयोजन' : 'Upcoming Events'}
        </h2>
        <div className="mt-6 space-y-5">
          {upcoming.map((ev) => (
            <article
              key={ev.id}
              className="overflow-hidden rounded-xl border border-border bg-card sm:flex"
            >
              <div className="flex flex-col items-center justify-center bg-accent px-6 py-5 text-center text-accent-foreground sm:w-40">
                <CalendarDays className="h-6 w-6" aria-hidden />
                <span className="mt-2 font-serif text-2xl">
                  {new Date(ev.date).getDate()}
                </span>
                <span className="text-sm">
                  {new Date(ev.date).toLocaleDateString(
                    lang === 'hi' ? 'hi-IN' : 'en-IN',
                    { month: 'short', year: 'numeric' },
                  )}
                </span>
              </div>
              <div className="flex-1 p-6">
                <h3 className="font-serif text-xl text-accent">
                  {t(ev.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(ev.description)}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-primary" aria-hidden />
                    {ev.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-primary" aria-hidden />
                    {t(ev.location)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {past.length > 0 && (
          <>
            <h2 className="mt-12 font-serif text-2xl text-accent">
              {lang === 'hi' ? 'विगत आयोजन' : 'Past Events'}
            </h2>
            <ul className="mt-6 space-y-3">
              {past.map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-border bg-secondary/40 px-5 py-4"
                >
                  <div>
                    <h3 className="font-serif text-accent">{t(ev.title)}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t(ev.location)}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm text-muted-foreground">
                    {fmt(ev.date)}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  )
}
