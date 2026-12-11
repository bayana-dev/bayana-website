// import { useMemo, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { ArrowLeft, ArrowRight, Calculator, Check, CircleCheck, Info, Send } from 'lucide-react'
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'
// import SEO from '../components/SEO'
// import PageHero from '../components/PageHero'
// import { breadcrumbSchema } from '../schema'
// import { whatsappLink } from '../siteConfig'

// // ─────────────────────────────────────────────────────────────────────────────
// // ADGM cost calculator — 4 services:
// //   1. New ADGM company formation   (ADGM fees in USD)
// //   2. Licence renewal & annual filings (USD)
// //   3. Post-registration / visa services (ADGM fees in AED, inclusive of VAT)
// //   4. Family visa (no estimate — goes straight to the contact step)
// // Only ADGM government fees are shown. Bayana's service fee is added in the quote.
// // Saves to the Supabase table `cost_estimates` (see /admin → Cost calculator).
// // To change a fee later, edit the numbers in the price lists below.
// // ─────────────────────────────────────────────────────────────────────────────

// const USD_TO_AED = 3.6725

// // ── 1. Company formation (USD) ───────────────────────────────────────────────
// const NAME = ['Name Reservation', 200]
// const APP = ['Application for Incorporation', 300]
// const LIC = ['Commercial Licence Fee', 200]
// const DP = ['Data Protection Fee', 300]
// const act = (n) => ['Business Activity Fee', n]

// const ENTITIES = [
//   { k: 'financial', label: 'Financial', lines: [NAME, APP, LIC, act(16000), DP] },
//   { k: 'nonfinancial', label: 'Non Financial', lines: [NAME, APP, LIC, act(4800), DP] },
//   { k: 'retail', label: 'Retail', lines: [NAME, APP, LIC, act(1800), DP] },
//   { k: 'tech', label: 'Tech Start Up', lines: [['Incentivised fee for a period of 3 years (including start-ups registered before 1 Jan 2025)', 1500]] },
//   { k: 'spv', label: 'Special Purpose Vehicle (SPV)', lines: [NAME, APP, LIC, act(900), DP] },
//   { k: 'oceic', label: 'Open / Closed Ended Investment Co.', lines: [NAME, APP, LIC, act(900), DP] },
//   { k: 'fund', label: 'Investment Fund', lines: [['Investment Fund', 1900]] },
//   { k: 'foundation', label: 'Foundation', lines: [NAME, APP, LIC, act(0), DP] },
//   { k: 'dlt', label: 'DLT Foundation', lines: [NAME, APP, LIC, act(14000), DP] },
//   { k: 'social', label: 'Social Enterprises', lines: [['Subject to obtaining and maintaining a certificate / approval confirming classification as a "Social Enterprise" from the competent authority', 700]] },
// ]

// // ── 2. Licence renewal (USD) ─────────────────────────────────────────────────
// // Branch: no name reservation and no application for incorporation
// const BRANCH = {
//   financial: [['Licence renewal (Financial branch)', 15000]],
//   nonfinancial: [LIC, act(4800), DP],
//   retail: [LIC, act(1800), DP],
//   tech: ENTITIES.find((e) => e.k === 'tech').lines,
//   spv: [LIC, act(900), DP],
//   oceic: [LIC, act(900), DP],
//   fund: ENTITIES.find((e) => e.k === 'fund').lines,
//   foundation: [LIC, act(0), DP],
//   dlt: [LIC, act(14000), DP],
//   social: ENTITIES.find((e) => e.k === 'social').lines,
// }
// const RENEWALS = [
//   { k: 'package', label: 'Licence renewal package', desc: 'Branch or main (parent) company' },
//   { k: 'dp', label: 'Data protection annual renewal only', lines: [['Data protection annual renewal', 300]] },
//   { k: 'cs', label: 'Confirmation statement only', lines: [['Confirmation statement', 100]] },
//   { k: 'accounts', label: 'Annual filing – accounts', desc: 'There is no ADGM fee', lines: [['Annual accounts filing (no ADGM fee)', 0]] },
// ]

// // ── 3. Post-registration services (AED, inclusive of VAT) ───────────────────
// const EST = [
//   { k: 'new', l: 'New Establishment Card', a: 1127.27 },
//   { k: 'renew', l: 'Renew Establishment Card', a: 1127.27 },
//   { k: 'amend', l: 'Amend Establishment Card', a: 354.77 },
//   { k: 'cancel', l: 'Cancel Establishment Card', a: 462.27 },
//   { k: 'data', l: 'Establishment Data Modification', a: 264.91 },
// ]
// const ECH = [
//   { k: 'new', l: 'New E-Channels Account', a: 4197.27 },
//   { k: 'renew', l: 'Renew E-Channels Account', a: 1622.27 },
//   { k: 'cancel', l: 'Cancel E-Channels Account', a: 357.27 },
// ]
// const SECTIONS = [
//   { key: 'est', title: 'Establishment Card Services', items: EST },
//   { key: 'ech', title: 'E-Channels Account Services', note: 'The matching establishment card fee (new / renew / cancel) is added automatically.', items: ECH },
//   { key: 'quota', title: 'Quota', items: [{ k: 'quota', l: 'Issuance of quota (as per available area)', a: 0 }] },
//   { key: 'emp', title: 'Employment Visa Services', special: 'emp' },
//   { key: 'dep', title: 'Employment Dependent Services', special: 'dep' },
//   {
//     key: 'other', title: 'Other Visa Services', qty: true, items: [
//       { k: 'cancel', l: 'Cancel Employment / Dependent Residence Visa', a: 357.27 },
//       { k: 'job', l: 'Visa Amendment – Change of Job Title (employees only)', a: 610.5 },
//       { k: 'name', l: 'Visa Correction – Change of Name', a: 619.77 },
//       { k: 'stamp', l: 'Visa Re-Stamping on New Passport', a: 617.27 },
//       { k: 'lost', l: 'Visa Re-Stamping on Lost / Damaged Passport', a: 409.77 },
//       { k: 'resdata', l: 'Residency Data Modification', a: 257.27 },
//       { k: 'absc', l: 'Report Employee as Absconding', a: 1132.27 },
//       { k: 'withdraw', l: 'Withdraw Absconding Status of Employee', a: 1144.77 },
//     ],
//   },
//   {
//     key: 'letters', title: 'P.O. Box and Letter Services', qty: true, items: [
//       { k: 'pobox', l: 'New P.O. Box Application (service charge only, excluding package price)', a: 250 },
//       { k: 'poboxr', l: 'Renew P.O. Box Application (service charge only, excluding package price)', a: 250 },
//       { k: 'poboxc', l: 'Cancel P.O. Box Service', a: 0 },
//       { k: 'emplist', l: 'Employee List', a: 354.77 },
//       { k: 'entry', l: 'Employee Entry & Exit Report', a: 354.77 },
//       { k: 'noc', l: 'NOC for Government Organization', a: 100 },
//       { k: 'cert', l: 'Employment Certificate', a: 100 },
//     ],
//   },
//   {
//     key: 'alcohol', title: 'Permits – Alcohol and Shisha', qty: true, items: [
//       { k: 'out', l: 'Alcohol Permit Outside Hotels – New / Renew (annual)', a: 25000 },
//       { k: 'in', l: 'Alcohol Permit Within or From Hotels – New / Renew (annual)', a: 10000 },
//       { k: 'retail', l: 'Alcohol Retail Permit – New / Renew (annual)', a: 120000 },
//       { k: 'tempa', l: 'Temporary Alcohol Permit (weekly)', a: 1000, unit: 'weeks' },
//       { k: 'shisha', l: 'Shisha Permit (annual)', a: 10000 },
//       { k: 'temps', l: 'Temporary Shisha Permit (weekly)', a: 1000, unit: 'weeks' },
//       { k: 'amenda', l: 'Alcohol Amendment Application', a: 1000 },
//       { k: 'amends', l: 'Shisha Amendment Application', a: 1000 },
//     ],
//   },
//   {
//     key: 'permits', title: 'Permits – Other Permit Services', qty: true, items: [
//       { k: 'hours', l: 'Extended Business Hours Permit (monthly)', a: 367, unit: 'months' },
//       { k: 'ent', l: 'Entertainment Permit (monthly)', a: 367, unit: 'months' },
//       { k: 'events', l: 'Events and Exhibition Permit', a: 367 },
//       { k: 'photo', l: 'Photography Permit (monthly)', a: 367, unit: 'months' },
//       { k: 'sales', l: 'Sales and Promotion Permit (monthly, per permit type)', a: 1000, unit: 'months' },
//       { k: 'fitout', l: 'Temporary Fit Out Security Clearance', a: 100 },
//       { k: 'training', l: 'Trainings and Seminar Permit', a: 367 },
//       { k: 'amend', l: 'ADGM Permit Amendment / Cancellation Service Request', a: 0 },
//     ],
//   },
//   { key: 'tcp', title: 'Permits – Temporary Commercial Permit', items: [{ k: 'tcp', l: 'Temporary Commercial Permit', a: null }] },
//   { key: 'late', title: 'Permits – Late Filing Fees', special: 'late' },
// ]

