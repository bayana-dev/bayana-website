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
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {steps.map(([Icon, t, d, badge], i) => (
            <li key={t} {...reveal(i % 3, true, 120)} className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-6 shadow-soft transition duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
              <span className="pointer-events-none absolute -right-1 -top-3 select-none font-display text-[4.5rem] font-extrabold leading-none text-brand-50 transition duration-500 group-hover:text-brand-100" aria-hidden="true">{i + 1}</span>
              <span className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition duration-500 group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <h3 className="relative mb-2 text-lg leading-snug">
                <span className="mr-1.5 text-brand-600">{i + 1}.</span>{t}
              </h3>
              <p className="relative text-[15px] leading-relaxed text-body/90 [&]:!text-left">{d}</p>
              {badge && (
                <span className={`relative mt-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-bold ${badge === 'Free' ? 'bg-brand-600 text-white' : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'}`}>
                  {badge}
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-700 transition duration-500 group-hover:scale-x-100" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowWeWork
