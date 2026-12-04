// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { ArrowLeft, ArrowRight, Calculator, CircleCheck, Send } from 'lucide-react'
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'
// import SEO from '../components/SEO'
// import PageHero from '../components/PageHero'
// import { breadcrumbSchema } from '../schema'
// import { whatsappLink } from '../siteConfig'

// // ─────────────────────────────────────────────────────────────────────────────
// // ADGM cost calculator (6 steps + contact details).
// // Shows ADGM's published government fees only. Bayana's service fee, office and
// // visa costs are sent in the personal quote, so nothing unconfirmed is shown.
// // Answers are saved to the `cost_estimates` table (see /admin → Cost calculator tab).
// // To update ADGM fees later, change the numbers in ADGM_FEES below.
// // ─────────────────────────────────────────────────────────────────────────────

// const USD_TO_AED = 3.6725
// const DATA_PROTECTION = 300 // ADGM data protection fee, at registration and renewal

// // ADGM commercial licence fees in USD (ADGM announcement, effective 1 January 2025)
// const ADGM_FEES = {
//   'Non-financial': { initial: 5500, renewal: 5000 },
//   Retail: { initial: 2500, renewal: 2000 },
//   'Tech start-up': { initial: 1500, renewal: 1500 },
//   Financial: { initial: 16700, renewal: 16200 },
// }

// const SERVICES = [
//   { v: 'New ADGM company formation', d: 'Start a new company in Abu Dhabi Global Market' },
//   { v: 'DED to ADGM licence conversion', d: 'Move an Al Reem Island DED licence to ADGM' },
//   { v: 'SPV / holding company', d: 'Hold shares, property or investments' },
//   { v: 'Foundation', d: 'Family wealth and succession planning' },
//   { v: 'Licence renewal & annual filings', d: 'Keep an existing ADGM company compliant' },
//   { v: 'Visas only', d: 'Employment, investor or family visas' },
// ]
// const NEEDS_LICENCE = ['New ADGM company formation', 'DED to ADGM licence conversion', 'Licence renewal & annual filings']

// const LICENCES = [
//   { v: 'Non-financial', d: 'Consultancy, tech, trading, holding, professional services' },
//   { v: 'Retail', d: 'Shops, cafés, restaurants and salons' },
//   { v: 'Tech start-up', d: 'Early-stage tech companies that meet ADGM criteria' },
//   { v: 'Financial', d: 'FSRA-regulated activities such as asset management' },
//   { v: 'Not sure', d: 'We will recommend the right licence' },
// ]

// const OFFICES = ['Flexi desk', 'Dedicated desk', 'Private office', 'Registered address only', 'I already have an office', 'Not sure']
// const TIMING = ['Immediately', 'Within 1 month', '2–3 months', 'Just exploring']
// const NATIONALITIES = ['UAE', 'India', 'Pakistan', 'United Kingdom', 'Egypt', 'Philippines', 'Saudi Arabia', 'Jordan', 'Lebanon', 'United States', 'Other']

// const STEPS = ['Service', 'Licence', 'People', 'Office', 'Timing', 'Your business', 'Contact']

// const usd = (n) => `USD ${n.toLocaleString('en-US')}`
// const aed = (n) => `AED ${Math.round(n * USD_TO_AED).toLocaleString('en-US')}`

// // Government-fee estimate for the chosen answers
// function estimate(a) {
//   const fee = ADGM_FEES[a.licence]
//   if (!NEEDS_LICENCE.includes(a.service) || !fee) return null
//   const renewal = a.service === 'Licence renewal & annual filings'
//   const lines = [
//     { label: `ADGM ${a.licence.toLowerCase()} licence — ${renewal ? 'yearly renewal' : 'initial registration'}`, amount: renewal ? fee.renewal : fee.initial },
//     { label: 'ADGM data protection fee', amount: DATA_PROTECTION },
//   ]
//   return { lines, total: lines.reduce((s, l) => s + l.amount, 0), renewal, fee }
// }

// function Option({ checked, onClick, title, desc }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       aria-pressed={checked}
//       className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${checked ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-200' : 'border-gray-200 bg-white hover:border-brand-300'}`}
//     >
//       <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${checked ? 'border-brand-600 bg-brand-600' : 'border-gray-300'}`}>
//         {checked && <span className="h-2 w-2 rounded-full bg-white" />}
//       </span>
//       <span>
//         <span className="block font-semibold text-ink">{title}</span>
//         {desc && <span className="mt-0.5 block text-sm text-body/70">{desc}</span>}
//       </span>
//     </button>
//   )
// }

// function CostCalculator() {
//   const navigate = useNavigate()
//   const [step, setStep] = useState(0)
//   const [status, setStatus] = useState('idle') // idle | sending | error
//   const [a, setA] = useState({
//     service: '', licence: '', shareholders: 1, visas: 1, office: '', timing: '', inUae: '', description: '',
//     name: '', email: '', phone: '', nationality: '', contactBy: 'WhatsApp', website: '',
//   })
//   const set = (k, v) => setA((p) => ({ ...p, [k]: v }))

