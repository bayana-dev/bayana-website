// import { useEffect, useRef, useState } from 'react'
// import { Link } from 'react-router-dom'
// import { ArrowRight, Bot, Calculator, ExternalLink, LayoutGrid, Mail, MessageCircle, Phone, Send, X } from 'lucide-react'
// import { business, services, whatsappLink } from '../siteConfig'
// import { WhatsAppIcon } from './Icons'

// // ─────────────────────────────────────────────────────────────────────────────
// // Bayana AI chat assistant (floating button above the WhatsApp bubble).
// // Flow: welcome → service buttons → tap a service for a short overview →
// // "Get full details" shows every contact option (WhatsApp, phone, email, contact page).
// // Free-text questions go to the Python backend on Railway: VITE_CHAT_API_URL (set in Vercel).
// // ─────────────────────────────────────────────────────────────────────────────

// const API = (import.meta.env.VITE_CHAT_API_URL || '').replace(/\/$/, '')

// // TESTING SWITCH
// // false = hidden from visitors. Your team opens www.bayana.ae/?chat=1 to test it (full screen).
// // true  = live for everyone as the small chat bubble above WhatsApp.
// const LIVE = true

// const WELCOME = "Hi! I'm Bayana's assistant 👋 Here are the services Bayana provides in ADGM, Abu Dhabi. Tap one for a quick overview, or type your question below."

// // Service buttons, grouped like the website menu
// const GROUPS = ['Company Setup', 'Corporate Services', 'Visa & Office', 'Legal & Documents', 'Other']
// const GROUP_LABEL = { 'Corporate Services': 'Corporate & Compliance Services', 'Visa & Office': 'Visa & Office Solutions', 'Legal & Documents': 'Legal & Document Services', Other: 'Other UAE setups' }
// const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]))

// // Turn plain text into text + clickable links (bayana.ae links open inside the site)
// function RichText({ text, onNavigate }) {
//   const parts = text.split(/(https?:\/\/[^\s)]+)/g)
//   return parts.map((p, i) => {
//     if (!/^https?:\/\//.test(p)) return <span key={i}>{p.replace(/\*\*/g, '')}</span>
//     const clean = p.replace(/[.,]+$/, '')
//     const internal = clean.match(/^https?:\/\/(www\.)?bayana\.ae(\/[^\s]*)?$/i)
//     if (internal) {
//       const to = internal[2] || '/'
//       return <Link key={i} to={to} onClick={onNavigate} className="font-semibold text-brand-700 underline underline-offset-2">{to === '/' ? 'bayana.ae' : to}</Link>
//     }
//     return <a key={i} href={clean} target="_blank" rel="noopener" className="font-semibold text-brand-700 underline underline-offset-2">{clean.replace(/^https?:\/\//, '')}</a>
//   })
// }

// // All the services as buttons
// function ServiceMenu({ onPick }) {
//   return (
//     <div className="mt-2 space-y-2.5 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
//       {GROUPS.map((g) => {
//         const list = services.filter((s) => s.group === g)
//         if (!list.length) return null
//         return (
//           <div key={g}>
//             <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[.1em] text-body/50">{GROUP_LABEL[g] || g}</p>
//             <div className="flex flex-wrap gap-1.5">
//               {list.map((s) => (
//                 <button key={s.slug} onClick={() => onPick(s)} className="rounded-full border border-brand-200 bg-brand-50/60 px-3 py-1.5 text-left text-[13px] font-medium text-brand-800 transition hover:border-brand-500 hover:bg-brand-100">
//                   {s.short}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// // Buttons under a service overview
// function ServiceActions({ service, onDetails, onMenu, onNavigate }) {
//   return (
//     <div className="mt-2 flex flex-wrap gap-1.5">
//       <button onClick={() => onDetails(service)} className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-1.5 text-[13px] font-semibold text-white hover:bg-brand-700">
//         Get full details <ArrowRight className="h-3.5 w-3.5" />
//       </button>
//       <Link to={`/${service.slug}`} onClick={onNavigate} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink hover:border-brand-400">
//         <ExternalLink className="h-3.5 w-3.5" /> Read full page
//       </Link>
//       <button onClick={onMenu} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink hover:border-brand-400">
//         <LayoutGrid className="h-3.5 w-3.5" /> Other services
//       </button>
//     </div>
//   )
// }

