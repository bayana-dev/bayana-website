// ─────────────────────────────────────────────────────────────
// ONE place for business facts (NAP). Every page reads from here,
// so name / address / phone are always identical (Local SEO rule).
// Items marked TODO come from "Section 1 – Fix before launch".
// ─────────────────────────────────────────────────────────────

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.bayana.ae').replace(/\/$/, '')

// TODO (issue #2): set to true only once the CSP licence (activity 7025)
// shows on the ADGM public register. While false, SPV / Foundation / CSP pages
// show a "coming soon" notice and never claim the licence.
export const CSP_LICENCE_CONFIRMED = false

export const business = {
  name: 'Bayana Global Limited',
  shortName: 'Bayana',
  tagline: 'Administrative & Documentation Services',
  unit: 'Addax Tower, Office no 3812', // shown on its own line in address blocks
  street: 'Addax Tower, Office no 3812, Tamouh',
  area: 'Al Reem Island',
  city: 'Abu Dhabi',
  country: 'United Arab Emirates',
  countryCode: 'AE',
   addressLine: 'Addax Tower - Office no 3812 - Al Reem Island - Tamouh - Abu Dhabi - United Arab Emirates',
  phone: '+971 50 199 5259',
  phoneHref: 'tel:+971501995259',
  whatsapp: '971501995259',
  email: 'hello@bayana.ae',
  licenceNumber: '31942', // ADGM licence number
  // Exact Google Maps pin of the "BAYANA GLOBAL LIMITED" Google Business Profile listing
   geo: { lat: 24.4991239, lng: 54.4031629 },
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3630.605448374266!2d54.4031629!3d24.499123899999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e6700008b6ed5%3A0xf07ebccd7b5f5aa3!2sBAYANA%20GLOBAL%20LIMITED!5e0!3m2!1sen!2s!4v1793940981338!5m2!1sen!2s',
   mapLink: 'https://www.google.com/maps/place/BAYANA+GLOBAL+LIMITED/@24.4991239,54.4031629,17z',
  googleBusinessProfile: 'https://www.google.com/maps/place/BAYANA+GLOBAL+LIMITED/@24.4991239,54.4031629,17z',
  hours: [
    { days: 'Mon – Fri', time: '9:00 AM – 5:00 PM' },
    { days: 'Sat – Sun', time: 'Closed' },
  ],
  openingHoursSpec: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
  ],
    social: {
    linkedin: 'https://www.linkedin.com/company/bayana-586/',
    instagram: 'https://www.instagram.com/bayanaglobal/',
    facebook: 'https://www.facebook.com/profile.php?id=61583566598816',
  },
    partner: { name: 'Aegis Coworking Business Center', url: 'https://www.aegiscoworking.ae/' },
 ceo: 'Mohammed Swalih',
  logo: '/logo.png', // public/logo.png (used in schema)
  ogImage: '/og-image.jpg',
}

