'use client'

import { useState } from 'react'
import { MapPin, Mail, Phone, Send, CheckCircle2 } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { useLanguage, type Bilingual } from '@/lib/i18n'

export default function ConnectPage() {
  const { lang, t } = useLanguage()
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageHeader
        title={{ hi: 'संपर्क करें', en: 'Connect With Us' }}
        subtitle={{
          hi: 'सत्संग, प्रवचन अथवा किसी भी जिज्ञासा हेतु हमसे संपर्क करें।',
          en: 'Reach out to us for satsang, discourses, or any spiritual inquiry.',
        }}
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-accent">
              {lang === 'hi' ? 'संपर्क सूत्र' : 'Get in Touch'}
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {lang === 'hi'
                ? 'हम आपके प्रश्नों एवं सुझावों का स्वागत करते हैं। नीचे दिए गए माध्यमों से जुड़ें।'
                : 'We welcome your questions and reflections. Reach us through any of the following.'}
            </p>

            {(
              [
                {
                  icon: MapPin,
                  label: { hi: 'पता', en: 'Address' },
                  value: {
                    hi: 'मुख्य आश्रम, हरिद्वार, उत्तराखण्ड — भारत',
                    en: 'Main Ashram, Haridwar, Uttarakhand — India',
                  },
                },
                {
                  icon: Mail,
                  label: { hi: 'ईमेल', en: 'Email' },
                  value: {
                    hi: 'satsang@shringirishivani.org',
                    en: 'satsang@shringirishivani.org',
                  },
                },
                {
                  icon: Phone,
                  label: { hi: 'दूरभाष', en: 'Phone' },
                  value: { hi: '+91 00000 00000', en: '+91 00000 00000' },
                },
              ] as { icon: typeof MapPin; label: Bilingual; value: Bilingual }[]
            ).map(({ icon: Icon, label, value }) => (
              <div
                key={label.en}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {t(label)}
                  </p>
                  <p className="mt-0.5 text-accent">{t(value)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-primary" aria-hidden />
                <h3 className="mt-4 font-serif text-2xl text-accent">
                  {lang === 'hi' ? 'धन्यवाद!' : 'Thank You!'}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {lang === 'hi'
                    ? 'आपका संदेश प्राप्त हो गया है। हम शीघ्र ही उत्तर देंगे।'
                    : 'Your message has been received. We will respond shortly.'}
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
                className="space-y-4"
              >
                <h2 className="font-serif text-2xl text-accent">
                  {lang === 'hi' ? 'संदेश भेजें' : 'Send a Message'}
                </h2>
                <Field id="c-name" label={{ hi: 'नाम', en: 'Full name' }} />
                <Field
                  id="c-email"
                  type="email"
                  label={{ hi: 'ईमेल', en: 'Email' }}
                />
                <div>
                  <label
                    htmlFor="c-msg"
                    className="mb-1.5 block text-sm font-medium text-foreground/80"
                  >
                    {lang === 'hi' ? 'संदेश' : 'Message'}
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:border-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" aria-hidden />
                  {lang === 'hi' ? 'भेजें' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )

  function Field({
    id,
    label,
    type = 'text',
  }: {
    id: string
    label: Bilingual
    type?: string
  }) {
    return (
      <div>
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-foreground/80"
        >
          {t(label)}
        </label>
        <input
          id={id}
          type={type}
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:border-primary"
        />
      </div>
    )
  }
}
