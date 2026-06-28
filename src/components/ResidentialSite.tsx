import { motion } from 'framer-motion'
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

const faqs = [
  { q: 'Do you service my area?', a: 'Yes. We cover Greater Sydney from Palm Beach to Wollongong, including Eastern Suburbs, Northern Beaches, North Shore, Inner West, Western Sydney, Southern Sydney, and Sutherland Shire.' },
  { q: 'Do you install and repair all system types?', a: 'Yes. We install and service split, multi-head, ducted, bulkhead and concealed systems for residential and commercial properties.' },
  { q: 'How do you size the right system for my home?', a: 'We conduct a detailed on-site assessment and recommend a properly sized system based on room size, insulation, ceiling height, window placement, and usage requirements.' },
  { q: 'Is pricing upfront and fixed?', a: 'Yes. We provide transparent, fixed pricing before work begins. If additional work is required, we explain it clearly and provide a revised quote before proceeding.' },
  { q: 'What warranty do you provide?', a: 'We provide a 5-year workmanship warranty on all installations, in addition to the manufacturer\'s equipment warranty.' },
  { q: 'Do you handle urgent repairs?', a: 'Yes. If your system has stopped working or is underperforming, contact us directly and we\'ll arrange fast support.' },
]

const ResidentialSite = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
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
              <a href="#contact">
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
                  <a href="#contact">
                    <Button className={`w-full ${
                      pkg.featured ? 'bg-sky-500 hover:bg-sky-600 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}>
                      Get a quote <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Common questions</h2>
            <p className="text-lg text-slate-600">Everything you need to know before booking.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="border border-slate-200 rounded-2xl p-6">
                <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-sky-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for a more comfortable home?</h2>
          <p className="text-sky-100 text-lg max-w-2xl mx-auto mb-8">
            Book a free, no-obligation quote and we'll recommend the right system for your space and budget.
          </p>
          <a href="#contact">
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
