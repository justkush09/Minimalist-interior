'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { BRAND } from '@/lib/sample-data';

interface NavbarProps {
  onOpenLeadModal?: () => void;
}

export default function Navbar({ onOpenLeadModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Our Work', href: '/portfolio' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-forest-950/90 backdrop-blur-md py-4 shadow-xl border-b border-forest-800/40'
          : 'bg-gradient-to-b from-forest-950/80 via-forest-950/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="text-xl md:text-2xl font-editorial font-bold tracking-widest text-ivory-100 group-hover:text-gold-500 transition-colors">
            {BRAND.name}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wider uppercase font-medium transition-colors ${
                  isActive
                    ? 'text-gold-500 font-semibold border-b border-gold-500/60 pb-1'
                    : 'text-ivory-300 hover:text-ivory-50'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden sm:flex items-center gap-4">
          {onOpenLeadModal && (
            <button
              onClick={onOpenLeadModal}
              className="text-xs uppercase tracking-widest text-ivory-300 hover:text-gold-500 transition-colors px-3 py-2"
            >
              Inquire Space
            </button>
          )}
          <Link
            href="/consultation"
            className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-forest-800 to-forest-700 hover:from-forest-700 hover:to-forest-600 border border-gold-500/40 text-ivory-100 px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 hover:shadow-glow hover:scale-105"
          >
            <span>Book a 1:1 Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-gold-500" />
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-ivory-100 hover:text-gold-500 p-2"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[70px] bg-forest-950/98 backdrop-blur-xl z-40 px-8 py-10 flex flex-col justify-between border-t border-forest-800/50">
          <div className="space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-xl font-editorial tracking-wide ${
                  pathname === link.href ? 'text-gold-500 font-bold' : 'text-ivory-200'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="space-y-4 pt-8 border-t border-forest-800/50">
            <Link
              href="/consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 py-4 rounded-xl font-semibold uppercase tracking-widest text-xs"
            >
              <span>Book a 1:1 Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {onOpenLeadModal && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLeadModal();
                }}
                aria-label="Inquire About Your Space"
                className="w-full py-3 border border-forest-700 text-ivory-300 rounded-xl text-xs uppercase tracking-wider hover:bg-forest-900"
              >
                Not ready to book? Let&apos;s talk
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
