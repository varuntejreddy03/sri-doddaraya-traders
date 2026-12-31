import { useEffect, useState } from 'react'
import { Phone, MessageCircle, MapPin, Clock, Mail, Instagram, Menu, X, Sprout, Leaf, ShieldCheck, PackageCheck, ArrowRight, Send, ChevronDown, Camera, Tractor, Wheat, Copy, Check, Navigation, ArrowUp, ListChecks, Bug, Sun } from 'lucide-react'

const PHONE = '9347620039'
const SECOND_PHONE = '8919500067'
const THIRD_PHONE = '7993366369'
const WA = (msg: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`
const EMAIL = 'grajuyadav114@gmail.com'
const ADDRESS = '6975+PPR, Gunj Main Rd, Osman Gunj, Raichur, Karnataka 584102'
const INSTA = 'https://www.instagram.com/ravi_tradersofficial'
const IMG = {
  hero: '/img/hero-field.webp',
  soil: '/img/soil.webp',
  shoots: '/img/shoots.webp',
  seedlings: '/img/seedlings.webp',
  paddy: '/img/paddy.webp',
  rows: '/img/rows.webp',
  sunset: '/img/sunset.webp',
  workers: '/img/workers.webp',
  cotton: '/img/cotton.webp',
  cottonBoll: '/img/cotton-boll.webp',
  farmers: '/img/farmers.webp',
}
const srcSet = (src: string) => `${src.replace('.webp', '-900.webp')} 900w, ${src} 1600w`
const categories = [
  { accent:'#177245', icon: Sprout, img: IMG.shoots, title: 'Premium Hybrid Seeds', tag: 'Cotton · Maize · Chilli & more', text: 'Premium hybrid seeds for cotton, maize, chilli and more. Tell us your crop and acreage — availability confirmed on WhatsApp.', ask:['Crop name','Acreage / quantity needed','When you plan to sow'] },
  { accent:'#d9a400', icon: PackageCheck, img: IMG.soil, title: 'Fertilizers', tag: 'Top-quality range', text: 'Top-quality fertilizers for field crops. We confirm what is in stock and the current price before you travel to the shop.', ask:['Crop and its stage','Quantity you need','When you will visit'] },
  { accent:'#2e7d5b', icon: ShieldCheck, img: IMG.seedlings, title: 'Pesticides & Plant Care', tag: 'Protection inputs', text: 'Top-quality pesticides and plant-care inputs. Send a photo of the crop problem on WhatsApp and ask what suits your crop.', ask:['Clear photo of affected leaves','Crop name and stage','How much of the field is affected'] },
  { accent:'#6b4a2b', icon: Tractor, img: IMG.paddy, title: 'Crop Nutrition & Enquiries', tag: 'Ask before you buy', text: 'Nutrition matched to your crop stage, and straight guidance before you buy — your trusted partner for high-yielding crops.', ask:['Crop name and stage','What you are seeing in the field','Acreage'] },
]
const nav = [['/', 'Home'], ['/products', 'Products'], ['/about', 'About'], ['/contact', 'Contact']] as const

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}
const R = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => <div className={`reveal ${className}`}>{children}</div>

function Loader() {
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setGone(true), reduced ? 60 : 1050)
    return () => clearTimeout(t)
  }, [])
  if (gone) return null
  return <div className="loader" aria-hidden="true">
    <div className="loader-inner">
      <div className="loader-mark"><img src="/logo.jpg" alt="" /><span className="loader-ring" /><span className="loader-sprout"><Sprout size={22} /></span></div>
      <p className="font-display text-2xl sm:text-3xl text-cream mt-5">Sri Doddaraya Traders</p>
      <p className="text-harvest text-[11px] font-bold tracking-[0.22em] mt-1.5">RAVI TRADERS · FARMERS ADDA · RAICHUR</p>
      <div className="loader-bar"><span /></div>
      <p className="text-cream/70 text-sm mt-3">Better nutrition · Better yield · Better tomorrow</p>
    </div>
  </div>
}

function CopyBtn({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text) } catch { /* clipboard unavailable */ }
    setDone(true); setTimeout(() => setDone(false), 1800)
  }
  return <button onClick={copy} className="copy-btn" aria-live="polite">{done ? <Check size={15} /> : <Copy size={15} />} {done ? 'Copied' : label}</button>
}

const MAPS = 'https://goo.gl/maps/jkTSHEVyMmFepMgAA?g_st=aw'

function CropChips() {
  const crops = ['Cotton', 'Maize', 'Chilli', 'Another crop']
  return <div className="flex flex-wrap gap-2.5">
    {crops.map(c => <a key={c} target="_blank" rel="noreferrer"
      href={WA(c === 'Another crop' ? 'Hello Ravi Traders, I have a farm enquiry for my crop. Please guide me.' : `Hello Ravi Traders, I grow ${c.toLowerCase()}. Please share seed / input availability and price for ${c.toLowerCase()}.`)}
      className="crop-chip"><Sprout size={16} /> {c} enquiry <ArrowRight size={14} /></a>)}
  </div>
}

function AtGlance() {
  const rows: any[] = [
    [MapPin, 'Shop', 'Gunj Main Rd, Osman Gunj, Raichur 584102', MAPS],
    [Clock, 'Hours', 'Monday – Saturday · 9 AM – 10 PM', null],
    [Phone, 'Raju Yadav · Call / WhatsApp', PHONE, `tel:+91${PHONE}`],
    [Phone, 'Ravi Yadav', `${SECOND_PHONE} · ${THIRD_PHONE}`, `tel:+91${SECOND_PHONE}`],
    [Instagram, 'Instagram', '@ravi_tradersofficial', INSTA],
    [Mail, 'Email', EMAIL, `mailto:${EMAIL}`],
  ]
  return <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {rows.map(([Icon, l, v, h]) => {
      const inner = <><span className="p-3 rounded-2xl bg-field/10 text-field shrink-0"><Icon size={22} /></span>
        <span className="min-w-0"><span className="text-[11px] font-bold tracking-[0.16em] text-gold">{l.toUpperCase()}</span>
        <span className="block font-bold text-leaf mt-0.5 break-words">{v}</span></span></>
      const cls = 'flex items-center gap-4 bg-white rounded-3xl p-5 border border-leaf/10 h-full'
      return <R key={l + v}>{h
        ? <a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`${cls} hover:shadow-xl hover:-translate-y-0.5 transition`}>{inner}</a>
        : <div className={cls}>{inner}</div>}</R>
    })}
  </div>
}

function StageGuide() {
  const stages: any[] = [
    [Sprout, 'Sowing time', 'Premium Hybrid Seeds', 'Cotton, maize, chilli and more. Share crop + acreage and ask what is available before you come.'],
    [Sun, 'Crop is growing', 'Fertilizers & Crop Nutrition', 'Share the crop and its stage. The shop confirms stock and today’s price on WhatsApp.'],
    [Bug, 'Problem in the field', 'Pesticides & Plant Care', 'Send a clear photo of the affected leaves or field and ask what suits your crop.'],
  ]
  return <div className="grid md:grid-cols-3 gap-5">
    {stages.map(([Icon, t, need, d], i) => <R key={t} className={i === 1 ? 'md:translate-y-4' : ''}>
      <article className="bg-white rounded-[2rem] p-7 border border-leaf/10 shadow-md shadow-leaf/5 h-full flex flex-col">
        <span className="inline-flex w-fit p-4 rounded-full bg-harvest/25 text-leaf ring-4 ring-harvest/20"><Icon size={26} /></span>
        <p className="text-xs font-bold tracking-[0.18em] text-gold mt-5">{t.toUpperCase()}</p>
        <h3 className="font-display text-2xl text-leaf mt-1">{need}</h3>
        <p className="mt-2.5 text-ink/75 leading-relaxed flex-1">{d}</p>
        <a href={WA(`Hello Ravi Traders, my crop stage is: ${t}. I need: ${need}. Please guide me.`)} target="_blank" rel="noreferrer" className="btn btn-leaf mt-5 w-full justify-between">Ask for this stage <span className="arr"><ArrowRight size={15} /></span></a>
      </article></R>)}
  </div>
}

function VisitChecklist() {
  const items = ['Your crop name (cotton, maize, chilli…)', 'Acreage / roughly how much you need', 'Photo of the crop problem, if any', 'When you plan to visit the shop', 'Your name and phone number']
  const [tick, setTick] = useState<boolean[]>(items.map(() => false))
  const ready = tick.filter(Boolean).length
  const msg = `Hello Ravi Traders, I am planning to visit. I have ready: ${items.filter((_, i) => tick[i]).join('; ') || 'my enquiry'}. Please confirm price and stock.`
  return <div className="bg-leaf text-cream rounded-[2rem] p-6 sm:p-9 relative overflow-hidden h-full">
    <img src={IMG.rows} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" loading="lazy" />
    <div className="relative">
      <p className="inline-flex items-center gap-2 text-harvest text-xs font-bold tracking-[0.18em]"><ListChecks size={16} /> BEFORE YOU VISIT</p>
      <h3 className="font-display text-3xl sm:text-4xl mt-2">Keep these ready, save a trip</h3>
      <p className="text-cream/80 mt-2.5 leading-relaxed">Tick what you have, then send it on WhatsApp. The shop confirms price and stock before you travel.</p>
      <div className="mt-6 space-y-2.5">
        {items.map((t, i) => <button key={t} onClick={() => setTick(tick.map((v, j) => j === i ? !v : v))}
          aria-pressed={tick[i]} className={`check-row ${tick[i] ? 'on' : ''}`}>
          <span className="check-box">{tick[i] && <Check size={16} />}</span><span className="text-left">{t}</span>
        </button>)}
      </div>
      <div className="mt-6 flex items-center gap-4">
        <div className="flex-1 h-2.5 rounded-full bg-white/15 overflow-hidden"><div className="h-full bg-harvest rounded-full transition-all duration-500" style={{ width: `${ready / items.length * 100}%` }} /></div>
        <span className="font-bold text-harvest whitespace-nowrap">{ready}/{items.length} ready</span>
      </div>
      <a href={WA(msg)} target="_blank" rel="noreferrer" className="btn btn-wa mt-6 w-full justify-center"><span className="ic"><MessageCircle size={19} /></span> Send this on WhatsApp <span className="arr"><ArrowRight size={15} /></span></a>
    </div>
  </div>
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-50">
    <div className="bg-leaf text-cream text-xs sm:text-sm"><div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap gap-x-5 gap-y-1 justify-between">
      <span className="inline-flex items-center gap-1.5"><Clock size={14} /> Mon–Sat · 9 AM – 10 PM</span>
      <span className="hidden sm:inline-flex items-center gap-1.5"><MapPin size={14} /> Osman Gunj, Raichur</span>
      <a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-1.5 font-bold text-harvest"><Phone size={14} /> {PHONE}</a></div></div>
    <div className="classic-bar">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
        <a href="/" className="flex items-center gap-3 min-w-0">
          <img src="/logo.jpg" alt="Ravi Traders logo" className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover object-top ring-2 ring-harvest shrink-0" />
          <span className="min-w-0"><span className="block font-display text-base sm:text-2xl text-leaf leading-tight truncate">Sri Doddaraya Traders</span>
          <span className="block text-[10px] sm:text-xs text-field font-bold tracking-[0.14em]">RAVI TRADERS · FARMERS ADDA · RAICHUR</span></span>
        </a>
        <nav className="classic-links hidden md:flex items-center">
          {nav.map(([h, l]) => <a key={h} href={h} className={`classic-link ${path === h ? 'on' : ''}`}>{l}</a>)}
          <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-gold ml-2 !py-2.5 !px-5"><MessageCircle size={18} /> WhatsApp <span className="arr"><ArrowRight size={15} /></span></a>
        </nav>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="classic-burger md:hidden shrink-0" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="classic-mobile md:hidden">{nav.map(([h, l]) => <a key={h} href={h} className={`classic-mobile-link ${path === h ? 'on' : ''}`}>{l}</a>)}
        <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} className="btn btn-gold mt-3 w-full justify-center">WhatsApp the shop</a></nav>}
    </div>
  </header>
}

function EnquiryForm() {
  const [f, setF] = useState({ name: '', crop: '', need: 'Premium Hybrid Seeds', qty: '', visit: '', msg: '' })
  const text = `Hello Ravi Traders (Sri Doddaraya Traders), I am ${f.name || 'a farmer'}. Crop: ${f.crop || '-'}. I need: ${f.need}.${f.qty ? ` Quantity/acreage: ${f.qty}.` : ''}${f.visit ? ` I plan to visit: ${f.visit}.` : ''}${f.msg ? ` ${f.msg}` : ''} Please confirm availability and price.`
  const send = () => window.open(WA(text), '_blank')
  const input = 'w-full rounded-2xl border border-leaf/20 bg-cream/60 px-4 py-3.5 outline-none focus:ring-2 focus:ring-field focus:bg-white transition'
  const label = 'block text-xs font-bold tracking-wide text-leaf mb-1.5'
  return <div className="bg-white rounded-[2rem] p-5 sm:p-8 shadow-2xl shadow-leaf/15 border border-leaf/10">
    <p className="text-xs font-bold tracking-[0.18em] text-gold">FASTEST WAY</p>
    <h3 className="font-display text-3xl text-leaf mt-1">Ask on WhatsApp</h3>
    <p className="text-sm text-ink/70 mt-2">Fill this, tap send — WhatsApp opens with your enquiry ready. Price and stock confirmed by the shop.</p>
    <div className="mt-5"><p className={label}>QUICK CROP ENQUIRY</p><CropChips /></div>
    <div className="grid sm:grid-cols-2 gap-3.5 mt-6">
      <div><label className={label} htmlFor="ef-name">YOUR NAME</label><input id="ef-name" className={input} placeholder="Your name" autoComplete="name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
      <div><label className={label} htmlFor="ef-crop">YOUR CROP</label><input id="ef-crop" className={input} placeholder="Cotton, maize, chilli…" value={f.crop} onChange={e => setF({ ...f, crop: e.target.value })} /></div>
      <div><label className={label} htmlFor="ef-need">WHAT YOU NEED</label><select id="ef-need" className={input} value={f.need} onChange={e => setF({ ...f, need: e.target.value })}>{categories.map(c => <option key={c.title}>{c.title}</option>)}</select></div>
      <div><label className={label} htmlFor="ef-qty">QUANTITY / ACREAGE</label><input id="ef-qty" className={input} placeholder="e.g. 2 acres / 5 bags" value={f.qty} onChange={e => setF({ ...f, qty: e.target.value })} /></div>
      <div><label className={label} htmlFor="ef-visit">WHEN WILL YOU VISIT?</label><input id="ef-visit" className={input} placeholder="e.g. Tomorrow morning" value={f.visit} onChange={e => setF({ ...f, visit: e.target.value })} /></div>
      <div><label className={label} htmlFor="ef-msg">YOUR QUESTION</label><input id="ef-msg" className={input} placeholder="Anything else?" value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} /></div>
    </div>
    <div className="mt-5 rounded-2xl bg-field/[0.07] ring-1 ring-field/15 p-4">
      <p className="text-[11px] font-bold tracking-[0.16em] text-field">MESSAGE PREVIEW</p>
      <p className="text-sm text-ink/80 mt-1.5 leading-relaxed">{text}</p>
    </div>
    <button onClick={send} className="btn btn-leaf mt-5 w-full justify-center"><Send size={18} /> Send enquiry on WhatsApp <span className="arr"><ArrowRight size={15} /></span></button>
    <p className="text-xs text-ink/55 mt-3 text-center">Shop hours: Monday to Saturday, 9 AM – 10 PM · Crop problem? Attach a photo in WhatsApp after sending.</p>
  </div>
}

function CategoryCards() {
  return <div className="grid sm:grid-cols-2 gap-5 lg:gap-7">{categories.map((c, i) => <R key={c.title} className={i % 2 ? 'sm:translate-y-6' : ''}>
    <article className="cat-card group bg-white rounded-[2rem] overflow-hidden border border-leaf/10 shadow-md shadow-leaf/5 h-full">
      <div className="h-1.5" style={{background:c.accent}} />
      <div className="relative h-56 sm:h-64 overflow-hidden mx-3 mt-3 arch">
        <img src={c.img} srcSet={srcSet(c.img)} sizes="(max-width: 768px) 92vw, 420px" alt={c.title} className="card-img h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-leaf/70 via-transparent to-transparent" />
        <span className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-harvest text-ink text-xs font-bold px-3.5 py-1.5 rounded-full">{c.tag}</span><span className="absolute bottom-16 right-5 font-display text-4xl text-harvest drop-shadow-[0_2px_8px_rgba(0,0,0,.7)]">0{i+1}</span>
        <h3 className="absolute bottom-4 left-5 font-display text-3xl text-white flex items-center gap-2.5"><c.icon className="text-harvest" size={28} /> {c.title}</h3>
      </div>
      <div className="p-6 pt-5">
        <p className="text-ink/75 leading-relaxed">{c.text}</p>
        <p className="text-[11px] font-bold tracking-[0.16em] text-gold mt-5">TELL US ON WHATSAPP</p>
        <ul className="mt-2 space-y-1.5 text-sm text-ink/75">{c.ask.map(a => <li key={a} className="flex gap-2"><Check size={16} className="text-field shrink-0 mt-0.5" />{a}</li>)}</ul>
        <a href={WA(`Hello Ravi Traders, I want to enquire about ${c.title}. Please share availability and price.`)} target="_blank" rel="noreferrer" className="btn btn-leaf mt-5 w-full justify-between">Ask price &amp; stock <span className="arr"><ArrowRight size={15} /></span></a>
      </div>
    </article></R>)}</div>
}

const faqs = [
  ['Do you list prices on the website?', 'No — fertilizer prices and stock change with the season. Message us on WhatsApp and the shop confirms today\'s price and availability before you come.'],
  ['What should I tell you in my enquiry?', 'Your name, your crop, what you need and roughly how much. If it is a crop problem, send a clear photo of the affected leaves or field.'],
  ['Where is the shop?', `${ADDRESS}. Open Monday to Saturday, 9 AM to 10 PM.`],
  ['Can I call instead of messaging?', `Yes — call ${PHONE} during shop hours, or tap any WhatsApp button on this page.`],
  ['Which crops do you cover?', 'Premium hybrid seeds are listed for cotton, maize, chilli and more, with top-quality pesticides and fertilizers. For any other crop, message the shop and ask.'],
  ['Do you have cotton seed KDCHH 202 BG II?', 'It has been seen at the shop (Bollgard II). Stock changes, so confirm availability and price on WhatsApp before visiting.'],
  ['What about brands and pack sizes?', 'Exact brands and pack sizes are confirmed by the shop on WhatsApp or in store — they are not listed here so nothing outdated is shown.'],
  ['Is the shop open on Sunday?', 'Listed hours are Monday to Saturday, 9 AM to 10 PM. Please call or message to confirm Sunday before travelling.'],
  ['What are the other phone numbers?', `Ravi Yadav: ${SECOND_PHONE} and ${THIRD_PHONE}. Raju Yadav: ${PHONE}. WhatsApp enquiries on this website go to ${PHONE}.`],
  ['How do I reach the shop?', `${ADDRESS}. Use the Google Maps button on the Contact page, or search the plus code 6975+PPR Raichur.`],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return <div className="space-y-3">{faqs.map(([q, a], i) => <div key={q} className="bg-white rounded-3xl border border-leaf/10 overflow-hidden">
    <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-bold text-leaf">{q}<ChevronDown className={`shrink-0 transition ${open === i ? 'rotate-180' : ''}`} /></button>
    {open === i && <p className="px-6 pb-6 text-ink/75 leading-relaxed">{a}</p>}</div>)}</div>
}

function Marquee() {
  const items = ['Premium Hybrid Seeds', 'Cotton · Maize · Chilli', 'Pesticides', 'Fertilizers', 'Farmers Adda', 'Osman Gunj · Raichur']
  const row = [...items, ...items]
  return <div className="bg-harvest text-ink overflow-hidden py-3 border-y-4 border-leaf/90"><div className="marquee flex gap-10 whitespace-nowrap font-display text-lg w-max">
    {row.map((t, i) => <span key={i} className="inline-flex items-center gap-10">{t}<Wheat size={18} /></span>)}</div></div>
}


const bannerProducts: [string, string[]][] = [
  ['Cotton seed', ['KDCHH 065 BG II (1031)', 'Panchamukhi', 'Radhika KDCHH 202 BG II', 'Rathna Gold BG II']],
  ['Chilli seed', ['BCH-1041', 'Best Teja', 'Ivanka']],
  ['Hybrid maize seed', ['Bheema', 'Runway']],
]

function ShopBanner() {
  return <section className="max-w-7xl mx-auto px-4 pb-16 sm:pb-20">
    <R><p className="text-xs font-bold tracking-[0.2em] text-gold">OUR SHOP BANNER</p>
    <h2 className="font-display text-4xl sm:text-5xl text-leaf mt-2">Seeds, pesticides &amp; fertilizers</h2>
    <p className="mt-3 text-ink/70 max-w-2xl text-lg">Ravi Traders — the seed packs shown on our shop banner. Tap a product to ask availability and price on WhatsApp; stock changes with the season.</p></R>
    <R><figure className="mt-9 overflow-hidden rounded-[2rem] shadow-2xl shadow-leaf/20 ring-1 ring-leaf/10 bg-white">
      <img src="/img/shop-banner.webp" srcSet="/img/shop-banner-1000.webp 1000w, /img/shop-banner.webp 2000w" sizes="(max-width: 768px) 92vw, 1200px" alt="Ravi Traders shop banner — seeds, pesticides and fertilizers, Ravi Yadav and Raju Yadav, with cotton, chilli and hybrid maize seed packs" loading="lazy" className="w-full h-auto object-cover" />
    </figure></R>
    <div className="grid md:grid-cols-3 gap-5 mt-8">
      {bannerProducts.map(([group, items]) => <R key={group}><div className="bg-white rounded-[2rem] p-6 border border-leaf/10 shadow-md shadow-leaf/5 h-full">
        <h3 className="font-display text-2xl text-leaf flex items-center gap-2.5"><Sprout className="text-field" size={24} /> {group}</h3>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {items.map(name => <a key={name} href={WA(`Hello Ravi Traders, I want to enquire about ${name} ${group.toLowerCase()}. Please share availability and price.`)} target="_blank" rel="noreferrer" className="crop-chip">{name} <ArrowRight size={14} /></a>)}
        </div>
      </div></R>)}
    </div>
    <R><div className="mt-6 flex flex-wrap gap-3">
      <a href={`tel:+91${SECOND_PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Ravi Yadav · {SECOND_PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
      <a href={`tel:+91${THIRD_PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Ravi Yadav · {THIRD_PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
      <a href={`tel:+91${PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Raju Yadav · {PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
    </div></R>
  </section>
}

function Home() {
  return <>
    <section className="relative overflow-hidden bg-leaf text-cream">
      <img src={IMG.hero} srcSet={srcSet(IMG.hero)} sizes="100vw" fetchPriority="high" alt="Green crop rows in a farm field at golden hour" className="settle absolute inset-x-0 top-0 h-[880px] sm:h-[920px] lg:h-full w-full object-cover object-[62%_78%] opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-r from-leaf/92 via-leaf/48 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-leaf/75 via-transparent to-leaf/20" />
      <div className="relative max-w-6xl mx-auto px-4 pt-12 pb-16 sm:py-20 lg:py-14 grid lg:grid-cols-[1.1fr_.8fr] gap-10 lg:gap-10 items-center">
        <div>
          <p className="rise inline-flex items-center gap-2 bg-harvest text-ink font-bold text-xs sm:text-sm px-4 py-2 rounded-full tracking-wide"><Leaf size={15} /> FARMERS ADDA · OSMAN GUNJ · RAICHUR</p>
          <h1 className="[text-shadow:0_2px_18px_rgba(0,0,0,.45)] font-display text-[2.9rem] leading-[1.05] sm:text-7xl lg:text-[4rem] mt-5 tracking-tight">
            <span className="block"><span className="hero-word hw1">Better</span> <span className="hero-word hw2">nutrition.</span></span>
            <span className="block"><span className="hero-word hw3 gold-shine">Better</span> <span className="hero-word hw4 outline-word">yield.</span></span>
            <span className="block"><span className="hero-word hw5">Better</span> <span className="hero-word hw6">tomorrow.</span></span>
          </h1>
          <p className="rise3 [text-shadow:0_1px_12px_rgba(0,0,0,.65)] mt-5 text-base lg:text-[1.02rem] text-cream/90 max-w-lg leading-relaxed">Sri Doddaraya Traders — Ravi Traders, your farm-input shop at Osman Gunj, Raichur. Premium hybrid seeds, pesticides and fertilizers — your trusted partner for high-yielding crops, with straight guidance before you buy.</p>
          <div className="rise4 mt-7 flex flex-wrap gap-3">
            <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-wa"><span className="ic"><MessageCircle size={19} /></span> WhatsApp {PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
            <a href={`tel:+91${PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Call the shop <span className="arr"><ArrowRight size={15} /></span></a>
            <a href="/products" className="btn btn-outline">See products <span className="arr"><ArrowRight size={15} /></span></a>
          </div>
          <div className="rise4 mt-6 flex flex-wrap gap-2.5 text-sm">
            {[['Mon–Sat · 9 AM – 10 PM', Clock], ['Osman Gunj, Raichur', MapPin], ['Price & stock on WhatsApp', MessageCircle]].map(([t, Icon]: any) =>
              <span key={t} className="inline-flex items-center gap-2 bg-white/10 ring-1 ring-cream/25 px-4 py-2 rounded-full"><Icon size={15} className="text-harvest" /> {t}</span>)}
          </div>
        </div>
        <div className="rise3 relative max-w-md w-full mx-auto lg:max-w-none">
          <img src={IMG.paddy} srcSet={srcSet(IMG.paddy)} sizes="(max-width: 1024px) 92vw, 520px" fetchPriority="high" alt="Farmer working a green paddy field with a tractor" className="w-full h-[380px] sm:h-[460px] lg:h-[380px] object-cover object-center arch shadow-2xl ring-4 ring-harvest/80 rotate-1" />
          <img src="/logo.jpg" alt="Ravi Traders Farmers Adda board" className="absolute top-5 left-5 h-20 w-20 sm:h-20 sm:w-20 rounded-full object-cover object-top ring-4 ring-cream shadow-xl -rotate-2" />
          <div className="absolute -bottom-5 left-4 sm:left-6 bg-cream text-leaf rounded-2xl px-5 py-4 shadow-xl -rotate-1">
            <p className="text-xs font-bold tracking-widest text-gold">AT THE SHOP</p>
            <p className="font-display text-lg sm:text-xl mt-0.5">G Ravi Yadav · G Raju Yadav</p>
          </div>
        </div>
      </div>
    </section>
    <Marquee />

    <section className="max-w-7xl mx-auto px-4 pt-14 sm:pt-16">
      <R><div className="relative overflow-hidden rounded-[2rem] bg-leaf text-cream shadow-2xl shadow-leaf/25">
        <img src={IMG.cotton} srcSet={srcSet(IMG.cotton)} sizes="100vw" alt="Cotton field with white cotton bolls ready for harvest" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-leaf/95 via-leaf/70 to-leaf/10" />
        <div className="relative p-7 sm:p-12 max-w-2xl">
          <p className="inline-flex items-center gap-2 bg-harvest text-ink font-bold text-xs px-4 py-2 rounded-full tracking-wide"><Sprout size={15} /> COTTON SPECIAL</p>
          <h2 className="font-display text-4xl sm:text-5xl mt-4">Cotton seed KDCHH 202 BG II</h2>
          <p className="mt-3 text-cream/90 text-lg leading-relaxed">Bollgard II cotton seed seen at the shop, with premium hybrid seeds for maize, chilli and more. Cotton growers — confirm stock and price on WhatsApp before you travel.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WA('Hello Ravi Traders, I want cotton seed KDCHH 202 BG II Bollgard II. Please share availability and price.')} target="_blank" rel="noreferrer" className="btn btn-wa"><span className="ic"><MessageCircle size={19} /></span> Ask cotton seed stock <span className="arr"><ArrowRight size={15} /></span></a>
            <a href="/products" className="btn btn-outline">All products <span className="arr"><ArrowRight size={15} /></span></a>
          </div>
        </div>
        <img src={IMG.cottonBoll} alt="Close-up of a white cotton boll" className="absolute bottom-5 right-5 hidden md:block w-44 h-32 object-cover rounded-3xl ring-4 ring-cream shadow-xl rotate-2" loading="lazy" />
      </div></R>
    </section>
    <section className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">WHAT WE SELL</p>
      <h2 className="font-display text-4xl sm:text-5xl text-leaf mt-2">What farmers come here for</h2>
      <p className="mt-3 text-ink/70 max-w-2xl text-lg">Prices and stock change with the season, so we confirm both on WhatsApp — no old rates sitting on a website.</p></R>
      <div className="mt-10 sm:mb-6"><CategoryCards /></div>
      <R><div className="mt-14 sm:mt-20 rounded-[2rem] bg-white ring-1 ring-leaf/10 shadow-xl shadow-leaf/10 p-6 sm:p-9">
        <p className="text-xs font-bold tracking-[0.2em] text-gold">START WITH YOUR CROP</p>
        <h3 className="font-display text-3xl sm:text-4xl text-leaf mt-2">One tap, enquiry ready</h3>
        <p className="mt-2.5 text-ink/70 text-lg">Pick your crop — WhatsApp opens with the message written. Just press send.</p>
        <div className="mt-6"><CropChips /></div>
      </div></R>
    </section>
    <section className="max-w-7xl mx-auto px-4 pb-16 sm:pb-20">
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">BY CROP STAGE</p>
      <h2 className="font-display text-4xl sm:text-5xl text-leaf mt-2">What stage is your crop at?</h2>
      <p className="mt-3 text-ink/70 max-w-2xl text-lg">Start from where your field is today. The shop confirms what is available and what suits your crop — no guesswork from a price list.</p></R>
      <div className="mt-10 sm:mb-4"><StageGuide /></div>
    </section>
    <section className="bg-leaf text-cream relative overflow-hidden">
      <img src={IMG.rows} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" loading="lazy" />
      <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-20">
        <R><h2 className="font-display text-4xl sm:text-5xl">How an enquiry works</h2></R>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {[[Camera, '1 · Send your need', 'Message on WhatsApp with your crop and what you need — or a photo of the crop problem.'],
            [MessageCircle, '2 · Shop confirms', 'We reply with availability and today\'s price, and what suits your crop and stage.'],
            [Tractor, '3 · Visit & collect', 'Come to Osman Gunj, Raichur, Mon–Sat 9 AM–10 PM, knowing your item is ready.']].map(([Icon, t, d]: any, i) =>
            <R key={t} className={i === 1 ? 'md:translate-y-4' : ''}><div className="bg-white/[0.07] ring-1 ring-cream/20 rounded-[2rem] p-7 h-full backdrop-blur-sm">
              <span className="inline-flex p-4 rounded-full bg-harvest text-ink ring-4 ring-harvest/25"><Icon size={26} /></span>
              <h3 className="font-display text-2xl mt-5">{t}</h3><p className="mt-2.5 text-cream/80 leading-relaxed">{d}</p></div></R>)}
        </div>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-4 py-16 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
      <R><div className="relative">
        <img src={IMG.sunset} alt="Farm field at sunset" className="rounded-[2rem] h-80 sm:h-96 w-full object-cover shadow-2xl shadow-leaf/25" loading="lazy" />
        <img src={IMG.workers} alt="Farm workers in a green field" className="absolute -bottom-8 -right-2 sm:right-8 w-44 sm:w-56 h-36 sm:h-44 object-cover rounded-3xl ring-4 ring-cream shadow-xl rotate-2" loading="lazy" />
      </div></R>
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">THE SHOP</p>
        <h2 className="font-display text-4xl sm:text-5xl text-leaf mt-2">Run by people who know the field</h2>
        <p className="mt-5 text-ink/75 leading-relaxed text-lg">Founded by <strong>G Ravi Yadav</strong>, with <strong>G Raju Yadav</strong> at the shop, Ravi Traders serves farmers around Raichur from Gunj Main Road, Osman Gunj.</p>
        <p className="mt-3 text-ink/75 leading-relaxed">Bring your crop problem — or just send a photo on WhatsApp — and ask what actually suits your field and stage of growth.</p>
        <a href="/about" className="btn btn-leaf mt-6">About the shop <span className="arr"><ArrowRight size={15} /></span></a></R>
    </section>
    <section className="max-w-7xl mx-auto px-4 pb-16 sm:pb-20 grid lg:grid-cols-2 gap-8 items-stretch">
      <R className="h-full"><VisitChecklist /></R>
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">SHOP AT A GLANCE</p>
        <h2 className="font-display text-4xl text-leaf mt-2 mb-7">Everything, in one place</h2>
        <AtGlance />
        <div className="mt-5 flex flex-wrap gap-2.5">
          <CopyBtn text={ADDRESS} label="Copy address" />
          <CopyBtn text={PHONE} label="Copy phone" />
          <a href={MAPS} target="_blank" rel="noreferrer" className="copy-btn"><Navigation size={15} /> Directions</a>
        </div>
      </R>
    </section>
    <section className="bg-white border-y border-leaf/10"><div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10">
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">QUESTIONS</p>
        <h2 className="font-display text-4xl text-leaf mt-2 mb-7">Before you visit</h2><Faq /></R>
      <R><EnquiryForm /></R>
    </div></section>

    <section className="max-w-7xl mx-auto px-4 pb-16 sm:pb-20">
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">FARMERS &amp; FIELDS</p>
      <h2 className="font-display text-4xl sm:text-5xl text-leaf mt-2">For the farmers who feed us</h2>
      <p className="mt-3 text-ink/70 max-w-2xl text-lg">Cotton, maize, chilli and more — bring your crop question to the shop, or send a field photo on WhatsApp.</p></R>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-9">
        {[[IMG.farmers, 'Farmers shaking hands in a golden field', 'Farmers first'], [IMG.cotton, 'Cotton field with white bolls', 'Cotton'], [IMG.workers, 'Farm workers in a green field', 'In the field'], [IMG.seedlings, 'Seedlings growing in soil', 'New season']].map(([src, alt, cap]) =>
          <R key={cap}><figure className="relative overflow-hidden rounded-3xl shadow-md group">
            <img src={src} srcSet={srcSet(src)} sizes="(max-width: 768px) 46vw, 320px" alt={alt} loading="lazy" className="h-44 sm:h-64 w-full object-cover group-hover:scale-105 transition duration-500" />
            <figcaption className="absolute bottom-3 left-3 bg-leaf/85 text-cream text-xs font-bold px-3 py-1.5 rounded-full">{cap}</figcaption>
          </figure></R>)}
      </div>
      <R><div className="mt-10 grid lg:grid-cols-2 gap-0 overflow-hidden rounded-[2rem] bg-white ring-1 ring-leaf/10 shadow-xl shadow-leaf/10">
        <div className="relative min-h-64">
          <img src="/logo.jpg" alt="Ravi Traders Farmers Adda shop board" className="absolute inset-0 h-full w-full object-cover object-top" loading="lazy" />
          <span className="absolute bottom-3 left-3 bg-leaf/85 text-cream text-xs font-bold px-3 py-1.5 rounded-full">Our shop board</span>
        </div>
        <div className="p-7 sm:p-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold"><MapPin size={16} /> SHOP LOCATION</p>
          <h2 className="font-display text-3xl sm:text-4xl text-leaf mt-2">Find us in Raichur</h2>
          <p className="mt-3 text-ink/80 text-lg leading-relaxed">{ADDRESS}</p>
          <p className="mt-2 inline-flex items-center gap-2 text-ink/75"><Clock size={16} className="text-field" /> Monday to Saturday · 9 AM – 10 PM</p>
          <p className="mt-2 text-ink/75">Search in Google: <strong>Ravi Traders Raichur</strong> or <strong>Sri Doddaraya Traders Raichur</strong></p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={MAPS} target="_blank" rel="noreferrer" className="btn btn-leaf"><span className="ic"><Navigation size={18} /></span> Get directions <span className="arr"><ArrowRight size={15} /></span></a>
            <a href={`tel:+91${PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Call {PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
          </div>
        </div>
      </div></R>
    </section>
    <section className="max-w-7xl mx-auto px-4 pb-16 sm:pb-20">
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">FESTIVAL EVENTS</p>
      <h2 className="font-display text-4xl sm:text-5xl text-leaf mt-2">Festival events</h2>
      <p className="mt-3 text-ink/70 max-w-2xl text-lg">Sri Doddaraya Traders — pesticides &amp; fertilizers. Festival season enquiries, call or WhatsApp the shop.</p></R>
      <R><figure className="mt-9 overflow-hidden rounded-[2rem] shadow-2xl shadow-leaf/20 ring-1 ring-leaf/10">
        <img src="/img/festival-banner.webp" alt="Sri Doddaraya Traders festival banner — pesticides and fertilizers, Ravi Yadav and Raju Yadav" loading="lazy" className="w-full h-auto object-cover" />
      </figure></R>
      <R><div className="mt-6 flex flex-wrap gap-3">
        <a href={`tel:+91${SECOND_PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Ravi Yadav · {SECOND_PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
        <a href={`tel:+91${THIRD_PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Ravi Yadav · {THIRD_PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
        <a href={`tel:+91${PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Raju Yadav · {PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
      </div></R>
    </section>
    <ShopBanner />
    <section className="max-w-7xl mx-auto px-4 py-14 sm:py-16">
      <R><div className="rounded-[2rem] bg-white ring-1 ring-leaf/10 shadow-xl shadow-leaf/10 p-7 sm:p-10 grid md:grid-cols-[1fr_auto] gap-7 items-center">
        <div><p className="text-xs font-bold tracking-[0.2em] text-gold">ON INSTAGRAM</p>
        <h2 className="font-display text-3xl sm:text-4xl text-leaf mt-2">Follow Ravi Traders</h2>
        <p className="mt-3 text-ink/75 text-lg leading-relaxed">Our official page is <strong>@ravi_tradersofficial</strong> — shop and farmers' field updates. Follow it, and for price or stock, message the shop directly on WhatsApp.</p></div>
        <div className="flex flex-col gap-3 md:w-72">
          <a href={INSTA} target="_blank" rel="noreferrer" className="btn btn-insta"><span className="ic"><Instagram size={19} /></span> Follow on Instagram <span className="arr"><ArrowRight size={15} /></span></a>
          <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-wa"><span className="ic"><MessageCircle size={19} /></span> Ask price &amp; stock <span className="arr"><ArrowRight size={15} /></span></a>
        </div></div></R>
    </section>
    <section className="relative overflow-hidden bg-leaf text-cream">
      <img src={IMG.paddy} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="lazy" />
      <div className="relative max-w-7xl mx-auto px-4 py-16 text-center">
        <R><h2 className="font-display text-4xl sm:text-5xl">Your crop. One message away.</h2>
        <p className="mt-3 text-cream/85">{ADDRESS}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-wa"><span className="ic"><MessageCircle size={19} /></span> WhatsApp the shop <span className="arr"><ArrowRight size={15} /></span></a>
          <a href={`tel:+91${PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Call {PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
        </div></R>
      </div>
    </section>
  </>
}

function PageHero({ title, sub, img, alt }: { title: string; sub: string; img: string; alt: string }) {
  return <section className="relative overflow-hidden bg-leaf text-cream">
    <img src={img} srcSet={srcSet(img)} sizes="100vw" fetchPriority="high" alt="" aria-hidden="true" className="settle absolute inset-0 h-full w-full object-cover object-center opacity-65" />
    <div className="absolute inset-0 bg-gradient-to-r from-leaf/95 via-leaf/65 to-leaf/10" />
    <div className="absolute inset-0 bg-gradient-to-t from-leaf/80 via-transparent to-leaf/25" />
    <div className="relative max-w-6xl mx-auto px-4 pt-12 pb-16 sm:py-16 lg:py-12 grid lg:grid-cols-[1.1fr_.85fr] gap-9 lg:gap-10 items-center">
      <div>
        <h1 className="font-display text-5xl sm:text-5xl lg:text-[3.2rem] leading-[1.05]">{title.split(' ').map((w, i) => <span key={i} className="hero-word" style={{ animationDelay: `${0.15 + i * 0.14}s` }}>{w}{i < title.split(' ').length - 1 ? '\u00a0' : ''}</span>)}</h1>
        <p className="rise2 mt-4 text-cream/95 max-w-xl text-base lg:text-lg leading-relaxed">{sub}</p>
      </div>
      <div className="rise3 relative max-w-md w-full mx-auto lg:max-w-none">
        <img src={img} srcSet={srcSet(img)} sizes="(max-width: 1024px) 92vw, 520px" fetchPriority="high" alt={alt} className="w-full h-[300px] sm:h-[360px] lg:h-[290px] object-cover object-center arch shadow-2xl ring-4 ring-harvest/80 rotate-1" />
        <img src="/logo.jpg" alt="Ravi Traders Farmers Adda board" className="absolute top-5 left-5 h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover object-top ring-4 ring-cream shadow-xl -rotate-2" />
      </div>
    </div></section>
}

function Products() {
  return <>
    <PageHero title="Products & enquiries" img={IMG.shoots} alt="Young green crop shoots growing in rich soil" sub="We keep the list honest: categories below, exact brands, pack sizes and today's price confirmed on WhatsApp or at the shop." />
    <section className="max-w-7xl mx-auto px-4 py-14">
      <R><div className="mb-10 rounded-[2rem] bg-leaf text-cream p-7 sm:p-10 relative overflow-hidden">
        <img src={IMG.cotton} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" loading="lazy" />
        <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div><p className="text-xs font-bold tracking-[0.2em] text-harvest">COTTON SPECIAL · SEEN AT THE SHOP</p>
          <h2 className="font-display text-3xl sm:text-4xl mt-2">Cotton seed KDCHH 202 BG II · Bollgard II</h2>
          <p className="mt-3 text-cream/85 leading-relaxed">Premium hybrid seeds for cotton, maize, chilli and more, with top-quality pesticides and fertilizers. Availability and price confirmed on WhatsApp — no prices listed here.</p></div>
          <a href={WA('Hello Ravi Traders, I want to enquire about cotton seed KDCHH 202 BG II Bollgard II. Please share availability and price.')} target="_blank" rel="noreferrer" className="btn btn-wa"><span className="ic"><MessageCircle size={19} /></span> Ask availability <span className="arr"><ArrowRight size={15} /></span></a>
        </div></div></R>
      <CategoryCards />
      <R><h2 className="font-display text-4xl text-leaf mt-20">Shop by crop stage</h2>
      <p className="mt-3 text-ink/70 text-lg max-w-2xl">Sowing, growing, or a problem in the field — start from your stage and ask on WhatsApp.</p></R>
      <div className="mt-9 sm:mb-4"><StageGuide /></div>
      <div className="mt-16 grid lg:grid-cols-2 gap-8 items-start">
        <R><h2 className="font-display text-4xl text-leaf">Not sure what to ask for?</h2>
          <p className="mt-4 text-ink/75 leading-relaxed text-lg">Tell us the crop, its stage, and what you are seeing in the field. A clear photo on WhatsApp helps more than a long description.</p>
          <ul className="mt-6 space-y-3 text-ink/80">
            <li className="flex gap-3"><Sprout className="text-field shrink-0" /> Crop name and acreage</li>
            <li className="flex gap-3"><Camera className="text-field shrink-0" /> Photo of the problem, if any</li>
            <li className="flex gap-3"><Clock className="text-field shrink-0" /> When you plan to visit the shop</li>
          </ul></R>
        <R><EnquiryForm /></R>
      </div>
      <div className="mt-14 grid lg:grid-cols-2 gap-8 items-stretch">
        <R className="h-full"><VisitChecklist /></R>
        <R><p className="text-xs font-bold tracking-[0.2em] text-gold">QUESTIONS</p>
          <h2 className="font-display text-4xl text-leaf mt-2 mb-7">Before you buy</h2><Faq /></R>
      </div>
    </section>
    <ShopBanner />
  </>
}

function About() {
  return <>
    <PageHero title="About the shop" img={IMG.workers} alt="Farm workers walking through a green field" sub="Sri Doddaraya Traders trades as Ravi Traders — Farmers Adda, Osman Gunj, Raichur." />
    <section className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-10 items-start">
      <R><figure className="relative"><img src="/logo.jpg" alt="Ravi Traders Farmers Adda shop board" className="rounded-[2rem] w-full shadow-2xl shadow-leaf/25 ring-1 ring-leaf/10" /><figcaption className="absolute bottom-4 left-4 bg-leaf/85 text-cream text-xs font-bold px-3 py-1.5 rounded-full">Our shop board · Osman Gunj, Raichur</figcaption></figure></R>
      <R><h2 className="font-display text-4xl text-leaf">Better nutrition. Better yield. Better tomorrow.</h2>
        <p className="mt-5 text-ink/75 leading-relaxed text-lg">That is the promise written on our board, and it is how the shop works: premium hybrid seeds (cotton, maize, chilli and more), top-quality pesticides and fertilizers — your trusted partner for high-yielding crops, confirmed honestly on price and stock.</p>
        <p className="mt-3 text-ink/75 leading-relaxed">Founder: <strong>G Ravi Yadav</strong>. At the shop: <strong>G Raju Yadav</strong>.</p>
        <ul className="mt-7 space-y-3.5 text-ink/85">
          <li className="flex gap-3"><MapPin className="text-field shrink-0" /> {ADDRESS}</li>
          <li className="flex gap-3"><Clock className="text-field shrink-0" /> Monday to Saturday · 9 AM – 10 PM</li>
          <li className="flex gap-3"><Phone className="text-field shrink-0" /> <span>Raju Yadav <a href={`tel:+91${PHONE}`} className="font-bold">{PHONE}</a> · Ravi Yadav <a href={`tel:+91${SECOND_PHONE}`} className="font-bold">{SECOND_PHONE}</a> · <a href={`tel:+91${THIRD_PHONE}`} className="font-bold">{THIRD_PHONE}</a></span></li>
          <li className="flex gap-3"><Instagram className="text-field shrink-0" /> <a href={INSTA} target="_blank" rel="noreferrer" className="font-bold">@ravi_tradersofficial</a></li>
        </ul>
        <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-leaf mt-8"><MessageCircle /> Message the shop <span className="arr"><ArrowRight size={15} /></span></a></R>
    </section>
    <section className="max-w-7xl mx-auto px-4 pb-14">
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">THE PEOPLE</p>
      <h2 className="font-display text-4xl text-leaf mt-2">Who you will meet</h2></R>
      <div className="grid sm:grid-cols-2 gap-5 mt-9">
        {[['G Ravi Yadav', '/img/ravi-yadav.webp'],
          ['G Raju Yadav', '/img/raju-yadav.webp']].map(([n, img]) =>
          <R key={n}><article className="bg-white rounded-[2rem] p-7 border border-leaf/10 shadow-md shadow-leaf/5 h-full text-center">
            <img src={img} alt={n} loading="lazy" className="mx-auto h-36 w-36 sm:h-44 sm:w-44 rounded-full object-cover ring-4 ring-harvest/40 shadow-lg" />
            <h3 className="font-display text-3xl text-leaf mt-5">{n}</h3>
          </article></R>)}
      </div>
      <R><div className="mt-10 rounded-[2rem] bg-leaf text-cream p-7 sm:p-10 relative overflow-hidden">
        <img src={IMG.sunset} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
        <div className="relative grid md:grid-cols-3 gap-7">
          {[['Better nutrition', 'Inputs matched to your crop and its stage — ask before you buy.'],
            ['Better yield', 'Premium hybrid seeds for cotton, maize, chilli and more, with plant care when the field needs it.'],
            ['Better tomorrow', 'Honest price and stock confirmation on WhatsApp, so no wasted trip to the shop.']].map(([t, d]) =>
            <div key={t}><h3 className="font-display text-2xl text-harvest">{t}</h3><p className="mt-2 text-cream/85 leading-relaxed">{d}</p></div>)}
        </div></div></R>
      <R><h2 className="font-display text-4xl text-leaf mt-14 mb-7">Shop at a glance</h2></R>
      <AtGlance />
    </section>
    <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[[IMG.cotton, 'Cotton field'], [IMG.farmers, 'Farmers in a golden field'], [IMG.seedlings, 'Seedlings in hand'], [IMG.paddy, 'Paddy field work']].map(([src, alt]) =>
        <R key={alt}><img src={src} srcSet={srcSet(src)} sizes="(max-width: 768px) 92vw, 420px" alt={alt} loading="lazy" className="rounded-3xl h-44 sm:h-56 w-full object-cover shadow-md hover:scale-[1.02] transition duration-500" /></R>)}
    </section>
  </>
}

function Contact() {
  return <>
    <PageHero title="Contact" img={IMG.sunset} alt="Golden sunset over a farm field" sub="Call, WhatsApp, or walk in — Monday to Saturday, 9 AM to 10 PM, Osman Gunj, Raichur." />
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          {[[Phone, 'Raju Yadav · Call / WhatsApp', PHONE, `tel:+91${PHONE}`], [Phone, 'Ravi Yadav', SECOND_PHONE, `tel:+91${SECOND_PHONE}`], [Phone, 'Ravi Yadav · Second number', THIRD_PHONE, `tel:+91${THIRD_PHONE}`], [Mail, 'Email', EMAIL, `mailto:${EMAIL}`], [Instagram, 'Instagram', '@ravi_tradersofficial', INSTA]].map(([Icon, l, v, h]: any) =>
            <R key={l}><a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center gap-5 bg-white rounded-3xl p-6 border border-leaf/10 hover:shadow-xl hover:-translate-y-0.5 transition">
              <span className="p-3.5 rounded-2xl bg-field/10 text-field shrink-0"><Icon size={24} /></span>
              <span className="min-w-0"><span className="text-xs font-bold tracking-widest text-gold">{l.toUpperCase()}</span>
              <span className="block font-display text-xl sm:text-2xl text-leaf mt-0.5 break-all">{v}</span></span></a></R>)}
          <R><div className="bg-leaf text-cream rounded-3xl p-6 relative overflow-hidden">
            <img src={IMG.rows} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
            <div className="relative"><span className="text-xs font-bold tracking-widest text-harvest">SHOP</span>
              <p className="mt-2.5 leading-relaxed text-lg">{ADDRESS}</p>
              <p className="mt-2 inline-flex items-center gap-2"><Clock size={16} className="text-harvest" /> Monday to Saturday · 9 AM – 10 PM</p>
              <a href={MAPS} target="_blank" rel="noreferrer" className="btn btn-gold mt-5">Open in Google Maps <span className="arr"><ArrowRight size={15} /></span></a>
            </div></div></R>
        </div>
        <R><EnquiryForm /></R>
      </div>
      <R><h2 className="font-display text-4xl text-leaf mt-16">Fastest way for your need</h2></R>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[[MessageCircle, 'Price & stock', `WhatsApp ${PHONE}`, WA('Hello Ravi Traders, please confirm availability and price.')],
          [Camera, 'Crop problem', 'Send a photo on WhatsApp', WA('Hello Ravi Traders, I have a crop problem. I will send a photo, please guide me.')],
          [Navigation, 'Reaching the shop', 'Google Maps directions', MAPS],
          [Instagram, 'Shop updates', '@ravi_tradersofficial', INSTA]].map(([Icon, t, d, h]: any) =>
          <R key={t}><a href={h} target="_blank" rel="noreferrer" className="block bg-white rounded-3xl p-6 border border-leaf/10 hover:shadow-xl hover:-translate-y-0.5 transition h-full">
            <span className="inline-flex p-3.5 rounded-2xl bg-field/10 text-field"><Icon size={24} /></span>
            <h3 className="font-display text-xl text-leaf mt-4">{t}</h3><p className="text-sm text-ink/70 mt-1">{d}</p>
          </a></R>)}
      </div>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <CopyBtn text={ADDRESS} label="Copy address" />
        <CopyBtn text={PHONE} label="Copy phone" />
        <CopyBtn text={EMAIL} label="Copy email" />
      </div>
      <div className="mt-14 grid lg:grid-cols-2 gap-8 items-stretch">
        <R className="h-full"><VisitChecklist /></R>
        <R><p className="text-xs font-bold tracking-[0.2em] text-gold">QUESTIONS</p>
          <h2 className="font-display text-4xl text-leaf mt-2 mb-7">Before you visit</h2><Faq /></R>
      </div>
    </section>
  </>
}

export default function App() {
  useReveal()
  const [scroll, setScroll] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      setScroll(h.scrollHeight > h.clientHeight ? h.scrollTop / (h.scrollHeight - h.clientHeight) : 0)
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  return <div className="min-h-screen flex flex-col">
    <Loader />
    <div className="scroll-progress" style={{ transform: `scaleX(${scroll})` }} aria-hidden="true" />
    <Header path={path} />
    <main className="flex-1">{path === '/products' ? <Products /> : path === '/about' ? <About /> : path === '/contact' ? <Contact /> : <Home />}</main>
    <footer className="bg-leaf text-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 pt-14 pb-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-9 relative">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <img src="/logo.jpg" alt="Ravi Traders logo" className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-harvest" />
            <div><p className="font-display text-2xl leading-tight">Sri Doddaraya Traders</p>
            <p className="text-harvest text-xs font-bold tracking-[0.16em]">RAVI TRADERS · FARMERS ADDA</p></div>
          </div>
          <p className="text-cream/80 mt-4 max-w-sm leading-relaxed">Better nutrition · Better yield · Better tomorrow. Premium hybrid seeds, pesticides and fertilizers at Osman Gunj, Raichur — trusted partner for high-yielding crops.</p>
          <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-gold mt-5"><MessageCircle size={18} /> WhatsApp {PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
        </div>
        <div className="text-sm space-y-2.5"><p className="font-bold text-harvest tracking-wide">VISIT</p>
          <p className="text-cream/85 leading-relaxed">{ADDRESS}</p><p className="text-cream/85">Mon–Sat · 9 AM – 10 PM</p>
          <p>{nav.map(([h, l]) => <a key={h} href={h} className="block py-1 hover:text-harvest">{l}</a>)}</p></div>
        <div className="text-sm space-y-2.5"><p className="font-bold text-harvest tracking-wide">CONTACT</p>
          <p>Raju Yadav · <a href={`tel:+91${PHONE}`} className="hover:text-harvest">{PHONE}</a></p>
          <p>Ravi Yadav · <a href={`tel:+91${SECOND_PHONE}`} className="hover:text-harvest">{SECOND_PHONE}</a></p>
          <p>Ravi Yadav · <a href={`tel:+91${THIRD_PHONE}`} className="hover:text-harvest">{THIRD_PHONE}</a></p>
          <p><a href={`mailto:${EMAIL}`} className="hover:text-harvest break-all">{EMAIL}</a></p>
          <p><a href={INSTA} target="_blank" rel="noreferrer" className="hover:text-harvest">Instagram · @ravi_tradersofficial</a></p></div>
      </div>
      <div className="border-t border-cream/15 relative"><div className="max-w-7xl mx-auto px-4 py-4 text-xs text-cream/70 flex flex-wrap items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} Sri Doddaraya Traders · Ravi Traders</span>
        <span className="inline-flex flex-wrap items-center gap-2">Designed &amp; Developed by
          <a href="https://www.webmark.co.in" target="_blank" rel="noreferrer" aria-label="WebMark" className="inline-flex items-center gap-1.5 font-semibold text-cream/90 hover:text-harvest">
            <span className="inline-flex items-center rounded bg-white px-1.5 py-0.5"><img src="https://webmark.co.in/WEBMARK-01.png" alt="WebMark logo" className="h-4 w-auto" loading="lazy" /></span>
            WebMark
          </a>
        </span></div></div>
    </footer>
    <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" aria-label="WhatsApp the shop" className="fixed bottom-5 right-5 z-50 hidden sm:block bg-field text-white p-4 rounded-full shadow-2xl shadow-leaf/40 hover:bg-leaf transition"><MessageCircle size={26} /></a>
    {scroll > 0.25 && <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="back-top"><ArrowUp size={20} /></button>}
    <div className="sticky-bar">
      <a href={`tel:+91${PHONE}`} className="bg-cream text-leaf ring-2 ring-leaf"><Phone size={20} /> Call</a>
      <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="bg-[#128c4a] text-white"><MessageCircle size={21} /> WhatsApp shop</a>
    </div>
  </div>
}
