import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Home, Zap, ChevronDown, Phone, X, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const SERVICEM8 = 'https://book.servicem8.com/request_service_booking?strVendorUUID=6e2c2e55-63da-4c03-99dd-20efc62b8e7b#d8fcbe6a-3130-4abf-97b8-23ca142cc3bb'

const ductedConfigs = [
  {
    label: '2 Bed + 1 Living',
    capacity: '7.1kW',
    zones: '2 zones — Day / Night',
    outlets: '3–4 outlets',
    fromPrice: '$6,999',
    description: 'Ideal for units and smaller homes. All bedrooms share one zone, living areas share another — maximising efficiency without sacrificing comfort.',
  },
  {
    label: '3 Bed + 1 Living',
    capacity: '10kW',
    zones: '2–3 zones',
    outlets: '5–6 outlets',
    fromPrice: '$8,341',
    description: 'Great for family homes. Day/night zoning keeps running costs low, or upgrade to individual room zones for full control over every room.',
  },
  {
    label: '3 Bed + 2 Living',
    capacity: '12.5kW',
    zones: '4 zones — Individual',
    outlets: '6–8 outlets',
    fromPrice: '$9,249',
    description: 'Perfect for modern homes with separate living and dining areas. Individual zoning means you only cool the rooms you\'re actually using.',
  },
  {
    label: '4 Bed + 2 Living',
    capacity: '14kW',
    zones: '4–5 zones',
    outlets: '8–10 outlets',
    fromPrice: '$9,500',
    description: 'For larger family homes needing full-home coverage. Individual zone control throughout with enough capacity to run multiple areas simultaneously.',
  },
  {
    label: '4 Bed + 3 Living / Large Home',
    capacity: '16kW+',
    zones: '5–6 zones',
    outlets: '10–12 outlets',
    fromPrice: '$10,958',
    description: 'Full-home comfort for large or high-spec properties. Custom designed around your floor plan, lifestyle, and ceiling structure.',
  },
]

const SIZES = [2.5, 3.5, 5.0, 7.1, 9.0]

const splitSystemPricing = [
  {
    tier: 'Budget',
    brands: 'Kelvinator, Midea, entry Samsung/LG',
    rows: [
      { capacity: '2.0kW', price: '$1,706' },
      { capacity: '2.5kW', price: '$1,819' },
      { capacity: '3.5kW', price: '$1,983' },
      { capacity: '5.0kW', price: '$2,439' },
      { capacity: '6.0kW', price: '$2,589' },
      { capacity: '7.0kW', price: '$2,751' },
      { capacity: '8.0kW', price: '$3,093' },
    ],
  },
  {
    tier: 'Mid',
    brands: 'Fujitsu, Mitsubishi Heavy, Panasonic',
    rows: [
      { capacity: '2.6kW', price: '$2,135' },
      { capacity: '3.4kW', price: '$2,336' },
      { capacity: '4.2kW', price: '$2,646' },
      { capacity: '5.0kW', price: '$2,896' },
      { capacity: '6.0kW', price: '$3,105' },
      { capacity: '7.1kW', price: '$3,353' },
    ],
  },
  {
    tier: 'Premium',
    brands: 'Daikin, Mitsubishi Electric, ActronAir',
    rows: [
      { capacity: '2.0kW', price: '$2,061' },
      { capacity: '2.5kW', price: '$2,123' },
      { capacity: '3.5kW', price: '$2,378' },
      { capacity: '4.6kW', price: '$2,744' },
      { capacity: '5.0kW', price: '$2,913' },
      { capacity: '6.0kW', price: '$3,190' },
      { capacity: '7.1kW', price: '$3,446' },
      { capacity: '8.5kW', price: '$4,721' },
      { capacity: '9.5kW', price: '$5,380' },
    ],
  },
]

const nearestCapacity = (recKw: number) => {
  return splitSystemPricing.map((tier) => {
    const parsed = tier.rows.map((r) => ({ ...r, kw: parseFloat(r.capacity.replace('kW', '')) }))
    const match = parsed.find((r) => r.kw >= recKw) || parsed[parsed.length - 1]
    return { tier: tier.tier, brands: tier.brands, capacity: match.capacity, price: match.price }
  })
}

