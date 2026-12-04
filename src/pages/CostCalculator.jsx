import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calculator, CircleCheck, Send } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import { breadcrumbSchema } from '../schema'
import { whatsappLink } from '../siteConfig'

// ─────────────────────────────────────────────────────────────────────────────
// ADGM cost calculator (6 steps + contact details).
// Shows ADGM's published government fees only. Bayana's service fee, office and
// visa costs are sent in the personal quote, so nothing unconfirmed is shown.
// Answers are saved to the `cost_estimates` table (see /admin → Cost calculator tab).
// To update ADGM fees later, change the numbers in ADGM_FEES below.
// ─────────────────────────────────────────────────────────────────────────────

const USD_TO_AED = 3.6725
const DATA_PROTECTION = 300 // ADGM data protection fee, at registration and renewal

// ADGM commercial licence fees in USD (ADGM announcement, effective 1 January 2025)
const ADGM_FEES = {
  'Non-financial': { initial: 5500, renewal: 5000 },
  Retail: { initial: 2500, renewal: 2000 },
  'Tech start-up': { initial: 1500, renewal: 1500 },
  Financial: { initial: 16700, renewal: 16200 },
}

const SERVICES = [
  { v: 'New ADGM company formation', d: 'Start a new company in Abu Dhabi Global Market' },
  { v: 'DED to ADGM licence conversion', d: 'Move an Al Reem Island DED licence to ADGM' },
  { v: 'SPV / holding company', d: 'Hold shares, property or investments' },
  { v: 'Foundation', d: 'Family wealth and succession planning' },
  { v: 'Licence renewal & annual filings', d: 'Keep an existing ADGM company compliant' },
  { v: 'Visas only', d: 'Employment, investor or family visas' },
]
const NEEDS_LICENCE = ['New ADGM company formation', 'DED to ADGM licence conversion', 'Licence renewal & annual filings']

const LICENCES = [
  { v: 'Non-financial', d: 'Consultancy, tech, trading, holding, professional services' },
  { v: 'Retail', d: 'Shops, cafés, restaurants and salons' },
  { v: 'Tech start-up', d: 'Early-stage tech companies that meet ADGM criteria' },
  { v: 'Financial', d: 'FSRA-regulated activities such as asset management' },
  { v: 'Not sure', d: 'We will recommend the right licence' },
]

const OFFICES = ['Flexi desk', 'Dedicated desk', 'Private office', 'Registered address only', 'I already have an office', 'Not sure']
const TIMING = ['Immediately', 'Within 1 month', '2–3 months', 'Just exploring']
const NATIONALITIES = ['UAE', 'India', 'Pakistan', 'United Kingdom', 'Egypt', 'Philippines', 'Saudi Arabia', 'Jordan', 'Lebanon', 'United States', 'Other']

const STEPS = ['Service', 'Licence', 'People', 'Office', 'Timing', 'Your business', 'Contact']

const usd = (n) => `USD ${n.toLocaleString('en-US')}`
const aed = (n) => `AED ${Math.round(n * USD_TO_AED).toLocaleString('en-US')}`

// Government-fee estimate for the chosen answers
function estimate(a) {
  const fee = ADGM_FEES[a.licence]
  if (!NEEDS_LICENCE.includes(a.service) || !fee) return null
  const renewal = a.service === 'Licence renewal & annual filings'
  const lines = [
    { label: `ADGM ${a.licence.toLowerCase()} licence — ${renewal ? 'yearly renewal' : 'initial registration'}`, amount: renewal ? fee.renewal : fee.initial },
    { label: 'ADGM data protection fee', amount: DATA_PROTECTION },
  ]
  return { lines, total: lines.reduce((s, l) => s + l.amount, 0), renewal, fee }
}