// // Employment visa prices (AED)
// const EMP_PRICE = {
//   'New|Inside UAE|2 years': 4149.66, 'New|Outside UAE|2 years': 3237.39,
//   'New|Inside UAE|1 year': 2744.4, 'New|Outside UAE|1 year': 1936.89,
//   'Renew|2 years': 2310.12, 'Renew|1 year': 1429.62, Transfer: 3237.39,
// }
// // Dependent prices (AED)
// const DEP_ACTIONS = ['New residence visa', 'Renew residence visa', 'New born baby in the UAE', 'Personal visit visa – short term', 'Personal visit visa – long term']
// const DEP_PRICE = {
//   'New residence visa|Outside UAE|Above 18': 2607.39, 'New residence visa|Outside UAE|Below 18': 2094.89,
//   'New residence visa|Inside UAE|Above 18': 3519.74, 'New residence visa|Inside UAE|Below 18': 3007.24,
//   'Renew residence visa|Above 18': 1890.12, 'Renew residence visa|Below 18': 1377.62,
//   'New born baby in the UAE': 1377.62, 'Personal visit visa – short term': 609.42, 'Personal visit visa – long term': 1114.02,
// }
// const empKey = (v) => (v.action === 'Transfer' ? 'Transfer' : v.action === 'Renew' ? `Renew|${v.years}` : `New|${v.where}|${v.years}`)
// const depKey = (v) => (v.action === 'New residence visa' ? `${v.action}|${v.where}|${v.age}` : v.action === 'Renew residence visa' ? `${v.action}|${v.age}` : v.action)

// // ── 4. Family visa ───────────────────────────────────────────────────────────
// const FAMILY = [
//   { k: 'adgm', label: 'Family visa through ADGM' },
//   { k: 'direct', label: 'Family visa directly through immigration', desc: 'Please note: we can also do the family visa directly with immigration.' },
// ]

// const SERVICES = [
//   { k: 'formation', label: 'New ADGM Company Formation', desc: 'Financial, non-financial, retail, SPV, foundation and more' },
//   { k: 'renewal', label: 'Licence Renewal & Annual Filings', desc: 'Licence renewal, data protection, confirmation statement, accounts' },
//   { k: 'post', label: 'Post Registration Services', desc: 'I have a company and need visa-related services' },
//   { k: 'family', label: 'Family Visa', desc: 'Through ADGM or directly through immigration' },
// ]

// const QTY = Array.from({ length: 100 }, (_, i) => i + 1)
// const money = (n, cur) => `${cur} ${n.toLocaleString('en-US', { minimumFractionDigits: cur === 'AED' && n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`

// // ── Small UI pieces ──────────────────────────────────────────────────────────
// function Option({ checked, onClick, title, desc, multi, right }) {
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
//       <span className="flex-1">
//         <span className="block font-semibold text-ink">{title}</span>
//         {desc && <span className="mt-0.5 block text-sm text-body/70">{desc}</span>}
//       </span>
//       {right && <span className="shrink-0 text-sm font-semibold text-brand-800">{right}</span>}
//     </button>
//   )
// }

// function Seg({ label, options, value, onChange }) {
//   return (
//     <div>
//       <p className="mb-1.5 text-[13px] font-semibold text-ink/70">{label}</p>
//       <div className="flex flex-wrap gap-2">
//         {options.map((o) => (
//           <button key={o} type="button" onClick={() => onChange(o)} aria-pressed={value === o}
//             className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${value === o ? 'border-brand-600 bg-brand-600 text-white' : 'border-gray-200 bg-white text-ink hover:border-brand-300'}`}>
//             {o}
//           </button>
//         ))}
//       </div>
//     </div>
//   )
// }

// function QtySelect({ value, onChange, label = 'Quantity' }) {
//   return (
//     <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink/70">
//       {label}
//       <select value={value} onChange={(e) => onChange(Number(e.target.value))} className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm text-ink">
//         {QTY.map((n) => <option key={n}>{n}</option>)}
//       </select>
//     </label>
//   )
// }

