// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { ArrowLeft, ArrowRight, Calculator, Check, ChevronDown, CircleCheck, Info, Send } from 'lucide-react'
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'
// import SEO from '../components/SEO'
// import PageHero from '../components/PageHero'
// import { breadcrumbSchema } from '../schema'
// import { whatsappLink } from '../siteConfig'

// // ─────────────────────────────────────────────────────────────────────────────
// // ADGM cost calculator. Every service has its own questions (SERVICE_STEPS).
// // First step: choose a service. Last two steps: about the business + contact.
// // Shows ADGM's published government fees only (where the licence is known).
// // Saves to the Supabase table `cost_estimates`: contact details + all answers
// // as JSON + status (New / Quote sent / Client / Lost). See /admin → Cost calculator.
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

// const COUNTRIES = ['United Arab Emirates', 'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Brazil', 'Bulgaria', 'Cameroon', 'Canada', 'Chile', 'China', 'Colombia', 'Croatia', 'Cyprus', 'Czech Republic', 'Denmark', 'Egypt', 'Eritrea', 'Ethiopia', 'Finland', 'France', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Hong Kong', 'Hungary', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Italy', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kuwait', 'Kyrgyzstan', 'Lebanon', 'Libya', 'Lithuania', 'Malaysia', 'Maldives', 'Malta', 'Mauritius', 'Mexico', 'Morocco', 'Nepal', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Oman', 'Pakistan', 'Palestine', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saudi Arabia', 'Serbia', 'Singapore', 'Somalia', 'South Africa', 'South Korea', 'Spain', 'Sri Lanka', 'Sudan', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Tunisia', 'Turkey', 'Turkmenistan', 'Uganda', 'Ukraine', 'United Kingdom', 'United States', 'Uzbekistan', 'Vietnam', 'Yemen', 'Zimbabwe', 'Other']
// const ACTIVITIES = ['Management consultancy', 'IT services & software', 'General trading', 'E-commerce', 'Marketing & advertising', 'Holding company', 'Real estate services', 'Recruitment & HR services', 'Event management', 'Education & training', 'Engineering consultancy', 'Healthcare consultancy', 'Media & content production', 'Logistics consultancy', 'Accounting & bookkeeping', 'Legal consultancy', 'Investment advisory', 'Restaurant / café', 'Retail shop', 'Beauty salon / spa', 'Fitness & wellness', 'Travel & tourism', 'Architecture & interior design', 'Other']

// const TIMING = ['Immediately', '1 month', '2–3 months', 'Just exploring']
// const OFFICE = ['Flexi desk', 'Dedicated desk', 'Private office', 'Registered address only', 'Already have one', 'Not sure']
// const VISA_NOTE = 'The number of visas a company can sponsor depends on its office or desk space.'

// // Question types: cards (pick one) · multi (tick boxes) · yesno · text · select · search
// const SERVICE_STEPS = {
//   'New ADGM company formation': [
//     { title: 'Licence', fields: [{ k: 'licence', q: 'Which licence fits your business?', t: 'cards', o: ['Non-financial', 'Retail', 'Tech start-up', 'Financial (FSRA)', 'Not sure'], help: true }] },
//     { title: 'Activity', fields: [{ k: 'activity', q: 'What is your business activity?', t: 'search', o: ACTIVITIES }] },
//     { title: 'Shareholders', fields: [
//       { k: 'shareholders', q: 'Number of shareholders', t: 'cards', o: ['1', '2', '3', '4+'], cols: 4 },
//       { k: 'shareholderType', q: 'Are the shareholders individuals or companies?', t: 'cards', o: ['Individuals', 'Companies', 'Both'], cols: 3 },
//       { k: 'shareholderNationality', q: 'Shareholder nationality', t: 'select', o: COUNTRIES },
//     ] },
//     { title: 'Visas', fields: [
//       { k: 'visas', q: 'How many residence visas?', t: 'cards', o: ['0', '1', '2', '3', '4+'], cols: 5, note: VISA_NOTE },
//       { k: 'visaFor', q: 'Who needs visas?', t: 'multi', o: ['Investor/partner', 'Employee', 'Family'], show: (a) => a.visas && a.visas !== '0' },
//     ] },
//     { title: 'Office', fields: [{ k: 'office', q: 'What office space do you need?', t: 'cards', o: OFFICE, cols: 2, note: VISA_NOTE }] },
//     { title: 'Timing', fields: [
//       { k: 'timing', q: 'When do you want to start?', t: 'cards', o: TIMING, cols: 2 },
//       { k: 'inUae', q: 'Do you live in the UAE now?', t: 'yesno' },
//     ] },
//   ],
//   'DED to ADGM licence conversion': [
//     { title: 'Licence', fields: [{ k: 'licence', q: 'Which licence fits your business?', t: 'cards', o: ['Non-financial', 'Retail', 'Tech start-up', 'Financial', 'Not sure'], help: true }] },
//     { title: 'Current business', fields: [
//       { k: 'activity', q: 'What is your current business activity?', t: 'search', o: ACTIVITIES },
//       { k: 'dedExpiry', q: 'When does your DED licence expire?', t: 'cards', o: ['Already expired', 'Within 3 months', '3–12 months', 'More than 12 months'], cols: 2 },
//       { k: 'companyAge', q: 'How old is the company?', t: 'cards', o: ['Under 1 year', '1–2 years', '2+ years'], cols: 3 },
//     ] },
//     { title: 'Bank & visas', fields: [
//       { k: 'bankAccount', q: 'Do you have a UAE company bank account?', t: 'yesno' },
//       { k: 'visasToMove', q: 'Visas on the company now that need to move', t: 'cards', o: ['0', '1', '2', '3', '4+'], cols: 5, note: VISA_NOTE },
//     ] },
//     { title: 'Office', fields: [{ k: 'office', q: 'Office space in ADGM', t: 'cards', o: OFFICE, cols: 2, note: VISA_NOTE }] },
//     { title: 'Timing', fields: [{ k: 'timing', q: 'When do you want to convert?', t: 'cards', o: TIMING, cols: 2 }] },
//   ],
//   'SPV / holding company': [
//     { title: 'Purpose', fields: [{ k: 'purpose', q: 'What will the SPV / holding company be used for?', t: 'cards', o: ['Hold shares in companies', 'Hold property', 'Hold investments', 'Protect assets', 'Group restructuring', 'Not sure'], cols: 2 }] },
//     { title: 'Assets & shareholders', fields: [
//       { k: 'assetsLocation', q: 'Where are the assets?', t: 'cards', o: ['Inside UAE', 'Outside UAE', 'Both'], cols: 3 },
//       { k: 'shareholders', q: 'Number of shareholders', t: 'cards', o: ['1', '2', '3', '4+'], cols: 4 },
//       { k: 'shareholderType', q: 'Are the shareholders individuals or companies?', t: 'cards', o: ['Individuals', 'Companies', 'Both'], cols: 3 },
//     ] },
//     { title: 'Staff', fields: [
//       { k: 'staff', q: 'Will the company have staff?', t: 'yesno' },
//       { k: 'visas', q: 'How many residence visas?', t: 'cards', o: ['0', '1', '2', '3', '4+'], cols: 5, note: VISA_NOTE, show: (a) => a.staff === 'Yes' },
//       { k: 'office', q: 'What office space do you need?', t: 'cards', o: OFFICE, cols: 2, note: VISA_NOTE, show: (a) => a.staff === 'Yes' },
//     ] },
//     { title: 'Timing', fields: [{ k: 'timing', q: 'When do you want to start?', t: 'cards', o: TIMING, cols: 2 }] },
//   ],
//   Foundation: [
//     { title: 'Goal', fields: [{ k: 'goal', q: 'What is the main goal of the foundation?', t: 'cards', o: ['Family wealth', 'Succession planning', 'Hold assets', 'Charity', 'Not sure'], cols: 2 }] },
//     { title: 'Founders & assets', fields: [
//       { k: 'founders', q: 'Number of founders', t: 'cards', o: ['1', '2', '3+'], cols: 3 },
//       { k: 'assetsLocation', q: 'Where are the assets?', t: 'cards', o: ['Inside UAE', 'Outside UAE', 'Both'], cols: 3 },
//     ] },
//     { title: 'Ownership', fields: [{ k: 'owns', q: 'Will the foundation own a company or property?', t: 'multi', o: ['Company shares', 'Property', 'Investments', 'Not yet'] }] },
//     { title: 'Timing', fields: [{ k: 'timing', q: 'When do you want to start?', t: 'cards', o: TIMING, cols: 2 }] },
//   ],
//   'Licence renewal & annual filings': [
//     { title: 'Company', fields: [
//       { k: 'companyName', q: 'Company name or registration number', t: 'text', ph: 'e.g. ABC Consultancy Ltd or 000012345' },
//       { k: 'licence', q: 'Licence type', t: 'cards', o: ['Non-financial', 'Retail', 'Tech start-up', 'Financial'], cols: 2 },
//     ] },
//     { title: 'Expiry', fields: [{ k: 'licenceExpiry', q: 'When does the licence expire?', t: 'cards', o: ['Already expired', 'Within 1 month', '1–3 months', '3+ months'], cols: 2 }] },
//     { title: 'Services', fields: [{ k: 'extras', q: 'What else do you need?', t: 'multi', o: ['Licence renewal', 'Annual filings', 'Corporate Tax', 'VAT', 'Bookkeeping', 'Audit report', 'Visa renewal', 'Not sure'] }] },
//   ],
//   'Visas only': [
//     { title: 'Company', fields: [
//       { k: 'hasCompany', q: 'Do you already have an ADGM company?', t: 'yesno' },
//       { k: 'visaCount', q: 'How many visas?', t: 'cards', o: ['1', '2', '3', '4+'], cols: 4, note: VISA_NOTE },
//     ] },
//     { title: 'Visa type', fields: [
//       { k: 'visaType', q: 'Visa type', t: 'multi', o: ['Investor/partner', 'Employee', 'Family'] },
//       { k: 'goldenVisa', q: 'Interested in a Golden Visa?', t: 'cards', o: ['Yes', 'No', 'Not sure'], cols: 3 },
//     ] },
//     { title: 'Timing', fields: [
//       { k: 'insideUae', q: 'Is the person inside the UAE now?', t: 'yesno' },
//       { k: 'need', q: 'When do you need it?', t: 'cards', o: ['Immediately', '1 month', '2–3 months'], cols: 3 },
//     ] },
//   ],
// }

