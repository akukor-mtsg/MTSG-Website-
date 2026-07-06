import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Helmet } from 'react-helmet-async'
import { FileText, Mail, Phone } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Helmet>
        <title>Terms & Conditions | MTSG Air Conditioning</title>
        <meta name="description" content="Terms and conditions for using the MTSG Air Conditioning website and engaging our services." />
        <link rel="canonical" href="https://mtsg-air-conditioning.netlify.app/terms" />
      </Helmet>
      <Navbar branch="residential" />

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-14 h-14 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-7 h-7" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Terms & Conditions</h1>
            <p className="text-slate-500">Last updated: 28 June 2026</p>
          </div>

          <div className="prose prose-slate max-w-none">
            <p>
              These terms and conditions govern your use of the MTSG Air Conditioning website and the services provided by MTSG Pty Ltd (ABN 29 669 063 174), trading as MTSG Air Conditioning. By using this website or requesting a quote, you agree to these terms.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">1. Website use</h2>
            <p>
              The information on this website is provided for general information and marketing purposes only. While we make every effort to keep information accurate and up to date, we do not guarantee that pricing, availability or specifications are current at all times. Always confirm details directly with us before making a decision.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">2. Quotes and pricing</h2>
            <p>
              All pricing shown on this website, including the calculator and FAQ pricing tables, is indicative "from" pricing only. Final pricing is based on a site-specific assessment and a formal written quote. Pricing is valid for the period stated on the quote and may change if the scope of work changes.
            </p>
            <p>
              Indicative pricing assumptions include: single storey dwelling, standard back-to-back installation, under 5m pipe run, no electrical power upgrades, and base model equipment. Variations such as multi-storey homes, longer pipe runs, difficult access, upgraded units, electrical upgrades, or additional zones will affect the final price.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">3. Acceptance of work</h2>
            <p>
              A quote becomes a binding agreement once accepted by the customer in writing (including email or SMS) and any required deposit is paid. Work will be scheduled after acceptance and deposit clearance.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">4. Payments</h2>
            <p>
              Payment terms are specified on the individual quote. Unless otherwise agreed, a deposit is required to confirm booking, with the balance payable on completion of the work. We accept bank transfer, credit card and other methods as agreed.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">5. Cancellations and rescheduling</h2>
            <p>
              Cancellations or rescheduling must be made with reasonable notice. Deposits may be forfeited if cancellation occurs after equipment has been ordered or work has been scheduled, depending on costs already incurred.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">6. Warranty</h2>
            <p>
              We provide a 5-year workmanship warranty on installations we complete. Manufacturer product warranties apply according to the equipment brand and model and are handled through the manufacturer or their authorised agent. Warranty claims must be made promptly and may require inspection before acceptance.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">7. Limitation of liability</h2>
            <p>
              To the extent permitted by law, our liability is limited to the value of the services provided. We are not liable for indirect, consequential or unforeseeable losses arising from the use of the website or the provision of services.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">8. Intellectual property</h2>
            <p>
              All content on this website, including text, images, logos and design, is owned by or licensed to MTSG Pty Ltd. It may not be copied, reproduced or distributed without our prior written consent.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">9. Privacy</h2>
            <p>
              Your use of this website is also governed by our <a href="/privacy" className="text-sky-600 hover:underline">Privacy Policy</a>, which explains how we collect and handle personal information.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">10. Governing law</h2>
            <p>
              These terms are governed by the laws of New South Wales, Australia. Any disputes will be resolved in the courts of New South Wales.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">11. Contact</h2>
            <div className="bg-slate-50 rounded-xl p-5 space-y-3 not-prose">
              <p className="font-semibold text-slate-900">MTSG Air Conditioning</p>
              <a href="mailto:info@mtsg.com.au" className="flex items-center gap-2 text-slate-600 hover:text-sky-600">
                <Mail className="w-4 h-4" /> info@mtsg.com.au
              </a>
              <a href="tel:0244019847" className="flex items-center gap-2 text-slate-600 hover:text-sky-600">
                <Phone className="w-4 h-4" /> (02) 4401 9847
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer branch="residential" />
    </div>
  )
}
