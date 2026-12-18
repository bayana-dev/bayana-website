import ServiceLayout from '../components/ServiceLayout'

// /adgm-immigration-portal-registration — Corporate & Compliance Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 23,
  slug: 'adgm-immigration-portal-registration',
  keyword: 'ADGM immigration portal registration',
  title: 'ADGM Immigration Portal Registration & Support | Bayana',
  description:
    'Immigration portal registration, account activation and authorised user access for ADGM companies, plus ongoing support with visa applications.',
  h1: 'Immigration Portal Registration & Support',
  intro: (
    <p>
      We assist companies with immigration portal registration, account activation and access setup to facilitate employee and dependent visa procedures. Our team provides ongoing support with immigration-related applications and government requirements.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Immigration portal registration',
        'Company account setup and activation',
        'Portal access and authorised user coordination',
        'Immigration file and company profile updates',
        'Support with employee and dependent visa applications',
        'Follow-up on immigration portal requests',
        'Assistance with account-related issues and updates',
      ],
    },
  ],
  steps: null,
  audience: 'New ADGM companies preparing to sponsor visas, and existing companies that need portal access or account updates.',
  faqs: [
    { q: 'Why does my company need immigration portal registration?', a: 'The company’s immigration account must be set up and active before it can apply for employee and dependent visas. (VERIFY)' },
    { q: 'Who can access the company’s portal account?', a: 'Authorised users nominated by the company. We help set up and coordinate their access.' },
    { q: 'Can you help if our portal account has an issue?', a: 'Yes. We follow up on account-related issues, profile updates and pending requests on your behalf.' },
  ],
  related: ['adgm-establishment-card-e-channel', 'adgm-visa-work-permit', 'adgm-real-estate-portal-registration'],
  disclaimer: true,
}

function ImmigrationPortal() {
  return <ServiceLayout service={service} />
}

export default ImmigrationPortal