// const SERVICES = [
//   { v: 'New ADGM company formation', d: 'Start a new company in Abu Dhabi Global Market' },
//   { v: 'DED to ADGM licence conversion', d: 'Move an Al Reem Island DED licence to ADGM' },
//   { v: 'SPV / holding company', d: 'Hold shares, property or investments' },
//   { v: 'Foundation', d: 'Family wealth and succession planning' },
//   { v: 'Licence renewal & annual filings', d: 'Keep an existing ADGM company compliant' },
//   { v: 'Visas only', d: 'Employment, investor or family visas' },
// ]
// const FEE_SERVICES = ['New ADGM company formation', 'DED to ADGM licence conversion', 'Licence renewal & annual filings']

// const usd = (n) => `USD ${n.toLocaleString('en-US')}`
// const aed = (n) => `AED ${Math.round(n * USD_TO_AED).toLocaleString('en-US')}`
// const filled = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && String(v).trim() !== '')

// // Government-fee estimate (only where the licence is known)
// function estimate(service, ans) {
//   const fee = ADGM_FEES[(ans.licence || '').replace(' (FSRA)', '')]
//   if (!FEE_SERVICES.includes(service) || !fee) return null
//   const renewal = service === 'Licence renewal & annual filings'
//   const name = ans.licence.replace(' (FSRA)', '').toLowerCase()
//   const lines = [
//     { label: `ADGM ${name} licence — ${renewal ? 'yearly renewal' : 'initial registration'}`, amount: renewal ? fee.renewal : fee.initial },
//     { label: 'ADGM data protection fee', amount: DATA_PROTECTION },
//   ]
//   return { lines, total: lines.reduce((s, l) => s + l.amount, 0), renewal, fee }
// }

// function Option({ checked, onClick, title, desc, multi }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       aria-pressed={checked}
//       className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${checked ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-200' : 'border-gray-200 bg-white hover:border-brand-300'}`}
//     >
//       <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 ${multi ? 'rounded-md' : 'rounded-full'} ${checked ? 'border-brand-600 bg-brand-600' : 'border-gray-300'}`}>
//         {checked && (multi ? <Check className="h-3.5 w-3.5 text-white" /> : <span className="h-2 w-2 rounded-full bg-white" />)}
//       </span>
//       <span>
//         <span className="block font-semibold text-ink">{title}</span>
//         {desc && <span className="mt-0.5 block text-sm text-body/70">{desc}</span>}
//       </span>
//     </button>
//   )
// }

// const GRID = { 2: 'sm:grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5' }

// // Searchable list that always opens directly under the box (typing your own answer is allowed)
// function SearchList({ options, value, onChange }) {
//   const [open, setOpen] = useState(false)
//   const q = value.trim().toLowerCase()
//   const matches = options.filter((o) => !q || o.toLowerCase().includes(q))
//   return (
//     <div className="relative">
//       <input
//         className="input pr-10 normal-case tracking-normal"
//         value={value}
//         onChange={(e) => { onChange(e.target.value); setOpen(true) }}
//         onFocus={() => setOpen(true)}
//         onBlur={() => setTimeout(() => setOpen(false), 150)}
//         placeholder="Start typing, e.g. consultancy, IT, trading…"
//         autoComplete="off"
//         role="combobox"
//         aria-expanded={open}
//       />
//       <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body/50" />
//       {open && matches.length > 0 && (
//         <ul role="listbox" className="absolute left-0 right-0 top-full z-20 mt-1.5 max-h-60 overflow-y-auto rounded-2xl border border-gray-200 bg-white py-1.5 shadow-xl">
//           {matches.map((o) => (
//             <li key={o}>
//               <button
//                 type="button"
//                 onMouseDown={(e) => e.preventDefault()}
//                 onClick={() => { onChange(o); setOpen(false) }}
//                 className={`block w-full px-4 py-2 text-left text-sm hover:bg-brand-50 ${o === value ? 'font-semibold text-brand-800' : 'text-ink'}`}
//               >
//                 {o}
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   )
// }

