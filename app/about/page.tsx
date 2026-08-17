'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LeadModal from '@/components/LeadModal';
import TrustStats from '@/components/TrustStats';
import { BRAND } from '@/lib/sample-data';
import { ArrowRight, Sparkles, CheckCircle2, Feather, Compass, Eye } from 'lucide-react';

export default function AboutPage() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar onOpenLeadModal={() => setLeadModalOpen(true)} />

      <main className="flex-grow pt-28 pb-20">
        {/* Header Hero */}
        <section className="relative py-16 bg-forest-900/40 border-b border-forest-800/40">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              Our Ethos & Story
            </span>
            <h1 className="text-4xl md:text-6xl font-editorial font-bold text-ivory-100">
              About Indian Minimalist
            </h1>
            <p className="text-sm md:text-base text-ivory-300/80 leading-relaxed max-w-2xl mx-auto">
              {BRAND.tagline}
            </p>
          </div>
        </section>

        {/* Narrative & Vision */}
        <section className="py-20 max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl font-editorial font-bold text-ivory-100">
                Thoughtfully Styled,<br />
                <span className="text-gold-400 italic font-normal">Rooted in Warmth.</span>
              </h2>
              <p className="text-sm text-ivory-300/90 leading-relaxed">
                Indian Minimalist was born from a simple realization: Indian homes don&apos;t need cold, sterile minimalism, nor do they need the stress and exorbitant budgets of 6-month civil interior reconstruction.
              </p>
              <p className="text-sm text-ivory-300/80 leading-relaxed">
                We bridge the gap between architectural elegance and everyday living. By combining natural teak, tactile linens, cane weaves, warm lighting, and clutter-free layouts, we turn existing houses into homes that feel deeply personal.
              </p>

              <div className="pt-4 border-t border-forest-800/60">
                <TrustStats />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-gold-500/30 shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
                  alt="Indian Minimalist Studio Philosophy"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3 Design Perspectives */}
        <section className="py-20 bg-forest-900/40 border-y border-forest-800/40">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                Our Core Pillars
              </span>
              <h2 className="text-3xl font-editorial font-bold text-ivory-100">
                3 Design Perspectives
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-forest-950 p-8 rounded-3xl border border-forest-800/60 space-y-4">
                <div className="w-12 h-12 bg-forest-850 rounded-2xl flex items-center justify-center text-gold-500">
                  <Feather className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-editorial font-bold text-ivory-100">
                  1. Intentional Curation
                </h3>
                <p className="text-xs text-ivory-300/80 leading-relaxed">
                  Every object, lamp, and rug in your room must earn its place through utility, comfort, or beauty.
                </p>
              </div>

              <div className="bg-forest-950 p-8 rounded-3xl border border-forest-800/60 space-y-4">
                <div className="w-12 h-12 bg-forest-850 rounded-2xl flex items-center justify-center text-gold-500">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-editorial font-bold text-ivory-100">
                  2. Indian Context & Climate
                </h3>
                <p className="text-xs text-ivory-300/80 leading-relaxed">
                  Designs tailored for Indian dust, sunlight, high humidity, family lifestyles, and local artisanal materials.
                </p>
              </div>

              <div className="bg-forest-950 p-8 rounded-3xl border border-forest-800/60 space-y-4">
                <div className="w-12 h-12 bg-forest-850 rounded-2xl flex items-center justify-center text-gold-500">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-editorial font-bold text-ivory-100">
                  3. Budget-Conscious Curation
                </h3>
                <p className="text-xs text-ivory-300/80 leading-relaxed">
                  We maximize impact per rupee, recommending high-visibility furniture pieces first and avoiding unnecessary expenses.
                </p>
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
