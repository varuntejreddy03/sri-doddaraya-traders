import { useState } from 'react'
import { Phone, MessageCircle, MapPin, Clock, Mail, Instagram, Menu, X, Sprout, Leaf, ShieldCheck, PackageCheck, ArrowRight, Send } from 'lucide-react'

const PHONE = '9347620039'
const WA = (msg: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`
const EMAIL = 'grajuyadav114@gmail.com'
const ADDRESS = '6975+PPR, Gunj Main Rd, Osman Gunj, Raichur, Karnataka 584102'
const INSTA = 'https://www.instagram.com/ravi_tradersofficial'
const IMG = {
  hero: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1600&auto=format&fit=crop',
  field: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1400&auto=format&fit=crop',
  hands: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200&auto=format&fit=crop',
  crop: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop',
  spray: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1200&auto=format&fit=crop',
}
const categories = [
  { icon: PackageCheck, img: IMG.crop, title: 'Fertilizers', text: 'Fertilizer for field crops — tell us your crop and acreage on WhatsApp, we will confirm what is in stock and the current price.' },
  { icon: Sprout, img: IMG.hands, title: 'Crop Nutrition', text: 'Nutrition for better growth at every stage. Better nutrition, better yield, better tomorrow — the promise on our board.' },
  { icon: ShieldCheck, img: IMG.spray, title: 'Plant Care', text: 'Crop protection and plant-care inputs. Share a photo of the problem on WhatsApp and ask what suits your crop.' },
  { icon: Leaf, img: IMG.field, title: 'Farm Enquiries', text: 'Not sure what your field needs? Call or message the shop — we will guide you before you buy, not after.' },
]
const nav = [['/', 'Home'], ['/products', 'Products'], ['/about', 'About'], ['/contact', 'Contact']] as const

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-leaf/10">
    <div className="bg-leaf text-cream text-xs sm:text-sm"><div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap gap-x-5 gap-y-1 justify-between"><span className="inline-flex items-center gap-1.5"><Clock size={14}/> Mon–Sat · 9 AM – 10 PM</span><a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-1.5 font-semibold"><Phone size={14}/> {PHONE}</a></div></div>
    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
      <a href="/" className="flex items-center gap-3 min-w-0">
        <img src="/logo.jpg" alt="Ravi Traders logo" className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-harvest shrink-0"/>
        <span className="min-w-0"><span className="block font-display font-bold text-lg sm:text-2xl text-leaf leading-tight truncate">Sri Doddaraya Traders</span><span className="block text-xs sm:text-sm text-field font-semibold tracking-wide">RAVI TRADERS · FARMERS ADDA · RAICHUR</span></span>
      </a>
      <nav className="hidden md:flex items-center gap-6 font-semibold">{nav.map(([h, l]) => <a key={h} href={h} className={path === h ? 'text-field underline underline-offset-4' : 'hover:text-field'}>{l}</a>)}
        <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="bg-harvest text-ink px-5 py-3 rounded-full inline-flex items-center gap-2 hover:brightness-95"><MessageCircle size={18}/> WhatsApp</a></nav>
      <button aria-label="Menu" onClick={() => setOpen(!open)} className="md:hidden p-3 rounded-full bg-leaf text-cream">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="md:hidden px-4 pb-4 flex flex-col gap-1 font-semibold">{nav.map(([h, l]) => <a key={h} href={h} className="py-3 border-b border-leaf/10">{l}</a>)}
      <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} className="mt-3 bg-harvest text-ink px-5 py-3 rounded-full text-center">WhatsApp the shop</a></nav>}
  </header>
}

function EnquiryForm() {
  const [f, setF] = useState({ name: '', crop: '', need: 'Fertilizers', msg: '' })
  const send = () => {
    const text = `Hello Ravi Traders (Sri Doddaraya Traders), I am ${f.name || 'a farmer'}. Crop: ${f.crop || '-'}. I need: ${f.need}. ${f.msg}`
    window.open(WA(text), '_blank')
  }
  const input = 'w-full rounded-xl border border-leaf/20 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-field'
  return <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-xl shadow-leaf/10 border border-leaf/10">
    <h3 className="font-display text-2xl font-bold text-leaf">Ask on WhatsApp</h3>
    <p className="text-sm text-ink/70 mt-1">Fill this, tap send — it opens WhatsApp with your enquiry ready.</p>
    <div className="grid sm:grid-cols-2 gap-3 mt-5">
      <input className={input} placeholder="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })}/>
      <input className={input} placeholder="Your crop (e.g. cotton, paddy)" value={f.crop} onChange={e => setF({ ...f, crop: e.target.value })}/>
      <select className={input} value={f.need} onChange={e => setF({ ...f, need: e.target.value })}>{categories.map(c => <option key={c.title}>{c.title}</option>)}</select>
      <input className={input} placeholder="Quantity / question" value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })}/>
    </div>
    <button onClick={send} className="mt-4 w-full bg-field text-white font-bold py-3.5 rounded-full inline-flex justify-center items-center gap-2 hover:bg-leaf"><Send size={18}/> Send enquiry on WhatsApp</button>
  </div>
}

function CategoryCards() {
  return <div className="grid sm:grid-cols-2 gap-5">{categories.map(c => <article key={c.title} className="bg-white rounded-3xl overflow-hidden border border-leaf/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">
    <img src={c.img} alt={c.title} className="h-44 w-full object-cover" loading="lazy"/>
    <div className="p-5"><h3 className="font-display text-xl font-bold text-leaf flex items-center gap-2"><c.icon className="text-field"/> {c.title}</h3>
    <p className="mt-2 text-ink/75 leading-relaxed">{c.text}</p>
    <a href={WA(`Hello Ravi Traders, I want to enquire about ${c.title}. Please share availability and price.`)} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 font-bold text-field">Ask price & stock <ArrowRight size={16}/></a></div></article>)}</div>
}

function Home() {
  return <>
    <section className="relative overflow-hidden bg-leaf text-cream">
      <img src={IMG.hero} alt="Green farm field" className="absolute inset-0 h-full w-full object-cover opacity-40"/>
      <div className="absolute inset-0 bg-gradient-to-r from-leaf via-leaf/80 to-transparent"/>
      <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-24 grid lg:grid-cols-[1.2fr_.8fr] gap-10 items-center">
        <div>
          <p className="rise inline-block bg-harvest text-ink font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full tracking-wide">FARMERS ADDA · GARLADINNE · RAICHUR</p>
          <h1 className="rise2 font-display text-4xl sm:text-6xl font-bold leading-[1.05] mt-5">Better nutrition.<br/><span className="text-harvest">Better yield.</span><br/>Better tomorrow.</h1>
          <p className="rise3 mt-5 text-base sm:text-lg text-cream/90 max-w-xl leading-relaxed">Sri Doddaraya Traders — Ravi Traders, your farm-input shop at Osman Gunj, Raichur. Fertilizer, crop nutrition and plant care, with straight guidance before you buy.</p>
          <div className="rise3 mt-7 flex flex-wrap gap-3">
            <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="bg-harvest text-ink font-bold px-6 py-3.5 rounded-full inline-flex items-center gap-2"><MessageCircle/> WhatsApp {PHONE}</a>
            <a href="/products" className="bg-white/10 ring-1 ring-cream/40 font-bold px-6 py-3.5 rounded-full">See products</a>
          </div>
          <p className="mt-5 text-sm text-cream/80 inline-flex items-center gap-2"><Clock size={16}/> Open Monday to Saturday, 9 AM – 10 PM</p>
        </div>
        <img src="/logo.jpg" alt="Ravi Traders Farmers Adda logo" className="hidden lg:block w-full max-w-sm mx-auto rounded-3xl shadow-2xl ring-4 ring-harvest/60"/>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 py-14">
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-leaf">What farmers come here for</h2>
      <p className="mt-2 text-ink/70 max-w-2xl">Prices and stock change with the season, so we confirm both on WhatsApp — no old rates on a website.</p>
      <div className="mt-8"><CategoryCards/></div>
    </section>
    <section className="bg-white border-y border-leaf/10"><div className="max-w-6xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-10 items-center">
      <img src={IMG.field} alt="Farm field at sunset" className="rounded-3xl h-72 w-full object-cover" loading="lazy"/>
      <div><h2 className="font-display text-3xl font-bold text-leaf">A shop run by people who know the field</h2>
      <p className="mt-4 text-ink/75 leading-relaxed">Founded by <strong>G Ravi Yadav</strong>, with <strong>G Raju Yadav</strong> at the shop, Ravi Traders serves farmers around Garladinne and Raichur from Gunj Main Road, Osman Gunj.</p>
      <p className="mt-3 text-ink/75 leading-relaxed">Bring your crop problem — or just send a photo on WhatsApp — and ask what actually suits your field and stage of growth.</p>
      <a href="/about" className="mt-5 inline-flex items-center gap-2 font-bold text-field">About the shop <ArrowRight size={16}/></a></div>
    </div></section>
    <section className="max-w-6xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-8 items-start">
      <div><h2 className="font-display text-3xl font-bold text-leaf">Visit or message us</h2>
        <ul className="mt-5 space-y-3 text-ink/80">
          <li className="flex gap-3"><MapPin className="text-field shrink-0"/> {ADDRESS}</li>
          <li className="flex gap-3"><Clock className="text-field shrink-0"/> Monday to Saturday · 9 AM – 10 PM</li>
          <li className="flex gap-3"><Phone className="text-field shrink-0"/> <a href={`tel:+91${PHONE}`} className="font-semibold">{PHONE}</a></li>
          <li className="flex gap-3"><Mail className="text-field shrink-0"/> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        </ul></div>
      <EnquiryForm/>
    </section>
  </>
}

function Products() {
  return <section className="max-w-6xl mx-auto px-4 py-14">
    <h1 className="font-display text-4xl font-bold text-leaf">Products & enquiries</h1>
    <p className="mt-3 text-ink/70 max-w-2xl">We keep the list honest: categories below, exact brands, pack sizes and today's price confirmed on WhatsApp or at the shop.</p>
    <div className="mt-8"><CategoryCards/></div>
    <div className="mt-10"><EnquiryForm/></div>
  </section>
}

function About() {
  return <section className="max-w-6xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-10 items-start">
    <img src="/logo.jpg" alt="Ravi Traders Farmers Adda board" className="rounded-3xl w-full shadow-xl"/>
    <div><h1 className="font-display text-4xl font-bold text-leaf">About Sri Doddaraya Traders</h1>
      <p className="mt-4 text-ink/75 leading-relaxed">Sri Doddaraya Traders trades as <strong>Ravi Traders — Farmers Adda</strong> at Garladinne, Raichur. The board says it plainly: <em>better nutrition, better yield, better tomorrow.</em></p>
      <p className="mt-3 text-ink/75 leading-relaxed">Founder: <strong>G Ravi Yadav</strong>. At the shop: <strong>G Raju Yadav</strong>.</p>
      <ul className="mt-6 space-y-3 text-ink/80">
        <li className="flex gap-3"><MapPin className="text-field shrink-0"/> {ADDRESS}</li>
        <li className="flex gap-3"><Clock className="text-field shrink-0"/> Monday to Saturday · 9 AM – 10 PM</li>
        <li className="flex gap-3"><Instagram className="text-field shrink-0"/> <a href={INSTA} target="_blank" rel="noreferrer" className="font-semibold">@ravi_tradersofficial</a></li>
      </ul>
      <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="mt-7 inline-flex bg-field text-white font-bold px-6 py-3.5 rounded-full items-center gap-2"><MessageCircle/> Message the shop</a>
    </div>
  </section>
}

function Contact() {
  return <section className="max-w-6xl mx-auto px-4 py-14">
    <h1 className="font-display text-4xl font-bold text-leaf">Contact</h1>
    <div className="grid lg:grid-cols-2 gap-8 mt-8 items-start">
      <div className="space-y-4">
        {[['Call / WhatsApp', PHONE, `tel:+91${PHONE}`], ['Email', EMAIL, `mailto:${EMAIL}`], ['Instagram', '@ravi_tradersofficial', INSTA]].map(([l, v, h]) =>
          <a key={l} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block bg-white rounded-2xl p-5 border border-leaf/10 hover:shadow-lg transition"><span className="text-xs font-bold tracking-wide text-field">{l.toUpperCase()}</span><span className="block font-display text-xl font-bold text-leaf mt-1 break-all">{v}</span></a>)}
        <div className="bg-leaf text-cream rounded-2xl p-5"><span className="text-xs font-bold tracking-wide text-harvest">SHOP</span>
          <p className="mt-2 leading-relaxed">{ADDRESS}</p><p className="mt-2 inline-flex items-center gap-2"><Clock size={16}/> Monday to Saturday · 9 AM – 10 PM</p>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 font-bold text-harvest">Open in Google Maps <ArrowRight size={16}/></a></div>
      </div>
      <EnquiryForm/>
    </div>
  </section>
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  return <div className="min-h-screen flex flex-col">
    <Header path={path}/>
    <main className="flex-1">{path === '/products' ? <Products/> : path === '/about' ? <About/> : path === '/contact' ? <Contact/> : <Home/>}</main>
    <footer className="bg-leaf text-cream"><div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8">
      <div><p className="font-display text-xl font-bold">Sri Doddaraya Traders</p><p className="text-cream/80 text-sm mt-2">Ravi Traders · Farmers Adda<br/>Better nutrition · Better yield · Better tomorrow</p></div>
      <div className="text-sm space-y-2"><p className="font-bold text-harvest">Visit</p><p className="text-cream/85">{ADDRESS}</p><p className="text-cream/85">Mon–Sat · 9 AM – 10 PM</p></div>
      <div className="text-sm space-y-2"><p className="font-bold text-harvest">Contact</p><p><a href={`tel:+91${PHONE}`}>{PHONE}</a></p><p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p><p><a href={INSTA} target="_blank" rel="noreferrer">Instagram</a></p></div>
    </div>
    <div className="border-t border-cream/15"><div className="max-w-6xl mx-auto px-4 py-4 text-xs text-cream/70 flex flex-wrap justify-between gap-2"><span>© {new Date().getFullYear()} Sri Doddaraya Traders</span><span>Website by StaffArc</span></div></div></footer>
    <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-50 bg-field text-white p-4 rounded-full shadow-2xl hover:bg-leaf"><MessageCircle size={26}/></a>
  </div>
}
