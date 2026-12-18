import ServiceLayout from '../components/ServiceLayout'

// /adgm-courts-notary — Legal & Document Services
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 18,
  slug: 'adgm-courts-notary',
  keyword: 'ADGM Courts notary',
  title: 'Notary & Document Notarisation Services in ADGM | Bayana',
  description:
    'Notarisation of corporate and personal documents, specimen signatures, declarations and powers of attorney through ADGM Courts Notary Public.',
  h1: 'Notary & Document Notarisation Services',
  intro: (
    <p>
      We coordinate notarisation services for individuals and businesses through the relevant notary channels, including ADGM Courts Notary Public services. Whether you require documents to be notarised for legal, corporate or personal purposes, our team assists with document preparation, verification and the notarisation process.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Notarisation of corporate and personal documents',
        'Specimen signature notarisation',
        'Verification of document dates',
        'Notarisation of declarations and affirmations',
        'Powers of attorney and corporate resolutions, where applicable',
        'Document preparation and review',
        'Coordination of appointments and notarisation procedures',
      ],
    },
  ],
  steps: null,
  audience: 'Companies and individuals who need documents notarised for use in the UAE or abroad.',
  faqs: [
    { q: 'Can I notarise a power of attorney at ADGM Courts?', a: 'Yes, powers of attorney are among the documents the ADGM Courts Notary Public handles.' },
    { q: 'Can the notary appointment be by video call?', a: 'Yes, in-person and video-call appointments are available.' },
    { q: 'What does a director need to sign for a company?', a: 'Usually evidence of authority, such as a board resolution.' },
    { q: 'Is translation needed?', a: 'It depends on the document and where it will be used. We arrange certified translation where needed.' },
  ],
  related: ['adgm-non-muslim-will-registration', 'legal-translation-attestation-abu-dhabi', 'document-attestation-legalisation-abu-dhabi'],
  disclaimer: true,
}

function CourtsNotary() {
  return <ServiceLayout service={service} />
}

export default CourtsNotary
