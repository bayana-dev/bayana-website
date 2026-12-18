import ServiceLayout from '../components/ServiceLayout'

// /adgm-establishment-card-e-channel — Corporate & Compliance Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 25,
  slug: 'adgm-establishment-card-e-channel',
  keyword: 'ADGM establishment card',
  title: 'ADGM Establishment Card & E-Channel Services | Bayana',
  description:
    'Establishment card applications and renewals, E-Channel registration and activation for ADGM companies, with full follow-up by Bayana.',
  h1: 'Establishment Card & E-Channel Services',
  intro: (
    <p>
      We assist companies with establishment card applications, renewals and E-Channel registration to facilitate their immigration and visa-related operations. Our team coordinates the required documentation, government procedures and application follow-ups.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Establishment card applications',
        'Establishment card renewals',
        'E-Channel registration and activation',
        'E-Channel renewals and updates',
        'Company immigration file coordination',
        'Government fee and application coordination',
        'Follow-up on establishment card and E-Channel requests',
      ],
    },
  ],
  steps: null,
  audience: 'ADGM companies getting ready to sponsor visas, and companies renewing their establishment card or E-Channel.',
  faqs: [
    { q: 'What is an establishment card?', a: 'It registers your company with immigration and is required before sponsoring visas.' },
    { q: 'What is E-Channel registration?', a: 'E-Channel lets your company submit visa applications online. It is set up after the establishment card.' },
    { q: 'Does the establishment card need to be renewed?', a: 'Yes, it has an expiry date and must be renewed to keep sponsoring visas. We track and handle the renewal. (VERIFY)' },
  ],
  related: ['adgm-visa-work-permit', 'adgm-immigration-portal-registration', 'adgm-annual-filings-licence-renewal'],
  disclaimer: true,
}

function EstablishmentCard() {
  return <ServiceLayout service={service} />
}

export default EstablishmentCard
