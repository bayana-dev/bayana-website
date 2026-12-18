import ServiceLayout from '../components/ServiceLayout'

// /adgm-real-estate-portal-registration — Corporate & Compliance Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 24,
  slug: 'adgm-real-estate-portal-registration',
  keyword: 'AccessRP lease registration',
  title: 'ADGM Real Estate Portal & AccessRP Lease Registration | Bayana',
  description:
    'Real estate portal registration and AccessRP lease registration for ADGM companies: lease documents, amendments, renewals and surrenders.',
  h1: 'Real Estate Portal Registration & Lease Support',
  intro: (
    <p>
      We coordinate real estate portal registration and lease-related formalities for ADGM companies. Our team assists with office lease documentation, registration and related updates through the relevant portal to support your company’s registered office requirements.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Real estate portal registration',
        'Company account setup and access support',
        'Lease agreement registration through AccessRP',
        'Office and registered address documentation',
        'Lease amendments and updates',
        'Lease renewal and surrender coordination',
        'Follow-up on lease-related portal applications',
      ],
    },
  ],
  steps: null,
  audience: 'ADGM companies registering, renewing or changing an office or desk lease.',
  faqs: [
    { q: 'What is AccessRP?', a: 'The real estate portal used to register lease agreements for properties within ADGM.' },
    { q: 'Why does my lease need to be registered?', a: 'A registered lease supports your company’s registered office requirement, which is linked to licensing and visa eligibility. (VERIFY)' },
    { q: 'Can you help with lease renewal or surrender?', a: 'Yes. We coordinate lease renewals, amendments and surrenders through the portal and follow up until they are completed.' },
  ],
  related: ['adgm-office-space-lease', 'adgm-immigration-portal-registration', 'adgm-annual-filings-licence-renewal'],
  disclaimer: true,
}

function RealEstatePortal() {
  return <ServiceLayout service={service} />
}

export default RealEstatePortal
