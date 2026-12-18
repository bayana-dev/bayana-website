import ServiceLayout from '../components/ServiceLayout'

// /adgm-work-permit — Visa & Office Solutions
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 27,
  slug: 'adgm-work-permit',
  keyword: 'ADGM work permit',
  title: 'ADGM Work Permit Services for Golden Visa & Dependents | Bayana',
  description:
    'Work permits for Golden Visa holders, eligible dependents and employees sponsored by other UAE companies, prepared and followed up by Bayana.',
  h1: 'Work Permit Services',
  intro: (
    <p>
      We assist eligible individuals and companies with work permit applications and related employment formalities in accordance with applicable UAE and ADGM requirements. Our services include work permit coordination for Golden Visa holders, dependents and individuals sponsored by other UAE companies, subject to the relevant approvals.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Work permits for Golden Visa holders',
        'Work permits for eligible dependents',
        'Work permits for employees holding residence visas sponsored by other UAE companies',
        'Employment-related permit applications',
        'Required documentation and application preparation',
        'Coordination with relevant authorities',
        'Application submission and follow-up',
      ],
    },
  ],
  steps: null,
  audience: 'ADGM companies hiring people who already hold UAE residence, such as Golden Visa holders and family-visa holders.',
  faqs: [
    { q: 'What is a work permit?', a: 'A permit that lets someone who already holds UAE residence work for your ADGM company, without the company sponsoring their visa.' },
    { q: 'Can my golden-visa holder spouse work for my ADGM company?', a: 'Yes, through an ADGM work permit, subject to eligibility.' },
    { q: 'Can someone sponsored by another UAE company work for us?', a: 'In some cases, yes, through a work permit and subject to the relevant approvals. We check eligibility first. (VERIFY)' },
  ],
  related: ['adgm-visa-work-permit', 'adgm-establishment-card-e-channel', 'adgm-office-space-lease'],
  disclaimer: true,
}

function WorkPermit() {
  return <ServiceLayout service={service} />
}

export default WorkPermit
