'use client'

import { Mic, Play, Clock, Rss } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { useLanguage } from '@/lib/i18n'
import { podcastEpisodes } from '@/lib/content'

export default function PodcastPage() {
  const { lang, t } = useLanguage()

  return (
    <>
      <PageHeader
        title={{ hi: 'सत्संग पॉडकास्ट', en: 'Satsang Podcast' }}
        subtitle={{
          hi: 'साप्ताहिक सत्संग चर्चा एवं प्रेरक संवाद — अपनी पसंदीदा सेवा पर सुनें।',
          en: 'Weekly satsang episodes and inspiring conversations — listen on your favourite platform.',
        }}
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-10 flex flex-col items-center gap-4 rounded-2xl border border-border bg-secondary/50 p-8 text-center sm:flex-row sm:text-left">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Mic className="h-8 w-8" aria-hidden />
          </span>
          <div className="flex-1">
            <h2 className="font-serif text-xl text-accent">
              {lang === 'hi' ? 'हर सप्ताह एक नई कड़ी' : 'A New Episode Every Week'}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {lang === 'hi'
                ? 'गुरुवाणी पर आधारित चर्चा, अपने प्रिय प्लेटफ़ॉर्म पर सब्सक्राइब करें।'
                : 'Discussions rooted in the teachings — subscribe on your preferred platform.'}
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Rss className="h-4 w-4" aria-hidden />
            {lang === 'hi' ? 'सब्सक्राइब करें' : 'Subscribe'}
          </button>
        </div>

        <ul className="space-y-4">
          {podcastEpisodes.map((ep) => {
            const date = new Date(ep.date).toLocaleDateString(
              lang === 'hi' ? 'hi-IN' : 'en-IN',
              { year: 'numeric', month: 'long', day: 'numeric' },
            )
            return (
              <li
                key={ep.id}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-secondary font-serif text-accent">
                  <span className="text-[10px] uppercase leading-none text-muted-foreground">
                    {lang === 'hi' ? 'कड़ी' : 'Ep'}
                  </span>
                  <span className="text-lg leading-none">{ep.number}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-lg text-accent">
                    {t(ep.title)}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {t(ep.description)}
                  </p>
                  <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden /> {ep.duration}
                    </span>
                    <span>{date}</span>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`${lang === 'hi' ? 'सुनें' : 'Play'} ${t(ep.title)}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Play className="h-5 w-5" aria-hidden />
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
