// import ServiceLayout from '../components/ServiceLayout'
// import { L, Ext } from '../components/InlineLink'

// // Blueprint page 6 — /adgm-company-formation
// // Main keyword: ADGM company formation
// // Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
// const service = {
//   id: 6,
//   slug: 'adgm-company-formation',
//   keyword: 'ADGM company formation',
//     title: 'ADGM Company Formation Abu Dhabi: Steps & Costs | Bayana',
//   description:
//     'Set up your ADGM company with Bayana: structure advice, name reservation, documents, KYC, Registration Authority filing, licence and establishment card.',
//   h1: 'ADGM Company Formation and Registration',
//   intro: (
//     <p>
//       Bayana handles <strong>ADGM company formation</strong> end to end — structure, documents, Registration Authority filing,
//       licence and establishment card — for <L to="adgm-financial-services-company-setup">financial</L>,{' '}
//       <L to="adgm-non-financial-company-setup">non-financial</L> and <L to="adgm-retail-licence">retail</L> businesses.
//     </p>
//   ),
//   sections: [
//     {
//       h2: 'Our ADGM Company Formation Services',
//       bullets: [
//         'Advice on legal structure and business activities',
//         'Company name reservation',
//         'Business activity selection',
//         'Preparation and review of incorporation documents',
//         'KYC documentation',
//         'Articles of Association and corporate documents',
//         'Submission and follow-up with the ADGM Registration Authority',
//         'Registered office arrangements',
//         'Commercial licence issuance',
//         'Establishment card and immigration procedures',
//       ],
//     },
//     {
//       h2: 'Choose Your Sector',
//       cards: ['adgm-financial-services-company-setup', 'adgm-non-financial-company-setup', 'adgm-retail-licence'],
//     },
//     { h2: 'Special Structures', cards: ['adgm-spv-setup', 'adgm-foundation-setup'] },
//     {
//       h2: 'Office Requirement',
//       text: (
//         <p>
//           Companies on Al Reem Island and Al Maryah Island need a suitable registered office — a desk or an office.
//           See <L to="adgm-office-space-lease">ADGM office space on Al Reem Island</L>, available through our sister
//           company <Ext href="https://www.aegiscoworking.ae/">Aegis Coworking Business Center</Ext> at Addax Tower.
//         </p>
//       ),
//     },
//     {
//       h2: '100% Foreign Ownership',
//       text: (
//         <p>
//           ADGM allows foreign investors to own 100% of their company, subject to applicable requirements. We confirm
//           what applies to your chosen activity during the consultation.
//         </p>
//       ),
//     },
//     {
//       h2: 'After Your Company Is Registered',
//       text: (
//         <p>
//           Registration is the start. We also handle <L to="adgm-annual-filings-licence-renewal">ADGM licence renewal
//           and annual filings</L>, <L to="adgm-visa-work-permit">ADGM visa services</L> and, when needed,{' '}
//           <L to="adgm-company-closure">company closure</L>. If you are moving an existing Al Reem Island business across, see{' '}
//           <L to="ded-to-adgm-licence-conversion">DED to ADGM licence conversion</L>.
//         </p>
//       ),
//     },
//   ],
//   steps: {
//     h2: 'The ADGM Company Formation Process',
//     items: [
//       'Consultation and activity check',
//       'Name reservation',
//       'Documents and KYC',
//       'Articles of Association',
//       'Registration Authority submission',
//       'Office / lease registration',
//       'Commercial licence',
//       'Establishment card, e-channel and visas',
//     ],
//   },
//   audience:
//     'Entrepreneurs, investors, family offices and growing companies that want an ADGM company with one point of contact for licence, visas and office.',
//   faqs: [
//     { q: 'What documents do I need to form an ADGM company?', a: 'Typically passport copies and KYC documents for shareholders and directors, proof of address, a business plan or activity description and a registered office arrangement. We send you an exact checklist for your structure. (VERIFY)' },
//     { q: 'How long does ADGM registration take?', a: 'It depends on the structure, activity and how quickly documents are ready. We give you a realistic timeline at the consultation. (VERIFY typical timeline)' },
//     { q: 'Can I set up without visiting the UAE?', a: 'Much of the process can be done remotely with properly certified documents. Some later steps, such as visa medicals and Emirates ID, need you in the UAE. (VERIFY)' },
//     { q: 'Do I need a local partner?', a: 'No. ADGM allows 100% foreign ownership, subject to applicable requirements.' },
//     { q: 'What happens after the licence is issued?', a: 'Next come the establishment card, e-channel registration and visas, followed by yearly filings and licence renewal. Bayana handles all of these.' },
//     { q: 'What types of companies can be registered in ADGM?', a: 'Common forms include companies limited by shares, special purpose vehicles (SPVs) and foundations, among others.' },
//   ],
//   related: ['adgm-office-space-lease', 'adgm-visa-work-permit', 'ded-to-adgm-licence-conversion'],
//   disclaimer: true,
// }