// // ── The calculator ───────────────────────────────────────────────────────────
// function CostCalculator() {
//   const navigate = useNavigate()
//   const [step, setStep] = useState(0)
//   const [status, setStatus] = useState('idle')
//   const [service, setService] = useState('')
//   const [entity, setEntity] = useState('') // formation / renewal entity type
//   const [renewal, setRenewal] = useState('') // package | dp | cs | accounts
//   const [scope, setScope] = useState('') // branch | main
//   const [family, setFamily] = useState('')
//   const [open, setOpen] = useState({}) // post-registration sections that are ticked
//   const [picked, setPicked] = useState({}) // { sectionKey: { itemKey: qty } }
//   const [emp, setEmp] = useState({ qty: 1, action: 'New', where: 'Inside UAE', years: '2 years' })
//   const [dep, setDep] = useState({ qty: 1, action: 'New residence visa', where: 'Inside UAE', age: 'Above 18' })
//   const [late, setLate] = useState({ when: 'Within 30 days', months: 1 })
//   const [c, setC] = useState({ name: '', reach: '', nationality: '', contactBy: '', notes: '', website: '' })

//   const reset = () => { setEntity(''); setRenewal(''); setScope(''); setFamily('') }
//   const chooseService = (k) => { if (k !== service) reset(); setService(k) }

//   // Steps change with the chosen service
//   const steps = useMemo(() => {
//     const s = [{ id: 'service', title: 'Service' }]
//     if (service === 'formation') s.push({ id: 'entity', title: 'Company type' })
//     if (service === 'renewal') {
//       s.push({ id: 'renewal', title: 'Renewal type' })
//       if (renewal === 'package') s.push({ id: 'scope', title: 'Branch or main' }, { id: 'entity', title: 'Company type' })
//     }
//     if (service === 'post') s.push({ id: 'post', title: 'Services' })
//     if (service === 'family') s.push({ id: 'family', title: 'Family visa' })
//     s.push({ id: 'contact', title: 'Contact' })
//     return s
//   }, [service, renewal])
//   const current = steps[Math.min(step, steps.length - 1)]
//   const total = service ? steps.length : 3

//   // ── Estimate (lines + total) ──
//   const est = useMemo(() => {
//     if (service === 'formation' || (service === 'renewal' && renewal === 'package')) {
//       const e = ENTITIES.find((x) => x.k === entity)
//       if (!e || (service === 'renewal' && !scope)) return null
//       const lines = service === 'renewal' && scope === 'branch' ? BRANCH[e.k] : e.lines
//       return { cur: 'USD', title: `${e.label}${service === 'renewal' ? ` – ${scope === 'branch' ? 'Branch' : 'Main (parent company)'} renewal` : ''}`, lines: lines.map(([l, a]) => ({ l, a })) }
//     }
//     if (service === 'renewal') {
//       const r = RENEWALS.find((x) => x.k === renewal)
//       return r?.lines ? { cur: 'USD', title: r.label, lines: r.lines.map(([l, a]) => ({ l, a })) } : null
//     }
//     if (service === 'post') {
//       const lines = []
//       for (const s of SECTIONS) {
//         if (!open[s.key]) continue
//         if (s.special === 'emp') lines.push({ l: `Employment visa – ${emp.action === 'Transfer' ? 'Transfer' : emp.action === 'Renew' ? `Renew, ${emp.years}` : `New, ${emp.where}, ${emp.years}`}`, a: EMP_PRICE[empKey(emp)], q: emp.qty })
//         else if (s.special === 'dep') {
//           const d = dep.action === 'New residence visa' ? `New residence visa, ${dep.where}, ${dep.age}` : dep.action === 'Renew residence visa' ? `Renew residence visa, ${dep.age}` : dep.action
//           lines.push({ l: `Dependent – ${d}`, a: DEP_PRICE[depKey(dep)], q: dep.qty })
//         } else if (s.special === 'late') {
//           lines.push(late.when === 'Within 30 days'
//             ? { l: 'Late filing – within 30 days of permit expiry', a: 0 }
//             : { l: 'Late filing – after 30 days of permit expiry (per month, up to 3 months)', a: 500, q: late.months, unit: 'months' })
//         } else {
//           for (const it of s.items) {
//             const q = picked[s.key]?.[it.k]
//             if (q) lines.push({ l: it.l, a: it.a, q: s.qty ? q : 1, unit: it.unit })
//           }
//         }
//       }
//       // E-channel account → matching establishment card is added automatically
//       if (open.ech) {
//         for (const k of ['new', 'renew', 'cancel']) {
//           if (picked.ech?.[k] && !(open.est && picked.est?.[k])) {
//             const card = EST.find((x) => x.k === k)
//             lines.push({ l: `${card.l} (added with e-channel account)`, a: card.a, auto: true })
//           }
//         }
//       }
//       return lines.length ? { cur: 'AED', title: 'Post-registration services', lines } : null
//     }
//     return null
//   }, [service, entity, renewal, scope, open, picked, emp, dep, late])

//   const lineTotal = (x) => (x.a == null ? 0 : x.a * (x.q || 1))
//   const sum = est ? est.lines.reduce((t, x) => t + lineTotal(x), 0) : 0
//   const hasQuoteOnly = est?.lines.some((x) => x.a == null)
//   const usdTotal = est ? (est.cur === 'USD' ? sum : sum / USD_TO_AED) : 0

//   // ── Can the visitor go to the next step? ──
//   const postValid = Object.entries(open).some(([k, on]) => on && (SECTIONS.find((s) => s.key === k).special || Object.values(picked[k] || {}).some(Boolean)))
//   const canNext = {
//     service: !!service,
//     entity: !!entity,
//     renewal: !!renewal,
//     scope: !!scope,
//     post: postValid,
//     family: !!family,
//     contact: true,
//   }[current.id]

//   // ── Contact validation ──
//   const reach = c.reach.trim()
//   const isEmail = reach.includes('@')
//   const reachOk = isEmail ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reach) : reach.replace(/\D/g, '').length >= 7

//   const togglePick = (sec, k) =>
//     setPicked((p) => ({ ...p, [sec]: { ...(p[sec] || {}), [k]: p[sec]?.[k] ? 0 : 1 } }))
//   const setPickQty = (sec, k, q) => setPicked((p) => ({ ...p, [sec]: { ...(p[sec] || {}), [k]: q } }))

//   async function onSubmit(e) {
//     e.preventDefault()
//     if (c.website) return // honeypot
//     if (!c.name.trim() || !reachOk) return
//     if (window.gtag) window.gtag('event', 'generate_lead', { method: 'cost_calculator', service })