export const whatsappLink = (text = 'Hello Bayana, I would like to know more about your ADGM services.') =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`

export const DISCLAIMER =
  "Government, ADGM and court fees are separate from Bayana's professional fees. All services are subject to applicable ADGM requirements."

// Header menu (blueprint section 3). Slugs point to entries in `services` below
export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Company Setup', to: '/adgm-company-formation' },
  {
    label: 'Corporate & Compliance Services',
    children: [
      'adgm-annual-filings-licence-renewal',
      'adgm-immigration-portal-registration',
      'adgm-real-estate-portal-registration',
      'adgm-establishment-card-e-channel',
      'adgm-visas-work-permits',
      'adgm-corporate-letters-noc-permits',
      'adgm-aml-dnfbp-compliance',
      'adgm-company-closure',
    ],
  },
  {
    label: 'Visa & Office Solutions',
    children: ['adgm-visa-work-permit', 'adgm-work-permit', 'adgm-office-space-lease', 'adgm-lease-registration'],
  },
  {
    label: 'Legal & Document Services',
    children: ['adgm-courts-notary', 'adgm-non-muslim-will-registration', 'legal-translation-attestation-abu-dhabi', 'document-attestation-legalisation-abu-dhabi'],
  },
  { label: 'Other Free Zones', to: '/uae-free-zone-company-setup' },
  { label: 'About', to: '/about' },
]

// ─────────────────────────────────────────────────────────────
// Service list: used by the menu, footer, cards, contact-form dropdown,
// breadcrumbs, prerender and sitemap. Each service's full content lives in
// its own file in src/pages/<page>.jsx
// ─────────────────────────────────────────────────────────────
export const services = [
  { id: 6, slug: 'adgm-company-formation', page: 'CompanyFormation', group: 'Company Setup', short: 'ADGM Company Formation', cardText: 'Structure advice, name reservation, documents, KYC and Registration Authority filing.' },
  { id: 14, slug: 'adgm-annual-filings-licence-renewal', page: 'FilingsRenewal', group: 'Corporate Services', short: 'Filings & Licence Renewal', cardText: 'Annual licence renewals, confirmation statements, regulatory filings, data protection renewals and company amendments.' },
  { id: 23, slug: 'adgm-immigration-portal-registration', page: 'ImmigrationPortal', group: 'Corporate Services', short: 'Immigration Portal Registration', cardText: 'Immigration portal registration, account setup and ongoing support for employee and dependent visa services.' },
  { id: 24, slug: 'adgm-real-estate-portal-registration', page: 'RealEstatePortal', group: 'Corporate Services', short: 'Real Estate Portal Registration', cardText: 'Real estate portal registration, lease registration and office-related documentation and support.' },
  { id: 25, slug: 'adgm-establishment-card-e-channel', page: 'EstablishmentCard', group: 'Corporate Services', short: 'Establishment Card & E-Channel', cardText: 'Establishment card applications, renewals, E-Channel registration and related government procedures.' },
  { id: 29, slug: 'adgm-visas-work-permits', page: 'CorporateVisas', group: 'Corporate Services', short: 'Visas & Work Permits', cardText: 'Employment visas, residence permits, work permits, medical tests, Emirates ID and visa cancellations.' },
  { id: 26, slug: 'adgm-corporate-letters-noc-permits', page: 'CorporateLetters', group: 'Corporate Services', short: 'Corporate Letters & Permits', cardText: 'Preparation and processing of corporate letters, NOCs, certificates, approvals and required permits.' },
  { id: 21, slug: 'adgm-aml-dnfbp-compliance', page: 'AmlCompliance', group: 'Corporate Services', short: 'AML & DNFBP Compliance', cardText: 'AML policies, KYC procedures, MLRO support, compliance filings and goAML registration.' },
  { id: 15, slug: 'adgm-company-closure', page: 'CompanyClosure', group: 'Corporate Services', short: 'Company Closure', cardText: 'Company liquidation, visa cancellations, final regulatory filings, licence cancellation and strike-off.' },
  { id: 16, slug: 'adgm-visa-work-permit', page: 'VisaWorkPermit', group: 'Visa & Office', short: 'Visa Services', cardText: 'Employment visas, director visas, family and dependent visa applications, renewals and cancellations.' },
  { id: 27, slug: 'adgm-work-permit', page: 'WorkPermit', group: 'Visa & Office', short: 'Work Permits', cardText: 'Golden Visa work permits, dependent work permits and work permits for employees holding residence visas sponsored by other UAE companies, subject to applicable approvals.' },
  { id: 17, slug: 'adgm-office-space-lease', page: 'OfficeSpaceLease', group: 'Visa & Office', short: 'Office Space & Lease Solutions', cardText: 'Flexible office solutions through Aegis Coworking Business Center, including coworking desks, dedicated desks, private offices and customised office arrangements with lease agreements to suit your requirements.' },
  { id: 28, slug: 'adgm-lease-registration', page: 'LeaseRegistration', group: 'Visa & Office', short: 'Lease Registration & Amendments', cardText: 'ADGM lease agreement registration through AccessRP, lease upgrades, amendments, renewals, surrender and other office lease-related procedures.' },
  { id: 18, slug: 'adgm-courts-notary', page: 'CourtsNotary', group: 'Legal & Documents', short: 'Notary Services', cardText: 'Notarisation of documents, specimen signatures, verification of document dates, declarations and affirmations, as required by law or client needs.' },
  { id: 19, slug: 'adgm-non-muslim-will-registration', page: 'NonMuslimWills', group: 'Legal & Documents', short: 'Non-Muslim Wills', cardText: 'Notarisation of non-Muslim wills covering the disposition of estates, guardianship of minor children, or both, through the ADGM Courts Wills Office.' },
  { id: 20, slug: 'legal-translation-attestation-abu-dhabi', page: 'TranslationAttestation', group: 'Legal & Documents', short: 'Translation Services', cardText: 'Professional document translation services across a wide range of languages, supporting translations between different languages for personal and corporate requirements.' },
  { id: 30, slug: 'document-attestation-legalisation-abu-dhabi', page: 'DocumentAttestation', group: 'Legal & Documents', short: 'Document Attestation', cardText: 'Document attestation and legalisation services within the UAE and internationally, including government, embassy and consular attestation procedures.' },
  { id: 22, slug: 'uae-free-zone-company-setup', page: 'OtherFreeZones', group: 'Other', short: 'Other UAE Free Zones', cardText: 'Abu Dhabi mainland, Meydan, Dubai South, Ajman and more.' },
]

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]))
