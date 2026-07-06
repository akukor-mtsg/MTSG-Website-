import { useState, FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

interface ContactSectionProps {
  branch: 'commercial' | 'residential'
}

export const ContactSection = ({ branch }: ContactSectionProps) => {
  const [submitted, setSubmitted] = useState(false)
  const isCommercial = branch === 'commercial'
  const formName = isCommercial ? 'contact-commercial' : 'contact-residential'

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })
      
      if (response.ok) {
        setSubmitted(true)
      } else {
        console.error('Form submission failed:', response.statusText)
        alert('Form submission failed. Please try again.')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      alert('Form submission error. Please try again.')
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {isCommercial ? 'Discuss your project' : 'Get a free quote'}
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              {isCommercial
                ? 'Tell us about your building, portfolio or maintenance requirements and we will respond with a tailored proposal.'
                : 'Tell us about your home and the rooms you want to heat or cool. We will provide an upfront, fixed-price quote.'}
            </p>

            <div className="space-y-5">
              <a href="tel:0244019847" className="flex items-center gap-4 text-slate-700 hover:text-slate-900">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isCommercial ? 'bg-blue-100 text-blue-600' : 'bg-sky-100 text-sky-500'}`}>
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="font-medium">(02) 4401 9847</p>
                </div>
              </a>
              <a href="mailto:info@mtsg.com.au" className="flex items-center gap-4 text-slate-700 hover:text-slate-900">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isCommercial ? 'bg-blue-100 text-blue-600' : 'bg-sky-100 text-sky-500'}`}>
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-medium">info@mtsg.com.au</p>
                </div>
              </a>
              <div className="flex items-center gap-4 text-slate-700">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isCommercial ? 'bg-blue-100 text-blue-600' : 'bg-sky-100 text-sky-500'}`}>
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Service area</p>
                  <p className="font-medium">Greater Sydney area and beyond</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-slate-700">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isCommercial ? 'bg-blue-100 text-blue-600' : 'bg-sky-100 text-sky-500'}`}>
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Response time</p>
                  <p className="font-medium">Fast, reliable service</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-12">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isCommercial ? 'bg-blue-100 text-blue-600' : 'bg-sky-100 text-sky-500'}`}>
                  <Mail className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Message sent</h3>
                <p className="text-slate-600">We will be in touch shortly.</p>
              </div>
            ) : (
              <form name={formName} method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit} className="space-y-5">
                <input type="hidden" name="form-name" value={formName} />
                {isCommercial && (
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-medium text-slate-700">Company / Business name</label>
                    <input
                      id="company"
                      name="company"
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    />
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-700">Name</label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                  />
                </div>
                <Button
                  type="submit"
                  className={`w-full ${isCommercial ? 'bg-blue-600 hover:bg-blue-700' : 'bg-sky-500 hover:bg-sky-600'}`}
                >
                  Send enquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