//   // Licence step only matters for services that need an ADGM licence
//   const skipLicence = a.service && !NEEDS_LICENCE.includes(a.service)
//   const est = estimate(a)

//   const canNext = [
//     !!a.service,
//     skipLicence || !!a.licence,
//     a.shareholders >= 1 && a.visas >= 0,
//     !!a.office,
//     !!a.timing && !!a.inUae,
//     a.description.trim().length >= 10,
//     true,
//   ][step]

//   const next = () => setStep((s) => (s === 0 && skipLicence ? 2 : Math.min(s + 1, STEPS.length - 1)))
//   const back = () => setStep((s) => (s === 2 && skipLicence ? 0 : Math.max(s - 1, 0)))

//   async function onSubmit(e) {
//     e.preventDefault()
//     if (a.website) return // honeypot
//     if (window.gtag) window.gtag('event', 'generate_lead', { method: 'cost_calculator', service: a.service })

//     const summary = [
//       `Service: ${a.service}`,
//       !skipLicence && `Licence: ${a.licence}`,
//       `Shareholders: ${a.shareholders}`,
//       `Visas needed: ${a.visas}`,
//       `Office: ${a.office}`,
//       `Start: ${a.timing}`,
//       `Lives in UAE: ${a.inUae}`,
//       `Nationality: ${a.nationality || '-'}`,
//       `Preferred contact: ${a.contactBy}`,
//       est && `ADGM fee estimate: ${usd(est.total)} (${aed(est.total)})`,
//       '',
//       `Business: ${a.description}`,
//     ].filter((x) => x !== false && x !== undefined && x !== null).join('\n')

//     const hasSupabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
//     if (!hasSupabase) {
//       window.open(whatsappLink(`Hello Bayana, I used your cost calculator.\nName: ${a.name}\nPhone: ${a.phone}\nEmail: ${a.email}\n${summary}`), '_blank', 'noopener')
//       navigate('/thank-you')
//       return
//     }
//     setStatus('sending')
//     const { supabase } = await import('../supabaseClient')
//     const { error } = await supabase.from('cost_estimates').insert({
//       name: a.name,
//       phone: a.phone,
//       email: a.email,
//       nationality: a.nationality,
//       contact_by: a.contactBy,
//       service: a.service,
//       licence: skipLicence ? null : a.licence,
//       shareholders: a.shareholders,
//       visas: a.visas,
//       office: a.office,
//       timing: a.timing,
//       in_uae: a.inUae,
//       description: a.description,
//       estimate_usd: est ? est.total : null,
//     })
//     if (error) {
//       console.error(error)
//       setStatus('error')
//       return
//     }
//     navigate('/thank-you')
//   }

//   const crumbs = [{ name: 'Home', path: '/' }, { name: 'Cost Calculator', path: '/cost-calculator' }]
//   const label = 'grid gap-1.5 text-[13px] font-semibold uppercase tracking-wide text-ink/70'
//   const input = 'input normal-case tracking-normal'

//   return (
//     <div className="App">
//       <SEO
//         title="ADGM Company Setup Cost Calculator | Bayana"
//         description="Estimate your ADGM company setup cost in 2 minutes. See ADGM licence and government fees for non-financial, retail, tech start-up and financial licences."
//         path="/cost-calculator"
//         schema={[breadcrumbSchema(crumbs)]}
//       />
//       <Navbar />
//       <main id="main">
//         <PageHero title="ADGM Cost Calculator">
//           <p className="lead max-w-2xl !text-center">Answer 7 quick questions to see ADGM's government fees for your setup, then get a full personal quote from our team on Al Reem Island.</p>
//         </PageHero>

//         <section className="section container">
//           <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_320px]">
//             {/* Steps */}
//             <form onSubmit={onSubmit} className="rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-7 md:p-8">
//               {/* Progress */}
//               <div className="mb-6">
//                 <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-[.12em] text-body/60">
//                   <span>Step {step + 1} of {STEPS.length}</span>
//                   <span className="text-brand-700">{STEPS[step]}</span>
//                 </div>
//                 <div className="h-2 overflow-hidden rounded-full bg-gray-100">
//                   <div className="h-full rounded-full bg-brand-600 transition-all duration-500" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
//                 </div>
//               </div>

//               {step === 0 && (
//                 <fieldset className="grid gap-3">
//                   <legend className="mb-3 font-display text-xl font-bold text-ink">What do you need help with?</legend>
//                   {SERVICES.map((o) => <Option key={o.v} title={o.v} desc={o.d} checked={a.service === o.v} onClick={() => set('service', o.v)} />)}
//                 </fieldset>
//               )}

//               {step === 1 && (
//                 <fieldset className="grid gap-3">
//                   <legend className="mb-3 font-display text-xl font-bold text-ink">Which ADGM licence fits your business?</legend>
//                   {LICENCES.map((o) => <Option key={o.v} title={o.v} desc={o.d} checked={a.licence === o.v} onClick={() => set('licence', o.v)} />)}
//                   <p className="text-sm text-body/70">Not sure? Read <a href="/blog/adgm-licence-types-explained" target="_blank" rel="noopener" className="font-semibold text-brand-700">ADGM licence types explained</a>.</p>
//                 </fieldset>
//               )}

