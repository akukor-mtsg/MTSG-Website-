import { Link } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface NavbarProps {
  branch: 'commercial' | 'residential'
}

const navConfig = {
  commercial: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Why MTSG', href: '#why' },
      { label: 'Sectors', href: '#sectors' },
      { label: 'Contact', href: '#contact' },
    ],
    accent: 'blue',
  },
  residential: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Why MTSG', href: '#why' },
      { label: 'AC Sizing', href: '#sizing-tool' },
      { label: 'Brands', href: '#brands' },
      { label: 'Contact', href: '#contact' },
    ],
    accent: 'sky',
  },
}

export const Navbar = ({ branch }: NavbarProps) => {
  const [open, setOpen] = useState(false)
  const { links, accent } = navConfig[branch]
  const isCommercial = branch === 'commercial'

  return (
    <nav
      className={cn(
        'sticky top-0 z-50 border-b backdrop-blur-md',
        isCommercial
          ? 'bg-white/90 border-slate-200 text-slate-900'
          : 'bg-slate-50/90 border-slate-200 text-slate-900'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center">
            <img
              src="/images/mtsg-logo-cropped.svg"
              alt="MTSG logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:0244019847"
              className={cn(
                'inline-flex items-center gap-2 text-sm font-semibold',
                accent === 'blue' ? 'text-blue-600 hover:text-blue-700' : 'text-sky-600 hover:text-sky-700'
              )}
            >
              <Phone className="w-4 h-4" />
              (02) 4401 9847
            </a>
          </div>

          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-base font-medium text-slate-700"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:0244019847"
            className={cn(
              'flex items-center gap-2 font-semibold',
              accent === 'blue' ? 'text-blue-600' : 'text-sky-600'
            )}
          >
            <Phone className="w-4 h-4" />
            (02) 4401 9847
          </a>
        </div>
      )}
    </nav>
  )
}