// function Field({ f, value, onChange }) {
//   const input = 'input normal-case tracking-normal'
//   return (
//     <fieldset className="grid gap-2.5">
//       <legend className="mb-2.5 font-display text-lg font-bold text-ink">{f.q}</legend>
//       {f.t === 'cards' && (
//         <div className={`grid gap-2.5 ${GRID[f.cols] || ''}`}>
//           {f.o.map((o) => <Option key={o} title={o} checked={value === o} onClick={() => onChange(o)} />)}
//         </div>
//       )}
//       {f.t === 'yesno' && (
//         <div className="grid grid-cols-2 gap-2.5">
//           {['Yes', 'No'].map((o) => <Option key={o} title={o} checked={value === o} onClick={() => onChange(o)} />)}
//         </div>
//       )}
//       {f.t === 'multi' && (
//         <div className="grid gap-2.5 sm:grid-cols-2">
//           {f.o.map((o) => {
//             const list = value || []
//             const on = list.includes(o)
//             return <Option key={o} multi title={o} checked={on} onClick={() => onChange(on ? list.filter((x) => x !== o) : [...list, o])} />
//           })}
//         </div>
//       )}
//       {f.t === 'text' && <input className={input} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={f.ph} />}
//       {f.t === 'select' && (
//         <select className={input} value={value || ''} onChange={(e) => onChange(e.target.value)}>
//           <option value="">Select a country</option>
//           {f.o.map((o) => <option key={o}>{o}</option>)}
//         </select>
//       )}
//       {f.t === 'search' && <SearchList options={f.o} value={value || ''} onChange={onChange} />}
//       {f.note && <p className="flex items-start gap-2 text-sm text-body/70"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{f.note}</p>}
//       {f.help && <p className="text-sm text-body/70">Not sure? Read <a href="/blog/adgm-licence-types-explained" target="_blank" rel="noopener" className="font-semibold text-brand-700">ADGM licence types explained</a>.</p>}
//     </fieldset>
//   )
// }

// function CostCalculator() {
//   const navigate = useNavigate()
//   const [step, setStep] = useState(0)
//   const [status, setStatus] = useState('idle') // idle | sending | error
//   const [service, setService] = useState('')
//   const [ans, setAns] = useState({})
//   const [c, setC] = useState({ description: '', name: '', phone: '', email: '', nationality: '', contactBy: 'WhatsApp', website: '' })
//   const setAnswer = (k, v) => setAns((p) => ({ ...p, [k]: v }))
//   const setContact = (k, v) => setC((p) => ({ ...p, [k]: v }))

//   // Steps for the chosen service: service → its own questions → about the business → contact
//   const middle = SERVICE_STEPS[service] || []
//   const steps = [{ title: 'Service' }, ...middle, { title: 'Your business' }, { title: 'Contact' }]
//   const total = service ? steps.length : 3
//   const current = steps[step]
//   const visible = (s) => (s.fields || []).filter((f) => !f.show || f.show(ans))
//   const est = estimate(service, ans)

//   const canNext = step === 0 ? !!service : current?.fields ? visible(current).every((f) => filled(ans[f.k])) : true
//   const isLast = step === steps.length - 1

//   const chooseService = (v) => {
//     if (v !== service) setAns({})
//     setService(v)
//   }

//   async function onSubmit(e) {
//     e.preventDefault()
//     if (c.website) return // honeypot
//     if (window.gtag) window.gtag('event', 'generate_lead', { method: 'cost_calculator', service })

//     // All answers, saved with the question text so they are easy to read in /admin and Supabase
//     const answers = {}
//     middle.forEach((s) => visible(s).forEach((f) => { answers[f.q] = Array.isArray(ans[f.k]) ? ans[f.k].join(', ') : ans[f.k] }))

//     const hasSupabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
//     if (!hasSupabase) {
//       const lines = Object.entries(answers).map(([q, v]) => `${q}: ${v}`).join('\n')
//       window.open(whatsappLink(`Hello Bayana, I used your cost calculator.\nName: ${c.name}\nPhone: ${c.phone}\nEmail: ${c.email}\nService: ${service}\n${lines}\n\n${c.description}`), '_blank', 'noopener')
//       navigate('/thank-you')
//       return
//     }
//     setStatus('sending')
//     const { supabase } = await import('../supabaseClient')
//     const { error } = await supabase.from('cost_estimates').insert({
//       name: c.name,
//       phone: c.phone,
//       email: c.email,
//       nationality: c.nationality,
//       contact_by: c.contactBy,
//       service,
//       answers,
//       description: c.description || null,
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
//   const visaCount = ans.visas || ans.visasToMove || ans.visaCount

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
//           <p className="lead max-w-2xl !text-center">Answer a few quick questions to see ADGM's government fees for your setup, then get a full personal quote from our team on Al Reem Island.</p>
//         </PageHero>

//         <section className="section container">
//           <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_320px]">
//             <form
//               onSubmit={(e) => (isLast ? onSubmit(e) : (e.preventDefault(), canNext && setStep(step + 1)))}
//               className="rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-7 md:p-8"
//             >
//               {/* Progress (total depends on the chosen service) */}
//               <div className="mb-6">
//                 <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-[.12em] text-body/60">
//                   <span>Step {step + 1} of {total}</span>
//                   <span className="text-brand-700">{current.title}</span>
//                 </div>
//                 <div className="h-2 overflow-hidden rounded-full bg-gray-100">
//                   <div className="h-full rounded-full bg-brand-600 transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }} />
//                 </div>
//               </div>

//               {/* Step 1: service */}
//               {step === 0 && (
//                 <fieldset className="grid gap-3">
//                   <legend className="mb-3 font-display text-xl font-bold text-ink">What do you need help with?</legend>
//                   {SERVICES.map((o) => <Option key={o.v} title={o.v} desc={o.d} checked={service === o.v} onClick={() => chooseService(o.v)} />)}
//                 </fieldset>
//               )}

//               {/* Service questions */}
//               {current.fields && (
//                 <div className="grid gap-7">
//                   {visible(current).map((f) => <Field key={f.k} f={f} value={ans[f.k]} onChange={(v) => setAnswer(f.k, v)} />)}
//                   {service === 'Visas only' && ans.hasCompany === 'No' && (
//                     <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
//                       To sponsor visas you first need an ADGM company.{' '}
//                       <button type="button" onClick={() => { chooseService('New ADGM company formation'); setStep(1) }} className="font-bold underline">
//                         Switch to New ADGM company formation
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* About the business (optional) */}
//               {current.title === 'Your business' && (
//                 <label className={label}>
//                   <span className="font-display text-xl font-bold normal-case tracking-normal text-ink">Tell us briefly about your business <span className="font-normal text-body/60">(optional)</span></span>
//                   <textarea rows="5" className={`${input} resize-none`} value={c.description} onChange={(e) => setContact('description', e.target.value)} placeholder="Tell us about your business activity and any other information you want to share" />
//                 </label>
//               )}

