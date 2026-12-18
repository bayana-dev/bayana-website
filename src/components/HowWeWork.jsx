import { BadgeCheck, ClipboardList, MessagesSquare, Rocket, Scale, Send } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { reveal } from './Reveal'

// [icon, title, text, badge (optional)]
const steps = [
  [MessagesSquare, 'Free Initial Consultation', 'Discuss your business activity, company structure and ADGM setup requirements with our team.', 'Free'],
  [Scale, 'Regulatory & Compliance Consultation', 'Specialist consultation on regulatory, licensing and compliance requirements for financial, non-financial and other regulated business activities, where required.', 'Chargeable, if applicable'],
  [ClipboardList, 'Documentation & KYC', 'Preparation, collection and review of incorporation documents, shareholder details and KYC requirements.'],
  [Send, 'Application Submission & Follow-up', 'Submit applications to the ADGM Registration Authority and coordinate with the relevant departments throughout the review process.'],
  [BadgeCheck, 'Licence Issuance', 'Coordinate the final approval process and issuance of your ADGM commercial licence.'],
  [Rocket, 'Post-Registration Services', 'Support with establishment cards, immigration, visas, office arrangements, regulatory filings and ongoing corporate compliance.'],
]

function HowWeWork() {
  return (
    <section className="section" aria-labelledby="how-we-work">
      <div className="container">
        <SectionHeader center eyebrow="Our process" title="How We Work" id="how-we-work" intro="From your first consultation to company formation, licensing and ongoing corporate support, we guide you through every stage of your ADGM journey." />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
          {steps.map(([Icon, t, d, badge], i) => (
            <li key={t} {...reveal(i % 3, true, 140)} className="group relative text-center">
              {/* Connector line to the next step in the same row (desktop) */}
              {i % 3 !== 2 && (
                <span className="absolute left-[calc(50%+2.75rem)] right-[calc(-50%+2.75rem)] top-8 hidden h-px bg-gradient-to-r from-brand-400 to-brand-200 lg:block" aria-hidden="true" />
              )}
              <span className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-lift ring-1 ring-brand-100 transition duration-500 group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-7 w-7" strokeWidth={1.6} />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-900 font-display text-xs font-bold text-white ring-4 ring-white">{i + 1}</span>
              </span>
              <h3 className="mb-2 text-lg">{t}</h3>
              <p className="mx-auto max-w-xs text-[15px] leading-relaxed text-body/90 !text-center">{d}</p>
              {badge && (
                <span className={`mt-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${badge === 'Free' ? 'bg-brand-600 text-white' : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'}`}>
                  {badge}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowWeWork
