import { motion } from 'framer-motion'
import {
  Building2,
  Wrench,
  Settings,
  Gauge,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Store,
  Factory,
  Utensils,
  HeartPulse,
  Thermometer,
  ScanLine,
  Crosshair,
  Phone,
  Mail,
  Users,
  BadgeCheck,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ContactSection } from '@/components/ContactSection'
import { Helmet } from 'react-helmet-async'

const services = [
  {
    icon: Building2,
    photo: '/images/commercial/commercial-fitout-fcu.JPEG',
    title: 'Commercial installation',
    description: 'Design, installation and commissioning of VRV/VRF, ducted, cassette, package and split systems, as well as ventilation systems, mechanical plant, pumps, motors, fans and associated mechanical services for commercial, retail and industrial facilities.',
  },
  {
    icon: Settings,
    photo: '/images/commercial/IMG_0364.JPEG',
    title: 'Preventative maintenance',
    description: 'Scheduled maintenance programs that keep critical air conditioning equipment running, reduce downtime and extend system life.'
  },
  {
    icon: Wrench,
    photo: '/images/commercial/IMG_4209.JPEG',
    title: 'Breakdown & repairs',
    description: 'Rapid fault-finding and repairs with clear communication, thorough documentation and full compliance reporting.',
  },
  {
    icon: Gauge,
    photo: '/images/commercial/lazer-alignment.JPEG',
    title: 'All things mechanical',
    description: 'Fans, VSDs, pumps, motors, central plant, chillers and beyond — we handle the full scope of commercial mechanical services.',
  },
]

const trustItems = [
  { icon: Building2, label: 'Commercial AC' },
  { icon: Settings, label: 'Preventative Maintenance' },
  { icon: Wrench, label: 'Breakdown & Repairs' },
  { icon: Gauge, label: 'All things mechanical' },
]

const sectors = [
  { icon: Briefcase, label: 'Office & corporate' },
  { icon: Store, label: 'Retail & hospitality' },
  { icon: Factory, label: 'Industrial & warehouse' },
  { icon: Utensils, label: 'Food service' },
  { icon: Building2, label: 'Strata & multi-site' },
  { icon: HeartPulse, label: 'Healthcare' },
  { icon: Factory, label: 'Data centres' },
  { icon: Briefcase, label: 'Telecommunications' },
  { icon: Building2, label: 'Other' },
]

const galleryPhotos = [
  { src: '/images/commercial/commercial-fitout-fcu.JPEG', alt: 'Commercial fitout FCU installation' },
  { src: '/images/commercial/commercial-installation-ducted.JPEG', alt: 'Commercial installation ducted system' },
  { src: '/images/commercial/IMG_0675.JPEG', alt: 'Commercial air conditioning project' },
  { src: '/images/commercial/IMG_1263.JPEG', alt: 'Commercial mechanical installation' },
  { src: '/images/commercial/car-park-exhaust-shaft.JPEG', alt: 'Car park exhaust shaft replacement' },
  { src: '/images/commercial/IMG_0925.JPEG', alt: 'Commercial air conditioning works' },
]

const CommercialSite = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Helmet>
        <title>Commercial Air Conditioning Sydney | MTSG AC Installation & Service</title>
        <meta name="description" content="Expert commercial air conditioning installation, maintenance and repair across Sydney. VRV/VRF, ducted, cassette and package systems for offices, retail, industrial and hospitality. Call (02) 4401 9847." />
        <link rel="canonical" href="https://mtsg-air-conditioning.netlify.app/commercial" />
      </Helmet>
      <Navbar branch="commercial" />

      {/* Hero — real photo background */}
      <section className="relative overflow-hidden bg-slate-900 text-white min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="/images/commercial/IMG_4951.JPEG"
            alt="Commercial air conditioning plant on Sydney rooftop"
            className="w-full h-full object-cover object-center opacity-40"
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-6">
              <Building2 className="w-4 h-4" /> Commercial air conditioning & mechanical services
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              The team behind Sydney's critical building systems
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              Commercial installations, preventative maintenance, breakdown response
              and full mechanical services — delivered by a Sydney specialist team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <a href="#contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Request a proposal <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
              <a href="#services">
                <Button size="lg" variant="outline" className="bg-transparent border-slate-400 text-white hover:bg-white/10 hover:text-white hover:border-slate-300">
                  Explore services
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
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200">
            {trustItems.map((item) => (
              <div key={item.label} className="flex items-center justify-center gap-3 py-6">
                <item.icon className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-semibold text-slate-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services — photo cards */}
      <section id="services" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Commercial services</h2>
            <p className="text-lg text-slate-600">
              End-to-end Mechanical Services solutions for buildings that cannot afford to stop.
            </p>
          </div>
          {/* Hero card */}
          <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white mb-6">
            <div className="md:w-3/5 h-72 md:h-96 shrink-0 overflow-hidden">
              <img src={services[0].photo} alt={services[0].title} className="w-full h-full object-cover" />
            </div>
            <div className="md:w-2/5 p-10 md:p-14 flex flex-col justify-center">
              {(() => { const HeroIcon = services[0].icon; return (
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mb-6">
                <HeroIcon className="w-6 h-6 text-white" />
              </div>
              ); })()}
              <h3 className="text-3xl font-bold text-slate-900 mb-4">{services[0].title}</h3>
              <p className="text-slate-500 leading-relaxed text-lg">{services[0].description}</p>
            </div>
          </div>
          {/* Three smaller cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {services.slice(1).map((service) => (
              <div key={service.title} className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <div className="h-52 overflow-hidden">
                  <img src={service.photo} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
                      <service.icon className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MTSG */}
      <section id="why" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Why facilities teams choose MTSG
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We specialise in commercial air conditioning installations, preventative maintenance,
                breakdown response and the full scope of mechanical services. Our team works
                with facilities managers, builders and property owners across the Sydney Greater Region.
              </p>
              <ul className="space-y-4">
                {[
                  'Dedicated account management for single and multi-site portfolios, providing one consistent point of contact and streamlined communication.',
                  'Proactive planned maintenance programs designed to maximise equipment reliability, extend asset life and minimise costly emergency callouts.',
                  'Comprehensive digital reporting with detailed job documentation, photographs, recommendations and service records for complete transparency.',
                  'Asset lifecycle management including equipment condition assessments, maintenance history, performance monitoring and replacement planning to reduce reactive expenditure.',
                  'Safety and compliance first, with rigorous site-specific risk management, SWMS, compliance documentation and safe work practices on every project.',
                  'Maintenance history and compliance reporting to support audits, warranty requirements, statutory obligations and informed asset management decisions.',
                  'Advanced diagnostics, testing and system optimisation, including laser alignment, air balancing, thermal imaging, vibration analysis, acoustic testing, VSD commissioning and optimisation, BMS controls and integration, and mechanical plant performance analysis.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
              <img
                src="/images/commercial/IMG_5404.JPEG"
                alt="MTSG rooftop pump installation with Sydney CBD skyline"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white text-sm font-medium">Sydney CBD rooftop — chilled water pump replacement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced field technology */}
      <section className="py-16 md:py-24 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/commercial/20250326T141121.JPEG"
                alt="FLIR thermal imaging diagnostic scan of electrical panel"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm font-medium mb-6">
                <Zap className="w-4 h-4" /> Advanced field technology
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Specialist capabilities
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                We invest in the latest diagnostic and alignment technology so our technicians
                can find problems quickly, fix them right and keep your equipment running longer.
                Less guesswork, less downtime, better outcomes.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Thermometer, name: 'Thermal imaging', detail: 'Thermal imaging to detect heat anomalies in electrical panels, switchboards, motor windings, bearings and mechanical components — identifying faults before they cause failure.' },
                  { icon: Crosshair, name: 'Laser alignment', detail: 'Precision shaft and belt alignment for pumps, fans and motors — reducing vibration and wear.' },
                  { icon: ScanLine, name: 'Vibration analysis', detail: 'Early detection of bearing wear, imbalance and misalignment before they cause failure.' },
                  { icon: Zap, name: 'Air balancing', detail: 'Precise measurement and adjustment of airflow across supply and return air systems to ensure correct distribution, comfort and system efficiency.' },
                ].map((tool) => (
                  <div key={tool.name} className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <tool.icon className="w-4 h-4 text-blue-400" />
                      <span className="font-semibold text-white text-sm">{tool.name}</span>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">{tool.detail}</p>
                  </div>
                ))}
              </div>
              <a href="#contact">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Ask about our diagnostic services <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section id="sectors" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Sectors we serve</h2>
            <p className="text-lg text-slate-600">Experience across the building types that matter most to the Sydney Greater Region.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector) => (
              <div
                key={sector.label}
                className="flex items-center gap-4 p-6 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <sector.icon className="w-6 h-6" />
                </div>
                <span className="text-lg font-semibold text-slate-900">{sector.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How a specialist benefits you */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How working with a specialist benefits you</h2>
            <p className="text-slate-400 text-lg">
              Choosing a mechanical specialist means better outcomes, stronger relationships and a team genuinely invested in your building.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mb-5">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Process-driven, people-led</h3>
              <p className="text-slate-400 leading-relaxed">Our team follows proven systems on every job — so whether it's a routine service or a complex breakdown, you get the same high standard every time.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Long-term partnerships</h3>
              <p className="text-slate-400 leading-relaxed">We work best with clients who want a reliable team they can count on year after year. The longer we work with a site, the better we know it — and the more value we deliver.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mb-5">
                <BadgeCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Focused where it matters</h3>
              <p className="text-slate-400 leading-relaxed">Air conditioning and mechanical is all we do. That focus means deeper expertise, sharper diagnostics and more reliable outcomes on every job.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project gallery */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Recent projects</h2>
            <p className="text-lg text-slate-600">A snapshot of our commercial air conditioning work across Sydney.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryPhotos.map((photo, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to tender or upgrade your building?</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
            Let's scope your project, review your maintenance schedule or provide a fixed-price proposal.
          </p>
          <a href="#contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Start a commercial enquiry
            </Button>
          </a>
        </div>
      </section>

      <ContactSection branch="commercial" />
      <Footer branch="commercial" />
    </div>
  )
}

export default CommercialSite