//               {step === 2 && (
//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <p className="font-display text-xl font-bold text-ink sm:col-span-2">Shareholders and visas</p>
//                   <label className={label}>Number of shareholders *
//                     <input type="number" min="1" max="50" className={input} value={a.shareholders} onChange={(e) => set('shareholders', Math.max(1, Number(e.target.value) || 1))} />
//                   </label>
//                   <label className={label}>Residence visas needed *
//                     <input type="number" min="0" max="100" className={input} value={a.visas} onChange={(e) => set('visas', Math.max(0, Number(e.target.value) || 0))} />
//                   </label>
//                   <p className="text-sm text-body/70 sm:col-span-2">The number of visas a company can sponsor depends on its office or desk space.</p>
//                 </div>
//               )}

//               {step === 3 && (
//                 <fieldset className="grid gap-3 sm:grid-cols-2">
//                   <legend className="mb-3 font-display text-xl font-bold text-ink">What office space do you need?</legend>
//                   {OFFICES.map((o) => <Option key={o} title={o} checked={a.office === o} onClick={() => set('office', o)} />)}
//                 </fieldset>
//               )}

//               {step === 4 && (
//                 <div className="grid gap-6">
//                   <fieldset className="grid gap-3 sm:grid-cols-2">
//                     <legend className="mb-3 font-display text-xl font-bold text-ink">When do you want to start?</legend>
//                     {TIMING.map((o) => <Option key={o} title={o} checked={a.timing === o} onClick={() => set('timing', o)} />)}
//                   </fieldset>
//                   <fieldset className="grid gap-3 sm:grid-cols-2">
//                     <legend className="mb-3 font-semibold text-ink">Do you currently live in the UAE?</legend>
//                     {['Yes', 'No'].map((o) => <Option key={o} title={o} checked={a.inUae === o} onClick={() => set('inUae', o)} />)}
//                   </fieldset>
//                 </div>
//               )}

//               {step === 5 && (
//                 <label className={label}>
//                   <span className="font-display text-xl font-bold normal-case tracking-normal text-ink">Tell us briefly about your business *</span>
//                   <textarea rows="5" className={`${input} resize-none`} value={a.description} onChange={(e) => set('description', e.target.value)} placeholder="Tell us about your business activity and any other information you want to share" />
//                 </label>
//               )}

//               {step === 6 && (
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   <p className="font-display text-xl font-bold text-ink sm:col-span-2">Where should we send your full quote?</p>
//                   <label className={label}>Full name *
//                     <input required className={input} value={a.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" placeholder="Your name" />
//                   </label>
//                   <label className={label}>Phone / WhatsApp *
//                     <input required type="tel" className={input} value={a.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" placeholder="+971" />
//                   </label>
//                   <label className={label}>Email *
//                     <input required type="email" className={input} value={a.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" placeholder="you@company.com" />
//                   </label>
//                   <label className={label}>Nationality *
//                     <select required className={input} value={a.nationality} onChange={(e) => set('nationality', e.target.value)}>
//                       <option value="">Select</option>
//                       {NATIONALITIES.map((n) => <option key={n}>{n}</option>)}
//                     </select>
//                   </label>
//                   <fieldset className="grid gap-2 sm:col-span-2">
//                     <legend className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-ink/70">Preferred contact method</legend>
//                     <div className="grid grid-cols-3 gap-2">
//                       {['WhatsApp', 'Phone', 'Email'].map((o) => <Option key={o} title={o} checked={a.contactBy === o} onClick={() => set('contactBy', o)} />)}
//                     </div>
//                   </fieldset>
//                   <input type="text" name="website" tabIndex="-1" autoComplete="off" value={a.website} onChange={(e) => set('website', e.target.value)} className="hidden" aria-hidden="true" />
//                   {status === 'error' && <p className="text-sm text-red-600 sm:col-span-2">Something went wrong. Please WhatsApp us instead.</p>}
//                   <p className="text-xs text-body/70 sm:col-span-2">By sending, you agree to our <a href="/privacy-policy" className="font-semibold text-brand-700">privacy policy</a>.</p>
//                 </div>
//               )}

//               {/* Buttons */}
//               <div className="mt-8 flex items-center justify-between gap-3">
//                 {step > 0 ? (
//                   <button type="button" onClick={back} className="btn-outline !min-h-[44px]"><ArrowLeft className="h-4 w-4" /> Back</button>
//                 ) : <span />}
//                 {step < STEPS.length - 1 ? (
//                   <button type="button" onClick={next} disabled={!canNext} className="btn-primary !min-h-[44px] disabled:cursor-not-allowed disabled:opacity-50">Next <ArrowRight className="h-4 w-4" /></button>
//                 ) : (
//                   <button type="submit" disabled={status === 'sending'} className="btn-primary !min-h-[44px] disabled:opacity-60"><Send className="h-4 w-4" /> {status === 'sending' ? 'Sending…' : 'Get my full quote'}</button>
//                 )}
//               </div>
//             </form>