//               {/* Contact */}
//               {current.title === 'Contact' && (
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   <p className="font-display text-xl font-bold text-ink sm:col-span-2">Where should we send your full quote?</p>
//                   <label className={label}>Full name *
//                     <input required className={input} value={c.name} onChange={(e) => setContact('name', e.target.value)} autoComplete="name" placeholder="Your name" />
//                   </label>
//                   <label className={label}>WhatsApp *
//                     <input required type="tel" className={input} value={c.phone} onChange={(e) => setContact('phone', e.target.value)} autoComplete="tel" placeholder="+971" />
//                   </label>
//                   <label className={label}>Email *
//                     <input required type="email" className={input} value={c.email} onChange={(e) => setContact('email', e.target.value)} autoComplete="email" placeholder="you@company.com" />
//                   </label>
//                   <label className={label}>Nationality *
//                     <select required className={input} value={c.nationality} onChange={(e) => setContact('nationality', e.target.value)}>
//                       <option value="">Select a country</option>
//                       {COUNTRIES.map((n) => <option key={n}>{n}</option>)}
//                     </select>
//                   </label>
//                   <fieldset className="grid gap-2 sm:col-span-2">
//                     <legend className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-ink/70">Preferred contact</legend>
//                     <div className="grid grid-cols-3 gap-2">
//                       {['WhatsApp', 'Call', 'Email'].map((o) => <Option key={o} title={o} checked={c.contactBy === o} onClick={() => setContact('contactBy', o)} />)}
//                     </div>
//                   </fieldset>
//                   <input type="text" name="website" tabIndex="-1" autoComplete="off" value={c.website} onChange={(e) => setContact('website', e.target.value)} className="hidden" aria-hidden="true" />
//                   {status === 'error' && <p className="text-sm text-red-600 sm:col-span-2">Something went wrong. Please WhatsApp us instead.</p>}
//                   <p className="text-xs text-body/70 sm:col-span-2">By sending, you agree to our <a href="/privacy-policy" className="font-semibold text-brand-700">privacy policy</a>.</p>
//                 </div>
//               )}

//               {/* Buttons */}
//               <div className="mt-8 flex items-center justify-between gap-3">
//                 {step > 0 ? (
//                   <button type="button" onClick={() => setStep(step - 1)} className="btn-outline !min-h-[44px]"><ArrowLeft className="h-4 w-4" /> Back</button>
//                 ) : <span />}
//                 {!isLast ? (
//                   <button type="button" onClick={() => setStep(step + 1)} disabled={!canNext} className="btn-primary !min-h-[44px] disabled:cursor-not-allowed disabled:opacity-50">Next <ArrowRight className="h-4 w-4" /></button>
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
//                   {service && (!FEE_SERVICES.includes(service) || ans.licence === 'Not sure')
//                     ? 'Fees depend on your structure. We’ll send an exact figure in your quote.'
//                     : service ? 'Choose your licence to see ADGM’s government fees.' : 'Choose a service to get started.'}
//                 </p>
//               )}
//               <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm">
//                 <p className="font-semibold text-white">Added in your personal quote</p>
//                 <ul className="mt-2 space-y-1.5">
//                   {['Bayana service fee', 'Office or desk at Addax Tower', visaCount ? `Visas (${visaCount})` : 'Visas', 'Establishment card'].map((t) => (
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






















import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calculator, Check, CircleCheck, Info, Send } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import { breadcrumbSchema } from '../schema'
import { whatsappLink } from '../siteConfig'

// ─────────────────────────────────────────────────────────────────────────────
// ADGM cost calculator — 4 services:
//   1. New ADGM company formation   (ADGM fees in USD)
//   2. Licence renewal & annual filings (USD)
//   3. Post-registration / visa services (ADGM fees in AED, inclusive of VAT)
//   4. Family visa (no estimate — goes straight to the contact step)
// Only ADGM government fees are shown. Bayana's service fee is added in the quote.
// Saves to the Supabase table `cost_estimates` (see /admin → Cost calculator).
// To change a fee later, edit the numbers in the price lists below.
// ─────────────────────────────────────────────────────────────────────────────

const USD_TO_AED = 3.6725

// ── 1. Company formation (USD) ───────────────────────────────────────────────
const NAME = ['Name Reservation', 200]
const APP = ['Application for Incorporation', 300]
const LIC = ['Commercial Licence Fee', 200]
const DP = ['Data Protection Fee', 300]
const act = (n) => ['Business Activity Fee', n]

const ENTITIES = [
  { k: 'financial', label: 'Financial', lines: [NAME, APP, LIC, act(16000), DP] },
  { k: 'nonfinancial', label: 'Non Financial', lines: [NAME, APP, LIC, act(4800), DP] },
  { k: 'retail', label: 'Retail', lines: [NAME, APP, LIC, act(1800), DP] },
  { k: 'tech', label: 'Tech Start Up', lines: [['Incentivised fee for a period of 3 years (including start-ups registered before 1 Jan 2025)', 1500]] },
  { k: 'spv', label: 'Special Purpose Vehicle (SPV)', lines: [NAME, APP, LIC, act(900), DP] },
  { k: 'oceic', label: 'Open / Closed Ended Investment Co.', lines: [NAME, APP, LIC, act(900), DP] },
  { k: 'fund', label: 'Investment Fund', lines: [['Investment Fund', 1900]] },
  { k: 'foundation', label: 'Foundation', lines: [NAME, APP, LIC, act(0), DP] },
  { k: 'dlt', label: 'DLT Foundation', lines: [NAME, APP, LIC, act(14000), DP] },
  { k: 'social', label: 'Social Enterprises', lines: [['Subject to obtaining and maintaining a certificate / approval confirming classification as a "Social Enterprise" from the competent authority', 700]] },
]

// ── 2. Licence renewal (USD) ─────────────────────────────────────────────────
// Branch: no name reservation and no application for incorporation
const BRANCH = {
  financial: [['Licence renewal (Financial branch)', 15000]],
  nonfinancial: [LIC, act(4800), DP],
  retail: [LIC, act(1800), DP],
  tech: ENTITIES.find((e) => e.k === 'tech').lines,
  spv: [LIC, act(900), DP],
  oceic: [LIC, act(900), DP],
  fund: ENTITIES.find((e) => e.k === 'fund').lines,
  foundation: [LIC, act(0), DP],
  dlt: [LIC, act(14000), DP],
  social: ENTITIES.find((e) => e.k === 'social').lines,
}
const RENEWALS = [
  { k: 'package', label: 'Licence renewal package', desc: 'Branch or main (parent) company' },
  { k: 'dp', label: 'Data protection annual renewal only', lines: [['Data protection annual renewal', 300]] },
  { k: 'cs', label: 'Confirmation statement only', lines: [['Confirmation statement', 100]] },
  { k: 'accounts', label: 'Annual filing – accounts', desc: 'There is no ADGM fee', lines: [['Annual accounts filing (no ADGM fee)', 0]] },
]

