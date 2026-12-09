import { Metadata } from 'next'
import Link from 'next/link'
import PeopleList from '@/components/people/people-list'
import StorySubmissionForm from '@/components/people/story-submission-form'
import PageHero from '@/components/shared/page-hero'
import { HERO_IMAGES } from '@/data/hero-images'

export const metadata: Metadata = {
  title: 'People of Kiambu Road — Kiambu Road Explorer',
  description: 'Encounter with people who make Kiambu Road tick — profiles and stories from the Kiambu Road corridor.',
  alternates: { canonical: 'https://kiamburoad.com/people' },
}

export default function PeoplePage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        size="medium"
        image={HERO_IMAGES.people}
        label="People of Kiambu Road"
        title="Encounter with People Who Make Kiambu Road Tick"
        description="Every place has a story. Behind every growing neighbourhood and community are people who shape it daily."
      >
        <p className="text-muted-foreground text-sm sm:text-base max-w-2xl">
          Each month, The Kiambu Road Explorer meets the people whose lives, work, businesses, ideas or experiences are
          connected to Kiambu Road. We ask about the person behind the name, their connection with Kiambu Road and what
          they would like to see in the future.
        </p>
      </PageHero>

      {/* Banner ad slot */}
      <div className="bg-muted border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="h-24 bg-card border-2 border-dashed border-border rounded-lg flex items-center justify-center text-sm text-muted-foreground">
            <Link href="/advertise" className="hover:text-primary transition-colors">
              Banner Ad Slot — <strong>Contact us to advertise here</strong>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">
        <PeopleList />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-16">
        <div className="bg-card rounded-lg border border-dashed border-border p-6 sm:p-8 mb-8 text-center">
          <h2 className="font-display text-xl font-medium mb-2">Meet the People of Kiambu Road</h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            We are always looking for people with an interesting connection to Kiambu Road. Know someone whose story
            belongs here?
          </p>
        </div>
        <StorySubmissionForm />
      </div>
    </div>
  )
}
