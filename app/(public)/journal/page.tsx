import { Metadata } from 'next'
import Link from 'next/link'
import { JOURNAL_SECTIONS, SECTION_COLORS } from '@/data/seed/categories'
import PageHero from '@/components/shared/page-hero'
import { HERO_IMAGES } from '@/data/hero-images'
import {
  Hospital, Stethoscope, Sparkles, Heart, Lightbulb, Compass, Leaf, Briefcase, BookOpen,
  FileText, Megaphone,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Community Magazine — Kiambu Road Explorer',
  description:
    'Health, travel, business and community stories from around the Kiambu Road corridor.',
}

const SECTION_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number; style?: React.CSSProperties }>> = {
  'health-digest': Hospital,
  'dear-doctor': Stethoscope,
  'lifestyle-blog': Sparkles,
  'prayer-verse': Heart,
  'reflections': Lightbulb,
  'home-beyond': Compass,
  'sponsored-features': Leaf,
  'business-agency': Briefcase,
  'explorer-publications': BookOpen,
}

export default function JournalPage() {
  const sections = JOURNAL_SECTIONS.filter((s) => s.slug !== 'news')

  return (
    <div className="min-h-screen bg-brand-surface">
      <PageHero
        size="medium"
        image={HERO_IMAGES.magazine}
        label="Kiambu Road Explorer"
        title="Community Magazine"
        description="A comprehensive guide to explorer services"
      />

      {/* Banner ad slot */}
      <div className="bg-muted border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="h-24 bg-white border-2 border-dashed border-border rounded-xl flex items-center justify-center text-sm text-muted-foreground">
            <Link href="/advertise" className="hover:text-primary transition-colors flex items-center justify-center gap-2">
              <Megaphone className="w-4 h-4" strokeWidth={1.5} />
              Banner Ad Slot — <strong>Contact us to advertise here</strong>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
        {/* Section grid */}
        <h2 className="font-display text-xl font-bold text-foreground mb-6">Departments</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sections.map((section) => {
            const Icon = SECTION_ICONS[section.slug] ?? FileText
            const sectionColor = SECTION_COLORS[section.slug as keyof typeof SECTION_COLORS] ?? '#64748B'
            return (
              <Link
                key={section.slug}
                href={`/journal/${section.slug}`}
                className="group rounded-2xl border border-border p-8 hover:shadow-md transition-all hover:-translate-y-0.5 flex flex-col items-center text-center"
                style={{ backgroundColor: sectionColor + '18' }}
              >
                <Icon className="w-12 h-12 mb-4" strokeWidth={1.5} style={{ color: sectionColor }} />
                <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {section.name}
                </h3>
              </Link>
            )
          })}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-12 bg-primary rounded-2xl p-8 text-center text-white">
          <h3 className="font-display text-2xl font-bold mb-2">Be the first to read</h3>
          {/* <p className="text-white/70 text-sm mb-6">
            Subscribe to the Kiambu Road Explorer newsletter and get new articles delivered to your inbox.
          </p> */}
          <Link
            href="/#newsletter"
            className="inline-flex items-center bg-accent hover:bg-amber-500 text-black font-semibold px-8 py-3 rounded-xl text-sm transition-colors"
          >
            Subscribe to Newsletter
          </Link>
        </div>
      </div>
    </div>
  )
}