// ── 3. Post-registration services (AED, inclusive of VAT) ───────────────────
const EST = [
  { k: 'new', l: 'New Establishment Card', a: 1127.27 },
  { k: 'renew', l: 'Renew Establishment Card', a: 1127.27 },
  { k: 'amend', l: 'Amend Establishment Card', a: 354.77 },
  { k: 'cancel', l: 'Cancel Establishment Card', a: 462.27 },
  { k: 'data', l: 'Establishment Data Modification', a: 264.91 },
]
const ECH = [
  { k: 'new', l: 'New E-Channels Account', a: 4197.27 },
  { k: 'renew', l: 'Renew E-Channels Account', a: 1622.27 },
  { k: 'cancel', l: 'Cancel E-Channels Account', a: 357.27 },
]
const SECTIONS = [
  { key: 'est', title: 'Establishment Card Services', items: EST },
  { key: 'ech', title: 'E-Channels Account Services', note: 'The matching establishment card fee (new / renew / cancel) is added automatically.', items: ECH },
  { key: 'quota', title: 'Quota', items: [{ k: 'quota', l: 'Issuance of quota (as per available area)', a: 0 }] },
  { key: 'emp', title: 'Employment Visa Services', special: 'emp' },
  { key: 'dep', title: 'Employment Dependent Services', special: 'dep' },
  {
    key: 'other', title: 'Other Visa Services', qty: true, items: [
      { k: 'cancel', l: 'Cancel Employment / Dependent Residence Visa', a: 357.27 },
      { k: 'job', l: 'Visa Amendment – Change of Job Title (employees only)', a: 610.5 },
      { k: 'name', l: 'Visa Correction – Change of Name', a: 619.77 },
      { k: 'stamp', l: 'Visa Re-Stamping on New Passport', a: 617.27 },
      { k: 'lost', l: 'Visa Re-Stamping on Lost / Damaged Passport', a: 409.77 },
      { k: 'resdata', l: 'Residency Data Modification', a: 257.27 },
      { k: 'absc', l: 'Report Employee as Absconding', a: 1132.27 },
      { k: 'withdraw', l: 'Withdraw Absconding Status of Employee', a: 1144.77 },
    ],
  },
  {
    key: 'letters', title: 'P.O. Box and Letter Services', qty: true, items: [
      { k: 'pobox', l: 'New P.O. Box Application (service charge only, excluding package price)', a: 250 },
      { k: 'poboxr', l: 'Renew P.O. Box Application (service charge only, excluding package price)', a: 250 },
      { k: 'poboxc', l: 'Cancel P.O. Box Service', a: 0 },
      { k: 'emplist', l: 'Employee List', a: 354.77 },
      { k: 'entry', l: 'Employee Entry & Exit Report', a: 354.77 },
      { k: 'noc', l: 'NOC for Government Organization', a: 100 },
      { k: 'cert', l: 'Employment Certificate', a: 100 },
    ],
  },
  {
    key: 'alcohol', title: 'Permits – Alcohol and Shisha', qty: true, items: [
      { k: 'out', l: 'Alcohol Permit Outside Hotels – New / Renew (annual)', a: 25000 },
      { k: 'in', l: 'Alcohol Permit Within or From Hotels – New / Renew (annual)', a: 10000 },
      { k: 'retail', l: 'Alcohol Retail Permit – New / Renew (annual)', a: 120000 },
      { k: 'tempa', l: 'Temporary Alcohol Permit (weekly)', a: 1000, unit: 'weeks' },
      { k: 'shisha', l: 'Shisha Permit (annual)', a: 10000 },
      { k: 'temps', l: 'Temporary Shisha Permit (weekly)', a: 1000, unit: 'weeks' },
      { k: 'amenda', l: 'Alcohol Amendment Application', a: 1000 },
      { k: 'amends', l: 'Shisha Amendment Application', a: 1000 },
    ],
  },
  {
    key: 'permits', title: 'Permits – Other Permit Services', qty: true, items: [
      { k: 'hours', l: 'Extended Business Hours Permit (monthly)', a: 367, unit: 'months' },
      { k: 'ent', l: 'Entertainment Permit (monthly)', a: 367, unit: 'months' },
      { k: 'events', l: 'Events and Exhibition Permit', a: 367 },
      { k: 'photo', l: 'Photography Permit (monthly)', a: 367, unit: 'months' },
      { k: 'sales', l: 'Sales and Promotion Permit (monthly, per permit type)', a: 1000, unit: 'months' },
      { k: 'fitout', l: 'Temporary Fit Out Security Clearance', a: 100 },
      { k: 'training', l: 'Trainings and Seminar Permit', a: 367 },
      { k: 'amend', l: 'ADGM Permit Amendment / Cancellation Service Request', a: 0 },
    ],
  },
  { key: 'tcp', title: 'Permits – Temporary Commercial Permit', items: [{ k: 'tcp', l: 'Temporary Commercial Permit', a: null }] },
  { key: 'late', title: 'Permits – Late Filing Fees', special: 'late' },
]

// Employment visa prices (AED)
const EMP_PRICE = {
  'New|Inside UAE|2 years': 4149.66, 'New|Outside UAE|2 years': 3237.39,
  'New|Inside UAE|1 year': 2744.4, 'New|Outside UAE|1 year': 1936.89,
  'Renew|2 years': 2310.12, 'Renew|1 year': 1429.62, Transfer: 3237.39,
}
// Dependent prices (AED)
const DEP_ACTIONS = ['New residence visa', 'Renew residence visa', 'New born baby in the UAE', 'Personal visit visa – short term', 'Personal visit visa – long term']
const DEP_PRICE = {
  'New residence visa|Outside UAE|Above 18': 2607.39, 'New residence visa|Outside UAE|Below 18': 2094.89,
  'New residence visa|Inside UAE|Above 18': 3519.74, 'New residence visa|Inside UAE|Below 18': 3007.24,
  'Renew residence visa|Above 18': 1890.12, 'Renew residence visa|Below 18': 1377.62,
  'New born baby in the UAE': 1377.62, 'Personal visit visa – short term': 609.42, 'Personal visit visa – long term': 1114.02,
}
const empKey = (v) => (v.action === 'Transfer' ? 'Transfer' : v.action === 'Renew' ? `Renew|${v.years}` : `New|${v.where}|${v.years}`)
const depKey = (v) => (v.action === 'New residence visa' ? `${v.action}|${v.where}|${v.age}` : v.action === 'Renew residence visa' ? `${v.action}|${v.age}` : v.action)

// ── 4. Family visa ───────────────────────────────────────────────────────────
const FAMILY = [
  { k: 'adgm', label: 'Family visa through ADGM' },
  { k: 'direct', label: 'Family visa directly through immigration', desc: 'Please note: we can also do the family visa directly with immigration.' },
]

const SERVICES = [
  { k: 'formation', label: 'New ADGM Company Formation', desc: 'Financial, non-financial, retail, SPV, foundation and more' },
  { k: 'renewal', label: 'Licence Renewal & Annual Filings', desc: 'Licence renewal, data protection, confirmation statement, accounts' },
  { k: 'post', label: 'Post Registration Services', desc: 'I have a company and need visa-related services' },
  { k: 'family', label: 'Family Visa', desc: 'Through ADGM or directly through immigration' },
]

const QTY = Array.from({ length: 100 }, (_, i) => i + 1)
const money = (n, cur) => `${cur} ${n.toLocaleString('en-US', { minimumFractionDigits: cur === 'AED' && n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`

