import ServiceLayout from '../components/ServiceLayout'

// /adgm-corporate-letters-noc-permits — Corporate & Compliance Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 26,
  slug: 'adgm-corporate-letters-noc-permits',
  keyword: 'corporate letters and NOC Abu Dhabi',
  title: 'Corporate Letters, NOCs & Permits in ADGM | Bayana',
  description:
    'Corporate letters, No Objection Certificates, salary letters, declarations and permit applications prepared and processed for ADGM companies.',
  h1: 'Corporate Letters, NOCs & Permits',
  intro: (
    <p>
      We assist businesses with the preparation and processing of corporate letters, No Objection Certificates, declarations, certificates and other official documentation required for their business operations. Our team also coordinates relevant applications and approvals with the concerned authorities.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Corporate letter preparation',
        'No Objection Certificates (NOCs)',
        'Employment and salary-related letters',
        'Company confirmation and declaration letters',
        'Authorisation letters and supporting documents',
        'Government and authority correspondence',
        'Permit and approval application coordination',
        'Document submission and follow-up',
      ],
    },
  ],
  steps: null,
  audience: 'ADGM companies and their employees who need official letters, NOCs or permit approvals.',
  faqs: [
    { q: 'What is an NOC?', a: 'A No Objection Certificate is a letter confirming that the company or an authority has no objection to a specific request, such as an employee applying for a permit.' },
    { q: 'Can you prepare salary and employment letters?', a: 'Yes. We prepare employment and salary letters on your company’s details, ready for signing.' },
    { q: 'Do my letters need notarisation or attestation?', a: 'Some documents used outside ADGM need it. We tell you what applies and can arrange notarisation and attestation.' },
  ],
  related: ['adgm-visa-work-permit', 'adgm-establishment-card-e-channel', 'adgm-annual-filings-licence-renewal'],
  disclaimer: true,
}

function CorporateLetters() {
  return <ServiceLayout service={service} />
}

export default CorporateLetters