// // Every way to reach Bayana + useful links
// function ContactCard({ service, onNavigate }) {
//   const waText = service
//     ? `Hello Bayana, I'd like full details about ${service.short}.`
//     : 'Hello Bayana, I was chatting with your website assistant and would like more details.'
//   const row = 'flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-ink transition hover:border-brand-400'
//   return (
//     <div className="mt-2 rounded-2xl border border-brand-100 bg-brand-50 p-3">
//       <p className="mb-2 text-[13px] font-semibold text-ink">Contact our team{service ? ` about ${service.short}` : ''}:</p>
//       <div className="grid gap-1.5">
//         <a href={whatsappLink(waText)} target="_blank" rel="noopener" data-track="whatsapp" className="flex items-center gap-2.5 rounded-xl bg-whatsapp px-3 py-2.5 text-sm font-semibold text-white">
//           <WhatsAppIcon className="h-4 w-4" /> WhatsApp: {business.phone}
//         </a>
//         <a href={business.phoneHref} data-track="phone" className={row}>
//           <Phone className="h-4 w-4 text-brand-700" /> <span><b>Call:</b> {business.phone}</span>
//         </a>
//         <a href={`mailto:${business.email}?subject=${encodeURIComponent(service ? `Enquiry: ${service.short}` : 'Website enquiry')}`} data-track="email" className={row}>
//           <Mail className="h-4 w-4 text-brand-700" /> <span><b>Email:</b> {business.email}</span>
//         </a>
//         <Link to="/contact" onClick={onNavigate} className={row}>
//           <MessageCircle className="h-4 w-4 text-brand-700" /> <span><b>Contact page:</b> send us your enquiry</span>
//         </Link>
//         {service && (
//           <Link to={`/${service.slug}`} onClick={onNavigate} className={row}>
//             <ExternalLink className="h-4 w-4 text-brand-700" /> <span><b>Service page:</b> {service.short}</span>
//           </Link>
//         )}
//         <Link to="/cost-calculator" onClick={onNavigate} className={row}>
//           <Calculator className="h-4 w-4 text-brand-700" /> <span><b>Cost calculator:</b> ADGM fee estimate</span>
//         </Link>
//         <p className="pt-1 text-center text-xs text-body/60">{business.unit}, {business.area} · Mon–Fri 9 AM – 5 PM</p>
//       </div>
//     </div>
//   )
// }

// function ChatWidget() {
//   const [open, setOpen] = useState(false)
//   const [testMode, setTestMode] = useState(false)
//   const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME, menu: true }])
//   const [input, setInput] = useState('')
//   const [busy, setBusy] = useState(false)
//   const [topic, setTopic] = useState(null) // last service the visitor looked at
//   const endRef = useRef(null)
//   const inputRef = useRef(null)

//   useEffect(() => {
//     endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
//   }, [messages, busy])
//   useEffect(() => {
//     if (open) setTimeout(() => inputRef.current?.focus(), 150)
//   }, [open])
//   // Team test link: ?chat=1 opens the chat full screen
//   useEffect(() => {
//     if (new URLSearchParams(window.location.search).has('chat')) {
//       setTestMode(true)
//       setOpen(true)
//     }
//   }, [])

//   if (!API) return null // backend not set up yet
//   if (!LIVE && !testMode) return null // hidden until testing is done
//   const full = testMode && !LIVE
//   const closeIfSmall = () => !full && setOpen(false)
//   const add = (...m) => setMessages((prev) => [...prev, ...m])

//   // Ask the AI. `shown` is what appears in the chat, `asked` is what the AI receives.
//   async function ask(shown, asked = shown, service = null) {
//     if (busy) return
//     const history = [...messages, { role: 'user', content: shown, api: asked }]
//     setMessages(history)
//     setBusy(true)
//     if (window.gtag && history.filter((m) => m.role === 'user').length === 1) window.gtag('event', 'chatbot_start')
//     try {
//       const res = await fetch(`${API}/chat`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           messages: history.slice(1).filter((m) => m.content).map((m) => ({ role: m.role, content: m.api || m.content })),
//         }),
//       })
//       const data = await res.json().catch(() => ({}))
//       if (!res.ok) throw new Error(data.detail || 'error')
//       add({ role: 'assistant', content: data.reply, service, contact: data.show_contact ? topic || service || true : null })
//     } catch (err) {
//       // AI not available: still give the visitor something useful
//       if (service) add({ role: 'assistant', content: `${service.short}: ${service.cardText}`, service })
//       else add({ role: 'assistant', content: err.message && err.message !== 'error' ? err.message : "Sorry, I can't answer right now. Our team will be happy to help you directly.", contact: topic || true })
//     } finally {
//       setBusy(false)
//     }
//   }