// ── Small UI pieces ──────────────────────────────────────────────────────────
function Option({ checked, onClick, title, desc, multi, right }) {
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
      <span className="flex-1">
        <span className="block font-semibold text-ink">{title}</span>
        {desc && <span className="mt-0.5 block text-sm text-body/70">{desc}</span>}
      </span>
      {right && <span className="shrink-0 text-sm font-semibold text-brand-800">{right}</span>}
    </button>
  )
}

function Seg({ label, options, value, onChange }) {
  return (
    <div>
      <p className="mb-1.5 text-[13px] font-semibold text-ink/70">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" onClick={() => onChange(o)} aria-pressed={value === o}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${value === o ? 'border-brand-600 bg-brand-600 text-white' : 'border-gray-200 bg-white text-ink hover:border-brand-300'}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

function QtySelect({ value, onChange, label = 'Quantity' }) {
  return (
    <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink/70">
      {label}
      <select value={value} onChange={(e) => onChange(Number(e.target.value))} className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm text-ink">
        {QTY.map((n) => <option key={n}>{n}</option>)}
      </select>
    </label>
  )
}

// ── The calculator ───────────────────────────────────────────────────────────
function CostCalculator() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState('idle')
  const [service, setService] = useState('')
  const [entity, setEntity] = useState('') // formation / renewal entity type
  const [renewal, setRenewal] = useState('') // package | dp | cs | accounts
  const [scope, setScope] = useState('') // branch | main
  const [family, setFamily] = useState('')
  const [open, setOpen] = useState({}) // post-registration sections that are ticked
  const [picked, setPicked] = useState({}) // { sectionKey: { itemKey: qty } }
  const [emp, setEmp] = useState({ qty: 1, action: 'New', where: 'Inside UAE', years: '2 years' })
  const [dep, setDep] = useState({ qty: 1, action: 'New residence visa', where: 'Inside UAE', age: 'Above 18' })
  const [late, setLate] = useState({ when: 'Within 30 days', months: 1 })
  const [c, setC] = useState({ name: '', reach: '', nationality: '', contactBy: '', notes: '', website: '' })

  const reset = () => { setEntity(''); setRenewal(''); setScope(''); setFamily('') }
  const chooseService = (k) => { if (k !== service) reset(); setService(k) }

  // Steps change with the chosen service
  const steps = useMemo(() => {
    const s = [{ id: 'service', title: 'Service' }]
    if (service === 'formation') s.push({ id: 'entity', title: 'Company type' })
    if (service === 'renewal') {
      s.push({ id: 'renewal', title: 'Renewal type' })
      if (renewal === 'package') s.push({ id: 'scope', title: 'Branch or main' }, { id: 'entity', title: 'Company type' })
    }
    if (service === 'post') s.push({ id: 'post', title: 'Services' })
    if (service === 'family') s.push({ id: 'family', title: 'Family visa' })
    s.push({ id: 'contact', title: 'Contact' })
    return s
  }, [service, renewal])
  const current = steps[Math.min(step, steps.length - 1)]
  const total = service ? steps.length : 3

  // ── Estimate (lines + total) ──
  const est = useMemo(() => {
    if (service === 'formation' || (service === 'renewal' && renewal === 'package')) {
      const e = ENTITIES.find((x) => x.k === entity)
      if (!e || (service === 'renewal' && !scope)) return null
      const lines = service === 'renewal' && scope === 'branch' ? BRANCH[e.k] : e.lines
      return { cur: 'USD', title: `${e.label}${service === 'renewal' ? ` – ${scope === 'branch' ? 'Branch' : 'Main (parent company)'} renewal` : ''}`, lines: lines.map(([l, a]) => ({ l, a })) }
    }
    if (service === 'renewal') {
      const r = RENEWALS.find((x) => x.k === renewal)
      return r?.lines ? { cur: 'USD', title: r.label, lines: r.lines.map(([l, a]) => ({ l, a })) } : null
    }
    if (service === 'post') {
      const lines = []
      for (const s of SECTIONS) {
        if (!open[s.key]) continue
        if (s.special === 'emp') lines.push({ l: `Employment visa – ${emp.action === 'Transfer' ? 'Transfer' : emp.action === 'Renew' ? `Renew, ${emp.years}` : `New, ${emp.where}, ${emp.years}`}`, a: EMP_PRICE[empKey(emp)], q: emp.qty })
        else if (s.special === 'dep') {
          const d = dep.action === 'New residence visa' ? `New residence visa, ${dep.where}, ${dep.age}` : dep.action === 'Renew residence visa' ? `Renew residence visa, ${dep.age}` : dep.action
          lines.push({ l: `Dependent – ${d}`, a: DEP_PRICE[depKey(dep)], q: dep.qty })
        } else if (s.special === 'late') {
          lines.push(late.when === 'Within 30 days'
            ? { l: 'Late filing – within 30 days of permit expiry', a: 0 }
            : { l: 'Late filing – after 30 days of permit expiry (per month, up to 3 months)', a: 500, q: late.months, unit: 'months' })
        } else {
          for (const it of s.items) {
            const q = picked[s.key]?.[it.k]
            if (q) lines.push({ l: it.l, a: it.a, q: s.qty ? q : 1, unit: it.unit })
          }
        }
      }
      // E-channel account → matching establishment card is added automatically
      if (open.ech) {
        for (const k of ['new', 'renew', 'cancel']) {
          if (picked.ech?.[k] && !(open.est && picked.est?.[k])) {
            const card = EST.find((x) => x.k === k)
            lines.push({ l: `${card.l} (added with e-channel account)`, a: card.a, auto: true })
          }
        }
      }
      return lines.length ? { cur: 'AED', title: 'Post-registration services', lines } : null
    }
    return null
  }, [service, entity, renewal, scope, open, picked, emp, dep, late])

  const lineTotal = (x) => (x.a == null ? 0 : x.a * (x.q || 1))
  const sum = est ? est.lines.reduce((t, x) => t + lineTotal(x), 0) : 0
  const hasQuoteOnly = est?.lines.some((x) => x.a == null)
  const usdTotal = est ? (est.cur === 'USD' ? sum : sum / USD_TO_AED) : 0

  // ── Can the visitor go to the next step? ──
  const postValid = Object.entries(open).some(([k, on]) => on && (SECTIONS.find((s) => s.key === k).special || Object.values(picked[k] || {}).some(Boolean)))
  const canNext = {
    service: !!service,
    entity: !!entity,
    renewal: !!renewal,
    scope: !!scope,
    post: postValid,
    family: !!family,
    contact: true,
  }[current.id]

  // ── Contact validation ──
  const reach = c.reach.trim()
  const isEmail = reach.includes('@')
  const reachOk = isEmail ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reach) : reach.replace(/\D/g, '').length >= 7

  const togglePick = (sec, k) =>
    setPicked((p) => ({ ...p, [sec]: { ...(p[sec] || {}), [k]: p[sec]?.[k] ? 0 : 1 } }))
  const setPickQty = (sec, k, q) => setPicked((p) => ({ ...p, [sec]: { ...(p[sec] || {}), [k]: q } }))

  async function onSubmit(e) {
    e.preventDefault()
    if (c.website) return // honeypot
    if (!c.name.trim() || !reachOk) return
    if (window.gtag) window.gtag('event', 'generate_lead', { method: 'cost_calculator', service })

    const svc = SERVICES.find((s) => s.k === service)
    const answers = {}
    if (service === 'family') answers['Family visa'] = FAMILY.find((f) => f.k === family)?.label
    if (service === 'renewal') answers['Renewal type'] = RENEWALS.find((r) => r.k === renewal)?.label
    if (service === 'renewal' && renewal === 'package') answers['Branch or main'] = scope === 'branch' ? 'Branch' : 'Main (parent company)'
    if (entity) answers['Company type'] = ENTITIES.find((x) => x.k === entity)?.label
    if (est) {
      answers['Selected fees'] = est.lines
        .map((x) => `${x.l}${x.q > 1 ? ` × ${x.q}` : ''}: ${x.a == null ? 'in quote' : money(lineTotal(x), est.cur)}`)
        .join(' | ')
      answers['Estimated ADGM fees'] = `${money(sum, est.cur)}${est.cur === 'AED' ? ' (incl. VAT)' : ` (≈ ${money(Math.round(sum * USD_TO_AED), 'AED')})`}`
    }

    const lead = {
      name: c.name.trim(),
      phone: isEmail ? null : reach,
      email: isEmail ? reach : null,
      nationality: c.nationality.trim() || null,
      contact_by: c.contactBy || null,
      service: svc.label,
      answers,
      description: c.notes.trim() || null,
      estimate_usd: est ? Math.round(usdTotal) : null,
    }

    const hasSupabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!hasSupabase) {
      const text = [`Hello Bayana, I used your cost calculator.`, `Name: ${lead.name}`, `Contact: ${reach}`, `Service: ${svc.label}`, ...Object.entries(answers).map(([q, v]) => `${q}: ${v}`), c.notes].filter(Boolean).join('\n')
      window.open(whatsappLink(text), '_blank', 'noopener')
      navigate('/thank-you')
      return
    }
    setStatus('sending')
    const { supabase } = await import('../supabaseClient')
    const { error } = await supabase.from('cost_estimates').insert(lead)
    if (error) {
      console.error(error)
      setStatus('error')
      return
    }
    navigate('/thank-you')
  }

  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Cost Calculator', path: '/cost-calculator' }]
  const input = 'input normal-case tracking-normal'
  const label = 'grid gap-1.5 text-[13px] font-semibold uppercase tracking-wide text-ink/70'
  const h = 'mb-3 font-display text-xl font-bold text-ink'
  const isLast = current.id === 'contact'

  return (
    <div className="App">
      <SEO
        title="ADGM Fees Calculator: Setup, Renewal & Visa Costs | Bayana"
        description="Calculate ADGM government fees for company formation, licence renewal, establishment card, e-channels and employment or dependent visas, then get a quote."
        path="/cost-calculator"
        schema={[breadcrumbSchema(crumbs)]}
      />
      <Navbar />
      <main id="main">
        <PageHero title="ADGM Cost Calculator">
          <p className="lead max-w-2xl !text-center">See ADGM's government fees for company setup, licence renewal and visa services in a few clicks, then get a full quote from our team on Al Reem Island.</p>
        </PageHero>

        <section className="section container">
          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_330px]">
            <form
              onSubmit={(e) => (isLast ? onSubmit(e) : (e.preventDefault(), canNext && setStep(step + 1)))}
              className="rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-7 md:p-8"
            >
              {/* Progress */}
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-[.12em] text-body/60">
                  <span>Step {step + 1} of {total}</span>
                  <span className="text-brand-700">{current.title}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-brand-600 transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }} />
                </div>
              </div>

              {current.id === 'service' && (
                <fieldset className="grid gap-3">
                  <legend className={h}>What do you need help with?</legend>
                  {SERVICES.map((s) => <Option key={s.k} title={s.label} desc={s.desc} checked={service === s.k} onClick={() => chooseService(s.k)} />)}
                </fieldset>
              )}

              {current.id === 'renewal' && (
                <fieldset className="grid gap-3">
                  <legend className={h}>What do you need to renew or file?</legend>
                  {RENEWALS.map((r) => (
                    <Option key={r.k} title={r.label} desc={r.desc} checked={renewal === r.k}
                      right={r.lines ? money(r.lines[0][1], 'USD') : null}
                      onClick={() => { setRenewal(r.k); if (r.k !== 'package') { setScope(''); setEntity('') } }} />
                  ))}
                </fieldset>
              )}

              {current.id === 'scope' && (
                <fieldset className="grid gap-3">
                  <legend className={h}>Is it a branch or the main (parent) company?</legend>
                  <Option title="Branch" desc="No name reservation or incorporation application fee" checked={scope === 'branch'} onClick={() => setScope('branch')} />
                  <Option title="Main (Parent Company)" checked={scope === 'main'} onClick={() => setScope('main')} />
                </fieldset>
              )}

              {current.id === 'entity' && (
                <fieldset className="grid gap-2.5 sm:grid-cols-2">
                  <legend className={h}>{service === 'renewal' ? 'Which type of company?' : 'Which type of company do you want to set up?'}</legend>
                  {ENTITIES.map((e) => {
                    const lines = service === 'renewal' && scope === 'branch' ? BRANCH[e.k] : e.lines
                    return <Option key={e.k} title={e.label} right={money(lines.reduce((t, [, a]) => t + a, 0), 'USD')} checked={entity === e.k} onClick={() => setEntity(e.k)} />
                  })}
                </fieldset>
              )}

              {current.id === 'post' && (
                <div className="grid gap-3">
                  <p className={h}>Which services do you need? <span className="block text-sm font-normal text-body/70">Tick as many as you like.</span></p>
                  {SECTIONS.map((s) => (
                    <div key={s.key} className={`rounded-2xl border ${open[s.key] ? 'border-brand-300 bg-brand-50/40' : 'border-gray-200'}`}>
                      <Option multi title={s.title} checked={!!open[s.key]} onClick={() => setOpen((o) => ({ ...o, [s.key]: !o[s.key] }))} />
                      {open[s.key] && (
                        <div className="grid gap-2 px-3.5 pb-4 pt-1">
                          {s.note && <p className="flex items-start gap-2 text-sm text-body/70"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{s.note}</p>}

                          {s.items && s.items.map((it) => {
                            const q = picked[s.key]?.[it.k] || 0
                            return (
                              <div key={it.k} className="grid gap-2">
                                <Option multi title={it.l} checked={!!q} right={it.a == null ? 'In quote' : money(it.a, 'AED')} onClick={() => togglePick(s.key, it.k)} />
                                {s.qty && q > 0 && <div className="pl-9"><QtySelect value={q} label={it.unit ? `Number of ${it.unit}` : 'Quantity'} onChange={(n) => setPickQty(s.key, it.k, n)} /></div>}
                              </div>
                            )
                          })}

                          {s.special === 'emp' && (
                            <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
                              <QtySelect label="Number of visas" value={emp.qty} onChange={(n) => setEmp({ ...emp, qty: n })} />
                              <Seg label="Service" options={['New', 'Renew', 'Transfer']} value={emp.action} onChange={(v) => setEmp({ ...emp, action: v })} />
                              {emp.action === 'New' && <Seg label="Where is the employee now?" options={['Inside UAE', 'Outside UAE']} value={emp.where} onChange={(v) => setEmp({ ...emp, where: v })} />}
                              {emp.action !== 'Transfer' && <Seg label="Visa validity" options={['2 years', '1 year']} value={emp.years} onChange={(v) => setEmp({ ...emp, years: v })} />}
                              <p className="text-sm font-semibold text-brand-800">{money(EMP_PRICE[empKey(emp)], 'AED')} per visa × {emp.qty} = {money(EMP_PRICE[empKey(emp)] * emp.qty, 'AED')}</p>
                            </div>
                          )}

                          {s.special === 'dep' && (
                            <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
                              <QtySelect label="Number of visas" value={dep.qty} onChange={(n) => setDep({ ...dep, qty: n })} />
                              <Seg label="Service" options={DEP_ACTIONS} value={dep.action} onChange={(v) => setDep({ ...dep, action: v })} />
                              {dep.action === 'New residence visa' && <Seg label="Where is the dependent now?" options={['Inside UAE', 'Outside UAE']} value={dep.where} onChange={(v) => setDep({ ...dep, where: v })} />}
                              {(dep.action === 'New residence visa' || dep.action === 'Renew residence visa') && <Seg label="Age" options={['Above 18', 'Below 18']} value={dep.age} onChange={(v) => setDep({ ...dep, age: v })} />}
                              <p className="text-sm font-semibold text-brand-800">{money(DEP_PRICE[depKey(dep)], 'AED')} per visa × {dep.qty} = {money(DEP_PRICE[depKey(dep)] * dep.qty, 'AED')}</p>
                            </div>
                          )}

                          {s.special === 'late' && (
                            <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
                              <Seg label="When will the expired annual commercial permit be renewed?" options={['Within 30 days', 'After 30 days']} value={late.when} onChange={(v) => setLate({ ...late, when: v })} />
                              {late.when === 'After 30 days' && <Seg label="Months late (AED 500 per month, up to 3 months)" options={['1', '2', '3']} value={String(late.months)} onChange={(v) => setLate({ ...late, months: Number(v) })} />}
                              <p className="text-sm font-semibold text-brand-800">{late.when === 'Within 30 days' ? 'AED 0' : money(500 * late.months, 'AED')}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'family' && (
                <fieldset className="grid gap-3">
                  <legend className={h}>How would you like to do the family visa?</legend>
                  {FAMILY.map((f) => <Option key={f.k} title={f.label} desc={f.desc} checked={family === f.k} onClick={() => { setFamily(f.k); setStep(step + 1) }} />)}
                </fieldset>
              )}

              {current.id === 'contact' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <p className="font-display text-xl font-bold text-ink sm:col-span-2">Where should we send your full quote?</p>
                  <label className={label}>Full name *
                    <input required className={input} value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} autoComplete="name" placeholder="Your name" />
                  </label>
                  <label className={label}>Email or phone / WhatsApp *
                    <input required className={input} value={c.reach} onChange={(e) => setC({ ...c, reach: e.target.value })} placeholder="you@company.com or +971…" />
                    {reach && !reachOk && <span className="text-xs font-medium normal-case tracking-normal text-red-600">Please enter a valid email or phone number.</span>}
                  </label>
                  <label className={label}>Nationality
                    <input className={input} value={c.nationality} onChange={(e) => setC({ ...c, nationality: e.target.value })} placeholder="e.g. Indian, British" />
                  </label>
                  <fieldset className="grid gap-1.5">
                    <legend className="mb-1.5 text-[13px] font-semibold uppercase tracking-wide text-ink/70">Preferred contact</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {['WhatsApp', 'Call', 'Email'].map((o) => (
                        <button key={o} type="button" onClick={() => setC({ ...c, contactBy: c.contactBy === o ? '' : o })}
                          className={`rounded-xl border px-2 py-2.5 text-sm font-semibold ${c.contactBy === o ? 'border-brand-600 bg-brand-50 text-brand-800' : 'border-gray-200 text-ink'}`}>{o}</button>
                      ))}
                    </div>
                  </fieldset>
                  <label className={`${label} sm:col-span-2`}>Anything else? (optional)
                    <textarea rows="3" className={`${input} resize-none`} value={c.notes} onChange={(e) => setC({ ...c, notes: e.target.value })} placeholder="Tell us about your business activity and any other information you want to share" />
                  </label>
                  <input type="text" name="website" tabIndex="-1" autoComplete="off" value={c.website} onChange={(e) => setC({ ...c, website: e.target.value })} className="hidden" aria-hidden="true" />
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
                  <button type="submit" disabled={status === 'sending' || !c.name.trim() || !reachOk} className="btn-primary !min-h-[44px] disabled:opacity-50"><Send className="h-4 w-4" /> {status === 'sending' ? 'Sending…' : 'Get my full quote'}</button>
                )}
              </div>
            </form>

            {/* Live estimate */}
            <aside className="h-fit rounded-3xl bg-brand-950 p-6 text-brand-50/80 lg:sticky lg:top-24" aria-live="polite">
              <p className="flex items-center gap-2 font-display text-lg font-bold text-white"><Calculator className="h-5 w-5 text-brand-300" /> Your estimate</p>
              {est ? (
                <>
                  <p className="mt-3 text-sm font-semibold text-white">{est.title}</p>
                  <ul className="mt-3 max-h-[340px] space-y-2.5 overflow-y-auto pr-1 text-[13px]">
                    {est.lines.map((x, i) => (
                      <li key={i} className="flex justify-between gap-3">
                        <span>{x.l}{x.q > 1 ? ` × ${x.q}` : ''}</span>
                        <span className="shrink-0 font-semibold text-white">{x.a == null ? 'In quote' : money(lineTotal(x), est.cur)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 border-t border-white/15 pt-4">
                    <p className="text-xs uppercase tracking-[.12em] text-brand-300">ADGM fees{est.cur === 'AED' ? ' (incl. VAT)' : ''}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-white">{money(sum, est.cur)}</p>
                    <p className="text-sm">≈ {est.cur === 'USD' ? money(Math.round(sum * USD_TO_AED), 'AED') : money(Math.round(sum / USD_TO_AED), 'USD')}</p>
                    {hasQuoteOnly && <p className="mt-2 text-xs">Items marked "In quote" are confirmed by our team.</p>}
                  </div>
                </>
              ) : (
                <p className="mt-4 text-sm">
                  {service === 'family'
                    ? 'Family visa fees depend on your case. Share your details and our team will send an exact quote.'
                    : service ? 'Make your selection to see ADGM’s fees here.' : 'Choose a service to get started.'}
                </p>
              )}
              <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm">
                <p className="flex items-center gap-2 font-semibold text-white"><CircleCheck className="h-4 w-4 text-brand-300" /> Bayana service fee</p>
                <p className="mt-1">Added in your personal quote.</p>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-brand-50/60">Government fees as per ADGM's published fee schedules and may change. This is an estimate, not a quote.</p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default CostCalculator
