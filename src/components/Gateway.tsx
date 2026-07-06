import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Building2, Home, ArrowRight } from 'lucide-react'
import { Helmet } from 'react-helmet-async'

const Gateway = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Helmet>
        <title>MTSG Air Conditioning Sydney | Split System, Ducted & Multi-Head Specialists</title>
        <meta name="description" content="Sydney's trusted air conditioning specialists. Expert split system, ducted and multi-head installation, servicing and repairs across Greater Sydney. Call (02) 4401 9847." />
      </Helmet>
      <header className="flex items-center justify-center py-10 md:py-16">
        <img
          src="/images/mtsg-logo-cropped.svg"
          alt="MTSG Air Conditioning"
          className="h-16 md:h-20 w-auto object-contain"
        />
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-5xl w-full">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-3xl md:text-5xl font-semibold mb-4">
              Sydney's climate-control specialists
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Mech-Tech Services Group, for all your Commercial and Residential Air Conditioning,
              Ventilation, and Mechanical Services needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/commercial" className="group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="h-full rounded-2xl border border-slate-800 bg-slate-900/50 p-8 md:p-12 hover:border-blue-500/50 hover:bg-slate-900 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                  <Building2 className="w-7 h-7 text-blue-500" />
                </div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-3">Commercial</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  HVAC, mechanical services and tailored maintenance programs for offices,
                  retail, industrial and multi-site portfolios across Sydney.
                </p>
                <span className="inline-flex items-center text-blue-400 font-medium group-hover:text-blue-300">
                  Enter commercial site <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </motion.div>
            </Link>

            <Link to="/residential" className="group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="h-full rounded-2xl border border-slate-800 bg-slate-900/50 p-8 md:p-12 hover:border-sky-500/50 hover:bg-slate-900 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-sky-500/10 flex items-center justify-center mb-6">
                  <Home className="w-7 h-7 text-sky-500" />
                </div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-3">Residential</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Split, ducted and multi-head system installation, servicing and repairs
                  that keep Sydney homes comfortable all year round.
                </p>
                <span className="inline-flex items-center text-sky-400 font-medium group-hover:text-sky-300">
                  Enter residential site <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </motion.div>
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-slate-500 text-sm">
        <p>ABN 29 669 063 174 · Contractor Licence 455008C · AU61451</p>
      </footer>
    </div>
  )
}

export default Gateway