//   function pickService(s) {
//     setTopic(s)
//     ask(s.short, `Give me a short overview of Bayana's "${s.short}" service: what it covers and who it is for, in 3-4 short bullet points. Do not add [CONTACT].`, s)
//   }

//   function showDetails(s) {
//     add(
//       { role: 'user', content: `Full details about ${s.short}` },
//       { role: 'assistant', content: `Our team will give you the exact requirements, timeline and a quote for ${s.short}. You can reach us any of these ways:`, contact: s },
//     )
//   }

//   const showMenu = () => add({ role: 'assistant', content: 'Here are all the services Bayana provides. Tap one to learn more:', menu: true })

//   function onSubmit(e) {
//     e.preventDefault()
//     const q = input.trim()
//     if (!q) return
//     setInput('')
//     ask(q)
//   }

//   return (
//     <>
//       {/* Chat panel */}
//       {open && (
//         <div
//           role="dialog"
//           aria-label="Bayana assistant"
//           className={full
//             ? 'fixed inset-0 z-[100] flex flex-col overflow-hidden bg-white md:inset-x-0 md:inset-y-6 md:mx-auto md:max-w-3xl md:rounded-3xl md:shadow-2xl md:ring-1 md:ring-black/10'
//             : 'fixed bottom-[5rem] right-4 z-[60] flex h-[min(460px,calc(100dvh-10.5rem))] w-[min(380px,calc(100vw-2rem))] animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10 md:bottom-[5.75rem] md:right-6 md:h-[min(500px,calc(100dvh-11.5rem))]'}
//         >
//           <div className="flex items-center justify-between gap-3 bg-brand-950 px-4 py-3 text-white">
//             <div className="flex items-center gap-2.5">
//               <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10"><Bot className="h-5 w-5 text-brand-300" /></span>
//               <div>
//                 <p className="text-sm font-bold leading-tight">Bayana Assistant</p>
//                 <p className="text-[11px] text-brand-50/70">ADGM setup, licences, visas & more</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-1">
//               <button onClick={showMenu} aria-label="Show all services" title="All services" className="rounded-full p-1.5 hover:bg-white/10"><LayoutGrid className="h-5 w-5" /></button>
//               <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-1.5 hover:bg-white/10"><X className="h-5 w-5" /></button>
//             </div>
//           </div>

//           <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 px-3 py-4 text-sm">
//             {messages.map((m, i) => (
//               <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
//                 <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${m.role === 'user' ? 'rounded-br-md bg-brand-600 text-white' : 'rounded-bl-md bg-white text-ink shadow-sm ring-1 ring-black/5'}`}>
//                   {m.role === 'user' ? m.content : <RichText text={m.content} onNavigate={closeIfSmall} />}
//                 </div>
//                 {m.menu && <ServiceMenu onPick={pickService} />}
//                 {m.service && !m.contact && <ServiceActions service={m.service} onDetails={showDetails} onMenu={showMenu} onNavigate={closeIfSmall} />}
//                 {m.contact && <ContactCard service={typeof m.contact === 'object' ? m.contact : null} onNavigate={closeIfSmall} />}
//               </div>
//             ))}

//             {busy && (
//               <div className="inline-flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-black/5" aria-label="Assistant is typing">
//                 {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-brand-400" style={{ animationDelay: `${d * 150}ms` }} />)}
//               </div>
//             )}
//             <div ref={endRef} />
//           </div>

//           <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-gray-100 bg-white p-2.5">
//             <input
//               ref={inputRef}
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               maxLength={600}
//               placeholder={topic ? `Ask about ${topic.short}…` : 'Type your question…'}
//               aria-label="Your question"
//               className="h-11 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-brand-500 focus:bg-white"
//             />
//             <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white disabled:opacity-40">
//               <Send className="h-4 w-4" />
//             </button>
//           </form>
//           <p className="bg-white pb-2 text-center text-[10.5px] text-body/50">AI answers can be wrong. Please confirm details with our team.</p>
//         </div>
//       )}

//       {/* Dark background behind the full-screen test chat */}
//       {full && open && <div className="fixed inset-0 z-[90] bg-brand-950/70" aria-hidden="true" />}

