'use client'

import { useState } from 'react'
import { Heart, BookOpen, HandHeart, Building2 } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { useLanguage, type Bilingual } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const amounts = [251, 501, 1100, 2100, 5100]

type Cause = { icon: typeof Heart; title: Bilingual; text: Bilingual }

const causes: Cause[] = [
  {
    icon: BookOpen,
    title: { hi: 'ग्रंथ प्रकाशन', en: 'Publishing Teachings' },
    text: {
      hi: 'गुरुवाणी को पुस्तकों एवं डिजिटल रूप में संरक्षित करना।',
      en: 'Preserving the teachings in books and digital form.',
    },
  },
  {
    icon: HandHeart,
    title: { hi: 'अन्नदान एवं सेवा', en: 'Food & Seva' },
    text: {
      hi: 'सत्संग आयोजनों में प्रसाद एवं सेवा कार्य।',
      en: 'Prasad and service work at satsang gatherings.',
    },
  },
  {
    icon: Building2,
    title: { hi: 'आश्रम रख-रखाव', en: 'Ashram Upkeep' },
    text: {
      hi: 'आश्रम एवं सत्संग स्थलों का संचालन।',
      en: 'Maintaining the ashram and satsang spaces.',
    },
  },
]

export default function DonatePage() {
  const { lang, t } = useLanguage()
  const [selected, setSelected] = useState<number>(501)
  const [custom, setCustom] = useState('')

  const amount = custom ? Number(custom) : selected

  return (
    <>
      <PageHeader
        title={{ hi: 'सहयोग एवं दान', en: 'Support & Donate' }}
        subtitle={{
          hi: 'आपका सहयोग गुरुवाणी के संरक्षण एवं सेवा कार्यों को आगे बढ़ाता है।',
          en: "Your contribution helps preserve the teachings and carry forward the seva.",
        }}
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <h2 className="font-serif text-2xl text-accent">
              {lang === 'hi' ? 'दान राशि चुनें' : 'Choose an Amount'}
            </h2>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {amounts.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => {
                    setSelected(a)
                    setCustom('')
                  }}
                  className={cn(
                    'rounded-lg border py-3 font-serif text-lg transition-colors',
                    !custom && selected === a
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-accent hover:border-primary',
                  )}
                >
                  ₹{a.toLocaleString('en-IN')}
                </button>
              ))}
              <div className="col-span-3">
                <label htmlFor="custom" className="sr-only">
                  {lang === 'hi' ? 'अन्य राशि' : 'Custom amount'}
                </label>
                <div className="flex items-center rounded-lg border border-border bg-background focus-within:border-primary">
                  <span className="pl-4 font-serif text-lg text-muted-foreground">
                    ₹
                  </span>
                  <input
                    id="custom"
                    inputMode="numeric"
                    placeholder={lang === 'hi' ? 'अन्य राशि' : 'Other amount'}
                    value={custom}
                    onChange={(e) =>
                      setCustom(e.target.value.replace(/[^0-9]/g, ''))
                    }
                    className="w-full bg-transparent px-2 py-3 text-lg outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field id="name" label={{ hi: 'नाम', en: 'Full name' }} />
              <Field
                id="email"
                type="email"
                label={{ hi: 'ईमेल', en: 'Email' }}
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Heart className="h-5 w-5" aria-hidden />
              {lang === 'hi'
                ? `₹${amount ? amount.toLocaleString('en-IN') : '0'} का सहयोग करें`
                : `Donate ₹${amount ? amount.toLocaleString('en-IN') : '0'}`}
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {lang === 'hi'
                ? 'भुगतान गेटवे शीघ्र ही जोड़ा जाएगा। यह एक प्रदर्शन प्रपत्र है।'
                : 'Payment gateway will be connected soon. This is a demo form.'}
            </p>
          </form>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-accent">
              {lang === 'hi' ? 'आपका सहयोग कहाँ जाता है' : 'Where Your Gift Goes'}
            </h2>
            {causes.map(({ icon: Icon, title, text }) => (
              <div
                key={title.en}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-serif text-lg text-accent">{t(title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(text)}
                  </p>
                </div>
              </div>
            ))}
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