//     const svc = SERVICES.find((s) => s.k === service)
//     const answers = {}
//     if (service === 'family') answers['Family visa'] = FAMILY.find((f) => f.k === family)?.label
//     if (service === 'renewal') answers['Renewal type'] = RENEWALS.find((r) => r.k === renewal)?.label
//     if (service === 'renewal' && renewal === 'package') answers['Branch or main'] = scope === 'branch' ? 'Branch' : 'Main (parent company)'
//     if (entity) answers['Company type'] = ENTITIES.find((x) => x.k === entity)?.label
//     if (est) {
//       answers['Selected fees'] = est.lines
//         .map((x) => `${x.l}${x.q > 1 ? ` × ${x.q}` : ''}: ${x.a == null ? 'in quote' : money(lineTotal(x), est.cur)}`)
//         .join(' | ')
//       answers['Estimated ADGM fees'] = `${money(sum, est.cur)}${est.cur === 'AED' ? ' (incl. VAT)' : ` (≈ ${money(Math.round(sum * USD_TO_AED), 'AED')})`}`
//     }

//     const lead = {
//       name: c.name.trim(),
//       phone: isEmail ? null : reach,
//       email: isEmail ? reach : null,
//       nationality: c.nationality.trim() || null,
//       contact_by: c.contactBy || null,
//       service: svc.label,
//       answers,
//       description: c.notes.trim() || null,
//       estimate_usd: est ? Math.round(usdTotal) : null,
//     }

//     const hasSupabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
//     if (!hasSupabase) {
//       const text = [`Hello Bayana, I used your cost calculator.`, `Name: ${lead.name}`, `Contact: ${reach}`, `Service: ${svc.label}`, ...Object.entries(answers).map(([q, v]) => `${q}: ${v}`), c.notes].filter(Boolean).join('\n')
//       window.open(whatsappLink(text), '_blank', 'noopener')
//       navigate('/thank-you')
//       return
//     }
//     setStatus('sending')
//     const { supabase } = await import('../supabaseClient')
//     const { error } = await supabase.from('cost_estimates').insert(lead)
//     if (error) {
//       console.error(error)
//       setStatus('error')
//       return
//     }
//     navigate('/thank-you')
//   }

//   const crumbs = [{ name: 'Home', path: '/' }, { name: 'Cost Calculator', path: '/cost-calculator' }]
//   const input = 'input normal-case tracking-normal'
//   const label = 'grid gap-1.5 text-[13px] font-semibold uppercase tracking-wide text-ink/70'
//   const h = 'mb-3 font-display text-xl font-bold text-ink'
//   const isLast = current.id === 'contact'

//   return (
//     <div className="App">
//       <SEO
//         title="ADGM Fees Calculator: Setup, Renewal & Visa Costs | Bayana"
//         description="Calculate ADGM government fees for company formation, licence renewal, establishment card, e-channels and employment or dependent visas, then get a quote."
//         path="/cost-calculator"
//         schema={[breadcrumbSchema(crumbs)]}
//       />
//       <Navbar />
//       <main id="main">
//         <PageHero title="ADGM Cost Calculator">
//           <p className="lead max-w-2xl !text-center">See ADGM's government fees for company setup, licence renewal and visa services in a few clicks, then get a full quote from our team on Al Reem Island.</p>
//         </PageHero>

//         <section className="section container">
//           <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_330px]">
//             <form
//               onSubmit={(e) => (isLast ? onSubmit(e) : (e.preventDefault(), canNext && setStep(step + 1)))}
//               className="rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-7 md:p-8"
//             >
//               {/* Progress */}
//               <div className="mb-6">
//                 <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-[.12em] text-body/60">
//                   <span>Step {step + 1} of {total}</span>
//                   <span className="text-brand-700">{current.title}</span>
//                 </div>
//                 <div className="h-2 overflow-hidden rounded-full bg-gray-100">
//                   <div className="h-full rounded-full bg-brand-600 transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }} />
//                 </div>
//               </div>

//               {current.id === 'service' && (
//                 <fieldset className="grid gap-3">
//                   <legend className={h}>What do you need help with?</legend>
//                   {SERVICES.map((s) => <Option key={s.k} title={s.label} desc={s.desc} checked={service === s.k} onClick={() => chooseService(s.k)} />)}
//                 </fieldset>
//               )}

//               {current.id === 'renewal' && (
//                 <fieldset className="grid gap-3">
//                   <legend className={h}>What do you need to renew or file?</legend>
//                   {RENEWALS.map((r) => (
//                     <Option key={r.k} title={r.label} desc={r.desc} checked={renewal === r.k}
//                       right={r.lines ? money(r.lines[0][1], 'USD') : null}
//                       onClick={() => { setRenewal(r.k); if (r.k !== 'package') { setScope(''); setEntity('') } }} />
//                   ))}
//                 </fieldset>
//               )}

//               {current.id === 'scope' && (
//                 <fieldset className="grid gap-3">
//                   <legend className={h}>Is it a branch or the main (parent) company?</legend>
//                   <Option title="Branch" desc="No name reservation or incorporation application fee" checked={scope === 'branch'} onClick={() => setScope('branch')} />
//                   <Option title="Main (Parent Company)" checked={scope === 'main'} onClick={() => setScope('main')} />
//                 </fieldset>
//               )}

//               {current.id === 'entity' && (
//                 <fieldset className="grid gap-2.5 sm:grid-cols-2">
//                   <legend className={h}>{service === 'renewal' ? 'Which type of company?' : 'Which type of company do you want to set up?'}</legend>
//                   {ENTITIES.map((e) => {
//                     const lines = service === 'renewal' && scope === 'branch' ? BRANCH[e.k] : e.lines
//                     return <Option key={e.k} title={e.label} right={money(lines.reduce((t, [, a]) => t + a, 0), 'USD')} checked={entity === e.k} onClick={() => setEntity(e.k)} />
//                   })}
//                 </fieldset>
//               )}

//               {current.id === 'post' && (
//                 <div className="grid gap-3">
//                   <p className={h}>Which services do you need? <span className="block text-sm font-normal text-body/70">Tick as many as you like.</span></p>
//                   {SECTIONS.map((s) => (
//                     <div key={s.key} className={`rounded-2xl border ${open[s.key] ? 'border-brand-300 bg-brand-50/40' : 'border-gray-200'}`}>
//                       <Option multi title={s.title} checked={!!open[s.key]} onClick={() => setOpen((o) => ({ ...o, [s.key]: !o[s.key] }))} />
//                       {open[s.key] && (
//                         <div className="grid gap-2 px-3.5 pb-4 pt-1">
//                           {s.note && <p className="flex items-start gap-2 text-sm text-body/70"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{s.note}</p>}

//                           {s.items && s.items.map((it) => {
//                             const q = picked[s.key]?.[it.k] || 0
//                             return (
//                               <div key={it.k} className="grid gap-2">
//                                 <Option multi title={it.l} checked={!!q} right={it.a == null ? 'In quote' : money(it.a, 'AED')} onClick={() => togglePick(s.key, it.k)} />
//                                 {s.qty && q > 0 && <div className="pl-9"><QtySelect value={q} label={it.unit ? `Number of ${it.unit}` : 'Quantity'} onChange={(n) => setPickQty(s.key, it.k, n)} /></div>}
//                               </div>
//                             )
//                           })}

