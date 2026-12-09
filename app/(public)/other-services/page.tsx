import { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/shared/page-hero'
import { HERO_IMAGES } from '@/data/hero-images'
import { Globe, Palette, PenLine, BarChart3, Megaphone, Laptop, Leaf, Plane } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Other Services',
  description:
    'Kiambu Road Explorer offers website development, graphic design, content writing, business planning, marketing training and more.',
  alternates: { canonical: 'https://kiamburoad.com/other-services' },
}

const SERVICES = [
  {
    icon: Globe,
    title: 'Web & Social Media',
    desc: 'Development and maintenance of websites, social media accounts, and online campaigns.',
  },
  {
    icon: Palette,
    title: 'Graphic Design & 3D',
    desc: 'All things Graphic Design and 3D animations for your brand and marketing materials.',
  },
  {
    icon: PenLine,
    title: 'Content Writing',
    desc: 'Writing blogs, company publications, and editorial content that engages your audience.',
  },
  {
    icon: BarChart3,
    title: 'Business Planning',
    desc: 'Business and project management plans tailored to your goals and industry.',
  },
  {
    icon: Megaphone,
    title: 'Marketing & Training',
    desc: 'Marketing and customer service training to help your team grow your business.',
  },
  {
    icon: Laptop,
    title: 'IT & AI Training',
    desc: 'Practical IT and AI training courses for individuals and corporate teams.',
  },
]

export default function OtherServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        size="medium"
        image={HERO_IMAGES.otherServices}
        label="What We Do"
        title="Other Services"
        description="Kiambu Road Explorer is a powerhouse of skills and expertise ready to serve individuals, companies, and businesses."
      />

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

      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 py-14 space-y-12">

        <section>
          <p className="text-muted-foreground text-base leading-relaxed mb-8">
            Contact us for customised and affordable services in the following categories:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SERVICES.map((service, i) => (
              <div key={i} className="bg-white rounded-2xl border border-border p-6 flex gap-4">
                <service.icon className="w-8 h-8 text-primary shrink-0" strokeWidth={1.5} />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Affiliate services */}
        <section className="bg-white rounded-2xl border border-border p-8">
          <h2 className="font-display text-xl font-bold text-foreground mb-3">Affiliate Services</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We also offer Environment and Travel services through our affiliate companies.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              <Leaf className="w-4 h-4" strokeWidth={1.5} /> Environment Services
            </a>
            <Link
              href="/travel"
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              <Plane className="w-4 h-4" strokeWidth={1.5} /> Travel Services
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary rounded-2xl p-8 text-center text-white">
          <h3 className="font-display text-xl font-bold mb-2">Get in Touch</h3>
          <p className="text-white/75 text-sm mb-6">
            Contact us for more details and inquiries about any of our services.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-primary font-semibold px-8 py-3 rounded-xl text-sm hover:bg-white/90 transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="mailto:info@kiambu-road.com"
              className="inline-flex items-center justify-center bg-white/15 hover:bg-white/25 text-white font-semibold px-8 py-3 rounded-xl text-sm transition-colors"
            >
              info@kiambu-road.com
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
