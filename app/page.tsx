'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LeadModal from '@/components/LeadModal';
import TrustStats from '@/components/TrustStats';
import ServiceCard from '@/components/ServiceCard';
import PortfolioGrid from '@/components/PortfolioGrid';
import HowItWorksSteps from '@/components/HowItWorksSteps';
import { BRAND } from '@/lib/sample-data';
import { ArrowRight, Sparkles, Compass, ShieldCheck, Heart, Award } from 'lucide-react';

export default function HomePage() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col selection:bg-forest-800 selection:text-gold-500">
      {/* Global Navigation Header */}
      <Navbar onOpenLeadModal={() => setLeadModalOpen(true)} />

      <main className="flex-grow">
        {/* =========================================================================
            1. HERO SECTION (Cinematic Dark Luxury Hero)
            ========================================================================= */}
        <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
          {/* Hero Background Architectural Photography */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90"
              alt="Indian Minimalist Architectural Living Room"
              fill
              priority
              className="object-cover object-center brightness-75 scale-105 transform transition-transform duration-1000"
            />
            {/* Dark luxury radial and gradient overlays */}
            <div className="absolute inset-0 bg-hero-gradient" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-forest-950/80" />
          </div>

          {/* Floating Subtle Ambient Elements */}
          <div className="absolute top-1/3 left-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-forest-700/20 rounded-full blur-3xl pointer-events-none" />

          {/* Hero Content Container */}
          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8 mt-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest-900/80 border border-gold-500/30 text-gold-400 text-xs uppercase tracking-widest font-semibold backdrop-blur-md shadow-glow">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Thoughtfully Styled Homes</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-editorial font-bold tracking-tight text-ivory-100 leading-[1.15]">
              Your Home,<br />
              <span className="text-gold-gradient italic font-normal">Thoughtfully Styled.</span>
            </h1>

            <p className="max-w-2xl mx-auto text-base sm:text-lg text-ivory-300/90 font-light leading-relaxed">
              {BRAND.subheading}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/consultation"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-forest-950 px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold transition-all duration-300 shadow-glow hover:scale-105"
              >
                <span>Book a 1:1 Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest-900/80 hover:bg-forest-900 text-ivory-200 border border-forest-700/60 hover:border-gold-500/40 px-8 py-4 rounded-full text-xs uppercase tracking-widest font-semibold backdrop-blur-md transition-all"
              >
                <span>Explore Our Work</span>
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. EDITORIAL INTRODUCTION SECTION
            ========================================================================= */}
        <section className="py-24 bg-forest-950 relative overflow-hidden border-t border-forest-800/40">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              {/* Left Editorial Text */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-block text-xs uppercase tracking-widest text-gold-500 font-semibold">
                  About Indian Minimalist
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-bold text-ivory-100 leading-tight">
                  Interior Styling,<br />
                  <span className="italic font-normal text-gold-400">Made Personal.</span>
                </h2>
                <p className="text-sm md:text-base text-ivory-300/85 leading-relaxed">
                  A home doesn&apos;t need more things. It needs the right things, thoughtfully placed.
                </p>
                <p className="text-xs md:text-sm text-ivory-300/75 leading-relaxed">
                  Indian Minimalist helps homeowners transform existing spaces through tailored guidance on furniture placement, color palettes, textures, natural lighting, and curated decor accessories—without undergoing 6-month civil construction chaos.
                </p>

                {/* Trust Statistics */}
                <div className="pt-4">
                  <TrustStats />
                </div>
              </div>

              {/* Right Editorial Image Grid (Asymmetrical / Floating UI Inspired) */}
              <div className="lg:col-span-6 relative">
                <div className="relative z-10 rounded-3xl overflow-hidden border border-gold-500/20 shadow-card aspect-[4/5] w-full max-w-md mx-auto">
                  <Image
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"
                    alt="Warm Indian Minimalist Interior"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent opacity-60" />
                </div>

                {/* Overlapping Floating Element */}
                <div className="absolute -bottom-8 -left-4 md:-left-8 z-20 bg-forest-900/90 backdrop-blur-xl border border-gold-500/40 rounded-2xl p-5 shadow-2xl max-w-xs space-y-2 hidden sm:block">
                  <div className="flex items-center gap-2 text-gold-400 font-editorial font-semibold text-sm">
                    <Compass className="w-4 h-4" />
                    <span>Intentional Curation</span>
                  </div>
                  <p className="text-[11px] text-ivory-300/80 leading-relaxed">
                    Elevating space proportion, warmth, and texture tailored to Indian homes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. SERVICES SECTION
            ========================================================================= */}
        <section className="py-24 bg-forest-900/60 relative border-t border-forest-800/40">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                Our Offerings
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-ivory-100">
                Styling Services Tailored To You
              </h2>
              <p className="text-xs sm:text-sm text-ivory-300/80 leading-relaxed">
                Whether you need a complete living room overhaul or a 60-minute expert styling consultation, we provide structured, budget-conscious solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <ServiceCard
                title="Home Interior Styling"
                description="Thoughtful styling of existing home spaces without undertaking full-scale civil construction."
                imageUrl="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
                linkHref="/services#home-styling"
                badge="Popular"
              />
              <ServiceCard
                title="1:1 Consultation"
                description="Personalized consultation session tailored to your room photos, lifestyle, and exact budget."
                imageUrl="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
                linkHref="/consultation"
                badge="1:1 Direct"
              />
              <ServiceCard
                title="Room Styling"
                description="Targeted makeover for bedrooms, living rooms, dining areas, home offices, balconies & more."
                imageUrl="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80"
                linkHref="/services#room-styling"
              />
              <ServiceCard
                title="Styling Guidance"
                description="Concrete furniture, lighting, color, material, textile and layout shopping recommendations."
                imageUrl="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                linkHref="/services#guidance"
              />
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. OUR WORK / PORTFOLIO SHOWCASE
            ========================================================================= */}
        <section className="py-24 bg-forest-950 relative border-t border-forest-800/40">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                  Curated Projects
                </span>
                <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-ivory-100">
                  Explore Our Work
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-gold-500 hover:text-gold-400 transition-colors"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <PortfolioGrid />
          </div>
        </section>

        {/* =========================================================================
            5. HOW IT WORKS SECTION
            ========================================================================= */}
        <section className="py-24 bg-forest-900/40 relative border-t border-forest-800/40">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                Simple & Seamless
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-ivory-100">
                How It Works
              </h2>
              <p className="text-xs sm:text-sm text-ivory-300/80 leading-relaxed">
                From sharing your room details to meeting 1:1 on video, our process is clear, collaborative, and rewarding.
              </p>
            </div>

            <HowItWorksSteps />
          </div>
        </section>

        {/* =========================================================================
            6. LEAD CAPTURE CTA BANNER
            ========================================================================= */}
        <section className="py-20 bg-gradient-to-r from-forest-900 via-forest-850 to-charcoal-950 border-y border-gold-500/30 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-6 text-center space-y-6 relative z-10">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-500">
              Not ready to book a 1:1 consultation yet?
            </span>
            <h2 className="text-3xl sm:text-5xl font-editorial font-bold text-ivory-100">
              Let&apos;s Talk About Your Space.
            </h2>
            <p className="text-xs sm:text-sm text-ivory-300/90 max-w-xl mx-auto leading-relaxed">
              Submit a quick inquiry with your room requirements. Our styling team will get in touch with preliminary guidance.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setLeadModalOpen(true)}
                className="bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold px-8 py-4 rounded-full text-xs uppercase tracking-widest transition-all shadow-glow hover:scale-105"
              >
                Tell Us About Your Space
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Global Lead Capture Pop-up Modal */}
      <LeadModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
      />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
