import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { serviceBySlug } from '../siteConfig'
import ServiceIcon from './ServiceIcon'
import { reveal } from './Reveal'

// Shared card inside: icon, number, title, text and a footer link row
export function CardBody({ Icon, icon, number, title, text }) {
  return (
    <>
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-700 transition duration-500 group-hover:scale-x-100" aria-hidden="true" />
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-100 transition duration-500 group-hover:from-brand-600 group-hover:to-brand-800 group-hover:text-white group-hover:ring-brand-600">
          {Icon ? <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" /> : icon}
        </span>
        {number && <span className="rounded-full bg-gray-50 px-2.5 py-1 font-display text-xs font-bold text-gray-400 ring-1 ring-gray-100 transition group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:ring-brand-100">{String(number).padStart(2, '0')}</span>}
      </div>
      <h3 className="mb-2 text-[17px] leading-snug transition group-hover:text-brand-800 md:text-lg">{title}</h3>
      <p className="mb-5 flex-1 text-[14.5px] leading-relaxed text-body/85 !text-left">{text}</p>
      <span className="flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-brand-700">
        Learn more
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 transition duration-300 group-hover:translate-x-1 group-hover:bg-brand-600 group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </span>
    </>
  )
}

export default function ServiceCard({ slug, index = 0, number }) {
  const s = serviceBySlug[slug]
  if (!s) return null // page removed: show nothing instead of crashing
  return (
    <Link to={`/${slug}`} {...reveal(index % 4)} className="svc-card group">
      <CardBody icon={<ServiceIcon slug={slug} className="h-[22px] w-[22px]" />} number={number} title={s.short} text={s.cardText} />
    </Link>
  )
}

// Phones: a swipeable row of cards (snap scrolling). Tablet/desktop: a grid.
export function CardGrid({ slugs: allSlugs, cols = 'lg:grid-cols-3', numbered = false }) {
  // Skip any page that no longer exists, so a removed page never breaks the build
  const slugs = allSlugs.filter((slug) => serviceBySlug[slug])
  const swipe = slugs.length > 1
  return (
    <div
      className={`${swipe ? 'no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-1 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0' : 'grid'} sm:grid-cols-2 md:gap-5 ${cols}`}
    >
      {slugs.map((s, i) => (
        <div key={s} className={swipe ? 'w-[84%] shrink-0 snap-start scroll-ml-5 sm:w-auto' : ''}>
          <ServiceCard slug={s} index={i} number={numbered ? i + 1 : undefined} />
        </div>
      ))}
    </div>
  )
}
