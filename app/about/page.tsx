'use client'

import Image from 'next/image'
import { PageHeader } from '@/components/page-header'
import { useLanguage, type Bilingual } from '@/lib/i18n'

type TimelineEntry = { year: string; title: Bilingual; text: Bilingual }

const timeline: TimelineEntry[] = [
  {
    year: '—',
    title: { hi: 'जन्म एवं बाल्यकाल', en: 'Birth & Early Years' },
    text: {
      hi: 'बाल्यकाल से ही गुरुदेव में असाधारण वैराग्य एवं आध्यात्मिक जिज्ञासा के लक्षण प्रकट हुए।',
      en: 'From childhood, Gurudev displayed extraordinary detachment and a deep spiritual longing.',
    },
  },
  {
    year: '—',
    title: { hi: 'साधना एवं तप', en: 'Sadhana & Austerity' },
    text: {
      hi: 'वर्षों की कठोर साधना एवं ध्यान के पश्चात् उन्होंने आत्मतत्त्व का साक्षात्कार किया।',
      en: 'After years of intense sadhana and meditation, he realized the essence of the Self.',
    },
  },
  {
    year: '—',
    title: { hi: 'लोक कल्याण', en: 'Service to Humanity' },
    text: {
      hi: 'उन्होंने असंख्य साधकों को ज्ञान, ध्यान एवं धर्म के मार्ग पर दीक्षित किया।',
      en: 'He guided countless seekers onto the path of knowledge, meditation and dharma.',
    },
  },
  {
    year: '—',
    title: { hi: 'दिव्य वाणी की विरासत', en: 'Legacy of Teachings' },
    text: {
      hi: 'उनकी वाणी आज भी ग्रंथों, प्रवचनों एवं सत्संगों के माध्यम से जीवंत है।',
      en: 'His teachings live on today through books, discourses and satsangs.',
    },
  },
]

export default function AboutPage() {
  const { lang, t } = useLanguage()

  return (
    <>
      <PageHeader
        title={{ hi: 'पूज्यपाद गुरुदेव', en: 'About Gurudev' }}
        subtitle={{
          hi: 'ब्रह्मर्षि कृष्ण दत्त जी महाराज का जीवन, साधना एवं दिव्य विरासत।',
          en: 'The life, sadhana and divine legacy of Brahmarshi Krishna Dutt Ji Maharaj.',
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-xl border border-border shadow-lg">
              <Image
                src="/images/gurudev-portrait.jpg"
                alt={
                  lang === 'hi'
                    ? 'ब्रह्मर्षि कृष्ण दत्त जी महाराज'
                    : 'Brahmarshi Krishna Dutt Ji Maharaj'
                }
                width={640}
                height={820}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-center font-serif text-sm text-muted-foreground">
              {t({
                hi: 'पूज्यपाद गुरुदेव ब्रह्मर्षि कृष्ण दत्त जी महाराज',
                en: 'Brahmarshi Krishna Dutt Ji Maharaj',
              })}
            </p>
          </div>

          <div className="space-y-6 leading-relaxed text-foreground/85">
            <h2 className="font-serif text-2xl text-accent">
              {t({ hi: 'जीवन परिचय', en: 'Life & Realization' })}
            </h2>
            <p>
              {t({
                hi: 'पूज्यपाद गुरुदेव ब्रह्मर्षि कृष्ण दत्त जी महाराज एक विशुद्ध आत्मा थे, जिन्होंने जन्म-जन्मांतरों के तप से अर्जित ज्ञान को मानवता के कल्याण हेतु समर्पित किया। उनका जीवन सरलता, करुणा एवं गहन आत्मबोध का प्रत्यक्ष उदाहरण था।',
                en: 'Brahmarshi Krishna Dutt Ji Maharaj was a purified soul who devoted the wisdom earned across many lifetimes to the welfare of humanity. His life was a living example of simplicity, compassion and profound self-realization.',
              })}
            </p>
            <p>
              {t({
                hi: 'उनके प्रवचन गूढ़ आध्यात्मिक सत्यों को इतनी सरलता से प्रकट करते थे कि साधारण साधक भी उन्हें आत्मसात कर सकता था। उन्होंने सदैव यही उपदेश दिया कि आत्मा अजर, अमर एवं अविनाशी है।',
                en: 'His discourses revealed profound spiritual truths with such simplicity that even an ordinary seeker could absorb them. He always taught that the soul is unborn, immortal and imperishable.',
              })}
            </p>

            <blockquote className="rounded-xl border-l-4 border-primary bg-secondary/60 p-6 font-serif text-lg italic text-accent">
              {t({
                hi: '“हे मानव! तू यत्न कर, तत्पर मन से ध्यान कर, तेरा सौभाग्य अखण्ड हो।”',
                en: '“O seeker! Strive on, meditate with an eager heart, and may your fortune be unbroken.”',
              })}
            </blockquote>

            <h2 className="pt-4 font-serif text-2xl text-accent">
              {t({ hi: 'जीवन यात्रा', en: 'The Journey' })}
            </h2>
            <ol className="relative space-y-8 border-l border-border pl-8">
              {timeline.map((entry, i) => (
                <li key={i} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground"
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-serif text-lg text-accent">
                    {t(entry.title)}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(entry.text)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <h2 className="font-serif text-2xl text-accent">
            {t({ hi: 'शिष्य परंपरा', en: 'The Disciplic Tradition' })}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              {
                img: '/images/brahmachari-krishndatt.jpeg',
                name: {
                  hi: 'ब्रह्मचारी कृष्णदत्त जी',
                  en: 'Brahmachari Krishndatt Ji',
                },
              },
              {
                img: '/images/guru-seated.jpeg',
                name: {
                  hi: 'परंपरा के वाहक',
                  en: 'Bearer of the Tradition',
                },
              },
            ].map((p) => (
              <div
                key={p.img}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <Image
                  src={p.img || '/placeholder.svg'}
                  alt={t(p.name as Bilingual)}
                  width={480}
                  height={480}
                  className="aspect-square w-full object-cover object-top"
                />
                <p className="p-4 font-serif text-accent">
                  {t(p.name as Bilingual)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