//                           {s.special === 'emp' && (
//                             <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
//                               <QtySelect label="Number of visas" value={emp.qty} onChange={(n) => setEmp({ ...emp, qty: n })} />
//                               <Seg label="Service" options={['New', 'Renew', 'Transfer']} value={emp.action} onChange={(v) => setEmp({ ...emp, action: v })} />
//                               {emp.action === 'New' && <Seg label="Where is the employee now?" options={['Inside UAE', 'Outside UAE']} value={emp.where} onChange={(v) => setEmp({ ...emp, where: v })} />}
//                               {emp.action !== 'Transfer' && <Seg label="Visa validity" options={['2 years', '1 year']} value={emp.years} onChange={(v) => setEmp({ ...emp, years: v })} />}
//                               <p className="text-sm font-semibold text-brand-800">{money(EMP_PRICE[empKey(emp)], 'AED')} per visa × {emp.qty} = {money(EMP_PRICE[empKey(emp)] * emp.qty, 'AED')}</p>
//                             </div>
//                           )}

//                           {s.special === 'dep' && (
//                             <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
//                               <QtySelect label="Number of visas" value={dep.qty} onChange={(n) => setDep({ ...dep, qty: n })} />
//                               <Seg label="Service" options={DEP_ACTIONS} value={dep.action} onChange={(v) => setDep({ ...dep, action: v })} />
//                               {dep.action === 'New residence visa' && <Seg label="Where is the dependent now?" options={['Inside UAE', 'Outside UAE']} value={dep.where} onChange={(v) => setDep({ ...dep, where: v })} />}
//                               {(dep.action === 'New residence visa' || dep.action === 'Renew residence visa') && <Seg label="Age" options={['Above 18', 'Below 18']} value={dep.age} onChange={(v) => setDep({ ...dep, age: v })} />}
//                               <p className="text-sm font-semibold text-brand-800">{money(DEP_PRICE[depKey(dep)], 'AED')} per visa × {dep.qty} = {money(DEP_PRICE[depKey(dep)] * dep.qty, 'AED')}</p>
//                             </div>
//                           )}

//                           {s.special === 'late' && (
//                             <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
//                               <Seg label="When will the expired annual commercial permit be renewed?" options={['Within 30 days', 'After 30 days']} value={late.when} onChange={(v) => setLate({ ...late, when: v })} />
//                               {late.when === 'After 30 days' && <Seg label="Months late (AED 500 per month, up to 3 months)" options={['1', '2', '3']} value={String(late.months)} onChange={(v) => setLate({ ...late, months: Number(v) })} />}
//                               <p className="text-sm font-semibold text-brand-800">{late.when === 'Within 30 days' ? 'AED 0' : money(500 * late.months, 'AED')}</p>
//                             </div>
//                           )}
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               )}

//               {current.id === 'family' && (
//                 <fieldset className="grid gap-3">
//                   <legend className={h}>How would you like to do the family visa?</legend>
//                   {FAMILY.map((f) => <Option key={f.k} title={f.label} desc={f.desc} checked={family === f.k} onClick={() => { setFamily(f.k); setStep(step + 1) }} />)}
//                 </fieldset>
//               )}

//               {current.id === 'contact' && (
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   <p className="font-display text-xl font-bold text-ink sm:col-span-2">Where should we send your full quote?</p>
//                   <label className={label}>Full name *
//                     <input required className={input} value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} autoComplete="name" placeholder="Your name" />
//                   </label>
//                   <label className={label}>Email or phone / WhatsApp *
//                     <input required className={input} value={c.reach} onChange={(e) => setC({ ...c, reach: e.target.value })} placeholder="you@company.com or +971…" />
//                     {reach && !reachOk && <span className="text-xs font-medium normal-case tracking-normal text-red-600">Please enter a valid email or phone number.</span>}
//                   </label>
//                   <label className={label}>Nationality
//                     <input className={input} value={c.nationality} onChange={(e) => setC({ ...c, nationality: e.target.value })} placeholder="e.g. Indian, British" />
//                   </label>
//                   <fieldset className="grid gap-1.5">
//                     <legend className="mb-1.5 text-[13px] font-semibold uppercase tracking-wide text-ink/70">Preferred contact</legend>
//                     <div className="grid grid-cols-3 gap-2">
//                       {['WhatsApp', 'Call', 'Email'].map((o) => (
//                         <button key={o} type="button" onClick={() => setC({ ...c, contactBy: c.contactBy === o ? '' : o })}
//                           className={`rounded-xl border px-2 py-2.5 text-sm font-semibold ${c.contactBy === o ? 'border-brand-600 bg-brand-50 text-brand-800' : 'border-gray-200 text-ink'}`}>{o}</button>
//                       ))}
//                     </div>
//                   </fieldset>
//                   <label className={`${label} sm:col-span-2`}>Anything else? (optional)
//                     <textarea rows="3" className={`${input} resize-none`} value={c.notes} onChange={(e) => setC({ ...c, notes: e.target.value })} placeholder="Tell us about your business activity and any other information you want to share" />
//                   </label>
//                   <input type="text" name="website" tabIndex="-1" autoComplete="off" value={c.website} onChange={(e) => setC({ ...c, website: e.target.value })} className="hidden" aria-hidden="true" />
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
//                   <button type="submit" disabled={status === 'sending' || !c.name.trim() || !reachOk} className="btn-primary !min-h-[44px] disabled:opacity-50"><Send className="h-4 w-4" /> {status === 'sending' ? 'Sending…' : 'Get my full quote'}</button>
//                 )}
//               </div>
//             </form>