//       {/* Floating button (next to the WhatsApp bubble, on its left) */}
//       <button
//         onClick={() => setOpen((o) => !o)}
//         aria-label={open ? 'Close Bayana assistant' : 'Open Bayana assistant'}
//         aria-expanded={open}
//         className="group fixed bottom-5 right-[5rem] z-[45] flex items-center md:bottom-6 md:right-[6rem]"
//       >
//         {!open && (
//           <span className="mr-3 hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink opacity-0 shadow-lift transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:inline">
//             Ask Bayana AI
//           </span>
//         )}
//         <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-700 text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,.45)] transition duration-300 group-hover:scale-110 md:h-14 md:w-14">
//           {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6 md:h-7 md:w-7" />}
//         </span>
//       </button>
//     </>
//   )
// }

// export default ChatWidget


















import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bot, ExternalLink, LayoutGrid, Mail, MessageCircle, Phone, Send, Sparkles, X } from 'lucide-react'
import { business, services, whatsappLink } from '../siteConfig'
import { WhatsAppIcon } from './Icons'

// ─────────────────────────────────────────────────────────────────────────────
// Bayana AI chat assistant (floating button above the WhatsApp bubble).
// Flow: welcome → service buttons → tap a service for a short overview →
// "Get full details" shows every contact option (WhatsApp, phone, email, contact page).
// Free-text questions go to the Python backend on Railway: VITE_CHAT_API_URL (set in Vercel).
// ─────────────────────────────────────────────────────────────────────────────

const API = (import.meta.env.VITE_CHAT_API_URL || '').replace(/\/$/, '')

// TESTING SWITCH
// false = hidden from visitors. Your team opens www.bayana.ae/?chat=1 to test it (full screen).
// true  = live for everyone as the small chat bubble above WhatsApp.
const LIVE = true

const WELCOME = "Hi! I'm Bayana's assistant 👋 Here are the services Bayana provides in ADGM, Abu Dhabi. Tap one for a quick overview, or type your question below."

// Service buttons, grouped like the website menu
const GROUPS = ['Company Setup', 'Corporate Services', 'Visa & Office', 'Legal & Documents', 'Other']
const GROUP_LABEL = { 'Corporate Services': 'Corporate & Compliance Services', 'Visa & Office': 'Visa & Office Solutions', 'Legal & Documents': 'Legal & Document Services', Other: 'Other UAE setups' }
const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]))

// Clean up AI formatting: "* point" / "- point" / "• point" lists become 1. 2. 3., and **bold**/# marks are removed
function tidy(text = '') {
  let n = 0
  return text
    .split('\n')
    .map((line) => {
      const m = line.match(/^\s*(?:[*\-•]|\d+[.)])\s+(.*)$/)
      if (!m) {
        if (line.trim()) n = 0 // a normal line ends the list
        return line.replace(/^#+\s*/, '')
      }
      n += 1
      return `${n}. ${m[1]}`
    })
    .join('\n')
    .replace(/\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g, '$2')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/(^|\s)\*(\S.*?\S|\S)\*(?=\s|$|[.,])/g, '$1$2')
}

