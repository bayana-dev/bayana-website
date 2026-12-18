import ServiceLayout from '../components/ServiceLayout'

// /adgm-non-muslim-will-registration — Legal & Document Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 19,
  slug: 'adgm-non-muslim-will-registration',
  keyword: 'non-Muslim will ADGM',
  title: 'Non-Muslim Will Notarisation at ADGM Courts | Bayana',
  description:
    'Non-Muslim wills for estate disposition, guardianship of minor children or both, prepared and notarised through the ADGM Courts Wills Office.',
  h1: 'Non-Muslim Will Notarisation Services',
  intro: (
    <p>
      We assist non-Muslim individuals with the preparation and notarisation process for wills through the ADGM Courts Wills Office. The service covers the disposition of estates, guardianship of minor children, or both, subject to the applicable eligibility criteria and requirements.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Assistance with non-Muslim will requirements',
        'Wills covering the disposition of estates',
        'Wills covering guardianship of minor children',
        'Wills covering both estate disposition and guardianship',
        'Coordination of required personal and supporting documents',
        'Assistance with the notarisation and registration process',
        'Follow-up and procedural support',
      ],
    },
  ],
  steps: null,
  audience: 'Expatriate families and individuals with property, savings or children in the UAE.',
  faqs: [
    { q: 'Who can register a will at ADGM?', a: 'Eligible non-Muslims aged 21 and over with assets in the UAE.' },
    { q: 'Does a will cover property in Dubai?', a: 'A will can cover UAE assets; confirm specifics with your lawyer. (VERIFY)' },
    { q: 'Can I appoint a guardian for my children?', a: 'Yes, a will can cover guardianship of minor children.' },
    { q: 'Do I need to attend in person?', a: 'Appointment options depend on ADGM Courts rules at the time. (VERIFY)' },
    { q: 'What happens after death?', a: 'Probate follows the judicial process at ADGM Courts.' },
  ],
  related: ['adgm-courts-notary', 'legal-translation-attestation-abu-dhabi', 'document-attestation-legalisation-abu-dhabi'],
  disclaimer: true,
}

function NonMuslimWills() {
  return <ServiceLayout service={service} />
}

export default NonMuslimWills
