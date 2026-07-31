'use client'

import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { DiscourseCard } from '@/components/discourse-card'
import { useLanguage } from '@/lib/i18n'
import { videoPravachans } from '@/lib/content'
import { cn } from '@/lib/utils'

export default function VideoPage() {
  const { t } = useLanguage()

  const categories = useMemo(() => {
    const set = new Map<string, (typeof videoPravachans)[number]['category']>()
    for (const v of videoPravachans) set.set(v.category.en, v.category)
    return Array.from(set.values())
  }, [])

  const [active, setActive] = useState<string | null>(null)

  const filtered = active
    ? videoPravachans.filter((v) => v.category.en === active)
    : videoPravachans

  return (
    <>
      <PageHeader
        title={{ hi: 'वीडियो प्रवचन', en: 'Video Discourses' }}
        subtitle={{
          hi: 'गुरुदेव के दिव्य प्रवचनों का सजीव दर्शन करें एवं आत्मज्ञान की ओर बढ़ें।',
          en: 'Watch the divine discourses of Gurudev and move toward self-knowledge.',
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          <FilterChip
            label={{ hi: 'सभी', en: 'All' }}
            selected={active === null}
            onClick={() => setActive(null)}
          />
          {categories.map((c) => (
            <FilterChip
              key={c.en}
              label={c}
              selected={active === c.en}
              onClick={() => setActive(c.en)}
            />
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <DiscourseCard key={item.id} item={item} media="video" />
          ))}
        </div>
      </section>
    </>
  )

  function FilterChip({
    label,
    selected,
    onClick,
  }: {
    label: { hi: string; en: string }
    selected: boolean
    onClick: () => void
  }) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
          selected
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-border bg-card text-foreground/80 hover:border-primary',
        )}
      >
        {t(label)}
      </button>
    )
  }
}
