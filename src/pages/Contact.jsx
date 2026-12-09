// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'
// import SEO from '../components/SEO'
// import PageHero from '../components/PageHero'
// import ContactForm from '../components/ContactForm'
// import { reveal } from '../components/Reveal'
// import { breadcrumbSchema, localBusinessSchema } from '../schema'
// import { business } from '../siteConfig'

// const crumbs = [{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]

// function Contact() {
//   return (
//     <div className="App">
//       <SEO
//         title="Contact Bayana | Addax Tower, Al Reem Island"
//         description="Visit Bayana Global at Addax Tower, Office no 3812, Al Reem Island, Abu Dhabi, or WhatsApp +971 50 199 5259 for ADGM setup, visas and filings."
//         path="/contact"
//         schema={[localBusinessSchema(), breadcrumbSchema(crumbs)]}
//       />
//       <Navbar />
//       <main id="main">
//         <PageHero crumbs={crumbs} eyebrow="Get in touch" title="Contact Bayana Global" aside={false}>
//           <p className="lead max-w-2xl">Corporate services at Addax Tower, Al Reem Island. WhatsApp, call, send the form or visit us — we reply the same working day.</p>
//         </PageHero>

//         {/* Enquiry form */}
//         <section className="section container">
//           <div {...reveal(0)} className="mx-auto max-w-3xl">
//             <div className="rounded-[2rem] bg-gradient-to-br from-brand-100 via-brand-50 to-white p-2 md:p-3"><ContactForm /></div>
//           </div>
//         </section>

//         {/* Map */}
//         <section className="container pb-16 md:pb-24">
//           <div {...reveal(0, 'zoom')} className="overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-black/5">
//             <iframe title="Map — Bayana Global, 3812 Addax Tower, Al Reem Island" src={business.mapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="block h-80 w-full border-0 md:h-[440px]" />
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   )
// }

// export default Contact















import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send } from 'lucide-react'
import { services, whatsappLink } from '../siteConfig'

/**
 * Contact form: name, email OR phone (one box), service, message (blueprint page 3).
 * With Supabase keys in .env → saves to the `enquiries` table, then goes to /thank-you.
 * Without keys → opens WhatsApp with the enquiry pre-filled.
 */
function ContactForm({ defaultService = '' }) {
  const navigate = useNavigate()
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [form, setForm] = useState({ name: '', reach: '', service: defaultService, message: '', website: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // One box: the visitor types an email OR a phone / WhatsApp number
  const reach = form.reach.trim()
  const isEmail = reach.includes('@')
  const reachOk = isEmail ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reach) : reach.replace(/\D/g, '').length >= 7
  const phone = isEmail ? null : reach
  const email = isEmail ? reach : null

  async function onSubmit(e) {
    e.preventDefault()
    if (form.website) return // honeypot: bots fill the hidden field
    if (!reachOk) return
    if (window.gtag) window.gtag('event', 'generate_lead', { method: 'form', service: form.service })

    // Supabase is loaded only when the form is sent (keeps the first page load light)
    const hasSupabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!hasSupabase) {
      const text = `Hello Bayana,\nName: ${form.name}\nContact: ${reach}\nService: ${form.service || '-'}\n\n${form.message}`
      window.open(whatsappLink(text), '_blank', 'noopener')
      navigate('/thank-you')
      return
    }
    setStatus('sending')
    const { supabase } = await import('../supabaseClient')
    const { error } = await supabase.from('enquiries').insert({
      name: form.name,
      phone,
      email,
      service: form.service,
      message: form.message,
      page: window.location.pathname,
    })
    if (error) {
      console.error(error)
      setStatus('error')
      return
    }
    navigate('/thank-you')
  }

  const field = 'grid gap-1.5 text-[13px] font-semibold uppercase tracking-wide text-ink/70'
  return (
    <form onSubmit={onSubmit} className="relative grid gap-4 rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:grid-cols-2 sm:p-7 md:p-8">
      <div className="sm:col-span-2">
        <p className="font-display text-xl font-bold text-ink">Send an enquiry</p>
        <p className="mt-1 text-sm text-body/80">Free consultation · No obligation · Replies within one working day</p>
      </div>
      <label className={field}>Full name *
        <input required className="input normal-case tracking-normal" value={form.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
      </label>
      <label className={field}>Email or phone / WhatsApp *
        <input required className="input normal-case tracking-normal" value={form.reach} onChange={set('reach')} placeholder="you@company.com or +971…" />
        {reach && !reachOk && <span className="text-xs font-medium normal-case tracking-normal text-red-600">Please enter a valid email or phone number.</span>}
      </label>
      <label className={`${field} sm:col-span-2`}>Service
        <select className="input normal-case tracking-normal" value={form.service} onChange={set('service')}>
          <option value="">Select a service</option>
          {services.map((s) => <option key={s.slug} value={s.short}>{s.short}</option>)}
          <option value="Other">Other</option>
        </select>
      </label>
      <label className={`${field} sm:col-span-2`}>Message *
        <textarea required rows="4" className="input resize-none normal-case tracking-normal" value={form.message} onChange={set('message')} placeholder="Tell us briefly what you need" />
      </label>
      <input type="text" name="website" tabIndex="-1" autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />
      {status === 'error' && <p className="text-sm text-red-600 sm:col-span-2">Something went wrong. Please WhatsApp us instead.</p>}
      <button disabled={status === 'sending' || !reachOk} className="btn-primary w-full sm:col-span-2 disabled:opacity-60">
        <Send className="h-4 w-4" /> {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
      <p className="text-center text-xs text-body/70 sm:col-span-2">By sending, you agree to our <a href="/privacy-policy" className="font-semibold text-brand-700 hover:text-brand-900">privacy policy</a>.</p>
    </form>
  )
}

export default ContactForm
