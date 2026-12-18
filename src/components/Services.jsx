import { Link } from 'react-router-dom'
import SectionHeader from './SectionHeader'
import { CardBody, CardGrid } from './ServiceCard'
import { reveal } from './Reveal'

// Cards that are not separate pages (e.g. company structures): each links to `to`
function ItemGrid({ items, cols }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 md:gap-5 ${cols}`}>
      {items.map(({ icon: Icon, title, text, to }, i) => (
        <Link key={title} to={to} {...reveal(i % 4)} className="svc-card group">
          <CardBody Icon={Icon} number={i + 1} title={title} text={text} />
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
        {/* Header: label + one-line heading on the left, description underneath with a green accent */}
        <div className="mb-10 md:mb-12">
          {eyebrow && <p {...reveal(0)} className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-brand-500" />{eyebrow}</p>}
          <h2 id={id} {...reveal(1)} className="section-title lg:whitespace-nowrap">{title}</h2>
          {intro && (
            <div {...reveal(2)} className="mt-5 flex max-w-3xl gap-4">
              <span className="mt-1.5 h-auto w-1 shrink-0 rounded-full bg-gradient-to-b from-brand-500 to-brand-200" aria-hidden="true" />
              <div className="text-[16px] leading-relaxed text-body md:text-[17.5px] !text-left [&_*]:!text-left">{intro}</div>
            </div>
          )}
        </div>
        {items ? <ItemGrid items={items} cols={cols} /> : <CardGrid slugs={slugs} cols={cols} numbered />}
      </div>
    </section>
  )
}

export default Services
