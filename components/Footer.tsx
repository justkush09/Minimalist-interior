import Link from 'next/link';
import { BRAND } from '@/lib/sample-data';
import { ArrowUpRight, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-ivory-300 border-t border-forest-800/60 pt-20 pb-12 relative overflow-hidden">
      {/* Soft background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-48 bg-forest-800/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-editorial font-bold tracking-widest text-ivory-100">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-ivory-300/80 max-w-md">
              {BRAND.tagline}
            </p>
            <div className="pt-2 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-forest-700/60 flex items-center justify-center text-ivory-300 hover:text-gold-500 hover:border-gold-500/50 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:studio@indianminimalist.com"
                className="w-10 h-10 rounded-full border border-forest-700/60 flex items-center justify-center text-ivory-300 hover:text-gold-500 hover:border-gold-500/50 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-ivory-100 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-ivory-100 transition-colors">Services</Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-ivory-100 transition-colors">Our Work</Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-ivory-100 transition-colors">How It Works</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory-100 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-ivory-100 transition-colors">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Consultation & Admin */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-6">
              Consultations
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/consultation" className="hover:text-ivory-100 transition-colors font-medium text-gold-400">
                  Book 1:1 Consultation
                </Link>
              </li>
              <li>
                <Link href="/services#home-styling" className="hover:text-ivory-100 transition-colors">Home Styling</Link>
              </li>
              <li>
                <Link href="/services#room-styling" className="hover:text-ivory-100 transition-colors">Room Styling</Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-ivory-100 transition-colors text-ivory-400/60 text-xs">
                  Admin Dashboard 🔒
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-6">
              Contact Studio
            </h4>
            <ul className="space-y-4 text-sm text-ivory-300/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-1" />
                <span>Bandra West, Mumbai & Indiranagar, Bengaluru, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="mailto:studio@indianminimalist.com" className="hover:text-ivory-100">
                  studio@indianminimalist.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 border-t border-forest-800/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ivory-400/60">
          <p>© {new Date().getFullYear()} INDIAN MINIMALIST. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-ivory-200">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-ivory-200">Terms of Service</Link>
            <Link href="/refund-policy" className="hover:text-ivory-200">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