function Option({ checked, onClick, title, desc }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={checked}
      className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${checked ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-200' : 'border-gray-200 bg-white hover:border-brand-300'}`}
    >
      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${checked ? 'border-brand-600 bg-brand-600' : 'border-gray-300'}`}>
        {checked && <span className="h-2 w-2 rounded-full bg-white" />}
      </span>
      <span>
        <span className="block font-semibold text-ink">{title}</span>
        {desc && <span className="mt-0.5 block text-sm text-body/70">{desc}</span>}
      </span>
    </button>
  )
}

function CostCalculator() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [a, setA] = useState({
    service: '', licence: '', shareholders: 1, visas: 1, office: '', timing: '', inUae: '', description: '',
    name: '', email: '', phone: '', nationality: '', contactBy: 'WhatsApp', website: '',
  })
  const set = (k, v) => setA((p) => ({ ...p, [k]: v }))

  // Licence step only matters for services that need an ADGM licence
  const skipLicence = a.service && !NEEDS_LICENCE.includes(a.service)
  const est = estimate(a)

  const canNext = [
    !!a.service,
    skipLicence || !!a.licence,
    a.shareholders >= 1 && a.visas >= 0,
    !!a.office,
    !!a.timing && !!a.inUae,
    a.description.trim().length >= 10,
    true,
  ][step]

  const next = () => setStep((s) => (s === 0 && skipLicence ? 2 : Math.min(s + 1, STEPS.length - 1)))
  const back = () => setStep((s) => (s === 2 && skipLicence ? 0 : Math.max(s - 1, 0)))

  async function onSubmit(e) {
    e.preventDefault()
    if (a.website) return // honeypot
    if (window.gtag) window.gtag('event', 'generate_lead', { method: 'cost_calculator', service: a.service })

    const summary = [
      `Service: ${a.service}`,
      !skipLicence && `Licence: ${a.licence}`,
      `Shareholders: ${a.shareholders}`,
      `Visas needed: ${a.visas}`,
      `Office: ${a.office}`,
      `Start: ${a.timing}`,
      `Lives in UAE: ${a.inUae}`,
      `Nationality: ${a.nationality || '-'}`,
      `Preferred contact: ${a.contactBy}`,
      est && `ADGM fee estimate: ${usd(est.total)} (${aed(est.total)})`,
      '',
      `Business: ${a.description}`,
    ].filter((x) => x !== false && x !== undefined && x !== null).join('\n')

    const hasSupabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!hasSupabase) {
      window.open(whatsappLink(`Hello Bayana, I used your cost calculator.\nName: ${a.name}\nPhone: ${a.phone}\nEmail: ${a.email}\n${summary}`), '_blank', 'noopener')
      navigate('/thank-you')
      return
    }
    setStatus('sending')
    const { supabase } = await import('../supabaseClient')
    const { error } = await supabase.from('cost_estimates').insert({
      name: a.name,
      phone: a.phone,
      email: a.email,
      nationality: a.nationality,
      contact_by: a.contactBy,
      service: a.service,
      licence: skipLicence ? null : a.licence,
      shareholders: a.shareholders,
      visas: a.visas,
      office: a.office,
      timing: a.timing,
      in_uae: a.inUae,
      description: a.description,
      estimate_usd: est ? est.total : null,
    })
    if (error) {
      console.error(error)
      setStatus('error')
      return
    }
    navigate('/thank-you')
  }

  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Cost Calculator', path: '/cost-calculator' }]
  const label = 'grid gap-1.5 text-[13px] font-semibold uppercase tracking-wide text-ink/70'
  const input = 'input normal-case tracking-normal'

  return (
    <div className="App">
      <SEO
        title="ADGM Company Setup Cost Calculator | Bayana"
        description="Estimate your ADGM company setup cost in 2 minutes. See ADGM licence and government fees for non-financial, retail, tech start-up and financial licences."
        path="/cost-calculator"
        schema={[breadcrumbSchema(crumbs)]}
      />
      <Navbar />
      <main id="main">
        <PageHero title="ADGM Cost Calculator">
          <p className="lead max-w-2xl !text-center">Answer 7 quick questions to see ADGM's government fees for your setup, then get a full personal quote from our team on Al Reem Island.</p>
        </PageHero>

        <section className="section container">
          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_320px]">
            {/* Steps */}
            <form onSubmit={onSubmit} className="rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-7 md:p-8">
              {/* Progress */}
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-[.12em] text-body/60">
                  <span>Step {step + 1} of {STEPS.length}</span>
                  <span className="text-brand-700">{STEPS[step]}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-brand-600 transition-all duration-500" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
                </div>
              </div>

              {step === 0 && (
                <fieldset className="grid gap-3">
                  <legend className="mb-3 font-display text-xl font-bold text-ink">What do you need help with?</legend>
                  {SERVICES.map((o) => <Option key={o.v} title={o.v} desc={o.d} checked={a.service === o.v} onClick={() => set('service', o.v)} />)}
                </fieldset>
              )}

              {step === 1 && (
                <fieldset className="grid gap-3">
                  <legend className="mb-3 font-display text-xl font-bold text-ink">Which ADGM licence fits your business?</legend>
                  {LICENCES.map((o) => <Option key={o.v} title={o.v} desc={o.d} checked={a.licence === o.v} onClick={() => set('licence', o.v)} />)}
                  <p className="text-sm text-body/70">Not sure? Read <a href="/blog/adgm-licence-types-explained" target="_blank" rel="noopener" className="font-semibold text-brand-700">ADGM licence types explained</a>.</p>
                </fieldset>
              )}

              {step === 2 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <p className="font-display text-xl font-bold text-ink sm:col-span-2">Shareholders and visas</p>
                  <label className={label}>Number of shareholders *
                    <input type="number" min="1" max="50" className={input} value={a.shareholders} onChange={(e) => set('shareholders', Math.max(1, Number(e.target.value) || 1))} />
                  </label>
                  <label className={label}>Residence visas needed *
                    <input type="number" min="0" max="100" className={input} value={a.visas} onChange={(e) => set('visas', Math.max(0, Number(e.target.value) || 0))} />
                  </label>
                  <p className="text-sm text-body/70 sm:col-span-2">The number of visas a company can sponsor depends on its office or desk space.</p>
                </div>
              )}

              {step === 3 && (
                <fieldset className="grid gap-3 sm:grid-cols-2">
                  <legend className="mb-3 font-display text-xl font-bold text-ink">What office space do you need?</legend>
                  {OFFICES.map((o) => <Option key={o} title={o} checked={a.office === o} onClick={() => set('office', o)} />)}
                </fieldset>
              )}

              {step === 4 && (
                <div className="grid gap-6">
                  <fieldset className="grid gap-3 sm:grid-cols-2">
                    <legend className="mb-3 font-display text-xl font-bold text-ink">When do you want to start?</legend>
                    {TIMING.map((o) => <Option key={o} title={o} checked={a.timing === o} onClick={() => set('timing', o)} />)}
                  </fieldset>
                  <fieldset className="grid gap-3 sm:grid-cols-2">
                    <legend className="mb-3 font-semibold text-ink">Do you currently live in the UAE?</legend>
                    {['Yes', 'No'].map((o) => <Option key={o} title={o} checked={a.inUae === o} onClick={() => set('inUae', o)} />)}
                  </fieldset>
                </div>
              )}

              {step === 5 && (
                <label className={label}>
                  <span className="font-display text-xl font-bold normal-case tracking-normal text-ink">Tell us briefly about your business *</span>
                  <textarea rows="5" className={`${input} resize-none`} value={a.description} onChange={(e) => set('description', e.target.value)} placeholder="Tell us about your business activity and any other information you want to share" />
                </label>
              )}

              {step === 6 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <p className="font-display text-xl font-bold text-ink sm:col-span-2">Where should we send your full quote?</p>
                  <label className={label}>Full name *
                    <input required className={input} value={a.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" placeholder="Your name" />
                  </label>
                  <label className={label}>Phone / WhatsApp *
                    <input required type="tel" className={input} value={a.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" placeholder="+971" />
                  </label>
                  <label className={label}>Email *
                    <input required type="email" className={input} value={a.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" placeholder="you@company.com" />
                  </label>
                  <label className={label}>Nationality *
                    <select required className={input} value={a.nationality} onChange={(e) => set('nationality', e.target.value)}>
                      <option value="">Select</option>
                      {NATIONALITIES.map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </label>
                  <fieldset className="grid gap-2 sm:col-span-2">
                    <legend className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-ink/70">Preferred contact method</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {['WhatsApp', 'Phone', 'Email'].map((o) => <Option key={o} title={o} checked={a.contactBy === o} onClick={() => set('contactBy', o)} />)}
                    </div>
                  </fieldset>
                  <input type="text" name="website" tabIndex="-1" autoComplete="off" value={a.website} onChange={(e) => set('website', e.target.value)} className="hidden" aria-hidden="true" />
                  {status === 'error' && <p className="text-sm text-red-600 sm:col-span-2">Something went wrong. Please WhatsApp us instead.</p>}
                  <p className="text-xs text-body/70 sm:col-span-2">By sending, you agree to our <a href="/privacy-policy" className="font-semibold text-brand-700">privacy policy</a>.</p>
                </div>
              )}

              {/* Buttons */}
              <div className="mt-8 flex items-center justify-between gap-3">
                {step > 0 ? (
                  <button type="button" onClick={back} className="btn-outline !min-h-[44px]"><ArrowLeft className="h-4 w-4" /> Back</button>
                ) : <span />}
                {step < STEPS.length - 1 ? (
                  <button type="button" onClick={next} disabled={!canNext} className="btn-primary !min-h-[44px] disabled:cursor-not-allowed disabled:opacity-50">Next <ArrowRight className="h-4 w-4" /></button>
                ) : (
                  <button type="submit" disabled={status === 'sending'} className="btn-primary !min-h-[44px] disabled:opacity-60"><Send className="h-4 w-4" /> {status === 'sending' ? 'Sending…' : 'Get my full quote'}</button>
                )}
              </div>
            </form>

            {/* Live estimate */}
            <aside className="h-fit rounded-3xl bg-brand-950 p-6 text-brand-50/80 lg:sticky lg:top-24" aria-live="polite">
              <p className="flex items-center gap-2 font-display text-lg font-bold text-white"><Calculator className="h-5 w-5 text-brand-300" /> Your estimate</p>
              {est ? (
                <>
                  <ul className="mt-4 space-y-3 text-sm">
                    {est.lines.map((l) => (
                      <li key={l.label} className="flex justify-between gap-3"><span>{l.label}</span><span className="shrink-0 font-semibold text-white">{usd(l.amount)}</span></li>
                    ))}
                  </ul>
                  <div className="mt-4 border-t border-white/15 pt-4">
                    <p className="text-xs uppercase tracking-[.12em] text-brand-300">ADGM government fees</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-white">{usd(est.total)}</p>
                    <p className="text-sm">≈ {aed(est.total)}</p>
                    {!est.renewal && <p className="mt-2 text-xs">Then {usd(est.fee.renewal + DATA_PROTECTION)} a year to renew.</p>}
                  </div>
                </>
              ) : (
                <p className="mt-4 text-sm">
                  {a.service && (skipLicence || a.licence === 'Not sure')
                    ? 'Fees for this depend on your structure. We will send you an exact figure in your quote.'
                    : 'Choose a service and licence to see ADGM’s government fees.'}
                </p>
              )}
              <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm">
                <p className="font-semibold text-white">Added in your personal quote</p>
                <ul className="mt-2 space-y-1.5">
                  {['Bayana service fee', 'Office or desk at Addax Tower', `Visas (${a.visas || 0})`, 'Establishment card'].map((t) => (
                    <li key={t} className="flex items-center gap-2"><CircleCheck className="h-4 w-4 shrink-0 text-brand-300" />{t}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-brand-50/60">Government fees are taken from ADGM’s published fee schedule (from 1 January 2025) and may change. This is an estimate, not a quote.</p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default CostCalculator