//             {/* Live estimate */}
//             <aside className="h-fit rounded-3xl bg-brand-950 p-6 text-brand-50/80 lg:sticky lg:top-24" aria-live="polite">
//               <p className="flex items-center gap-2 font-display text-lg font-bold text-white"><Calculator className="h-5 w-5 text-brand-300" /> Your estimate</p>
//               {est ? (
//                 <>
//                   <ul className="mt-4 space-y-3 text-sm">
//                     {est.lines.map((l) => (
//                       <li key={l.label} className="flex justify-between gap-3"><span>{l.label}</span><span className="shrink-0 font-semibold text-white">{usd(l.amount)}</span></li>
//                     ))}
//                   </ul>
//                   <div className="mt-4 border-t border-white/15 pt-4">
//                     <p className="text-xs uppercase tracking-[.12em] text-brand-300">ADGM government fees</p>
//                     <p className="mt-1 font-display text-3xl font-extrabold text-white">{usd(est.total)}</p>
//                     <p className="text-sm">≈ {aed(est.total)}</p>
//                     {!est.renewal && <p className="mt-2 text-xs">Then {usd(est.fee.renewal + DATA_PROTECTION)} a year to renew.</p>}
//                   </div>
//                 </>
//               ) : (
//                 <p className="mt-4 text-sm">
//                   {a.service && (skipLicence || a.licence === 'Not sure')
//                     ? 'Fees for this depend on your structure. We will send you an exact figure in your quote.'
//                     : 'Choose a service and licence to see ADGM’s government fees.'}
//                 </p>
//               )}
//               <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm">
//                 <p className="font-semibold text-white">Added in your personal quote</p>
//                 <ul className="mt-2 space-y-1.5">
//                   {['Bayana service fee', 'Office or desk at Addax Tower', `Visas (${a.visas || 0})`, 'Establishment card'].map((t) => (
//                     <li key={t} className="flex items-center gap-2"><CircleCheck className="h-4 w-4 shrink-0 text-brand-300" />{t}</li>
//                   ))}
//                 </ul>
//               </div>
//               <p className="mt-4 text-[11px] leading-relaxed text-brand-50/60">Government fees are taken from ADGM’s published fee schedule (from 1 January 2025) and may change. This is an estimate, not a quote.</p>
//             </aside>
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   )
// }

// export default CostCalculator









import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calculator, Check, ChevronDown, CircleCheck, Info, Send } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import { breadcrumbSchema } from '../schema'
import { whatsappLink } from '../siteConfig'

// ─────────────────────────────────────────────────────────────────────────────
// ADGM cost calculator. Every service has its own questions (SERVICE_STEPS).
// First step: choose a service. Last two steps: about the business + contact.
// Shows ADGM's published government fees only (where the licence is known).
// Saves to the Supabase table `cost_estimates`: contact details + all answers
// as JSON + status (New / Quote sent / Client / Lost). See /admin → Cost calculator.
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

const COUNTRIES = ['United Arab Emirates', 'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Brazil', 'Bulgaria', 'Cameroon', 'Canada', 'Chile', 'China', 'Colombia', 'Croatia', 'Cyprus', 'Czech Republic', 'Denmark', 'Egypt', 'Eritrea', 'Ethiopia', 'Finland', 'France', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Hong Kong', 'Hungary', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Italy', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kuwait', 'Kyrgyzstan', 'Lebanon', 'Libya', 'Lithuania', 'Malaysia', 'Maldives', 'Malta', 'Mauritius', 'Mexico', 'Morocco', 'Nepal', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Oman', 'Pakistan', 'Palestine', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saudi Arabia', 'Serbia', 'Singapore', 'Somalia', 'South Africa', 'South Korea', 'Spain', 'Sri Lanka', 'Sudan', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Tunisia', 'Turkey', 'Turkmenistan', 'Uganda', 'Ukraine', 'United Kingdom', 'United States', 'Uzbekistan', 'Vietnam', 'Yemen', 'Zimbabwe', 'Other']
const ACTIVITIES = ['Management consultancy', 'IT services & software', 'General trading', 'E-commerce', 'Marketing & advertising', 'Holding company', 'Real estate services', 'Recruitment & HR services', 'Event management', 'Education & training', 'Engineering consultancy', 'Healthcare consultancy', 'Media & content production', 'Logistics consultancy', 'Accounting & bookkeeping', 'Legal consultancy', 'Investment advisory', 'Restaurant / café', 'Retail shop', 'Beauty salon / spa', 'Fitness & wellness', 'Travel & tourism', 'Architecture & interior design', 'Other']

const TIMING = ['Immediately', '1 month', '2–3 months', 'Just exploring']
const OFFICE = ['Flexi desk', 'Dedicated desk', 'Private office', 'Registered address only', 'Already have one', 'Not sure']
const VISA_NOTE = 'The number of visas a company can sponsor depends on its office or desk space.'

