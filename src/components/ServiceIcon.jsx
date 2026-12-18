import {
  Archive, ArrowLeftRight, BadgeCheck, Briefcase, Building2, FileCheck2, Gem, Globe2, Landmark, Languages, Layers,
  Plane, ScrollText, ShieldCheck, Stamp, Store, KeyRound, IdCard, FileText, BriefcaseBusiness, FileSignature, Users,
} from 'lucide-react'

// One icon per service page (used on cards, menus and the footer)
const ICONS = {
  'adgm-company-formation': Building2,
  'adgm-immigration-portal-registration': BadgeCheck,
  'adgm-real-estate-portal-registration': KeyRound,
  'adgm-establishment-card-e-channel': IdCard,
  'adgm-corporate-letters-noc-permits': FileText,
  'adgm-annual-filings-licence-renewal': FileCheck2,
  'adgm-company-closure': Archive,
  'adgm-aml-dnfbp-compliance': ShieldCheck,
  'adgm-visa-work-permit': Plane,
  'adgm-work-permit': BriefcaseBusiness,
  'adgm-visas-work-permits': Users,
  'adgm-lease-registration': FileSignature,
  'adgm-office-space-lease': Building2,
  'adgm-courts-notary': Stamp,
  'adgm-non-muslim-will-registration': ScrollText,
  'legal-translation-attestation-abu-dhabi': Languages,
  'document-attestation-legalisation-abu-dhabi': BadgeCheck,
  'uae-free-zone-company-setup': Globe2,
}

export default function ServiceIcon({ slug, className = 'h-5 w-5' }) {
  const Icon = ICONS[slug] || Building2
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />
}
