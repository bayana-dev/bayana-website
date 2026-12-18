import ServiceLayout from '../components/ServiceLayout'

// /adgm-lease-registration — Visa & Office Solutions
// Edit this page's text, FAQs and links in the object below. Layout is in components/ServiceLayout.jsx.
const service = {
  id: 28,
  slug: 'adgm-lease-registration',
  keyword: 'ADGM lease registration AccessRP',
  title: 'ADGM Lease Registration & Amendments on AccessRP | Bayana',
  description:
    'New lease registration, upgrades, amendments, renewals and surrenders for ADGM companies through AccessRP, with full documentation and follow-up.',
  h1: 'ADGM Lease Registration & Management',
  intro: (
    <p>
      We coordinate lease-related procedures for ADGM companies through the AccessRP platform. Whether you are registering a new lease, upgrading your office arrangement or making changes to an existing agreement, our team assists with the required documentation and follow-up.
    </p>
  ),
  sections: [
    {
      h2: 'What We Cover',
      bullets: [
        'ADGM lease agreement registration through AccessRP',
        'New lease registration',
        'Lease upgrades and office space changes',
        'Lease agreement amendments',
        'Lease renewals',
        'Lease surrender and termination procedures',
        'Registered office address updates',
        'Supporting documentation and application follow-up',
      ],
    },
  ],
  steps: null,
  audience: 'ADGM companies registering a new lease, upgrading their office, or renewing, amending or ending an existing lease.',
  faqs: [
    { q: 'What is ADGM AccessRP?', a: 'ADGM’s real property portal for tenancy contracts, cancellations and unit valuation certificates.' },
    { q: 'How do I register a lease on AccessRP?', a: 'We prepare the documents and register the lease for you on AccessRP, then follow up until it is approved.' },
    { q: 'What happens when I upgrade my office?', a: 'A new or amended lease is registered, and your registered address and related records are updated. We coordinate each step.' },
  ],
  related: ['adgm-office-space-lease', 'adgm-real-estate-portal-registration', 'adgm-visa-work-permit'],
  disclaimer: true,
}

function LeaseRegistration() {
  return <ServiceLayout service={service} />
}

export default LeaseRegistration
