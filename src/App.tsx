import { useEffect, useState } from 'react'
import { Phone, MessageCircle, MapPin, Clock, Mail, Instagram, Menu, X, Sprout, Leaf, ShieldCheck, PackageCheck, ArrowRight, Send, ChevronDown, Camera, Tractor, Wheat } from 'lucide-react'

const PHONE = '9347620039'
const INSTA_PHONE = '9901050393' // listed on Instagram
const WA = (msg: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`
const EMAIL = 'grajuyadav114@gmail.com'
const ADDRESS = '6975+PPR, Gunj Main Rd, Osman Gunj, Raichur, Karnataka 584102'
const INSTA = 'https://www.instagram.com/ravi_tradersofficial'
const IMG = {
  hero: '/img/hero.jpg',
  soil: '/img/soil.jpg',
  shoots: '/img/shoots.jpg',
  seedlings: '/img/seedlings.jpg',
  paddy: '/img/paddy.jpg',
  rows: '/img/rows.jpg',
  sunset: '/img/sunset.jpg',
  workers: '/img/workers.jpg',
}
const categories = [
  { accent:'#177245', icon: Sprout, img: IMG.shoots, title: 'Premium Hybrid Seeds', tag: 'Cotton · Maize · Chilli & more', text: 'Premium hybrid seeds for cotton, maize, chilli and more. Tell us your crop and acreage — availability confirmed on WhatsApp.' },
  { accent:'#d9a400', icon: PackageCheck, img: IMG.soil, title: 'Fertilizers', tag: 'Top-quality range', text: 'Top-quality fertilizers for field crops. We confirm what is in stock and the current price before you travel to the shop.' },
  { accent:'#2e7d5b', icon: ShieldCheck, img: IMG.seedlings, title: 'Pesticides & Plant Care', tag: 'Protection inputs', text: 'Top-quality pesticides and plant-care inputs. Send a photo of the crop problem on WhatsApp and ask what suits your crop.' },
  { accent:'#6b4a2b', icon: Tractor, img: IMG.paddy, title: 'Crop Nutrition & Enquiries', tag: 'Ask before you buy', text: 'Nutrition matched to your crop stage, and straight guidance before you buy — your trusted partner for high-yielding crops.' },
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

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-50">
    <div className="bg-leaf text-cream text-xs sm:text-sm"><div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap gap-x-5 gap-y-1 justify-between">
      <span className="inline-flex items-center gap-1.5"><Clock size={14} /> Mon–Sat · 9 AM – 10 PM</span>
      <span className="hidden sm:inline-flex items-center gap-1.5"><MapPin size={14} /> Osman Gunj, Raichur</span>
      <a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-1.5 font-bold text-harvest"><Phone size={14} /> {PHONE}</a></div></div>
    <div className="bg-cream/95 backdrop-blur border-b border-leaf/10 shadow-sm shadow-leaf/5">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
        <a href="/" className="flex items-center gap-3 min-w-0">
          <img src="/logo.jpg" alt="Ravi Traders logo" className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover object-top ring-2 ring-harvest shrink-0" />
          <span className="min-w-0"><span className="block font-display text-base sm:text-2xl text-leaf leading-tight truncate">Sri Doddaraya Traders</span>
          <span className="block text-[10px] sm:text-xs text-field font-bold tracking-[0.14em]">RAVI TRADERS · FARMERS ADDA · RAICHUR</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-1 font-semibold bg-white/70 ring-1 ring-leaf/10 rounded-full p-1.5">
          {nav.map(([h, l]) => <a key={h} href={h} className={`px-4 py-2.5 rounded-full transition ${path === h ? 'bg-leaf text-cream' : 'hover:bg-leaf/10 text-leaf'}`}>{l}</a>)}
          <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-gold ml-2 !py-2.5 !px-5"><MessageCircle size={18} /> WhatsApp <span className="arr"><ArrowRight size={15} /></span></a>
        </nav>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="md:hidden p-3 rounded-full bg-leaf text-cream shrink-0">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="md:hidden px-4 pb-4 flex flex-col gap-1 font-semibold">{nav.map(([h, l]) => <a key={h} href={h} className="py-3 px-3 rounded-xl border-b border-leaf/10 text-leaf">{l}</a>)}
        <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} className="mt-3 bg-harvest text-ink px-5 py-3.5 rounded-full text-center font-bold">WhatsApp the shop</a></nav>}
    </div>
  </header>
}

function EnquiryForm() {
  const [f, setF] = useState({ name: '', crop: '', need: 'Premium Hybrid Seeds', msg: '' })
  const send = () => window.open(WA(`Hello Ravi Traders (Sri Doddaraya Traders), I am ${f.name || 'a farmer'}. Crop: ${f.crop || '-'}. I need: ${f.need}. ${f.msg}`), '_blank')
  const input = 'w-full rounded-2xl border border-leaf/20 bg-cream/60 px-4 py-3.5 outline-none focus:ring-2 focus:ring-field focus:bg-white transition'
  return <div className="bg-white rounded-[2rem] p-5 sm:p-8 shadow-2xl shadow-leaf/15 border border-leaf/10">
    <p className="text-xs font-bold tracking-[0.18em] text-gold">FASTEST WAY</p>
    <h3 className="font-display text-3xl text-leaf mt-1">Ask on WhatsApp</h3>
    <p className="text-sm text-ink/70 mt-2">Fill this, tap send — WhatsApp opens with your enquiry ready. Price and stock confirmed by the shop.</p>
    <div className="grid sm:grid-cols-2 gap-3 mt-6">
      <input className={input} placeholder="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
      <input className={input} placeholder="Your crop (cotton, maize, chilli…)" value={f.crop} onChange={e => setF({ ...f, crop: e.target.value })} />
      <select className={input} value={f.need} onChange={e => setF({ ...f, need: e.target.value })}>{categories.map(c => <option key={c.title}>{c.title}</option>)}</select>
      <input className={input} placeholder="Quantity / question" value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} />
    </div>
    <button onClick={send} className="btn btn-leaf mt-5 w-full justify-center"><Send size={18} /> Send enquiry on WhatsApp <span className="arr"><ArrowRight size={15} /></span></button>
    <p className="text-xs text-ink/55 mt-3 text-center">Shop hours: Monday to Saturday, 9 AM – 10 PM</p>
  </div>
}

function CategoryCards() {
  return <div className="grid sm:grid-cols-2 gap-5 lg:gap-7">{categories.map((c, i) => <R key={c.title} className={i % 2 ? 'sm:translate-y-6' : ''}>
    <article className="cat-card group bg-white rounded-[2rem] overflow-hidden border border-leaf/10 shadow-md shadow-leaf/5 h-full">
      <div className="h-1.5" style={{background:c.accent}} />
      <div className="relative h-56 sm:h-64 overflow-hidden mx-3 mt-3 arch">
        <img src={c.img} alt={c.title} className="card-img h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-leaf/70 via-transparent to-transparent" />
        <span className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-harvest text-ink text-xs font-bold px-3.5 py-1.5 rounded-full">{c.tag}</span><span className="absolute bottom-16 right-5 font-display text-4xl text-harvest drop-shadow-[0_2px_8px_rgba(0,0,0,.7)]">0{i+1}</span>
        <h3 className="absolute bottom-4 left-5 font-display text-3xl text-white flex items-center gap-2.5"><c.icon className="text-harvest" size={28} /> {c.title}</h3>
      </div>
      <div className="p-6 pt-5">
        <p className="text-ink/75 leading-relaxed">{c.text}</p>
        <a href={WA(`Hello Ravi Traders, I want to enquire about ${c.title}. Please share availability and price.`)} target="_blank" rel="noreferrer" className="btn btn-leaf mt-5 w-full justify-between">Ask price &amp; stock <span className="arr"><ArrowRight size={15} /></span></a>
      </div>
    </article></R>)}</div>
}

const faqs = [
  ['Do you list prices on the website?', 'No — fertilizer prices and stock change with the season. Message us on WhatsApp and the shop confirms today\'s price and availability before you come.'],
  ['What should I tell you in my enquiry?', 'Your name, your crop, what you need and roughly how much. If it is a crop problem, send a clear photo of the affected leaves or field.'],
  ['Where is the shop?', `${ADDRESS}. Open Monday to Saturday, 9 AM to 10 PM.`],
  ['Can I call instead of messaging?', `Yes — call ${PHONE} during shop hours, or tap any WhatsApp button on this page.`],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return <div className="space-y-3">{faqs.map(([q, a], i) => <div key={q} className="bg-white rounded-3xl border border-leaf/10 overflow-hidden">
    <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-bold text-leaf">{q}<ChevronDown className={`shrink-0 transition ${open === i ? 'rotate-180' : ''}`} /></button>
    {open === i && <p className="px-6 pb-6 text-ink/75 leading-relaxed">{a}</p>}</div>)}</div>
}

function Marquee() {
  const items = ['Premium Hybrid Seeds', 'Cotton · Maize · Chilli', 'Pesticides', 'Fertilizers', 'Farmers Adda', 'Garladinne · Raichur']
  const row = [...items, ...items]
  return <div className="bg-harvest text-ink overflow-hidden py-3 border-y-4 border-leaf/90"><div className="marquee flex gap-10 whitespace-nowrap font-display text-lg w-max">
    {row.map((t, i) => <span key={i} className="inline-flex items-center gap-10">{t}<Wheat size={18} /></span>)}</div></div>
}

function Home() {
  return <>
    <section className="relative overflow-hidden bg-leaf text-cream">
      <img src={IMG.hero} alt="Green crop rows in a farm field" className="settle absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-r from-leaf via-leaf/85 to-leaf/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-leaf/90 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 pt-14 pb-20 sm:py-24 grid lg:grid-cols-[1.15fr_.85fr] gap-12 items-center">
        <div>
          <p className="rise inline-flex items-center gap-2 bg-harvest text-ink font-bold text-xs sm:text-sm px-4 py-2 rounded-full tracking-wide"><Leaf size={15} /> FARMERS ADDA · GARLADINNE · RAICHUR</p>
          <h1 className="font-display text-[2.9rem] leading-[1.02] sm:text-8xl mt-6 tracking-tight">
            <span className="rise block">Better nutrition.</span>
            <span className="rise2 block"><span className="gold-text">Better</span> <span className="outline-word">yield.</span></span>
            <span className="rise3 block">Better tomorrow.</span>
          </h1>
          <p className="rise3 mt-6 text-base sm:text-lg text-cream/90 max-w-xl leading-relaxed">Sri Doddaraya Traders — Ravi Traders, your farm-input shop at Osman Gunj, Raichur. Premium hybrid seeds, pesticides and fertilizers — your trusted partner for high-yielding crops, with straight guidance before you buy.</p>
          <div className="rise4 mt-8 flex flex-wrap gap-3">
            <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-wa"><span className="ic"><MessageCircle size={19} /></span> WhatsApp {PHONE} <span className="arr"><ArrowRight size={15} /></span></a>
            <a href={`tel:+91${PHONE}`} className="btn btn-call"><span className="ic"><Phone size={18} /></span> Call the shop <span className="arr"><ArrowRight size={15} /></span></a>
            <a href="/products" className="btn btn-outline">See products <span className="arr"><ArrowRight size={15} /></span></a>
          </div>
          <div className="rise4 mt-8 flex flex-wrap gap-2.5 text-sm">
            {[['Mon–Sat · 9 AM – 10 PM', Clock], ['Osman Gunj, Raichur', MapPin], ['Price & stock on WhatsApp', MessageCircle]].map(([t, Icon]: any) =>
              <span key={t} className="inline-flex items-center gap-2 bg-white/10 ring-1 ring-cream/25 px-4 py-2 rounded-full"><Icon size={15} className="text-harvest" /> {t}</span>)}
          </div>
        </div>
        <div className="rise3 relative hidden lg:block">
          <img src="/logo.jpg" alt="Ravi Traders Farmers Adda board" className="w-full max-w-md mx-auto arch shadow-2xl ring-4 ring-harvest/70 rotate-1" />
          <div className="absolute -bottom-5 left-6 bg-cream text-leaf rounded-2xl px-5 py-4 shadow-xl -rotate-1">
            <p className="text-xs font-bold tracking-widest text-gold">AT THE SHOP</p>
            <p className="font-display text-xl mt-0.5">G Ravi Yadav · G Raju Yadav</p>
          </div>
        </div>
      </div>
    </section>
    <Marquee />
    <section className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">WHAT WE SELL</p>
      <h2 className="font-display text-4xl sm:text-5xl text-leaf mt-2">What farmers come here for</h2>
      <p className="mt-3 text-ink/70 max-w-2xl text-lg">Prices and stock change with the season, so we confirm both on WhatsApp — no old rates sitting on a website.</p></R>
      <div className="mt-10 sm:mb-6"><CategoryCards /></div>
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
        <p className="mt-5 text-ink/75 leading-relaxed text-lg">Founded by <strong>G Ravi Yadav</strong>, with <strong>G Raju Yadav</strong> at the shop, Ravi Traders serves farmers around Garladinne and Raichur from Gunj Main Road, Osman Gunj.</p>
        <p className="mt-3 text-ink/75 leading-relaxed">Bring your crop problem — or just send a photo on WhatsApp — and ask what actually suits your field and stage of growth.</p>
        <a href="/about" className="btn btn-leaf mt-6">About the shop <span className="arr"><ArrowRight size={15} /></span></a></R>
    </section>
    <section className="bg-white border-y border-leaf/10"><div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10">
      <R><p className="text-xs font-bold tracking-[0.2em] text-gold">QUESTIONS</p>
        <h2 className="font-display text-4xl text-leaf mt-2 mb-7">Before you visit</h2><Faq /></R>
      <R><EnquiryForm /></R>
    </div></section>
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

function PageHero({ title, sub, img }: { title: string; sub: string; img: string }) {
  return <section className="relative overflow-hidden bg-leaf text-cream">
    <img src={img} alt="" className="settle absolute inset-0 h-full w-full object-cover opacity-35" />
    <div className="absolute inset-0 bg-gradient-to-r from-leaf via-leaf/80 to-transparent" />
    <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-20">
      <h1 className="rise font-display text-5xl sm:text-6xl">{title}</h1>
      <p className="rise2 mt-4 text-cream/90 max-w-2xl text-lg leading-relaxed">{sub}</p>
    </div></section>
}

function Products() {
  return <>
    <PageHero title="Products & enquiries" img={IMG.shoots} sub="We keep the list honest: categories below, exact brands, pack sizes and today's price confirmed on WhatsApp or at the shop." />
    <section className="max-w-7xl mx-auto px-4 py-14">
      <R><div className="mb-10 rounded-[2rem] bg-leaf text-cream p-7 sm:p-10 relative overflow-hidden">
        <img src={IMG.rows} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
        <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div><p className="text-xs font-bold tracking-[0.2em] text-harvest">SEEN AT THE SHOP</p>
          <h2 className="font-display text-3xl sm:text-4xl mt-2">Cotton seed KDCHH 202 BG II · Bollgard II</h2>
          <p className="mt-3 text-cream/85 leading-relaxed">Premium hybrid seeds for cotton, maize, chilli and more, with top-quality pesticides and fertilizers. Availability and price confirmed on WhatsApp — no prices listed here.</p></div>
          <a href={WA('Hello Ravi Traders, I want to enquire about cotton seed KDCHH 202 BG II Bollgard II. Please share availability and price.')} target="_blank" rel="noreferrer" className="btn btn-wa"><span className="ic"><MessageCircle size={19} /></span> Ask availability <span className="arr"><ArrowRight size={15} /></span></a>
        </div></div></R>
      <CategoryCards />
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
    </section>
  </>
}

function About() {
  return <>
    <PageHero title="About the shop" img={IMG.workers} sub="Sri Doddaraya Traders trades as Ravi Traders — Farmers Adda at Garladinne, Raichur." />
    <section className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-10 items-start">
      <R><img src="/logo.jpg" alt="Ravi Traders Farmers Adda board" className="rounded-[2rem] w-full shadow-2xl shadow-leaf/25 ring-1 ring-leaf/10" /></R>
      <R><h2 className="font-display text-4xl text-leaf">Better nutrition. Better yield. Better tomorrow.</h2>
        <p className="mt-5 text-ink/75 leading-relaxed text-lg">That is the promise written on our board, and it is how the shop works: premium hybrid seeds (cotton, maize, chilli and more), top-quality pesticides and fertilizers — your trusted partner for high-yielding crops, confirmed honestly on price and stock.</p>
        <p className="mt-3 text-ink/75 leading-relaxed">Founder: <strong>G Ravi Yadav</strong>. At the shop: <strong>G Raju Yadav</strong>.</p>
        <ul className="mt-7 space-y-3.5 text-ink/85">
          <li className="flex gap-3"><MapPin className="text-field shrink-0" /> {ADDRESS}</li>
          <li className="flex gap-3"><Clock className="text-field shrink-0" /> Monday to Saturday · 9 AM – 10 PM</li>
          <li className="flex gap-3"><Phone className="text-field shrink-0" /> <span><a href={`tel:+91${PHONE}`} className="font-bold">{PHONE}</a> · <a href={`tel:+91${INSTA_PHONE}`} className="font-bold">{INSTA_PHONE}</a> <span className="text-ink/60">(listed on Instagram)</span></span></li>
          <li className="flex gap-3"><Instagram className="text-field shrink-0" /> <a href={INSTA} target="_blank" rel="noreferrer" className="font-bold">@ravi_tradersofficial</a></li>
        </ul>
        <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="btn btn-leaf mt-8"><MessageCircle /> Message the shop <span className="arr"><ArrowRight size={15} /></span></a></R>
    </section>
    <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[[IMG.rows, 'Young crop rows'], [IMG.seedlings, 'Seedlings in hand'], [IMG.sunset, 'Field at sunset'], [IMG.paddy, 'Paddy field work']].map(([src, alt]) =>
        <R key={alt}><img src={src} alt={alt} loading="lazy" className="rounded-3xl h-44 sm:h-56 w-full object-cover shadow-md hover:scale-[1.02] transition duration-500" /></R>)}
    </section>
  </>
}

function Contact() {
  return <>
    <PageHero title="Contact" img={IMG.sunset} sub="Call, WhatsApp, or walk in — Monday to Saturday, 9 AM to 10 PM, Osman Gunj, Raichur." />
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          {[[Phone, 'Call / WhatsApp', PHONE, `tel:+91${PHONE}`], [Phone, 'Also listed on Instagram', INSTA_PHONE, `tel:+91${INSTA_PHONE}`], [Mail, 'Email', EMAIL, `mailto:${EMAIL}`], [Instagram, 'Instagram', '@ravi_tradersofficial', INSTA]].map(([Icon, l, v, h]: any) =>
            <R key={l}><a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center gap-5 bg-white rounded-3xl p-6 border border-leaf/10 hover:shadow-xl hover:-translate-y-0.5 transition">
              <span className="p-3.5 rounded-2xl bg-field/10 text-field shrink-0"><Icon size={24} /></span>
              <span className="min-w-0"><span className="text-xs font-bold tracking-widest text-gold">{l.toUpperCase()}</span>
              <span className="block font-display text-xl sm:text-2xl text-leaf mt-0.5 break-all">{v}</span></span></a></R>)}
          <R><div className="bg-leaf text-cream rounded-3xl p-6 relative overflow-hidden">
            <img src={IMG.rows} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
            <div className="relative"><span className="text-xs font-bold tracking-widest text-harvest">SHOP</span>
              <p className="mt-2.5 leading-relaxed text-lg">{ADDRESS}</p>
              <p className="mt-2 inline-flex items-center gap-2"><Clock size={16} className="text-harvest" /> Monday to Saturday · 9 AM – 10 PM</p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noreferrer" className="btn btn-gold mt-5">Open in Google Maps <span className="arr"><ArrowRight size={15} /></span></a>
            </div></div></R>
        </div>
        <R><EnquiryForm /></R>
      </div>
    </section>
  </>
}

export default function App() {
  useReveal()
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  return <div className="min-h-screen flex flex-col">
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
          <p><a href={`tel:+91${PHONE}`} className="hover:text-harvest">{PHONE}</a></p>
          <p><a href={`tel:+91${INSTA_PHONE}`} className="hover:text-harvest">{INSTA_PHONE}</a> <span className="text-cream/60">(Instagram)</span></p>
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
    <div className="sticky-bar">
      <a href={`tel:+91${PHONE}`} className="bg-cream text-leaf ring-2 ring-leaf"><Phone size={20} /> Call</a>
      <a href={WA('Hello Ravi Traders, I have a farm enquiry.')} target="_blank" rel="noreferrer" className="bg-[#128c4a] text-white"><MessageCircle size={21} /> WhatsApp shop</a>
    </div>
  </div>
}
