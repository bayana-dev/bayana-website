import ServiceLayout from '../components/ServiceLayout'
import { Ext } from '../components/InlineLink'

// /adgm-office-space-lease — Visa & Office Solutions
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 17,
  slug: 'adgm-office-space-lease',
  keyword: 'ADGM office space Al Reem Island',
  title: 'Office Space & Lease Solutions in ADGM, Al Reem Island | Bayana',
  description:
    'Coworking, hot desks, dedicated desks and private offices at Addax Tower, Al Reem Island via Aegis Coworking, with registered lease agreements.',
  h1: 'Office Space & Lease Solutions',
  intro: (
    <p>
      Through our sister company, <Ext href="https://www.aegiscoworking.ae/">Aegis Coworking Business Center</Ext> at Addax Tower, Al Reem Island, we provide flexible office and workspace solutions for businesses establishing or operating in ADGM. From coworking desks to private offices, we help arrange suitable office facilities and lease agreements based on your business requirements and applicable ADGM regulations.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'Coworking desk arrangements',
        'Hot desk facilities',
        'Dedicated desk solutions',
        'Private office spaces',
        'Flexible office arrangements',
        'Customised workspace solutions',
        'Registered lease agreement arrangements',
        'Office solutions aligned with applicable ADGM requirements',
      ],
    },
  ],
  steps: null,
  audience: 'New ADGM companies, growing teams that need more visas, and businesses relocating within ADGM.',
  faqs: [
    { q: 'Do I need an office for an ADGM licence?', a: 'A suitable registered office arrangement is required for operating companies.' },
    { q: 'How many visas does a flexi desk give?', a: 'It depends on the desk type, your business activity and current ADGM rules. We confirm the exact quota before you sign. (VERIFY numbers)' },
    { q: 'Can I upgrade from a hot desk to a private office?', a: 'Yes. We arrange the new space and handle the lease change and related updates.' },
    { q: 'Where is the office?', a: 'Aegis Coworking Business Center, Office 3812, Addax Tower, Al Reem Island, Abu Dhabi.' },
  ],
  related: ['adgm-lease-registration', 'adgm-visa-work-permit', 'adgm-company-formation'],
  disclaimer: true,
}

function OfficeSpaceLease() {
  return <ServiceLayout service={service} />
}

export default OfficeSpaceLease
