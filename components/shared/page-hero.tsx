'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface PageHeroAction {
  label: string
  href: string
  variant: 'primary' | 'outline'
  icon?: React.ComponentType<{ className?: string }>
}

export interface PageHeroBreadcrumbItem {
  label: string
  href: string
}

export interface PageHeroProps {
  size: 'large' | 'medium' | 'compact'
  label?: string
  /** Optional icon rendered before the label (e.g. MapPin on the homepage) */
  labelIcon?: React.ComponentType<{ className?: string }>
  title: string
  description?: string | null
  actions?: PageHeroAction[]
  image?: { src: string; alt: string } | null
  breadcrumb?: PageHeroBreadcrumbItem[]
  children?: React.ReactNode
  className?: string
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
}

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

function Breadcrumb({ items }: { items: PageHeroBreadcrumbItem[] }) {
  return (
    <nav className="flex items-center gap-1.5 font-mono text-xs text-white/60 mb-3">
      {items.map((item, i) => (
        <span key={item.href} className="flex items-center gap-1.5">
          {i > 0 && <span>/</span>}
          <Link href={item.href} className="hover:text-white">
            {item.label}
          </Link>
        </span>
      ))}
    </nav>
  )
}

function HeroAction({ action }: { action: PageHeroAction }) {
  const Icon = action.icon
  const isExternal = /^(tel:|mailto:|https?:)/.test(action.href)
  const content = (
    <Button
      size="lg"
      variant={action.variant === 'primary' ? 'default' : 'outline'}
      className={
        action.variant === 'primary'
          ? 'bg-accent hover:bg-accent/90 text-black font-bold'
          : 'bg-white/10 border-white/60 text-white hover:bg-white/20'
      }
    >
      {Icon && <Icon className="w-4 h-4" />}
      {action.label}
    </Button>
  )
  if (isExternal) {
    const isTelOrMail = action.href.startsWith('tel:') || action.href.startsWith('mailto:')
    return (
      <a href={action.href} target={isTelOrMail ? undefined : '_blank'} rel={isTelOrMail ? undefined : 'noopener noreferrer'}>
        {content}
      </a>
    )
  }
  return <Link href={action.href}>{content}</Link>
}

const bandPadding = (size: PageHeroProps['size']) =>
  size === 'large' ? 'py-16 sm:py-20' : size === 'medium' ? 'py-10 sm:py-14' : 'py-8 sm:py-10'

export default function PageHero({
  size,
  label,
  labelIcon: LabelIcon,
  title,
  description,
  actions,
  image,
  breadcrumb,
  children,
  className,
}: PageHeroProps) {
  const hasImage = Boolean(image?.src) && size !== 'compact'

  if (hasImage) {
    return (
      <section
        className={cn(
          'relative overflow-hidden flex items-center min-h-[360px] sm:min-h-[420px] py-14',
          className,
        )}
      >
        <div className="absolute inset-0">
          <Image
            src={image!.src}
            alt={image!.alt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-transparent to-primary/30" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
          <div className="max-w-2xl">
            {breadcrumb && breadcrumb.length > 0 && <Breadcrumb items={breadcrumb} />}
            <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
              {label && (
                <motion.p variants={fadeUp} className="flex items-center gap-1.5 text-accent font-mono text-xs tracking-widest uppercase mb-3">
                  {LabelIcon && <LabelIcon className="w-3.5 h-3.5" />}
                  {label}
                </motion.p>
              )}
              <motion.h1 variants={fadeUp} className="font-display font-bold text-white leading-tight text-3xl sm:text-4xl mb-3">
                {title}
              </motion.h1>
              {description && (
                <motion.p variants={fadeUp} className="text-white/85 text-base sm:text-lg mb-2">
                  {description}
                </motion.p>
              )}
            </motion.div>
            {actions && actions.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-4">
                {actions.map((a) => (
                  <HeroAction key={a.href} action={a} />
                ))}
              </div>
            )}
            {children && <div className={actions?.length ? 'mt-4' : 'mt-2'}>{children}</div>}
          </div>
        </div>
      </section>
    )
  }

  // Dark green band, text-only variant — every hero without a photo (matches the
  // pre-Japandi bg-primary header band used site-wide).
  return (
    <section className={cn('bg-primary', bandPadding(size), className)}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {breadcrumb && breadcrumb.length > 0 && <Breadcrumb items={breadcrumb} />}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          {label && (
            <motion.p variants={fadeUp} className="flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase text-accent mb-2">
              {LabelIcon && <LabelIcon className="w-3.5 h-3.5" />}
              {label}
            </motion.p>
          )}
          <motion.h1
            variants={fadeUp}
            className={cn(
              'font-display font-bold text-white leading-tight',
              size === 'large' ? 'text-4xl sm:text-5xl mb-4' : size === 'medium' ? 'text-3xl sm:text-4xl mb-2' : 'text-2xl sm:text-3xl mb-1.5',
            )}
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-base max-w-2xl">
              {description}
            </motion.p>
          )}
        </motion.div>
        {actions && actions.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-4">
            {actions.map((a) => (
              <HeroAction key={a.href} action={a} />
            ))}
          </div>
        )}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </section>
  )
}
