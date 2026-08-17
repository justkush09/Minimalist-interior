'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LeadModal from '@/components/LeadModal';
import ServiceCard from '@/components/ServiceCard';
import { ArrowRight, CheckCircle2, Sparkles, Home, UserCheck, Layout, ShoppingBag } from 'lucide-react';

export default function ServicesPage() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar onOpenLeadModal={() => setLeadModalOpen(true)} />

      <main className="flex-grow pt-28 pb-20">
        <section className="relative py-16 bg-forest-900/40 border-b border-forest-800/40 text-center">
          <div className="max-w-4xl mx-auto px-6 space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              Tailored Interior Services
            </span>
            <h1 className="text-4xl md:text-6xl font-editorial font-bold text-ivory-100">
              Our Styling Offerings
            </h1>
            <p className="text-sm md:text-base text-ivory-300/80 leading-relaxed max-w-2xl mx-auto">
              Transforming your living space with clarity, intention, and budget precision.
            </p>
          </div>
        </section>

        {/* Detailed Breakdown */}
        <section className="py-20 max-w-7xl mx-auto px-6 md:px-12 space-y-20">
          {/* Service 1: Home Interior Styling */}
          <div id="home-styling" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-forest-900/60 p-8 md:p-12 rounded-3xl border border-forest-800/60">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-widest">
                <Home className="w-4 h-4" />
                <span>Full Home & Multi-Room</span>
              </div>
              <h2 className="text-3xl font-editorial font-bold text-ivory-100">
                Home Interior Styling
              </h2>
              <p className="text-sm text-ivory-300/90 leading-relaxed">
                Thoughtful styling of existing home spaces without civil construction chaos. We refine furniture layouts, lighting schemes, textiles, wall accents, and decorative elements to create a cohesive aesthetic across your entire home.
              </p>
              <ul className="space-y-2 text-xs text-ivory-300/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" />
                  <span>Comprehensive 2D spatial layout and traffic flow plan</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" />
                  <span>Color palette, lighting & material board recommendations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" />
                  <span>Direct links for furniture, lamps, curtains, and decor</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/consultation"
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-widest transition-all"
                >
                  <span>Book Home Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Service 2: 1:1 Consultation */}
          <div id="consultation-service" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-forest-900/60 p-8 md:p-12 rounded-3xl border border-gold-500/30">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-widest">
                <UserCheck className="w-4 h-4" />
                <span>60-Minute Interactive Session</span>
              </div>
              <h2 className="text-3xl font-editorial font-bold text-ivory-100">
                1:1 Consultation
              </h2>
              <p className="text-sm text-ivory-300/90 leading-relaxed">
                Direct 1:1 video consultation with our lead interior stylist based on your uploaded room photographs, lifestyle needs, and exact target budget limits.
              </p>
              <ul className="space-y-2 text-xs text-ivory-300/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" />
                  <span>Live room photo review and layout troubleshooting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" />
                  <span>Interactive furniture & color suggestions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" />
                  <span>Actionable summary report delivered after session</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/consultation"
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-widest transition-all"
                >
                  <span>Start 1:1 Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LeadModal isOpen={leadModalOpen} onClose={() => setLeadModalOpen(false)} />
      <Footer />
    </div>
  );
}
