import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

interface FooterProps {
  branch: 'commercial' | 'residential'
}

export const Footer = ({ branch: _branch }: FooterProps) => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div className="md:col-span-2">
            <div className="mb-4 inline-block bg-white rounded-xl px-4 py-2">
              <img
                src="/images/mtsg-logo.png"
                alt="MTSG logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Sydney Greater Region specialists in commercial HVAC, mechanical services,
              installations and maintenance for homes and businesses.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:0244019847" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" /> (02) 4401 9847
                </a>
              </li>
              <li>
                <a href="mailto:info@mtsg.com.au" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" /> info@mtsg.com.au
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5" /> Sydney Greater Region, NSW
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Branch</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/commercial" className="hover:text-white transition-colors">Commercial</Link>
              </li>
              <li>
                <Link to="/residential" className="hover:text-white transition-colors">Residential</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-500 space-y-1 text-center md:text-left">
            <p>© {new Date().getFullYear()} MTSG Air Conditioning. All rights reserved.</p>
            <p>ABN 29 669 063 174 · Contractor Licence 455008C · ARC Licence AU61451</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:info@mtsg.com.au" className="hover:text-white transition-colors" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
