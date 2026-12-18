import { Link } from 'react-router-dom'
import { ArrowRight, Blocks, Briefcase, Globe2, HeartHandshake, Landmark, Layers, Rocket, TrendingUp } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import Hero from '../components/Hero'
import TrustStrip from '../components/TrustStrip'
import Services from '../components/Services'
import HowWeWork from '../components/HowWeWork'
import SectorsWeServe from '../components/SectorsWeServe'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import LocationHighlight from '../components/LocationHighlight'
import { L } from '../components/InlineLink'
import { reveal } from '../components/Reveal'
import { faqSchema, localBusinessSchema } from '../schema'
import { business } from '../siteConfig'


// Company setup cards on the home page (each opens the Company Formation page)
const companyStructures = [
  { icon: Rocket, title: 'Tech Start-Up', text: 'Company formation for technology start-ups, innovation ventures and emerging digital businesses.', to: '/adgm-company-formation' },
  { icon: Layers, title: 'Special Purpose Vehicle (SPV)', text: 'Establishing SPVs to hold shares, assets, property and investments for specific purposes.', to: '/adgm-company-formation' },
  { icon: Briefcase, title: 'Open / Closed-Ended Investment Company', text: 'Corporate structures for investment activities, portfolio management and asset holding.', to: '/adgm-company-formation' },
  { icon: TrendingUp, title: 'Investment Fund', text: 'Fund establishment and structuring support for investment managers and institutional investors.', to: '/adgm-company-formation' },
  { icon: Landmark, title: 'Foundation', text: 'Foundation structures for wealth management, asset protection and family succession planning.', to: '/adgm-company-formation' },
  { icon: Blocks, title: 'DLT Foundation', text: 'Foundation structures designed for blockchain projects, decentralised governance and digital assets.', to: '/adgm-company-formation' },
  { icon: HeartHandshake, title: 'Social Enterprises', text: 'Business structures for organisations focused on social impact, sustainability and community development.', to: '/adgm-company-formation' },
]

const faqs = [
  { q: 'What does Bayana do in ADGM?', a: 'Bayana handles ADGM company formation, licensing, DED-to-ADGM conversions, visas, corporate filings, office space, notary and document services for financial, non-financial and retail businesses.' },
  { q: 'Can a foreigner own 100% of an ADGM company?', a: 'Yes, foreign investors can own 100% of an ADGM company, subject to applicable requirements.' },
  { q: 'Do I need an office to set up in ADGM?', a: <>A suitable registered office arrangement is required. See <L to="/adgm-office-space-lease">ADGM office space on Al Reem Island</L>.</> },
  { q: 'Can Bayana convert my Abu Dhabi DED licence to ADGM?', a: <>Yes — we have assisted with 1000+ conversions and related cases. See <L to="/adgm-company-formation">ADGM company formation</L>.</> },
  { q: 'Do you handle visas after the licence is issued?', a: <>Yes — establishment card, e-channel, director, employee and dependent visas. See <L to="/adgm-visa-work-permit">ADGM visa services</L>.</> },
]

function Home() {
  return (
    <div className="App">
      <SEO
        title="ADGM Corporate Services Abu Dhabi | Bayana Global"
        description="ADGM company formation, licence conversion, visas, filings and office space from one team at Addax Tower, Al Reem Island. Talk to Bayana on WhatsApp."
        path="/"
        schema={[localBusinessSchema(), faqSchema(faqs)]}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />

        <Services
          id="company-setup"
          eyebrow="Company setup"
          title="ADGM Company Setup Services"
          intro={<>From <L to="/adgm-company-formation">Financial</L>, <L to="/adgm-company-formation">Non-Financial</L> and <L to="/adgm-company-formation">Retail</L> to special arrangements, we set up the right entity for your business.</>}
          items={companyStructures}
          cols="lg:grid-cols-4"
        />
        <Services
          tint
          id="corporate-services"
          eyebrow="After registration"
          title="Ongoing Corporate & Compliance Services"
          intro="Stay compliant throughout your business journey with timely annual renewals, regulatory filings and updates to your company structure and records."
          slugs={['adgm-annual-filings-licence-renewal', 'adgm-immigration-portal-registration', 'adgm-real-estate-portal-registration', 'adgm-establishment-card-e-channel', 'adgm-visas-work-permits', 'adgm-corporate-letters-noc-permits', 'adgm-aml-dnfbp-compliance', 'adgm-company-closure']}
          cols="lg:grid-cols-4"
        />
        <Services
          id="visas-office"
          eyebrow="Visas & office solutions"
          title="ADGM Visa & Office Solutions"
          intro={<>Visa quota is allocated in accordance with ADGM requirements and the registered lease agreement. Through our sister company,{' '}
            <a href={business.partner.url} target="_blank" rel="noopener" className="font-semibold text-brand-800 transition hover:text-brand-950">{business.partner.name}</a> at Addax Tower, we provide flexible office and desk solutions with registered lease agreements to meet your business requirements.</>}
          slugs={['adgm-visa-work-permit', 'adgm-work-permit', 'adgm-office-space-lease', 'adgm-lease-registration']}
          cols="lg:grid-cols-4"
        />
        <Services
          tint
          id="legal-documents"
          eyebrow="Legal & documents"
          title="Legal and Document Services"
          intro="Professional document support including notarisation, non-Muslim wills, multilingual translation and document attestation for local and international use."
          slugs={['adgm-courts-notary', 'adgm-non-muslim-will-registration', 'legal-translation-attestation-abu-dhabi', 'document-attestation-legalisation-abu-dhabi']}
          cols="lg:grid-cols-4"
        />

        <HowWeWork />
        <SectorsWeServe />
        <Testimonials />

        {/* Other UAE jurisdictions */}
        <section className="section pb-0" aria-labelledby="other-jurisdictions">
          <div className="container">
            <div {...reveal(0, 'zoom')} className="group relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[2rem] border border-brand-100 bg-gradient-to-r from-brand-50 via-white to-brand-50 p-7 md:flex-row md:items-center md:p-10">
              <div className="bg-grid mask-fade absolute inset-0" />
              <div className="relative flex items-start gap-5">
                <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow transition duration-700 group-hover:rotate-[360deg] sm:flex">
                  <Globe2 className="h-7 w-7" />
                </span>
                <div>
                  <h2 id="other-jurisdictions" className="mb-2 text-2xl md:text-3xl">Other UAE Jurisdictions</h2>
                  <p className="max-w-2xl">ADGM is our focus, but we also coordinate Abu Dhabi mainland, Meydan, Dubai South and Ajman setups with trusted partners.</p>
                </div>
              </div>
              <Link to="/uae-free-zone-company-setup" className="btn-primary relative shrink-0">UAE free zone company setup <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <FAQ faqs={faqs} />
        <LocationHighlight />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default Home
