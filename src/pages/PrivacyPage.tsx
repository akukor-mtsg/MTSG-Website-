import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Helmet } from 'react-helmet-async'
import { Shield, Mail, Phone } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Helmet>
        <title>Privacy Policy | MTSG Air Conditioning</title>
        <meta name="description" content="MTSG Air Conditioning privacy policy. Learn how we collect, use and protect your personal information when you request a quote or contact us." />
        <link rel="canonical" href="https://mtsg-air-conditioning.netlify.app/privacy" />
      </Helmet>
      <Navbar branch="residential" />

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-14 h-14 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-7 h-7" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Privacy Policy</h1>
            <p className="text-slate-500">Last updated: 28 June 2026</p>
          </div>

          <div className="prose prose-slate max-w-none">
            <p>
              MTSG Pty Ltd (ABN 29 669 063 174), trading as MTSG Air Conditioning, respects your privacy. This policy explains how we handle personal information collected through our website.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">What we collect</h2>
            <p>We may collect the following information when you submit a contact form, quote request or calculator enquiry:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Name</li>
              <li>Phone number</li>
              <li>Email address</li>
              <li>Suburb or address</li>
              <li>Project details, home layout or message content</li>
            </ul>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Why we collect it</h2>
            <p>We collect this information to:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Respond to your enquiry or quote request</li>
              <li>Provide accurate advice, pricing or site recommendations</li>
              <li>Schedule appointments, installations or servicing</li>
              <li>Follow up on work or warranty matters</li>
            </ul>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">How we store and protect it</h2>
            <p>
              Form submissions are sent securely through Netlify's form handling service and forwarded to our team by email. We keep your information only for as long as needed to respond to your enquiry and complete any related work, unless you ask us to delete it earlier.
            </p>
            <p>
              We do not sell, rent or share your personal information with third parties for marketing purposes. We only share information when required to deliver our services (for example, with suppliers or contractors directly involved in your project) or when required by law.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Cookies and analytics</h2>
            <p>
              This website does not use tracking cookies or third-party analytics. We may use standard server logs provided by our hosting platform to monitor website performance and security.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Your rights</h2>
            <p>
              You can request access to, correction of, or deletion of your personal information at any time by contacting us.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Contact us</h2>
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
