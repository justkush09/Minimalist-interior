'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LeadModal from '@/components/LeadModal';
import PortfolioGrid from '@/components/PortfolioGrid';

export default function PortfolioPage() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar onOpenLeadModal={() => setLeadModalOpen(true)} />

      <main className="flex-grow pt-28 pb-20">
        <section className="relative py-16 bg-forest-900/40 border-b border-forest-800/40 text-center">
          <div className="max-w-4xl mx-auto px-6 space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              Editorial Gallery
            </span>
            <h1 className="text-4xl md:text-6xl font-editorial font-bold text-ivory-100">
              Our Work
            </h1>
            <p className="text-sm md:text-base text-ivory-300/80 leading-relaxed max-w-2xl mx-auto">
              Explore real Indian home transformations styled with natural textures, balanced proportions, and intentional warmth.
            </p>
          </div>
        </section>

        <section className="py-20 max-w-7xl mx-auto px-6 md:px-12">
          <PortfolioGrid />
        </section>
      </main>

      <LeadModal isOpen={leadModalOpen} onClose={() => setLeadModalOpen(false)} />
      <Footer />
    </div>
  );
}
