import ServiceLayout from '../components/ServiceLayout'

// /adgm-visas-work-permits — Corporate & Compliance Services
// (Separate from Visa Services and Work Permits in Visa & Office Solutions.)
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 29,
  slug: 'adgm-visas-work-permits',
  keyword: 'ADGM visa and work permit services',
  title: 'Visa & Work Permit Services for ADGM Companies | Bayana',
  description:
    'Ongoing visa and work permit support for ADGM companies: employment, director and dependent visas, Golden Visa work permits, medicals and Emirates ID.',
  h1: 'Visa & Work Permit Services',
  intro: (
    <p>
      We provide assistance with employment, director and dependent visa procedures, along with relevant work permit
      applications. Our team coordinates the required documentation, medical examinations, Emirates ID procedures and
      visa formalities.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Employment residence visa applications',
        'Director and partner visa applications',
        'Family and dependent residence visas',
        'Golden Visa-related work permit coordination',
        'Work permits for individuals holding residence visas sponsored by other companies, where applicable',
        'Medical fitness test coordination',
        'Emirates ID application and biometrics coordination',
        'Entry permits and change of status',
        'Visa renewals and cancellations',
      ],
    },
  ],
  steps: null,
  audience: 'ADGM companies that need ongoing visa and work permit support for directors, employees and their families.',
  faqs: [
    { q: 'Can Bayana manage all our company’s visas on an ongoing basis?', a: 'Yes. We handle new visas, renewals, cancellations and work permits as your team changes.' },
    { q: 'What is the difference between a visa and a work permit?', a: 'A residence visa is sponsored by your company. A work permit lets someone who already holds UAE residence, such as a Golden Visa or family-visa holder, work for your company.' },
    { q: 'Do you coordinate medicals and Emirates ID?', a: 'Yes. We book and coordinate the medical fitness test and Emirates ID biometrics for each application.' },
  ],
  related: ['adgm-establishment-card-e-channel', 'adgm-immigration-portal-registration', 'adgm-visa-work-permit'],
  disclaimer: true,
}

function CorporateVisas() {
  return <ServiceLayout service={service} />
}

export default CorporateVisas