const SIZE_LABELS: Record<number, string> = {
  2.5: 'Small bedroom or study',
  3.5: 'Standard bedroom or small living room',
  5.0: 'Large bedroom, medium living room',
  7.1: 'Large open-plan living or master suite',
  9.0: 'Very large space or difficult conditions',
}

type QuoteConfig = { label: string; detail: string }

const QuoteModal = ({ config, onClose }: { config: QuoteConfig; onClose: () => void }) => {
  const [form, setForm] = useState({ name: '', phone: '', suburb: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'calculator-quote',
          configuration: config.label,
          detail: config.detail,
          ...form,
        }).toString(),
      })
      setSubmitted(true)
    } catch {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-14 h-14 text-sky-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Request received!</h3>
            <p className="text-slate-500 text-sm">We'll be in touch shortly to confirm your quote for <span className="font-semibold text-slate-700">{config.label}</span>.</p>
            <Button onClick={onClose} className="mt-6 bg-sky-500 hover:bg-sky-400 text-white">Close</Button>
          </div>
        ) : (
          <>
            <div className="mb-5">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Get a quote</h3>
              <div className="inline-flex items-center gap-2 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1.5 text-sm">
                <Home className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="text-sky-700 font-semibold">{config.label}</span>
                <span className="text-sky-500">·</span>
                <span className="text-sky-600 text-xs">{config.detail}</span>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="form-name" value="calculator-quote" />
              <input type="hidden" name="configuration" value={config.label} />
              <input type="hidden" name="detail" value={config.detail} />
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1">Your name *</label>
                <input
                  required type="text" placeholder="e.g. Sarah"
                  value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1">Phone number *</label>
                <input
                  required type="tel" placeholder="e.g. 0400 000 000"
                  value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1">Your suburb *</label>
                <input
                  required type="text" placeholder="e.g. Cronulla"
                  value={form.suburb} onChange={e => setForm(f => ({ ...f, suburb: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1">Anything else? <span className="font-normal text-slate-400">(optional)</span></label>
                <textarea
                  placeholder="e.g. 2-storey home, need quote ASAP"
                  rows={2} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 resize-none"
                />
              </div>
              <Button type="submit" disabled={submitting} className="w-full bg-sky-500 hover:bg-sky-400 text-white">
                {submitting ? 'Sending...' : 'Request my quote'} {!submitting && <ArrowRight className="ml-2 w-4 h-4" />}
              </Button>
              <p className="text-xs text-slate-400 text-center">We'll call you back within 1 business day — no spam, ever.</p>
            </form>
          </>
        )}
      </motion.div>
    </div>
  )
}

const HeatLoadCalculator = () => {
  const [roomType, setRoomType] = useState<'bedroom' | 'living' | 'openplan' | 'office'>('living')
  const [area, setArea] = useState(30)
  const [ceiling, setCeiling] = useState<'standard' | 'high' | 'veryhigh'>('standard')
  const [sun, setSun] = useState<'shaded' | 'some' | 'full'>('some')
  const [insulation, setInsulation] = useState<'good' | 'average' | 'poor'>('average')

  const baseW: Record<string, number> = { bedroom: 130, living: 160, openplan: 190, office: 145 }
  const cm: Record<string, number> = { standard: 1.0, high: 1.1, veryhigh: 1.25 }
  const sm: Record<string, number> = { shaded: 0.85, some: 1.0, full: 1.2 }
  const im: Record<string, number> = { good: 0.9, average: 1.0, poor: 1.25 }

  const rawKw = (area * baseW[roomType] * cm[ceiling] * sm[sun] * im[insulation]) / 1000
  const rec = SIZES.find(s => s >= rawKw) ?? 9.0

  const roomTypes = [
    { key: 'bedroom', label: 'Bedroom' },
    { key: 'living', label: 'Living room' },
    { key: 'openplan', label: 'Open plan kitchen/living' },
    { key: 'office', label: 'Home office' },
  ]

  const btnClass = (active: boolean) =>
    `px-3 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
      active ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
    }`

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      {/* Inputs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-3">Room type</label>
          <div className="grid grid-cols-2 gap-2">
            {roomTypes.map(rt => (
              <button key={rt.key} onClick={() => setRoomType(rt.key as typeof roomType)} className={btnClass(roomType === rt.key)}>
                {rt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1">
            Room size: <span className="text-sky-600 font-bold">{area} m²</span>
          </label>
          <p className="text-xs text-slate-400 mb-3">e.g. 4×4 = 16m² · 5×6 = 30m² · 6×8 = 48m²</p>
          <input
            type="range" min={10} max={100} step={5} value={area}
            onChange={e => setArea(Number(e.target.value))}
            className="w-full accent-sky-500 h-2 cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>10m²</span><span>55m²</span><span>100m²</span>
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-3">Ceiling height</label>
          <div className="flex gap-2">
            {[
              { key: 'standard', label: 'Standard (2.4m)' },
              { key: 'high', label: 'High (2.7m)' },
              { key: 'veryhigh', label: 'Very high (3m+)' },
            ].map(c => (
              <button key={c.key} onClick={() => setCeiling(c.key as typeof ceiling)} className={`flex-1 ${btnClass(ceiling === c.key)} text-xs`}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-3">Sun exposure</label>
          <div className="flex gap-2">
            {[
              { key: 'shaded', label: 'Shaded' },
              { key: 'some', label: 'Some sun' },
              { key: 'full', label: 'Full sun (N/W)' },
            ].map(s => (
              <button key={s.key} onClick={() => setSun(s.key as typeof sun)} className={`flex-1 ${btnClass(sun === s.key)} text-xs`}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-3">Insulation / home age</label>
          <div className="flex gap-2">
            {[
              { key: 'good', label: 'Good — modern home' },
              { key: 'average', label: 'Average' },
              { key: 'poor', label: 'Poor — older home' },
            ].map(ins => (
              <button key={ins.key} onClick={() => setInsulation(ins.key as typeof insulation)} className={`flex-1 ${btnClass(insulation === ins.key)} text-xs`}>
                {ins.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="lg:sticky lg:top-24">
        <motion.div
          key={rec}
          initial={{ opacity: 0.6, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="bg-slate-900 rounded-2xl p-8 text-white text-center"
        >
          <p className="text-slate-400 text-sm mb-1">Estimated capacity needed</p>
          <div className="text-8xl font-black text-sky-400 leading-none mb-1">{rec}</div>
          <div className="text-2xl font-semibold text-slate-300 mb-2">kW</div>
          <p className="text-slate-400 text-sm mb-6">{SIZE_LABELS[rec]}</p>

          <div className="bg-white/10 rounded-xl p-4 text-left mb-5 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Room area</span><span className="font-medium">{area} m²</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Calculated load</span><span className="font-medium">{rawKw.toFixed(2)} kW</span></div>
            <div className="flex justify-between border-t border-white/10 pt-2 mt-2"><span className="text-slate-400">Recommended unit</span><span className="font-bold text-sky-400">{rec}kW</span></div>
          </div>

          <div className="mb-5">
            <p className="text-slate-300 text-sm font-semibold mb-3">Indicative supply & install pricing</p>
            <div className="space-y-2">
              {nearestCapacity(rec).map((option, i) => (
                <div key={option.tier} className={`rounded-xl p-3 text-left border ${i === 1 ? 'bg-white/15 border-white/20' : 'bg-white/5 border-white/10'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white">{option.tier}</span>
                    <span className="font-bold text-sky-400">{option.price}</span>
                  </div>
                  <p className="text-xs text-slate-400">{option.capacity} · {option.brands}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-500/20 border border-amber-400/30 rounded-xl p-4 mb-6 text-left">
            <p className="text-amber-100 text-xs leading-relaxed">
              <strong>From pricing only.</strong> Based on a single storey home, back-to-back installation, under 5m pipe run. Prices are for the base model in each tier — upgraded models like Daikin Alira will cost more. Does not include electrical power supply upgrades if required. Every site is quoted individually.
            </p>
          </div>
          <a href={SERVICEM8} target="_blank" rel="noopener noreferrer">
            <Button className="w-full bg-sky-500 hover:bg-sky-400 text-white mb-3">
              Book a free assessment <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
          <a href="tel:0244019847">
            <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent">
              <Phone className="mr-2 w-4 h-4" /> (02) 4401 9847
            </Button>
          </a>
        </motion.div>
      </div>
    </div>
  )
}

const DuctedGuide = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [quoteConfig, setQuoteConfig] = useState<QuoteConfig | null>(null)

  return (
    <>
      <AnimatePresence>
        {quoteConfig && <QuoteModal config={quoteConfig} onClose={() => setQuoteConfig(null)} />}
      </AnimatePresence>
      <div className="space-y-3">
        {ductedConfigs.map((config, i) => (
          <div key={config.label} className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center shrink-0">
                  <Home className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{config.label}</p>
                  <p className="text-sm text-slate-500">{config.capacity} · {config.zones}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline-block text-sm font-bold text-sky-600 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1">
                  From {config.fromPrice}
                </span>
                <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`} />
              </div>
            </button>
            <AnimatePresence initial={false}>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6">
                    <div className="grid sm:grid-cols-3 gap-4 mb-4">
                      {[
                        { label: 'System capacity', value: config.capacity },
                        { label: 'Zoning', value: config.zones },
                        { label: 'Typical outlets', value: config.outlets },
                      ].map(item => (
                        <div key={item.label} className="bg-slate-50 rounded-xl p-3 text-center">
                          <p className="text-xs text-slate-400 mb-1">{item.label}</p>
                          <p className="font-bold text-slate-800 text-sm">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4">{config.description}</p>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
                      <span className="inline-block sm:hidden text-sm font-bold text-sky-600 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1">
                        From {config.fromPrice}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      className="bg-sky-500 hover:bg-sky-400 text-white"
                      onClick={() => setQuoteConfig({ label: config.label, detail: `${config.capacity} · ${config.zones} · ${config.outlets} · From ${config.fromPrice}` })}
                    >
                      Get a quote for this configuration <ArrowRight className="ml-2 w-3 h-3" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </>
  )
}

export const ACCalculator = () => {
  const [activeTab, setActiveTab] = useState<'split' | 'ducted'>('split')

  return (
    <div className="space-y-6">
      <div className="flex gap-2 bg-white border border-slate-200 rounded-2xl p-1.5 w-fit mx-auto">
        <button
          onClick={() => setActiveTab('split')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            activeTab === 'split' ? 'bg-sky-500 text-white' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Zap className="w-4 h-4" /> Split System
        </button>
        <button
          onClick={() => setActiveTab('ducted')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            activeTab === 'ducted' ? 'bg-sky-500 text-white' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Home className="w-4 h-4" /> Ducted System
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'split' ? (
          <motion.div key="split" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Single room / split system calculator</h3>
              <p className="text-slate-500 text-sm">Adjust the inputs to match your room — the recommended capacity updates live.</p>
            </div>
            <HeatLoadCalculator />
          </motion.div>
        ) : (
          <motion.div key="ducted" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            <div className="text-center mb-6 max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Ducted system configurations</h3>
              <p className="text-slate-500 text-sm">
                Based on your home layout — not just floor area. Zoning design significantly affects the capacity required.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {[
                {
                  title: 'Day / Night zoning',
                  desc: 'All bedrooms share one zone, all living areas share another. Because you\'re never running both at full load simultaneously, a smaller unit can be used.',
                  tag: 'Most popular',
                  color: 'sky',
                },
                {
                  title: 'Individual room zoning',
                  desc: 'Each room has its own zone. Maximum comfort — only cool what you\'re using. Requires higher capacity due to diversity factor.',
                  tag: 'Maximum control',
                  color: 'slate',
                },
              ].map(z => (
                <div key={z.title} className="bg-white rounded-2xl border border-slate-200 p-5">
                  <div className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-3 ${z.color === 'sky' ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-700'}`}>
                    {z.tag}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{z.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{z.desc}</p>
                </div>
              ))}
            </div>

            <DuctedGuide />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