//             {/* Live estimate */}
//             <aside className="h-fit rounded-3xl bg-brand-950 p-6 text-brand-50/80 lg:sticky lg:top-24" aria-live="polite">
//               <p className="flex items-center gap-2 font-display text-lg font-bold text-white"><Calculator className="h-5 w-5 text-brand-300" /> Your estimate</p>
//               {est ? (
//                 <>
//                   <p className="mt-3 text-sm font-semibold text-white">{est.title}</p>
//                   <ul className="mt-3 max-h-[340px] space-y-2.5 overflow-y-auto pr-1 text-[13px]">
//                     {est.lines.map((x, i) => (
//                       <li key={i} className="flex justify-between gap-3">
//                         <span>{x.l}{x.q > 1 ? ` × ${x.q}` : ''}</span>
//                         <span className="shrink-0 font-semibold text-white">{x.a == null ? 'In quote' : money(lineTotal(x), est.cur)}</span>
//                       </li>
//                     ))}
//                   </ul>
//                   <div className="mt-4 border-t border-white/15 pt-4">
//                     <p className="text-xs uppercase tracking-[.12em] text-brand-300">ADGM fees{est.cur === 'AED' ? ' (incl. VAT)' : ''}</p>
//                     <p className="mt-1 font-display text-3xl font-extrabold text-white">{money(sum, est.cur)}</p>
//                     <p className="text-sm">≈ {est.cur === 'USD' ? money(Math.round(sum * USD_TO_AED), 'AED') : money(Math.round(sum / USD_TO_AED), 'USD')}</p>
//                     {hasQuoteOnly && <p className="mt-2 text-xs">Items marked "In quote" are confirmed by our team.</p>}
//                   </div>
//                 </>
//               ) : (
//                 <p className="mt-4 text-sm">
//                   {service === 'family'
//                     ? 'Family visa fees depend on your case. Share your details and our team will send an exact quote.'
//                     : service ? 'Make your selection to see ADGM’s fees here.' : 'Choose a service to get started.'}
//                 </p>
//               )}
//               <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm">
//                 <p className="flex items-center gap-2 font-semibold text-white"><CircleCheck className="h-4 w-4 text-brand-300" /> Bayana service fee</p>
//                 <p className="mt-1">Added in your personal quote.</p>
//               </div>
//               <p className="mt-4 text-[11px] leading-relaxed text-brand-50/60">Government fees as per ADGM's published fee schedules and may change. This is an estimate, not a quote.</p>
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
import { ArrowLeft, ArrowRight, Building2, Calculator, Check, ChevronDown, CircleCheck, FileCheck2, Info, RefreshCw, Send, ShieldCheck, Users } from 'lucide-react'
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
const SERVICE_ICON = { formation: Building2, renewal: RefreshCw, post: FileCheck2, family: Users }

