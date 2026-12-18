// import ServiceLayout from '../components/ServiceLayout'
// import { L } from '../components/InlineLink'

// // Blueprint page 14 — /adgm-annual-filings-licence-renewal
// // Main keyword: ADGM licence renewal
// // Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
// const service = {
//   id: 14,
//   slug: 'adgm-annual-filings-licence-renewal',
//   keyword: 'ADGM licence renewal',
//   title: 'ADGM Licence Renewal & Annual Filings | Bayana',
//   description:
//     'Keep your ADGM company compliant: licence renewal, confirmation statement, annual accounts, data protection renewal, UBO records and company changes.',
//   h1: 'ADGM Licence Renewal and Annual Corporate Filings',
//    intro: (
//     <p>
//       ADGM licence renewal, confirmation statements, accounts and amendments handled on time to avoid late-filing
//       penalties — from your <L to="adgm-company-formation">ADGM company registration</L> onwards.
//     </p>
//   ),
//   sections: [
//     { h2: 'Annual Filings We Handle', bullets: ['Licence renewal', 'Confirmation statement', 'Annual accounts filing', 'Data protection registration and renewal'] },
//     { h2: 'Company Changes (Amendments)', bullets: ['Changes to directors', 'Changes to shareholders', 'Share capital amendments', 'Company name change', 'Registered address change', 'Licence amendments and activity updates'] },
//     { h2: 'Registers and Records', bullets: ['Statutory registers', 'Beneficial ownership (UBO) records', 'Corporate resolutions'] },
//     { h2: 'Certificates', text: <p>Certificate of incumbency and certificate of good standing. For attestation, see <L to="legal-translation-attestation-abu-dhabi">MOFA attestation</L>.</p> },
//     {
//       h2: 'Annual Compliance Calendar',
//       table: {
//         head: ['Filing', 'How often', 'What Bayana does'],
//         rows: [
//           ['Licence renewal', 'Every year, before the licence expiry date', 'Tracks the date, prepares and files the renewal'],
//           ['Confirmation statement', 'Every year', 'Checks register details and files the statement'],
//           ['Annual accounts', 'Every financial year', 'Coordinates filing with the Registration Authority'],
//           ['Data protection registration', 'Every year, where personal data is processed', 'Files the registration and renewal'],
//         ],
//       },
//     },
//   ],
//   steps: null,
//   audience: 'Every ADGM company, SPV and foundation after registration.',
//   faqs: [
//     { q: 'When is the ADGM licence renewal due?', a: 'Each year before the licence expiry date. (VERIFY)' },
//     { q: 'What is a confirmation statement?', a: 'A yearly filing confirming the company’s details on the register are correct.' },
//     { q: 'When must annual accounts be filed?', a: 'Within the deadline set by ADGM after the financial year end. (VERIFY)' },
//     { q: 'What is the data protection renewal?', a: 'ADGM companies that process personal data register with the Office of Data Protection and renew yearly. (VERIFY)' },
//     { q: 'How do I change a director in ADGM?', a: 'Through a resolution and a filing with the Registration Authority. We prepare both.' },
//   ],
//   related: ['adgm-csp-registered-office', 'adgm-company-closure', 'adgm-aml-dnfbp-compliance'],
//   disclaimer: true,
// }

// function FilingsRenewal() {
//   return <ServiceLayout service={service} />
// }

// export default FilingsRenewal












import ServiceLayout from '../components/ServiceLayout'

// /adgm-annual-filings-licence-renewal — Corporate & Compliance Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 14,
  slug: 'adgm-annual-filings-licence-renewal',
  keyword: 'ADGM licence renewal',
  title: 'ADGM Filings & Licence Renewal | Bayana',
  description:
    'ADGM licence renewal, confirmation statements, data protection renewal, annual filings and company amendments handled on time by Bayana.',
  h1: 'Filings & Licence Renewal',
  intro: (
    <p>
      We help businesses maintain their ongoing compliance with ADGM requirements through timely licence renewals, annual filings and company record updates. Our team coordinates the necessary submissions and assists with changes to your company structure and registered information.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Annual commercial licence renewal',
        'Confirmation statement preparation and submission',
        'Data protection registration and annual renewal',
        'Annual regulatory and statutory filings',
        'Shareholder, director and authorised signatory amendments',
        'Company name, business activity and registered details updates',
        'Changes to Articles of Association, where applicable',
        'Follow-up on outstanding filings and compliance requirements',
      ],
    },
  ],
  steps: null,
  audience: 'Every ADGM company, SPV and foundation after registration.',
  faqs: [
    { q: 'When is the ADGM licence renewal due?', a: 'Each year before the licence expiry date. (VERIFY)' },
    { q: 'What is a confirmation statement?', a: 'A yearly filing confirming the company’s details on the register are correct.' },
    { q: 'When must annual accounts be filed?', a: 'Within the deadline set by ADGM after the financial year end. (VERIFY)' },
    { q: 'What is the data protection renewal?', a: 'ADGM companies that process personal data register with the Office of Data Protection and renew yearly. (VERIFY)' },
    { q: 'How do I change a director in ADGM?', a: 'Through a resolution and a filing with the Registration Authority. We prepare both.' },
  ],
  related: ['adgm-establishment-card-e-channel', 'adgm-aml-dnfbp-compliance', 'adgm-company-closure'],
  disclaimer: true,
}

function FilingsRenewal() {
  return <ServiceLayout service={service} />
}

export default FilingsRenewal