// Question types: cards (pick one) · multi (tick boxes) · yesno · text · select · search
const SERVICE_STEPS = {
  'New ADGM company formation': [
    { title: 'Licence', fields: [{ k: 'licence', q: 'Which licence fits your business?', t: 'cards', o: ['Non-financial', 'Retail', 'Tech start-up', 'Financial (FSRA)', 'Not sure'], help: true }] },
    { title: 'Activity', fields: [{ k: 'activity', q: 'What is your business activity?', t: 'search', o: ACTIVITIES }] },
    { title: 'Shareholders', fields: [
      { k: 'shareholders', q: 'Number of shareholders', t: 'cards', o: ['1', '2', '3', '4+'], cols: 4 },
      { k: 'shareholderType', q: 'Are the shareholders individuals or companies?', t: 'cards', o: ['Individuals', 'Companies', 'Both'], cols: 3 },
      { k: 'shareholderNationality', q: 'Shareholder nationality', t: 'select', o: COUNTRIES },
    ] },
    { title: 'Visas', fields: [
      { k: 'visas', q: 'How many residence visas?', t: 'cards', o: ['0', '1', '2', '3', '4+'], cols: 5, note: VISA_NOTE },
      { k: 'visaFor', q: 'Who needs visas?', t: 'multi', o: ['Investor/partner', 'Employee', 'Family'], show: (a) => a.visas && a.visas !== '0' },
    ] },
    { title: 'Office', fields: [{ k: 'office', q: 'What office space do you need?', t: 'cards', o: OFFICE, cols: 2, note: VISA_NOTE }] },
    { title: 'Timing', fields: [
      { k: 'timing', q: 'When do you want to start?', t: 'cards', o: TIMING, cols: 2 },
      { k: 'inUae', q: 'Do you live in the UAE now?', t: 'yesno' },
    ] },
  ],
  'DED to ADGM licence conversion': [
    { title: 'Licence', fields: [{ k: 'licence', q: 'Which licence fits your business?', t: 'cards', o: ['Non-financial', 'Retail', 'Tech start-up', 'Financial', 'Not sure'], help: true }] },
    { title: 'Current business', fields: [
      { k: 'activity', q: 'What is your current business activity?', t: 'search', o: ACTIVITIES },
      { k: 'dedExpiry', q: 'When does your DED licence expire?', t: 'cards', o: ['Already expired', 'Within 3 months', '3–12 months', 'More than 12 months'], cols: 2 },
      { k: 'companyAge', q: 'How old is the company?', t: 'cards', o: ['Under 1 year', '1–2 years', '2+ years'], cols: 3 },
    ] },
    { title: 'Bank & visas', fields: [
      { k: 'bankAccount', q: 'Do you have a UAE company bank account?', t: 'yesno' },
      { k: 'visasToMove', q: 'Visas on the company now that need to move', t: 'cards', o: ['0', '1', '2', '3', '4+'], cols: 5, note: VISA_NOTE },
    ] },
    { title: 'Office', fields: [{ k: 'office', q: 'Office space in ADGM', t: 'cards', o: OFFICE, cols: 2, note: VISA_NOTE }] },
    { title: 'Timing', fields: [{ k: 'timing', q: 'When do you want to convert?', t: 'cards', o: TIMING, cols: 2 }] },
  ],
  'SPV / holding company': [
    { title: 'Purpose', fields: [{ k: 'purpose', q: 'What will the SPV / holding company be used for?', t: 'cards', o: ['Hold shares in companies', 'Hold property', 'Hold investments', 'Protect assets', 'Group restructuring', 'Not sure'], cols: 2 }] },
    { title: 'Assets & shareholders', fields: [
      { k: 'assetsLocation', q: 'Where are the assets?', t: 'cards', o: ['Inside UAE', 'Outside UAE', 'Both'], cols: 3 },
      { k: 'shareholders', q: 'Number of shareholders', t: 'cards', o: ['1', '2', '3', '4+'], cols: 4 },
      { k: 'shareholderType', q: 'Are the shareholders individuals or companies?', t: 'cards', o: ['Individuals', 'Companies', 'Both'], cols: 3 },
    ] },
    { title: 'Staff', fields: [
      { k: 'staff', q: 'Will the company have staff?', t: 'yesno' },
      { k: 'visas', q: 'How many residence visas?', t: 'cards', o: ['0', '1', '2', '3', '4+'], cols: 5, note: VISA_NOTE, show: (a) => a.staff === 'Yes' },
      { k: 'office', q: 'What office space do you need?', t: 'cards', o: OFFICE, cols: 2, note: VISA_NOTE, show: (a) => a.staff === 'Yes' },
    ] },
    { title: 'Timing', fields: [{ k: 'timing', q: 'When do you want to start?', t: 'cards', o: TIMING, cols: 2 }] },
  ],
  Foundation: [
    { title: 'Goal', fields: [{ k: 'goal', q: 'What is the main goal of the foundation?', t: 'cards', o: ['Family wealth', 'Succession planning', 'Hold assets', 'Charity', 'Not sure'], cols: 2 }] },
    { title: 'Founders & assets', fields: [
      { k: 'founders', q: 'Number of founders', t: 'cards', o: ['1', '2', '3+'], cols: 3 },
      { k: 'assetsLocation', q: 'Where are the assets?', t: 'cards', o: ['Inside UAE', 'Outside UAE', 'Both'], cols: 3 },
    ] },
    { title: 'Ownership', fields: [{ k: 'owns', q: 'Will the foundation own a company or property?', t: 'multi', o: ['Company shares', 'Property', 'Investments', 'Not yet'] }] },
    { title: 'Timing', fields: [{ k: 'timing', q: 'When do you want to start?', t: 'cards', o: TIMING, cols: 2 }] },
  ],
  'Licence renewal & annual filings': [
    { title: 'Company', fields: [
      { k: 'companyName', q: 'Company name or registration number', t: 'text', ph: 'e.g. ABC Consultancy Ltd or 000012345' },
      { k: 'licence', q: 'Licence type', t: 'cards', o: ['Non-financial', 'Retail', 'Tech start-up', 'Financial'], cols: 2 },
    ] },
    { title: 'Expiry', fields: [{ k: 'licenceExpiry', q: 'When does the licence expire?', t: 'cards', o: ['Already expired', 'Within 1 month', '1–3 months', '3+ months'], cols: 2 }] },
    { title: 'Services', fields: [{ k: 'extras', q: 'What else do you need?', t: 'multi', o: ['Licence renewal', 'Annual filings', 'Corporate Tax', 'VAT', 'Bookkeeping', 'Audit report', 'Visa renewal', 'Not sure'] }] },
  ],
  'Visas only': [
    { title: 'Company', fields: [
      { k: 'hasCompany', q: 'Do you already have an ADGM company?', t: 'yesno' },
      { k: 'visaCount', q: 'How many visas?', t: 'cards', o: ['1', '2', '3', '4+'], cols: 4, note: VISA_NOTE },
    ] },
    { title: 'Visa type', fields: [
      { k: 'visaType', q: 'Visa type', t: 'multi', o: ['Investor/partner', 'Employee', 'Family'] },
      { k: 'goldenVisa', q: 'Interested in a Golden Visa?', t: 'cards', o: ['Yes', 'No', 'Not sure'], cols: 3 },
    ] },
    { title: 'Timing', fields: [
      { k: 'insideUae', q: 'Is the person inside the UAE now?', t: 'yesno' },
      { k: 'need', q: 'When do you need it?', t: 'cards', o: ['Immediately', '1 month', '2–3 months'], cols: 3 },
    ] },
  ],
}