// function CompanyFormation() {
//   return <ServiceLayout service={service} />
// }

// export default CompanyFormation















import ServiceLayout from '../components/ServiceLayout'
import { L } from '../components/InlineLink'

// Blueprint page 6 — /adgm-company-formation
// Main keyword: ADGM company formation
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
// The 10 formation steps, shown as the page sections in this order
const STEPS = [
  { t: 'Initial Consultation & Business Requirements', d: 'Understanding your business objectives, proposed activities, ownership structure and ADGM incorporation requirements.' },
  { t: 'Business Plan & Activity Selection', d: 'Preparation of the business plan, selection of suitable business activities and identification of applicable regulatory requirements.' },
  { t: 'Company Structure & Type Selection', d: 'Guidance on selecting the appropriate ADGM legal structure and company type based on your business requirements.' },
  { t: 'Trade Name Reservation', d: 'Name availability checks, selection and reservation of your proposed company name with ADGM.' },
  { t: 'Incorporation Documents Preparation', d: 'Preparation and review of incorporation forms, declarations, resolutions and other required corporate documents.' },
  { t: 'KYC Documentation & Verification', d: 'Collection, review and verification of shareholder, director, authorised signatory and beneficial owner KYC documents.' },
  { t: 'Articles of Association & Corporate Documents', d: 'Preparation of standard, amended or bespoke Articles of Association, including bilingual English-Arabic documentation through our legal support team.' },
  { t: 'Registered Office & Lease Arrangement', d: 'Arrangement of suitable office space and registered lease agreement through our sister company, Aegis Coworking Business Center.' },
  { t: 'Application Submission & Regulatory Follow-up', d: 'Submission of the complete application to the ADGM Registration Authority, coordination of additional requirements and follow-up throughout the review process.' },
  { t: 'Commercial Licence Issuance', d: 'Coordination of final approvals and completion of the incorporation process leading to the issuance of your ADGM commercial licence.' },
]