// Turn plain text into text + clickable links (bayana.ae links open inside the site)
function RichText({ text, onNavigate }) {
  const parts = tidy(text).split(/(https?:\/\/[^\s)]+)/g)
  return parts.map((p, i) => {
    if (!/^https?:\/\//.test(p)) return <span key={i}>{p.replace(/\*\*/g, '')}</span>
    const clean = p.replace(/[.,]+$/, '')
    const internal = clean.match(/^https?:\/\/(www\.)?bayana\.ae(\/[^\s]*)?$/i)
    if (internal) {
      const to = internal[2] || '/'
      return <Link key={i} to={to} onClick={onNavigate} className="font-semibold text-brand-700 underline underline-offset-2">{to === '/' ? 'bayana.ae' : to}</Link>
    }
    return <a key={i} href={clean} target="_blank" rel="noopener" className="font-semibold text-brand-700 underline underline-offset-2">{clean.replace(/^https?:\/\//, '')}</a>
  })
}

// All the services as buttons
function ServiceMenu({ onPick }) {
  return (
    <div className="mt-2 space-y-2.5 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
      {GROUPS.map((g) => {
        const list = services.filter((s) => s.group === g)
        if (!list.length) return null
        return (
          <div key={g}>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[.1em] text-body/50">{GROUP_LABEL[g] || g}</p>
            <div className="flex flex-wrap gap-1.5">
              {list.map((s) => (
                <button key={s.slug} onClick={() => onPick(s)} className="rounded-full border border-brand-200 bg-brand-50/60 px-3 py-1.5 text-left text-[13px] font-medium text-brand-800 transition hover:border-brand-500 hover:bg-brand-100">
                  {s.short}
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Buttons under a service overview
function ServiceActions({ service, onDetails, onMenu, onNavigate }) {
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      <button onClick={() => onDetails(service)} className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-1.5 text-[13px] font-semibold text-white hover:bg-brand-700">
        Get full details <ArrowRight className="h-3.5 w-3.5" />
      </button>
      <Link to={`/${service.slug}`} onClick={onNavigate} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink hover:border-brand-400">
        <ExternalLink className="h-3.5 w-3.5" /> Read full page
      </Link>
      <button onClick={onMenu} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink hover:border-brand-400">
        <LayoutGrid className="h-3.5 w-3.5" /> Other services
      </button>
    </div>
  )
}

// Every way to reach Bayana + useful links
function ContactCard({ service, onNavigate }) {
  const waText = service
    ? `Hello Bayana, I'd like full details about ${service.short}.`
    : 'Hello Bayana, I was chatting with your website assistant and would like more details.'
  const row = 'flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-ink transition hover:border-brand-400'
  return (
    <div className="mt-2 rounded-2xl border border-brand-100 bg-brand-50 p-3">
      <p className="mb-2 text-[13px] font-semibold text-ink">Contact our team{service ? ` about ${service.short}` : ''}:</p>
      <div className="grid gap-1.5">
        <a href={whatsappLink(waText)} target="_blank" rel="noopener" data-track="whatsapp" className="flex items-center gap-2.5 rounded-xl bg-whatsapp px-3 py-2.5 text-sm font-semibold text-white">
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp: {business.phone}
        </a>
        <a href={business.phoneHref} data-track="phone" className={row}>
          <Phone className="h-4 w-4 text-brand-700" /> <span><b>Call:</b> {business.phone}</span>
        </a>
        <a href={`mailto:${business.email}?subject=${encodeURIComponent(service ? `Enquiry: ${service.short}` : 'Website enquiry')}`} data-track="email" className={row}>
          <Mail className="h-4 w-4 text-brand-700" /> <span><b>Email:</b> {business.email}</span>
        </a>
        <Link to="/contact" onClick={onNavigate} className={row}>
          <MessageCircle className="h-4 w-4 text-brand-700" /> <span><b>Contact page:</b> send us your enquiry</span>
        </Link>
        {service && (
          <Link to={`/${service.slug}`} onClick={onNavigate} className={row}>
            <ExternalLink className="h-4 w-4 text-brand-700" /> <span><b>Service page:</b> {service.short}</span>
          </Link>
        )}
        <p className="pt-1 text-center text-xs text-body/60">{business.unit}, {business.area} · Mon–Fri 9 AM – 5 PM</p>
      </div>
    </div>
  )
}

function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [testMode, setTestMode] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME, menu: true }])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [topic, setTopic] = useState(null) // last service the visitor looked at
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, busy])
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150)
  }, [open])
  // Team test link: ?chat=1 opens the chat full screen
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('chat')) {
      setTestMode(true)
      setOpen(true)
    }
  }, [])

  if (!API) return null // backend not set up yet
  if (!LIVE && !testMode) return null // hidden until testing is done
  const full = testMode && !LIVE
  const closeIfSmall = () => !full && setOpen(false)
  const add = (...m) => setMessages((prev) => [...prev, ...m])

  // Ask the AI. `shown` is what appears in the chat, `asked` is what the AI receives.
  async function ask(shown, asked = shown, service = null, intro = '') {
    if (busy) return
    const history = [...messages, { role: 'user', content: shown, api: asked }]
    setMessages(history)
    setBusy(true)
    if (window.gtag && history.filter((m) => m.role === 'user').length === 1) window.gtag('event', 'chatbot_start')
    try {
      const res = await fetch(`${API}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.slice(1).filter((m) => m.content).map((m) => ({ role: m.role, content: m.api || m.content })),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.detail || 'error')
      add({ role: 'assistant', content: intro ? `${intro}\n${data.reply}` : data.reply, service, contact: data.show_contact ? topic || service || true : null })
    } catch (err) {
      // AI not available: still give the visitor something useful
      if (service) add({ role: 'assistant', content: `${intro || `${service.short}:`}\n${service.cardText}`, service })
      else add({ role: 'assistant', content: err.message && err.message !== 'error' ? err.message : "Sorry, I can't answer right now. Our team will be happy to help you directly.", contact: topic || true })
    } finally {
      setBusy(false)
    }
  }

  function pickService(s) {
    setTopic(s)
    ask(s.short, `Give me a short overview of Bayana's "${s.short}" service: what it covers and who it is for, in 3-4 short numbered points (1. 2. 3.). Do not include links and do not add [CONTACT].`, s, `Here's a quick overview of ${s.short}:`)
  }

  function showDetails(s) {
    add(
      { role: 'user', content: `Full details about ${s.short}` },
      { role: 'assistant', content: `Our team will give you the exact requirements, timeline and a quote for ${s.short}. You can reach us any of these ways:`, contact: s },
    )
  }

  const showMenu = () => add({ role: 'assistant', content: 'Here are all the services Bayana provides. Tap one to learn more:', menu: true })

  function onSubmit(e) {
    e.preventDefault()
    const q = input.trim()
    if (!q) return
    setInput('')
    ask(q)
  }

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Bayana assistant"
          className={full
            ? 'fixed inset-0 z-[100] flex flex-col overflow-hidden bg-white md:inset-x-0 md:inset-y-6 md:mx-auto md:max-w-3xl md:rounded-3xl md:shadow-2xl md:ring-1 md:ring-black/10'
            : 'fixed bottom-[4.75rem] right-4 z-[60] flex h-[min(420px,calc(100dvh-10rem))] w-[min(380px,calc(100vw-2rem))] animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10 md:bottom-[5.75rem] md:right-6 md:h-[min(440px,calc(100dvh-11rem))]'}
        >
          <div className="flex items-center justify-between gap-3 bg-brand-950 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10"><Bot className="h-5 w-5 text-brand-300" /></span>
              <div>
                <p className="text-sm font-bold leading-tight">Bayana Assistant</p>
                <p className="text-[11px] text-brand-50/70">ADGM setup, licences, visas & more</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={showMenu} aria-label="Show all services" title="All services" className="rounded-full p-1.5 hover:bg-white/10"><LayoutGrid className="h-5 w-5" /></button>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-1.5 hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 px-3 py-4 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
                <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${m.role === 'user' ? 'rounded-br-md bg-brand-600 text-white' : 'rounded-bl-md bg-white text-ink shadow-sm ring-1 ring-black/5'}`}>
                  {m.role === 'user' ? m.content : <RichText text={m.content} onNavigate={closeIfSmall} />}
                </div>
                {m.menu && <ServiceMenu onPick={pickService} />}
                {m.service && !m.contact && <ServiceActions service={m.service} onDetails={showDetails} onMenu={showMenu} onNavigate={closeIfSmall} />}
                {m.contact && <ContactCard service={typeof m.contact === 'object' ? m.contact : null} onNavigate={closeIfSmall} />}
              </div>
            ))}

            {busy && (
              <div className="inline-flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-black/5" aria-label="Assistant is typing">
                {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-brand-400" style={{ animationDelay: `${d * 150}ms` }} />)}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-gray-100 bg-white p-2.5">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={600}
              placeholder={topic ? `Ask about ${topic.short}…` : 'Type your question…'}
              aria-label="Your question"
              className="h-11 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-brand-500 focus:bg-white"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white disabled:opacity-40">
              <Send className="h-4 w-4" />
            </button>
          </form>
          <p className="bg-white pb-2 text-center text-[10.5px] text-body/50">AI answers can be wrong. Please confirm details with our team.</p>
        </div>
      )}

      {/* Dark background behind the full-screen test chat */}
      {full && open && <div className="fixed inset-0 z-[90] bg-brand-950/70" aria-hidden="true" />}

      {/* Launcher: "Ask Bayana AI" pill above the WhatsApp bubble (hidden while the chat is open) */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open Bayana assistant"
          aria-expanded={open}
          className="group fixed bottom-[4.75rem] right-5 z-[45] flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-[0_12px_32px_-10px_rgba(0,0,0,.45)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,.5)] md:bottom-[5.75rem] md:right-6 md:py-2 md:pl-2 md:pr-5"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-900 text-white md:h-10 md:w-10">
            <Sparkles className="h-[18px] w-[18px] md:h-5 md:w-5" />
            <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-whatsapp ring-2 ring-white" aria-hidden="true" />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[13.5px] font-bold text-ink md:text-sm">Ask Bayana AI</span>
            <span className="hidden text-[11px] font-medium text-body/60 md:block">Online · instant answers</span>
          </span>
        </button>
      )}
    </>
  )
}

export default ChatWidget
