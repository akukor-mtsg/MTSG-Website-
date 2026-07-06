import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
  Home,
  Wind,
  Layers,
  Thermometer,
  Wrench,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Clock,
  BadgeCheck,
  Sparkles,
  Users,
  ThumbsUp,
  ChevronDown,
  Phone,
  Mail,
  CheckCircle2,
  Star,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { TestimonialCard } from '@/components/TestimonialCard'
import { ContactSection } from '@/components/ContactSection'
import { Helmet } from 'react-helmet-async'
import { ACCalculator } from '@/components/ACCalculator'
import { Calculator } from 'lucide-react'

const SizingToolDropdown = () => {
  const [open, setOpen] = useState(false)

  return (
    <section id="sizing-tool" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
          <button
            onClick={() => setOpen(!open)}
            className="relative w-full px-6 py-6 text-left bg-gradient-to-r from-[#ed230d] to-[#f13b27] hover:from-[#d41f0b] hover:to-[#d93521] transition-colors"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <p className="font-bold text-white text-lg">AC Sizing / Heat Load Calculator</p>
              <p className="text-sm text-red-100">Split systems & ducted configurations with zoning</p>
            </div>
            <ChevronDown className={`absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/80 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-6 md:px-6">
                  <ACCalculator />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

const services = [
  {
    icon: Wind,
    photo: '/images/residential/IMG_3769.JPEG',
    title: 'Split system installation',
    description: 'Cost-effective climate control for single rooms or open-plan spaces, installed neatly and efficiently.',
  },
  {
    icon: Layers,
    photo: '/images/residential/MP105145.jpg',
    title: 'Ducted air conditioning',
    description: 'Whole-home comfort with discreet ducted systems, zoning and smart controls.',
  },
  {
    icon: Thermometer,
    photo: '/images/residential/IMG_0925.JPEG',
    title: 'Multi-head systems',
    description: 'Connect multiple indoor units to one outdoor unit — ideal for homes with limited outdoor space.',
  },
  {
    icon: Wrench,
    photo: '/images/residential/MP105164.jpg',
    title: 'Maintenance & repairs',
    description: 'Seasonal servicing, fault diagnosis and repairs to keep your system reliable and efficient.',
  },
]

const galleryPhotos = [
  { src: '/images/residential/IMG_6461.JPEG', alt: 'Ducted air conditioning in luxury home' },
  { src: '/images/residential/MP105195.jpg', alt: 'Technician servicing ceiling grille' },
  { src: '/images/residential/IMG_5438.JPEG', alt: 'Ducted system installation in roof space' },
  { src: '/images/residential/IMG_6349.JPEG', alt: 'Duct installation in progress' },
  { src: '/images/residential/IMG_8062.JPEG', alt: 'Technician installing ceiling cassette unit' },
  { src: '/images/residential/MP105080.jpg', alt: 'MTSG technician on site' },
]

const trustItems = [
  { icon: BadgeCheck, label: '5-year installation warranty' },
  { icon: MapPin, label: 'Sydney-wide service' },
  { icon: Clock, label: 'On-time arrivals' },
  { icon: ShieldCheck, label: 'Licensed & insured' },
]

const brands = [
  'Daikin',
  'Mitsubishi Electric',
  'Mitsubishi Heavy Industries',
  'Fujitsu',
  'Panasonic',
  'Samsung',
  'LG',
  'ActronAir',
  'Kelvinator',
  'Midea',
  'Toshiba',
  'Hitachi',
  'Temperzone',
]

const testimonials = [
  {
    quote: "I can't say enough how happy I am with the whole experience! Andrew was fantastic — he worked hard to find a time convenient for us, carefully analysed the issues and came up with a great solution. After several months of stress from another installer, everything is finally working exactly as it should.",
    author: 'Alex Skorokhod',
    location: 'Google Review',
  },
  {
    quote: 'We had a fantastic experience with MTSG. The team did an outstanding job installing our air conditioner. They were professional, efficient, and paid great attention to cleanliness, leaving everything spotless when they were done.',
    author: 'Carmen Herljevich',
    location: 'Google Review',
  },
  {
    quote: 'The MTSG crew were very friendly and helpful during the whole process of installing my aircon. From quoting to the finishing stage they conducted their work quickly and efficiently, with the final product looking clean and tidy.',
    author: "Jakub O'Dea",
    location: 'Google Review',
  },
  {
    quote: 'Andrew was amazing. I had to deal with so many bad AC technicians and he and his team were a "breath of fresh air". Professional, knowledgeable, and genuinely cared about getting it right.',
    author: 'Kushal Wijesundera',
    location: 'Google Review',
  },
  {
    quote: 'I contacted MTSG on a Sunday with an emergency — water pooling in a duct and dripping through the ceiling. Marco came that afternoon and diagnosed the issue. Andrew and Marco came the following evening to repair everything, leaving it pristine. Extremely knowledgeable and professional.',
    author: 'Nicholas Alexander',
    location: 'Google Review',
  },
  {
    quote: 'Andrew did an incredible job repairing and servicing my units. He was friendly, arrived on time and had exceptional communication. I highly recommend Andrew and his business for your next repair.',
    author: 'Damien McCabe',
    location: 'Google Review',
  },
]

const processSteps = [
  { number: '01', title: 'Get in touch', description: 'Call or enquire online. Tell us what you need and where you\'re located — we\'ll guide you on the next step.' },
  { number: '02', title: 'Assess & diagnose', description: 'We assess your space for new installations or diagnose faults for repairs, with clear explanations and practical recommendations.' },
  { number: '03', title: 'Transparent fixed quote', description: 'You\'ll receive a detailed, upfront quote with no hidden costs — so you know exactly what to expect before work begins.' },
  { number: '04', title: 'Expert service & support', description: 'We arrive on time, complete the job safely, test everything, and remain available for any support after completion.' },
]

const pricingPackages = [
  {
    title: 'Split System',
    subtitle: 'Supply & Installation',
    from: '$1,900',
    note: 'Price varies by capacity & site conditions',
    featured: false,
    includes: [
      'Supply & install of wall-split system',
      'All electrical cabling & pipework',
      'Full system commissioning & test',
      'Complimentary first annual service',
      '5-year installation warranty',
    ],
  },
  {
    title: 'Ducted System',
    subtitle: 'Supply & Installation',
    from: '$6,999',
    note: 'Price varies by system size, zones & property layout',
    featured: true,
    includes: [
      'Full ducted system supply & install',
      'Zoning & smart controller setup',
      'Upgraded activated carbon filter',
      'Outdoor unit anti-rust treatment',
      'Complimentary first annual service',
      '5-year installation warranty',
    ],
  },
  {
    title: 'Annual Service',
    subtitle: 'Maintenance Plan',
    from: '$180',
    note: 'Per system · all brands serviced',
    featured: false,
    includes: [
      'Full filter clean & inspection',
      'Drain flush & treatment',
      'Electrical & refrigerant check',
      'Written performance report',
      'Priority scheduling for return visits',
    ],
  },
]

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

const SplitSystemPricingTable = () => (
  <div className="mt-5">
    <div className="grid md:grid-cols-3 gap-4">
      {splitSystemPricing.map((tier) => (
        <div key={tier.tier} className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="bg-slate-900 text-white px-4 py-3 text-center">
            <div className="font-bold">{tier.tier}</div>
            <div className="text-xs text-slate-300 mt-0.5">{tier.brands}</div>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500">
                <th className="px-4 py-2 text-left font-medium">Capacity</th>
                <th className="px-4 py-2 text-right font-medium">From</th>
              </tr>
            </thead>
            <tbody>
              {tier.rows.map((row) => (
                <tr key={row.capacity} className="border-t border-slate-100">
                  <td className="px-4 py-2 text-slate-700">{row.capacity}</td>
                  <td className="px-4 py-2 text-right font-semibold text-slate-900">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
    <div className="mt-4 flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
      <span className="text-amber-500 text-lg shrink-0">⚠️</span>
      <p className="text-sm text-amber-800 leading-relaxed">
        <strong>From pricing only.</strong> Based on a single storey home, back-to-back installation, under 5m pipe run. Prices are for the base model in each tier — upgraded models like Daikin Alira will cost more. Does not include electrical power supply upgrades if required. Every site is quoted individually — contact us for an accurate fixed price.
      </p>
    </div>
  </div>
)

const ductedPricing = [
  { capacity: '5.0kW', outlets: 6, budget: '$7,346', premium: '$8,614' },
  { capacity: '7.0kW', outlets: 6, budget: '$7,199', premium: '$9,297' },
  { capacity: '9.0kW', outlets: 7, budget: '$8,036', premium: '$9,986' },
  { capacity: '10.0kW', outlets: 7, budget: '$8,341', premium: '$10,369' },
  { capacity: '12.5kW', outlets: 8, budget: '$8,932', premium: '$11,254' },
  { capacity: '14.0kW', outlets: 9, budget: '$9,510', premium: '$12,219' },
  { capacity: '16.0kW', outlets: 9, budget: '$10,101', premium: '$12,925' },
  { capacity: '18.0kW', outlets: 10, budget: '$10,958', premium: '$13,415' },
]

const DuctedPricingTable = () => (
  <div className="mt-5">
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <div className="bg-slate-900 text-white px-4 py-3 text-center text-sm font-semibold">
        Day / night zoning, 2 zones, standard zone controller
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 text-slate-500">
            <th className="px-4 py-2 text-left font-medium">Capacity</th>
            <th className="px-4 py-2 text-center font-medium">Outlets</th>
            <th className="px-4 py-2 text-right font-medium">Budget · Samsung / similar</th>
            <th className="px-4 py-2 text-right font-medium">Premium · Daikin / similar</th>
          </tr>
        </thead>
        <tbody>
          {ductedPricing.map((row) => (
            <tr key={row.capacity} className="border-t border-slate-100">
              <td className="px-4 py-2 text-slate-700 font-medium">{row.capacity}</td>
              <td className="px-4 py-2 text-center text-slate-700">{row.outlets}</td>
              <td className="px-4 py-2 text-right font-semibold text-slate-900">{row.budget}</td>
              <td className="px-4 py-2 text-right font-semibold text-slate-900">{row.premium}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="mt-4 flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
      <span className="text-amber-500 text-lg shrink-0">⚠️</span>
      <p className="text-sm text-amber-800 leading-relaxed">
        <strong>From pricing only.</strong> Based on a single storey home with day / night zoning, 2 zones, and a standard zone controller. Includes power circuit. Additional charges apply for smart home integration, additional zones, and other extra features. Every home is quoted individually — contact us for an accurate fixed price.
      </p>
    </div>
  </div>
)

const faqs = [
  { q: 'Do you service my area?', a: 'Yes. We service all of Greater Sydney across multiple council areas. City of Sydney: Newtown, Redfern, Surry Hills, Darlinghurst, Pyrmont, Waterloo, Zetland, Alexandria, Rosebery. Bayside Council (where we are based): Ramsgate Beach, Ramsgate, Sans Souci, Brighton-Le-Sands, Dolls Point, Monterey, Rockdale, Arncliffe, Bexley, Wolli Creek, Banksia. Sutherland Shire: Cronulla, Miranda, Caringbah, Gymea, Kirrawee, Sutherland, Jannali, Como, Menai, Engadine, Woolooware, Burraneer. Georges River: Hurstville, Penshurst, Mortdale, Oatley, Peakhurst, Riverwood, Beverly Hills, Blakehurst, Carss Park, Narwee. Randwick City: Randwick, Kensington, Kingsford, Coogee, Maroubra, Malabar, Clovelly, Matraville, Little Bay, South Coogee. Waverley: Bondi, Bondi Beach, Bondi Junction, Bronte, Tamarama, Dover Heights. And beyond — call us to confirm your suburb.' },
  { q: 'Do you install and repair all system types?', a: 'Yes. We install and service split systems, multi-head systems, ducted systems, bulkhead units and concealed cassette systems for residential and commercial properties. We work on all major brands.' },
  { q: 'What brands do you install and service?', a: 'We install and service all major brands including Daikin, Mitsubishi Electric, Mitsubishi Heavy Industries, Fujitsu General, Panasonic, Samsung, LG, Toshiba, Hitachi, Midea, Kelvinator, ActronAir and Temperzone.' },
  { q: 'How much does a split system installation cost?', a: (
    <div>
      <p className="mb-3">Split system installations with MTSG start from approximately $1,900 fully installed (supply and install). Pricing depends on the brand, capacity and installation complexity. We provide upfront fixed pricing with no hidden costs.</p>
      <p className="mb-3">The guide below shows indicative supply and install pricing for common capacities across three tiers. Final price depends on your specific installation conditions.</p>
      <SplitSystemPricingTable />
    </div>
  ) },
  { q: 'How much does ducted air conditioning cost?', a: (
    <div>
      <p className="mb-3">Ducted air conditioning starts from approximately $6,999 fully installed. Final pricing depends on home size, number of zones, brand and installation complexity. We offer a free on-site quote.</p>
      <p className="mb-3">The guide below shows indicative supply and install pricing for day / night zoning with 2 zones and a standard zone controller. Extra features, smart home controls, and additional zones are priced separately.</p>
      <DuctedPricingTable />
    </div>
  ) },
  { q: 'How do you size the right system for my home?', a: 'We conduct a detailed on-site assessment and recommend a properly sized system based on room size, insulation, ceiling height, window placement, and usage requirements. Oversized or undersized systems waste energy and wear out faster.' },
  { q: 'Is pricing upfront and fixed?', a: 'Yes. We provide transparent, fixed pricing before work begins. If additional work is required, we explain it clearly and provide a revised quote before proceeding.' },
  { q: 'What warranty do you provide?', a: 'We provide a 5-year workmanship warranty on all installations, in addition to the manufacturer\'s product warranty. Every new installation also includes a complimentary first annual service.' },
  { q: 'Are you licensed and insured?', a: 'Yes. MTSG Pty Ltd holds NSW Contractor Licence 455008C, Australian Refrigeration Council Licence AU61451 for refrigerant handling, and ABN 29 669 063 174. All our technicians are fully qualified and insured.' },
  { q: 'Do you handle urgent repairs and breakdowns?', a: 'Yes. If your system has stopped working or is underperforming, contact us on (02) 4401 9847 and we\'ll arrange fast support. We service all brands and system types.' },
  { q: 'Do you do coil cleaning and hydro jet cleaning?', a: 'Yes. We offer professional coil cleaning and hydro jet cleaning for all system types. Regular coil cleaning improves efficiency, reduces running costs and extends the life of your system.' },
]

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Common questions</h2>
          <p className="text-lg text-slate-600">Everything you need to know before booking.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-slate-900">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-slate-500 text-sm leading-relaxed">
                      {typeof faq.a === 'string' ? <p>{faq.a}</p> : faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const ResidentialSite = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Helmet>
        <title>Residential Air Conditioning Sydney | MTSG – Split System, Ducted & Multi-Head Installation</title>
        <meta name="description" content="Expert residential air conditioning installation, servicing and repairs across Sydney. Split systems from $1,900 · Ducted from $6,999 · 5-year warranty · Complimentary first annual service. Call (02) 4401 9847." />
        <link rel="canonical" href="https://mtsg-air-conditioning.netlify.app/residential" />
      </Helmet>
      <Navbar branch="residential" />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-900 text-white min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="/images/residential/IMG_3401.JPEG"
            alt="Luxury home with ducted air conditioning"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/75 to-slate-900/30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300 text-sm font-medium mb-6">
              <Home className="w-4 h-4" /> Residential air conditioning
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Keep your home comfortable, all year round
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              From single-room splits to whole-home ducted systems, MTSG installs and
              services air conditioning Sydney families can rely on.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <a href="https://book.servicem8.com/request_service_booking?strVendorUUID=6e2c2e55-63da-4c03-99dd-20efc62b8e7b#d8fcbe6a-3130-4abf-97b8-23ca142cc3bb" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-sky-500 hover:bg-sky-600 text-white">
                  Get a free quote <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
              <a href="#services">
                <Button size="lg" variant="outline" className="bg-transparent border-slate-400 text-white hover:bg-white/10 hover:text-white hover:border-slate-300">
                  See our services
                </Button>
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="tel:0244019847" className="inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 leading-none mb-0.5">Call us now</p>
                  <p className="text-lg font-semibold leading-none">(02) 4401 9847</p>
                </div>
              </a>
              <a href="mailto:info@mtsg.com.au" className="inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 leading-none mb-0.5">Email a request</p>
                  <p className="text-lg font-semibold leading-none">info@mtsg.com.au</p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200">
            {trustItems.map((item) => (
              <div key={item.label} className="flex items-center justify-center gap-3 py-6">
                <item.icon className="w-5 h-5 text-sky-500" />
                <span className="text-sm font-semibold text-slate-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <section id="services" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Home comfort services</h2>
            <p className="text-lg text-slate-600">
              Installation, maintenance and repairs for every type of Sydney home.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div key={service.title} className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={service.photo} alt={service.title} className="w-full h-full object-cover object-center" />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center shrink-0">
                      <service.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                  </div>
                  <p className="text-slate-500 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
            <p className="text-slate-400 text-lg">Simple, transparent, and stress-free from start to finish.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.number}>
                <div className="text-7xl font-black text-sky-500/20 leading-none mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MTSG */}
      <section id="why" className="py-16 md:py-24 bg-sky-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative h-[420px]">
                <div className="absolute bottom-0 left-0 w-[58%] aspect-square rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                  <img
                    src="/images/residential/DSC08361.jpg"
                    alt="MTSG technician"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute top-0 right-0 w-[58%] aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                  <img
                    src="/images/residential/DSC08345-5.jpg"
                    alt="MTSG technician"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Why homeowners choose MTSG
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We treat your home with respect. That means on-time arrivals, clean
                workmanship, transparent pricing and a team that explains your options
                without the jargon.
              </p>
              <ul className="space-y-4">
                {[
                  'Upfront, fixed-price quotes — no hidden costs or surprises',
                  'Complimentary first annual service included with every installation',
                  'Outdoor unit anti-rust treatment for extended system life',
                  'Tailored system design — correctly sized for your home',
                  'Boot covers, drop sheets and full site cleanup after every job',
                  '5-year installation warranty on all our work',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ThumbsUp className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Pricing guide</h2>
            <p className="text-lg text-slate-600">Indicative pricing to help you plan. Every job is quoted individually — contact us for an accurate quote.</p>
          </div>
          <div className="bg-sky-500 rounded-2xl px-8 py-6 mb-10 text-white text-center">
            <p className="text-xl font-bold">Every installation includes the first Annual Service — on us.</p>
            <p className="text-sky-100 mt-1 text-sm">Valued at $250 &middot; Complimentary with all split system and ducted installations.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricingPackages.map((pkg) => (
              <div key={pkg.title} className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white flex flex-col">
                <div className="p-8 flex flex-col flex-1">
                  <p className="text-xs font-semibold text-sky-600 uppercase tracking-widest mb-2">{pkg.subtitle}</p>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{pkg.title}</h3>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-4xl font-black text-slate-900">{pkg.from}</span>
                    <span className="text-slate-400 text-sm">starting from</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-7">{pkg.note}</p>
                  <ul className="space-y-3 flex-1 mb-8">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                        <span className="text-slate-600 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="https://book.servicem8.com/request_service_booking?strVendorUUID=6e2c2e55-63da-4c03-99dd-20efc62b8e7b#d8fcbe6a-3130-4abf-97b8-23ca142cc3bb" target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white">
                      Get a quote <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AC Sizing Tool Dropdown */}
      <SizingToolDropdown />

      {/* Brands */}
      <section id="brands" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Brands we work with</h2>
            <p className="text-lg text-slate-600">
              We supply, install and service all leading air conditioning brands.
            </p>
          </div>
          <div className="overflow-hidden">
            <style>{`
              @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .marquee-track { animation: marquee 30s linear infinite; }
              .marquee-track:hover { animation-play-state: paused; }
            `}</style>
            <div className="flex w-max marquee-track gap-4">
              {[...brands, ...brands].map((brand, i) => (
                <div
                  key={i}
                  className="px-6 py-3 rounded-full border border-slate-200 bg-white text-slate-700 font-medium shadow-sm whitespace-nowrap"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Recent installs</h2>
            <p className="text-lg text-slate-600">A snapshot of our residential work across Sydney.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryPhotos.map((photo, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden">
                <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-sky-600 font-semibold mb-4">
              <Users className="w-5 h-5" /> 42 reviews · 5 stars on Google
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What Sydney homeowners say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.author} {...t} />
            ))}
          </div>
          <div className="flex items-center justify-center gap-1 mt-10">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-2 text-slate-600 font-medium">5.0 · 42 reviews on Google</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQAccordion />

      {/* CTA */}
      <section className="py-16 md:py-24 bg-sky-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for a more comfortable home?</h2>
          <p className="text-sky-100 text-lg max-w-2xl mx-auto mb-8">
            Book a free, no-obligation quote and we'll recommend the right system for your space and budget.
          </p>
          <a href="https://book.servicem8.com/request_service_booking?strVendorUUID=6e2c2e55-63da-4c03-99dd-20efc62b8e7b#d8fcbe6a-3130-4abf-97b8-23ca142cc3bb" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-white text-sky-600 hover:bg-sky-50">
              <Sparkles className="mr-2 w-4 h-4" /> Book a free quote
            </Button>
          </a>
        </div>
      </section>

      <ContactSection branch="residential" />
      <Footer branch="residential" />
    </div>
  )
}

export default ResidentialSite