const service = {
  id: 6,
  slug: 'adgm-company-formation',
  keyword: 'ADGM company formation',
  title: 'ADGM Company Consultation & Formation | Bayana',
  description:
    'End-to-end ADGM consultation and company formation for financial, non-financial and retail businesses: structure, activities, documents, KYC and licensing.',
  h1: 'ADGM Company Consultation & Formation',
  intro: (
    <p>
      Bayana provides end-to-end consultation and <strong>company formation services in ADGM</strong>, supporting{' '}
      financial, non-financial and retail businesses. From selecting the right business structure and activities to
      documentation, licensing and Registration Authority coordination, we help you establish your business with confidence.
    </p>
  ),
  // Each step is its own section, so it shows with its number (01, 02 …) and in the left "On this page" menu.
  compact: true, // smaller step-style sections with less space between them
  sections: STEPS.map((step) => ({ h2: step.t, text: <p>{step.d}</p> })),
  audience:
    'Entrepreneurs, investors, family offices and growing companies that want an ADGM company with one point of contact for licence, visas and office.',
  // FAQs: company formation + the merged Financial, Non-Financial, Retail, DED conversion, SPV and Foundation pages
  faqs: [
    // General formation
    { q: 'What documents do I need to form an ADGM company?', a: 'Typically passport copies and KYC documents for shareholders and directors, proof of address, a business plan or activity description and a registered office arrangement. We send you an exact checklist for your structure. (VERIFY)' },
    { q: 'How long does ADGM registration take?', a: 'It depends on the structure, activity and how quickly documents are ready. We give you a realistic timeline at the consultation. (VERIFY typical timeline)' },
    { q: 'Can I set up without visiting the UAE?', a: 'Much of the process can be done remotely with properly certified documents. Some later steps, such as visa medicals and Emirates ID, need you in the UAE. (VERIFY)' },
    { q: 'Do I need a local partner?', a: 'No. ADGM allows 100% foreign ownership, subject to applicable requirements.' },
    { q: 'What types of companies can be registered in ADGM?', a: 'Common forms include companies limited by shares, special purpose vehicles (SPVs) and foundations, among others.' },
    { q: 'What happens after the licence is issued?', a: 'Next come the establishment card, e-channel registration and visas, followed by yearly filings and licence renewal. Bayana handles all of these.' },
    { q: 'Can I add activities later?', a: <>Yes, through a licence amendment. See <L to="adgm-annual-filings-licence-renewal">ADGM company amendments</L>.</> },
    // Financial
    { q: 'Do financial firms need FSRA approval in ADGM?', a: 'Regulated financial activities generally need FSRA permission in addition to the commercial licence. Your regulatory adviser confirms what applies. (VERIFY)' },
    { q: 'Does Bayana submit the FSRA application?', a: 'No. The FSRA application is handled by your regulatory consultant or lawyer. We handle the corporate setup and coordinate with them.' },
    { q: 'Can you arrange an MLRO?', a: <>Yes — we arrange MLRO and compliance providers through our partners. See <L to="adgm-aml-dnfbp-compliance">ADGM AML and DNFBP compliance</L>.</> },
    // Non-financial
    { q: 'What is a Category B licence in ADGM?', a: 'It is the ADGM licence category for non-financial activities — consultancies, technology, holding, trading and professional services companies. Financial (FSRA-regulated) and retail activities follow their own routes. (VERIFY category labels)' },
    { q: 'How many visas can my company get?', a: <>It depends on your registered office arrangement. See <L to="adgm-office-space-lease">ADGM office space and visa quota</L>.</> },
    // Retail
    { q: 'Do shops on Al Reem Island need an ADGM licence?', a: 'Yes. Al Reem Island falls under ADGM, so businesses operating there need ADGM licensing.' },
    { q: 'Do I need to register my lease on AccessRP?', a: 'Yes, lease registration on AccessRP is part of the process, and we handle it for you.' },
    // DED to ADGM conversion
    { q: 'Can Bayana convert my Abu Dhabi DED licence to ADGM?', a: 'Yes. We have assisted with 1,000+ conversions and related cases for Al Reem Island businesses, covering the licence, lease, establishment card and visa transfer.' },
    { q: 'Is my DED activity available in ADGM?', a: 'Most activities have an ADGM equivalent, but some do not map directly. We check yours before applying.' },
    { q: 'What happens to my existing visas when I move from DED to ADGM?', a: 'Visas linked to the old licence need to be transferred or updated. We handle this as part of the conversion.' },
    // SPV and foundation
    { q: 'What is an ADGM SPV?', a: 'A special purpose vehicle: a company set up to hold specific assets or liabilities separately.' },
    { q: 'Does an SPV or foundation need a CSP?', a: <>Non-exempt SPVs must appoint a licensed CSP, and foundations generally need a registered address through one. See <L to="adgm-csp-registered-office">ADGM company service provider</L>. (VERIFY)</> },
    { q: 'Who can set up an ADGM foundation?', a: 'Individuals and companies can act as founder, subject to ADGM rules. Foundations are often used for asset protection, family succession and holding SPVs. (VERIFY)' },
  ],
  related: ['adgm-office-space-lease', 'adgm-visa-work-permit', 'adgm-annual-filings-licence-renewal'],
  disclaimer: true,
}

function CompanyFormation() {
  return <ServiceLayout service={service} />
}

export default CompanyFormation
