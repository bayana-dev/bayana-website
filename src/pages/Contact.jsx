import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import { reveal } from '../components/Reveal'
import { breadcrumbSchema, localBusinessSchema } from '../schema'
import { business } from '../siteConfig'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]

function Contact() {
  return (
    <div className="App">
      <SEO
        title="Contact Bayana | Addax Tower, Al Reem Island"
        description="Visit Bayana Global at Addax Tower, Office no 3812, Al Reem Island, Abu Dhabi, or WhatsApp +971 50 199 5259 for ADGM setup, visas and filings."
        path="/contact"
        schema={[localBusinessSchema(), breadcrumbSchema(crumbs)]}
      />
      <Navbar />
      <main id="main">
        <PageHero crumbs={crumbs} eyebrow="Get in touch" title="Contact Bayana Global" aside={false}>
          <p className="lead max-w-2xl">Corporate services at Addax Tower, Al Reem Island. WhatsApp, call, send the form or visit us — we reply the same working day.</p>
        </PageHero>

        {/* Enquiry form */}
        <section className="section container">
          <div {...reveal(0)} className="mx-auto max-w-3xl">
            <div className="rounded-[2rem] bg-gradient-to-br from-brand-100 via-brand-50 to-white p-2 md:p-3"><ContactForm /></div>
          </div>
        </section>

        {/* Map */}
        <section className="container pb-16 md:pb-24">
          <div {...reveal(0, 'zoom')} className="overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-black/5">
            <iframe title="Map — Bayana Global, 3812 Addax Tower, Al Reem Island" src={business.mapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="block h-80 w-full border-0 md:h-[440px]" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Contact















