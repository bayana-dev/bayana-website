import ServiceLayout from '../components/ServiceLayout'

// /legal-translation-attestation-abu-dhabi — Legal & Document Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 20,
  slug: 'legal-translation-attestation-abu-dhabi',
  keyword: 'legal translation Abu Dhabi',
  title: 'Professional & Legal Translation Services in Abu Dhabi | Bayana',
  description:
    'Personal, corporate and legal document translation across many languages, with certified legal translation arranged where required.',
  h1: 'Professional Translation Services',
  intro: (
    <p>
      We coordinate professional document translation services across a wide range of languages for individuals and businesses. Whether you require personal, legal, corporate or official documents translated between different languages, our team helps arrange suitable translation services based on your requirements.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Personal document translation',
        'Corporate and commercial document translation',
        'Legal document translation',
        'Translation between a wide range of international languages',
        'Certified and legal translation coordination, where required',
        'Translation of certificates, agreements and official records',
        'Document review and delivery coordination',
      ],
    },
  ],
  steps: null,
  audience: 'Companies and individuals who need personal, legal or corporate documents translated.',
  faqs: [
    { q: 'Is your translation certified?', a: 'Certified legal translation is arranged through our partners where required.' },
    { q: 'Which languages do you cover?', a: 'A wide range of international languages, including Arabic and English. Tell us the language pair you need.' },
    { q: 'Do you type Arabic documents?', a: 'Yes, in Arabic and English.' },
  ],
  related: ['document-attestation-legalisation-abu-dhabi', 'adgm-courts-notary', 'adgm-non-muslim-will-registration'],
  disclaimer: true,
}

function TranslationAttestation() {
  return <ServiceLayout service={service} />
}

export default TranslationAttestation
