import type { Metadata } from 'next'
import { getCourses, getSiteSettings } from '@/lib/queries'
import { COURSES_URL } from '@/lib/booking'
import { PageHero } from '@/components/page-hero'
import { PillLink } from '@/components/pill'
import { buildMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings()
  return buildMetadata({
    title: 'Online Learning',
    description: site.onlineLearningPageBody || `Gundog course material for ${site.businessName} clients.`,
    path: '/online-learning',
  })
}

export default async function OnlineLearningPage() {
  const [courses, site] = await Promise.all([getCourses(), getSiteSettings()])
  const course = courses[0] ?? null

  return (
    <>
      <PageHero
        eyebrow={site.onlineLearningPageEyebrow || 'Online Learning'}
        heading={site.onlineLearningPageHeading || 'Gundog course material for clients'}
        body={site.onlineLearningPageBody}
      />

      <section className="container" style={{ paddingBottom: 100, maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
        {!course ? (
          <p style={{ color: 'var(--ink-soft)' }}>
            Course material is on its way — check back soon, or get in touch if you were expecting to see it already.
          </p>
        ) : (
          <>
            <p style={{ color: 'var(--ink-soft)', marginBottom: 28 }}>
              {course.summary || 'Course material included with a gundog training package.'}
            </p>
            <PillLink href={COURSES_URL} solid external>
              Log In To Watch
            </PillLink>
          </>
        )}
      </section>
    </>
  )
}