function Option({ checked, onClick, title, desc, multi, right, icon: Icon, size = 'md' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={checked}
      className={`group relative flex w-full items-start gap-3 rounded-2xl border text-left transition duration-200 ${size === 'lg' ? 'p-4 sm:p-5' : 'p-3.5'} ${checked
        ? 'border-brand-600 bg-gradient-to-br from-brand-50 to-white shadow-[0_8px_24px_-12px_rgba(22,163,74,.55)] ring-1 ring-brand-600'
        : 'border-gray-200 bg-white hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md'}`}
    >
      {Icon ? (
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${checked ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700 group-hover:bg-brand-100'}`}>
          <Icon className="h-5 w-5" />
        </span>
      ) : (
        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 transition ${multi ? 'rounded-md' : 'rounded-full'} ${checked ? 'border-brand-600 bg-brand-600' : 'border-gray-300 group-hover:border-brand-400'}`}>
          {checked && (multi ? <Check className="h-3.5 w-3.5 text-white" /> : <span className="h-2 w-2 rounded-full bg-white" />)}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className={`block font-semibold leading-snug text-ink ${size === 'lg' ? 'text-[15.5px]' : 'text-[14.5px]'}`}>{title}</span>
        {desc && <span className="mt-0.5 block text-[13px] leading-snug text-body/70">{desc}</span>}
      </span>
      {right && <span className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[12.5px] font-bold ${checked ? 'bg-brand-600 text-white' : 'bg-gray-100 text-brand-800'}`}>{right}</span>}
      {Icon && checked && <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white"><Check className="h-3 w-3" /></span>}
    </button>
  )
}

function Seg({ label, options, value, onChange }) {
  return (
    <div>
      <p className="mb-2 text-[12.5px] font-bold uppercase tracking-[.08em] text-ink/60">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" onClick={() => onChange(o)} aria-pressed={value === o}
            className={`rounded-full border px-4 py-2 text-[13.5px] font-semibold transition ${value === o ? 'border-brand-600 bg-brand-600 text-white shadow-[0_6px_16px_-8px_rgba(22,163,74,.8)]' : 'border-gray-200 bg-white text-ink hover:border-brand-400 hover:bg-brand-50'}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

function QtySelect({ value, onChange, label = 'Quantity' }) {
  return (
    <label className="inline-flex flex-wrap items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[.08em] text-ink/60">
      {label}
      <span className="relative">
        <select value={value} onChange={(e) => onChange(Number(e.target.value))} className="appearance-none rounded-xl border border-gray-200 bg-white py-2 pl-3.5 pr-9 text-sm font-semibold normal-case tracking-normal text-ink outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
          {QTY.map((n) => <option key={n}>{n}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-body/50" />
      </span>
    </label>
  )
}

// Step dots at the top of the form
function Stepper({ steps, step }) {
  return (
    <ol className="flex items-center gap-1.5 sm:gap-2" aria-label="Progress">
      {steps.map((s, i) => {
        const done = i < step
        const now = i === step
        return (
          <li key={s.id} className={`flex min-w-0 items-center gap-1.5 sm:gap-2 ${i < steps.length - 1 ? 'flex-1' : ''}`}>
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${done ? 'bg-brand-600 text-white' : now ? 'bg-white text-brand-800 ring-2 ring-brand-600' : 'bg-gray-100 text-body/50'}`}>
              {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </span>
            <span className={`hidden truncate text-[12.5px] font-semibold md:block ${now ? 'text-ink' : 'text-body/50'}`}>{s.title}</span>
            {i < steps.length - 1 && <span className={`h-0.5 min-w-[12px] flex-1 rounded-full ${done ? 'bg-brand-600' : 'bg-gray-200'}`} />}
          </li>
        )
      })}
    </ol>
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
  const h = 'mb-4 font-display text-xl font-bold text-ink sm:text-[1.4rem]'
  const isLast = current.id === 'contact'

  // Mini estimate shown at the top of the form on phones / tablets
  const miniTotal = est ? money(sum, est.cur) : null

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

        <section className="relative bg-gradient-to-b from-white via-brand-50/40 to-white py-10 md:py-14">
          <div className="container">
            <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-8">
              {/* ── Form card ── */}
              <form
                onSubmit={(e) => (isLast ? onSubmit(e) : (e.preventDefault(), canNext && setStep(step + 1)))}
                className="relative min-w-0 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_-30px_rgba(6,78,59,.35)] ring-1 ring-black/5"
              >
                {/* Card header */}
                <div className="border-b border-gray-100 bg-gradient-to-r from-brand-50 via-white to-white px-5 pb-5 pt-5 sm:px-8 sm:pt-7">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <p className="text-[11.5px] font-bold uppercase tracking-[.14em] text-brand-700">Step {step + 1} of {total} · {current.title}</p>
                    {miniTotal && (
                      <span className="rounded-full bg-brand-600 px-3 py-1 text-[12.5px] font-bold text-white lg:hidden">{miniTotal}</span>
                    )}
                  </div>
                  {service ? <Stepper steps={steps} step={step} /> : (
                    <div className="h-1.5 overflow-hidden rounded-full bg-gray-100"><div className="h-full w-1/3 rounded-full bg-brand-600" /></div>
                  )}
                </div>

                {/* Step content */}
                <div key={current.id} className="animate-fade-up px-5 py-6 sm:px-8 sm:py-8">
                  {current.id === 'service' && (
                    <fieldset>
                      <legend className={h}>What do you need help with?</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {SERVICES.map((s) => <Option key={s.k} size="lg" icon={SERVICE_ICON[s.k]} title={s.label} desc={s.desc} checked={service === s.k} onClick={() => chooseService(s.k)} />)}
                      </div>
                    </fieldset>
                  )}

                  {current.id === 'renewal' && (
                    <fieldset>
                      <legend className={h}>What do you need to renew or file?</legend>
                      <div className="grid gap-3">
                        {RENEWALS.map((r) => (
                          <Option key={r.k} title={r.label} desc={r.desc} checked={renewal === r.k}
                            right={r.lines ? money(r.lines[0][1], 'USD') : null}
                            onClick={() => { setRenewal(r.k); if (r.k !== 'package') { setScope(''); setEntity('') } }} />
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {current.id === 'scope' && (
                    <fieldset>
                      <legend className={h}>Is it a branch or the main (parent) company?</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Option size="lg" title="Branch" desc="No name reservation or incorporation application fee" checked={scope === 'branch'} onClick={() => setScope('branch')} />
                        <Option size="lg" title="Main (Parent Company)" desc="Full fee schedule" checked={scope === 'main'} onClick={() => setScope('main')} />
                      </div>
                    </fieldset>
                  )}

                  {current.id === 'entity' && (
                    <fieldset>
                      <legend className={h}>{service === 'renewal' ? 'Which type of company?' : 'Which type of company do you want to set up?'}</legend>
                      <div className="grid gap-2.5 md:grid-cols-2">
                        {ENTITIES.map((e) => {
                          const lines = service === 'renewal' && scope === 'branch' ? BRANCH[e.k] : e.lines
                          return <Option key={e.k} title={e.label} right={money(lines.reduce((t, [, a]) => t + a, 0), 'USD')} checked={entity === e.k} onClick={() => setEntity(e.k)} />
                        })}
                      </div>
                    </fieldset>
                  )}

                  {current.id === 'post' && (
                    <div>
                      <p className={h}>Which services do you need?</p>
                      <p className="-mt-2 mb-4 text-sm text-body/70">Tick as many as you like. Each section opens to show its options.</p>
                      <div className="grid gap-3">
                        {SECTIONS.map((s) => {
                          const isOpen = !!open[s.key]
                          const count = s.special ? (isOpen ? 1 : 0) : Object.values(picked[s.key] || {}).filter(Boolean).length
                          return (
                            <div key={s.key} className={`overflow-hidden rounded-2xl border transition ${isOpen ? 'border-brand-300 bg-brand-50/50 shadow-sm' : 'border-gray-200 bg-white hover:border-brand-200'}`}>
                              <button type="button" onClick={() => setOpen((o) => ({ ...o, [s.key]: !o[s.key] }))} aria-expanded={isOpen}
                                className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
                                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${isOpen ? 'border-brand-600 bg-brand-600' : 'border-gray-300'}`}>
                                  {isOpen && <Check className="h-3.5 w-3.5 text-white" />}
                                </span>
                                <span className="flex-1 font-semibold text-ink">{s.title}</span>
                                {count > 0 && !s.special && <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-bold text-white">{count}</span>}
                                <ChevronDown className={`h-4 w-4 shrink-0 text-body/50 transition ${isOpen ? 'rotate-180' : ''}`} />
                              </button>
                              {isOpen && (
                                <div className="grid gap-2 border-t border-brand-100 px-3 pb-4 pt-3 sm:px-4">
                                  {s.note && <p className="flex items-start gap-2 rounded-xl bg-white px-3 py-2 text-[13px] text-body/80 ring-1 ring-brand-100"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{s.note}</p>}

                                  {s.items && s.items.map((it) => {
                                    const q = picked[s.key]?.[it.k] || 0
                                    return (
                                      <div key={it.k} className="grid gap-2">
                                        <Option multi title={it.l} checked={!!q} right={it.a == null ? 'In quote' : money(it.a, 'AED')} onClick={() => togglePick(s.key, it.k)} />
                                        {s.qty && q > 0 && <div className="pl-3 sm:pl-9"><QtySelect value={q} label={it.unit ? `Number of ${it.unit}` : 'Quantity'} onChange={(n) => setPickQty(s.key, it.k, n)} /></div>}
                                      </div>
                                    )
                                  })}

                                  {s.special === 'emp' && (
                                    <div className="grid gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/5 sm:p-5">
                                      <QtySelect label="Number of visas" value={emp.qty} onChange={(n) => setEmp({ ...emp, qty: n })} />
                                      <Seg label="Service" options={['New', 'Renew', 'Transfer']} value={emp.action} onChange={(v) => setEmp({ ...emp, action: v })} />
                                      {emp.action === 'New' && <Seg label="Where is the employee now?" options={['Inside UAE', 'Outside UAE']} value={emp.where} onChange={(v) => setEmp({ ...emp, where: v })} />}
                                      {emp.action !== 'Transfer' && <Seg label="Visa validity" options={['2 years', '1 year']} value={emp.years} onChange={(v) => setEmp({ ...emp, years: v })} />}
                                      <p className="rounded-xl bg-brand-50 px-3.5 py-2.5 text-sm font-semibold text-brand-800">{money(EMP_PRICE[empKey(emp)], 'AED')} per visa × {emp.qty} = <span className="font-extrabold">{money(EMP_PRICE[empKey(emp)] * emp.qty, 'AED')}</span></p>
                                    </div>
                                  )}

                                  {s.special === 'dep' && (
                                    <div className="grid gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/5 sm:p-5">
                                      <QtySelect label="Number of visas" value={dep.qty} onChange={(n) => setDep({ ...dep, qty: n })} />
                                      <Seg label="Service" options={DEP_ACTIONS} value={dep.action} onChange={(v) => setDep({ ...dep, action: v })} />
                                      {dep.action === 'New residence visa' && <Seg label="Where is the dependent now?" options={['Inside UAE', 'Outside UAE']} value={dep.where} onChange={(v) => setDep({ ...dep, where: v })} />}
                                      {(dep.action === 'New residence visa' || dep.action === 'Renew residence visa') && <Seg label="Age" options={['Above 18', 'Below 18']} value={dep.age} onChange={(v) => setDep({ ...dep, age: v })} />}
                                      <p className="rounded-xl bg-brand-50 px-3.5 py-2.5 text-sm font-semibold text-brand-800">{money(DEP_PRICE[depKey(dep)], 'AED')} per visa × {dep.qty} = <span className="font-extrabold">{money(DEP_PRICE[depKey(dep)] * dep.qty, 'AED')}</span></p>
                                    </div>
                                  )}

                                  {s.special === 'late' && (
                                    <div className="grid gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/5 sm:p-5">
                                      <Seg label="When will the expired annual commercial permit be renewed?" options={['Within 30 days', 'After 30 days']} value={late.when} onChange={(v) => setLate({ ...late, when: v })} />
                                      {late.when === 'After 30 days' && <Seg label="Months late (AED 500 per month, up to 3 months)" options={['1', '2', '3']} value={String(late.months)} onChange={(v) => setLate({ ...late, months: Number(v) })} />}
                                      <p className="rounded-xl bg-brand-50 px-3.5 py-2.5 text-sm font-extrabold text-brand-800">{late.when === 'Within 30 days' ? 'AED 0' : money(500 * late.months, 'AED')}</p>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {current.id === 'family' && (
                    <fieldset>
                      <legend className={h}>How would you like to do the family visa?</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {FAMILY.map((f) => <Option key={f.k} size="lg" icon={Users} title={f.label} desc={f.desc} checked={family === f.k} onClick={() => { setFamily(f.k); setStep(step + 1) }} />)}
                      </div>
                    </fieldset>
                  )}

                  {current.id === 'contact' && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <p className={h}>Where should we send your full quote?</p>
                        <p className="-mt-2 text-sm text-body/70">Our team replies within one working day.</p>
                      </div>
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
                              className={`rounded-xl border px-2 py-2.5 text-sm font-semibold transition ${c.contactBy === o ? 'border-brand-600 bg-brand-600 text-white' : 'border-gray-200 text-ink hover:border-brand-400 hover:bg-brand-50'}`}>{o}</button>
                          ))}
                        </div>
                      </fieldset>
                      <label className={`${label} sm:col-span-2`}>Anything else? (optional)
                        <textarea rows="3" className={`${input} resize-none`} value={c.notes} onChange={(e) => setC({ ...c, notes: e.target.value })} placeholder="Tell us about your business activity and any other information you want to share" />
                      </label>
                      <input type="text" name="website" tabIndex="-1" autoComplete="off" value={c.website} onChange={(e) => setC({ ...c, website: e.target.value })} className="hidden" aria-hidden="true" />
                      {status === 'error' && <p className="text-sm text-red-600 sm:col-span-2">Something went wrong. Please WhatsApp us instead.</p>}
                      <p className="flex items-center gap-1.5 text-xs text-body/70 sm:col-span-2"><ShieldCheck className="h-4 w-4 text-brand-600" /> Your details are only used to send your quote. See our <a href="/privacy-policy" className="font-semibold text-brand-700">privacy policy</a>.</p>
                    </div>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50/70 px-5 py-4 sm:px-8">
                  {step > 0 ? (
                    <button type="button" onClick={() => setStep(step - 1)} className="btn-outline !min-h-[44px] !px-5"><ArrowLeft className="h-4 w-4" /> Back</button>
                  ) : <span className="text-xs text-body/60">Takes about 1 minute</span>}
                  {!isLast ? (
                    <button type="button" onClick={() => setStep(step + 1)} disabled={!canNext} className="btn-primary !min-h-[44px] !px-6 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0">Next <ArrowRight className="h-4 w-4" /></button>
                  ) : (
                    <button type="submit" disabled={status === 'sending' || !c.name.trim() || !reachOk} className="btn-primary !min-h-[44px] !px-6 disabled:opacity-50"><Send className="h-4 w-4" /> {status === 'sending' ? 'Sending…' : 'Get my full quote'}</button>
                  )}
                </div>
              </form>

              {/* ── Live estimate ── */}
              <aside className="relative h-fit overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-900 via-brand-950 to-brand-950 p-6 text-brand-50/80 shadow-[0_30px_80px_-30px_rgba(6,78,59,.6)] lg:sticky lg:top-24" aria-live="polite">
                <span className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
                <p className="relative flex items-center gap-2.5 font-display text-lg font-bold text-white">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"><Calculator className="h-5 w-5 text-brand-300" /></span>
                  Your estimate
                </p>
                {est ? (
                  <div className="relative">
                    <p className="mt-4 text-sm font-semibold text-white">{est.title}</p>
                    <ul className="mt-3 max-h-[300px] space-y-2.5 overflow-y-auto pr-1 text-[13px]">
                      {est.lines.map((x, i) => (
                        <li key={i} className="flex justify-between gap-3 border-b border-white/5 pb-2 last:border-0">
                          <span>{x.l}{x.q > 1 ? ` × ${x.q}` : ''}</span>
                          <span className="shrink-0 font-semibold text-white">{x.a == null ? 'In quote' : money(lineTotal(x), est.cur)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 rounded-2xl bg-white/[.07] p-4 ring-1 ring-white/10">
                      <p className="text-[11px] font-bold uppercase tracking-[.14em] text-brand-300">ADGM fees{est.cur === 'AED' ? ' (incl. VAT)' : ''}</p>
                      <p className="mt-1 font-display text-[2rem] font-extrabold leading-tight text-white">{money(sum, est.cur)}</p>
                      <p className="text-sm">≈ {est.cur === 'USD' ? money(Math.round(sum * USD_TO_AED), 'AED') : money(Math.round(sum / USD_TO_AED), 'USD')}</p>
                      {hasQuoteOnly && <p className="mt-2 text-xs">Items marked "In quote" are confirmed by our team.</p>}
                    </div>
                  </div>
                ) : (
                  <div className="relative mt-4 rounded-2xl border border-dashed border-white/15 p-5 text-center text-sm">
                    {service === 'family'
                      ? 'Family visa fees depend on your case. Share your details and our team will send an exact quote.'
                      : service ? 'Make your selection to see ADGM’s fees here.' : 'Choose a service to get started.'}
                  </div>
                )}
                <div className="relative mt-4 flex items-start gap-3 rounded-2xl bg-white/5 p-4 text-sm">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                  <p><span className="font-semibold text-white">Bayana service fee</span><br />Added in your personal quote.</p>
                </div>
                <p className="relative mt-4 text-[11px] leading-relaxed text-brand-50/55">Government fees as per ADGM's published fee schedules and may change. This is an estimate, not a quote.</p>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default CostCalculator
