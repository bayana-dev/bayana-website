import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { CardGrid } from './ServiceCard'
import { reveal } from './Reveal'

// Cards that are not separate pages (e.g. company structures): each links to `to`
function ItemGrid({ items, cols }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 md:gap-5 ${cols}`}>
      {items.map(({ icon: Icon, title, text, to }, i) => (
        <Link key={title} to={to} {...reveal(i % 4)} className="card card-hover spotlight group flex h-full flex-col overflow-hidden">
          <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-100/0 blur-2xl transition duration-500 group-hover:bg-brand-100/80" />
          <div className="relative mb-6 flex items-start justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition duration-500 group-hover:rotate-[-6deg] group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="font-display text-sm font-bold text-gray-300 transition group-hover:text-brand-300">{String(i + 1).padStart(2, '0')}</span>
          </div>
          <h3 className="relative mb-2 text-lg transition group-hover:text-brand-800 md:text-xl">{title}</h3>
          <p className="relative mb-6 flex-1 text-[15px] leading-relaxed text-body/90">{text}</p>
          <span className="relative inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
            Learn more
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 transition duration-300 group-hover:translate-x-1 group-hover:bg-brand-600 group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </span>
        </Link>
      ))}
    </div>
  )
}

// A titled group of service cards (used 4× on the Home page)
function Services({ eyebrow, title, intro, slugs, items, cols = 'lg:grid-cols-3', tint = false, id }) {
  return (
    <section className={`section relative overflow-hidden ${tint ? 'bg-gradient-to-b from-brand-50/70 to-white' : ''}`} aria-labelledby={id}>
      {tint && <div className="bg-grid mask-fade absolute inset-0 -z-0 opacity-70" />}
      <div className="container relative">
        <SectionHeader eyebrow={eyebrow} title={title} intro={intro} id={id} />
        {items ? <ItemGrid items={items} cols={cols} /> : <CardGrid slugs={slugs} cols={cols} numbered />}
      </div>
    </section>
  )
}

export default Services