const SERVICES = [
  { v: 'New ADGM company formation', d: 'Start a new company in Abu Dhabi Global Market' },
  { v: 'DED to ADGM licence conversion', d: 'Move an Al Reem Island DED licence to ADGM' },
  { v: 'SPV / holding company', d: 'Hold shares, property or investments' },
  { v: 'Foundation', d: 'Family wealth and succession planning' },
  { v: 'Licence renewal & annual filings', d: 'Keep an existing ADGM company compliant' },
  { v: 'Visas only', d: 'Employment, investor or family visas' },
]
const FEE_SERVICES = ['New ADGM company formation', 'DED to ADGM licence conversion', 'Licence renewal & annual filings']

const usd = (n) => `USD ${n.toLocaleString('en-US')}`
const aed = (n) => `AED ${Math.round(n * USD_TO_AED).toLocaleString('en-US')}`
const filled = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && String(v).trim() !== '')

// Government-fee estimate (only where the licence is known)
function estimate(service, ans) {
  const fee = ADGM_FEES[(ans.licence || '').replace(' (FSRA)', '')]
  if (!FEE_SERVICES.includes(service) || !fee) return null
  const renewal = service === 'Licence renewal & annual filings'
  const name = ans.licence.replace(' (FSRA)', '').toLowerCase()
  const lines = [
    { label: `ADGM ${name} licence — ${renewal ? 'yearly renewal' : 'initial registration'}`, amount: renewal ? fee.renewal : fee.initial },
    { label: 'ADGM data protection fee', amount: DATA_PROTECTION },
  ]
  return { lines, total: lines.reduce((s, l) => s + l.amount, 0), renewal, fee }
}

