import ServiceLayout from '../components/ServiceLayout'

// /adgm-visa-work-permit — Visa & Office Solutions
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 16,
  slug: 'adgm-visa-work-permit',
  keyword: 'ADGM visa services',
  title: 'ADGM Visa Services: Employment, Director & Family Visas | Bayana',
  description:
    'Employment, director and family residence visas for ADGM companies: entry permits, medicals, Emirates ID, renewals and cancellations handled by Bayana.',
  h1: 'ADGM Visa Services',
  intro: (
    <p>
      We assist ADGM companies with employment, director and family residence visa procedures. From initial applications to renewals and cancellations, our team coordinates the required documentation, medical examinations, Emirates ID procedures and relevant government formalities.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Employment residence visa applications',
        'Director and shareholder residence visas',
        'Family and dependent visa applications',
        'Entry permits and change of status',
        'Medical fitness test coordination',
        'Emirates ID applications and biometrics',
        'Visa renewals and extensions, where applicable',
        'Residence visa cancellations',
        'Application follow-up and status coordination',
      ],
    },
  ],
  steps: null,
  audience: 'New and existing ADGM companies hiring staff, directors relocating to the UAE, and residents sponsoring their families.',
  faqs: [
    { q: 'How do I get a director visa in ADGM?', a: 'Once the company has its establishment card and e-channel, we apply for the director visa. Eligibility depends on ADGM rules. (VERIFY)' },
    { q: 'What do I need before applying for visas?', a: 'Your company needs an active establishment card and E-Channel registration, plus enough visa quota from its office arrangement.' },
    { q: 'How long does an ADGM employment visa take?', a: 'Timelines vary with medical and Emirates ID appointments. (VERIFY)' },
    { q: 'Can I sponsor my family?', a: 'Yes, eligible residence visa holders can sponsor family members, subject to UAE requirements such as minimum salary. (VERIFY)' },
    { q: 'Can I cancel a visa through Bayana?', a: 'Yes, we handle residence visa cancellations.' },
  ],
  related: ['adgm-work-permit', 'adgm-establishment-card-e-channel', 'adgm-office-space-lease'],
  disclaimer: true,
}

function VisaWorkPermit() {
  return <ServiceLayout service={service} />
}

export default VisaWorkPermit
