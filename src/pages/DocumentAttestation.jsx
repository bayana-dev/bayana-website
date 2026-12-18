import ServiceLayout from '../components/ServiceLayout'

// /document-attestation-legalisation-abu-dhabi — Legal & Document Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 30,
  slug: 'document-attestation-legalisation-abu-dhabi',
  keyword: 'document attestation Abu Dhabi',
  title: 'Document Attestation & Legalisation in Abu Dhabi | MOFA | Bayana',
  description:
    'UAE and international document attestation: MOFA, embassy and consular attestation for personal and corporate documents, with full follow-up.',
  h1: 'Document Attestation & Legalisation Services',
  intro: (
    <p>
      We assist individuals and businesses with document attestation and legalisation procedures for use within the UAE and internationally. Our team coordinates the required formalities with relevant government authorities, embassies and consulates, depending on the document type and destination country.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'UAE document attestation',
        'International document attestation',
        'Government authority attestation',
        'Ministry of Foreign Affairs (MOFA) attestation coordination',
        'Embassy and consular attestation',
        'Personal document attestation',
        'Corporate and commercial document attestation',
        'Document legalisation for international use',
        'Attestation process coordination and follow-up',
      ],
    },
  ],
  steps: null,
  audience: 'Individuals and businesses that need documents attested or legalised for use in the UAE or abroad.',
  faqs: [
    { q: 'How long does MOFA attestation take?', a: 'It depends on the document and issuing country. (VERIFY)' },
    { q: 'Can I get a certificate of good standing for my ADGM company attested?', a: 'Yes. We request it from the Registration Authority and coordinate the attestation you need.' },
    { q: 'Do I need translation before attestation?', a: 'Sometimes, depending on the document and destination country. We tell you what applies and arrange the translation.' },
  ],
  related: ['legal-translation-attestation-abu-dhabi', 'adgm-courts-notary', 'adgm-non-muslim-will-registration'],
  disclaimer: true,
}

function DocumentAttestation() {
  return <ServiceLayout service={service} />
}

export default DocumentAttestation