function Option({ checked, onClick, title, desc, multi }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={checked}
      className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${checked ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-200' : 'border-gray-200 bg-white hover:border-brand-300'}`}
    >
      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 ${multi ? 'rounded-md' : 'rounded-full'} ${checked ? 'border-brand-600 bg-brand-600' : 'border-gray-300'}`}>
        {checked && (multi ? <Check className="h-3.5 w-3.5 text-white" /> : <span className="h-2 w-2 rounded-full bg-white" />)}
      </span>
      <span>
        <span className="block font-semibold text-ink">{title}</span>
        {desc && <span className="mt-0.5 block text-sm text-body/70">{desc}</span>}
      </span>
    </button>
  )
}

const GRID = { 2: 'sm:grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5' }

// Searchable list that always opens directly under the box (typing your own answer is allowed)
function SearchList({ options, value, onChange }) {
  const [open, setOpen] = useState(false)
  const q = value.trim().toLowerCase()
  const matches = options.filter((o) => !q || o.toLowerCase().includes(q))
  return (
    <div className="relative">
      <input
        className="input pr-10 normal-case tracking-normal"
        value={value}
        onChange={(e) => { onChange(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="Start typing, e.g. consultancy, IT, trading…"
        autoComplete="off"
        role="combobox"
        aria-expanded={open}
      />
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body/50" />
      {open && matches.length > 0 && (
        <ul role="listbox" className="absolute left-0 right-0 top-full z-20 mt-1.5 max-h-60 overflow-y-auto rounded-2xl border border-gray-200 bg-white py-1.5 shadow-xl">
          {matches.map((o) => (
            <li key={o}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => { onChange(o); setOpen(false) }}
                className={`block w-full px-4 py-2 text-left text-sm hover:bg-brand-50 ${o === value ? 'font-semibold text-brand-800' : 'text-ink'}`}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Field({ f, value, onChange }) {
  const input = 'input normal-case tracking-normal'
  return (
    <fieldset className="grid gap-2.5">
      <legend className="mb-2.5 font-display text-lg font-bold text-ink">{f.q}</legend>
      {f.t === 'cards' && (
        <div className={`grid gap-2.5 ${GRID[f.cols] || ''}`}>
          {f.o.map((o) => <Option key={o} title={o} checked={value === o} onClick={() => onChange(o)} />)}
        </div>
      )}
      {f.t === 'yesno' && (
        <div className="grid grid-cols-2 gap-2.5">
          {['Yes', 'No'].map((o) => <Option key={o} title={o} checked={value === o} onClick={() => onChange(o)} />)}
        </div>
      )}
      {f.t === 'multi' && (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {f.o.map((o) => {
            const list = value || []
            const on = list.includes(o)
            return <Option key={o} multi title={o} checked={on} onClick={() => onChange(on ? list.filter((x) => x !== o) : [...list, o])} />
          })}
        </div>
      )}
      {f.t === 'text' && <input className={input} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={f.ph} />}
      {f.t === 'select' && (
        <select className={input} value={value || ''} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select a country</option>
          {f.o.map((o) => <option key={o}>{o}</option>)}
        </select>
      )}
      {f.t === 'search' && <SearchList options={f.o} value={value || ''} onChange={onChange} />}
      {f.note && <p className="flex items-start gap-2 text-sm text-body/70"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{f.note}</p>}
      {f.help && <p className="text-sm text-body/70">Not sure? Read <a href="/blog/adgm-licence-types-explained" target="_blank" rel="noopener" className="font-semibold text-brand-700">ADGM licence types explained</a>.</p>}
    </fieldset>
  )
}

function CostCalculator() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [service, setService] = useState('')
  const [ans, setAns] = useState({})
  const [c, setC] = useState({ description: '', name: '', phone: '', email: '', nationality: '', contactBy: 'WhatsApp', website: '' })
  const setAnswer = (k, v) => setAns((p) => ({ ...p, [k]: v }))
  const setContact = (k, v) => setC((p) => ({ ...p, [k]: v }))

  // Steps for the chosen service: service → its own questions → about the business → contact
  const middle = SERVICE_STEPS[service] || []
  const steps = [{ title: 'Service' }, ...middle, { title: 'Your business' }, { title: 'Contact' }]
  const total = service ? steps.length : 3
  const current = steps[step]
  const visible = (s) => (s.fields || []).filter((f) => !f.show || f.show(ans))
  const est = estimate(service, ans)

  const canNext = step === 0 ? !!service : current?.fields ? visible(current).every((f) => filled(ans[f.k])) : true
  const isLast = step === steps.length - 1

  const chooseService = (v) => {
    if (v !== service) setAns({})
    setService(v)
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (c.website) return // honeypot
    if (window.gtag) window.gtag('event', 'generate_lead', { method: 'cost_calculator', service })

    // All answers, saved with the question text so they are easy to read in /admin and Supabase
    const answers = {}
    middle.forEach((s) => visible(s).forEach((f) => { answers[f.q] = Array.isArray(ans[f.k]) ? ans[f.k].join(', ') : ans[f.k] }))

    const hasSupabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!hasSupabase) {
      const lines = Object.entries(answers).map(([q, v]) => `${q}: ${v}`).join('\n')
      window.open(whatsappLink(`Hello Bayana, I used your cost calculator.\nName: ${c.name}\nPhone: ${c.phone}\nEmail: ${c.email}\nService: ${service}\n${lines}\n\n${c.description}`), '_blank', 'noopener')
      navigate('/thank-you')
      return
    }
    setStatus('sending')
    const { supabase } = await import('../supabaseClient')
    const { error } = await supabase.from('cost_estimates').insert({
      name: c.name,
      phone: c.phone,
      email: c.email,
      nationality: c.nationality,
      contact_by: c.contactBy,
      service,
      answers,
      description: c.description || null,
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
  const visaCount = ans.visas || ans.visasToMove || ans.visaCount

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
          <p className="lead max-w-2xl !text-center">Answer a few quick questions to see ADGM's government fees for your setup, then get a full personal quote from our team on Al Reem Island.</p>
        </PageHero>

        <section className="section container">
          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_320px]">
            <form
              onSubmit={(e) => (isLast ? onSubmit(e) : (e.preventDefault(), canNext && setStep(step + 1)))}
              className="rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-7 md:p-8"
            >
              {/* Progress (total depends on the chosen service) */}
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-[.12em] text-body/60">
                  <span>Step {step + 1} of {total}</span>
                  <span className="text-brand-700">{current.title}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-brand-600 transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }} />
                </div>
              </div>

              {/* Step 1: service */}
              {step === 0 && (
                <fieldset className="grid gap-3">
                  <legend className="mb-3 font-display text-xl font-bold text-ink">What do you need help with?</legend>
                  {SERVICES.map((o) => <Option key={o.v} title={o.v} desc={o.d} checked={service === o.v} onClick={() => chooseService(o.v)} />)}
                </fieldset>
              )}

              {/* Service questions */}
              {current.fields && (
                <div className="grid gap-7">
                  {visible(current).map((f) => <Field key={f.k} f={f} value={ans[f.k]} onChange={(v) => setAnswer(f.k, v)} />)}
                  {service === 'Visas only' && ans.hasCompany === 'No' && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                      To sponsor visas you first need an ADGM company.{' '}
                      <button type="button" onClick={() => { chooseService('New ADGM company formation'); setStep(1) }} className="font-bold underline">
                        Switch to New ADGM company formation
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* About the business (optional) */}
              {current.title === 'Your business' && (
                <label className={label}>
                  <span className="font-display text-xl font-bold normal-case tracking-normal text-ink">Tell us briefly about your business <span className="font-normal text-body/60">(optional)</span></span>
                  <textarea rows="5" className={`${input} resize-none`} value={c.description} onChange={(e) => setContact('description', e.target.value)} placeholder="Tell us about your business activity and any other information you want to share" />
                </label>
              )}

              {/* Contact */}
              {current.title === 'Contact' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <p className="font-display text-xl font-bold text-ink sm:col-span-2">Where should we send your full quote?</p>
                  <label className={label}>Full name *
                    <input required className={input} value={c.name} onChange={(e) => setContact('name', e.target.value)} autoComplete="name" placeholder="Your name" />
                  </label>
                  <label className={label}>WhatsApp *
                    <input required type="tel" className={input} value={c.phone} onChange={(e) => setContact('phone', e.target.value)} autoComplete="tel" placeholder="+971" />
                  </label>
                  <label className={label}>Email *
                    <input required type="email" className={input} value={c.email} onChange={(e) => setContact('email', e.target.value)} autoComplete="email" placeholder="you@company.com" />
                  </label>
                  <label className={label}>Nationality *
                    <select required className={input} value={c.nationality} onChange={(e) => setContact('nationality', e.target.value)}>
                      <option value="">Select a country</option>
                      {COUNTRIES.map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </label>
                  <fieldset className="grid gap-2 sm:col-span-2">
                    <legend className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-ink/70">Preferred contact</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {['WhatsApp', 'Call', 'Email'].map((o) => <Option key={o} title={o} checked={c.contactBy === o} onClick={() => setContact('contactBy', o)} />)}
                    </div>
                  </fieldset>
                  <input type="text" name="website" tabIndex="-1" autoComplete="off" value={c.website} onChange={(e) => setContact('website', e.target.value)} className="hidden" aria-hidden="true" />
                  {status === 'error' && <p className="text-sm text-red-600 sm:col-span-2">Something went wrong. Please WhatsApp us instead.</p>}
                  <p className="text-xs text-body/70 sm:col-span-2">By sending, you agree to our <a href="/privacy-policy" className="font-semibold text-brand-700">privacy policy</a>.</p>
                </div>
              )}

              {/* Buttons */}
              <div className="mt-8 flex items-center justify-between gap-3">
                {step > 0 ? (
                  <button type="button" onClick={() => setStep(step - 1)} className="btn-outline !min-h-[44px]"><ArrowLeft className="h-4 w-4" /> Back</button>
                ) : <span />}
                {!isLast ? (
                  <button type="button" onClick={() => setStep(step + 1)} disabled={!canNext} className="btn-primary !min-h-[44px] disabled:cursor-not-allowed disabled:opacity-50">Next <ArrowRight className="h-4 w-4" /></button>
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
                  {service && (!FEE_SERVICES.includes(service) || ans.licence === 'Not sure')
                    ? 'Fees depend on your structure. We’ll send an exact figure in your quote.'
                    : service ? 'Choose your licence to see ADGM’s government fees.' : 'Choose a service to get started.'}
                </p>
              )}
              <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm">
                <p className="font-semibold text-white">Added in your personal quote</p>
                <ul className="mt-2 space-y-1.5">
                  {['Bayana service fee', 'Office or desk at Addax Tower', visaCount ? `Visas (${visaCount})` : 'Visas', 'Establishment card'].map((t) => (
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

