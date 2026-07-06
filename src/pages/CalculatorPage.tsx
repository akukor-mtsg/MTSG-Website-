import { Link } from 'react-router-dom'
import { Calculator, Phone, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ACCalculator } from '@/components/ACCalculator'

const SERVICEM8 = 'https://book.servicem8.com/request_service_booking?strVendorUUID=6e2c2e55-63da-4c03-99dd-20efc62b8e7b#d8fcbe6a-3130-4abf-97b8-23ca142cc3bb'

const CalculatorPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/">
            <img src="/images/mtsg-logo-cropped.svg" alt="MTSG" className="h-10 w-auto" />
          </Link>
          <a href="tel:0244019847" className="text-sm font-semibold text-slate-700 hover:text-sky-600 transition-colors">
            (02) 4401 9847
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-slate-900 text-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-sky-400 font-semibold mb-4 text-sm">
            <Calculator className="w-4 h-4" /> AC Sizing Tool
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">What size air conditioner do I need?</h1>
          <p className="text-slate-400 text-lg">
            Get an indicative guide for split systems or ducted configurations. Our technician confirms the exact recommendation on-site — free of charge.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ACCalculator />

        {/* Footer note */}
        <div className="mt-12 mb-16 text-center bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-slate-600 font-medium mb-1">Not sure which option is right for you?</p>
          <p className="text-slate-400 text-sm mb-4">We offer a free, no-obligation on-site assessment — we'll measure your space, assess your home's construction, and recommend the right system and capacity.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={SERVICEM8} target="_blank" rel="noopener noreferrer">
              <Button className="bg-sky-500 hover:bg-sky-400 text-white">
                Book a free assessment <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
            <a href="tel:0244019847">
              <Button variant="outline">
                <Phone className="mr-2 w-4 h-4" /> (02) 4401 9847
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CalculatorPage
