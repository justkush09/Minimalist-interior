'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LeadModal from '@/components/LeadModal';
import { FAQS } from '@/lib/sample-data';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function FAQPage() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar onOpenLeadModal={() => setLeadModalOpen(true)} />

      <main className="flex-grow pt-28 pb-20">
        <section className="relative py-16 bg-forest-900/40 border-b border-forest-800/40 text-center">
          <div className="max-w-4xl mx-auto px-6 space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              Clear Answers
            </span>
            <h1 className="text-4xl md:text-6xl font-editorial font-bold text-ivory-100">
              Frequently Asked Questions
            </h1>
            <p className="text-sm md:text-base text-ivory-300/80 leading-relaxed max-w-2xl mx-auto">
              Everything you need to know about our home styling consultation process.
            </p>
          </div>
        </section>

        <section className="py-20 max-w-4xl mx-auto px-6 space-y-6">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-forest-900/60 border border-forest-800/60 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-editorial font-bold text-lg text-ivory-100 hover:text-gold-400 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs md:text-sm text-ivory-300/80 leading-relaxed border-t border-forest-800/40 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-10 text-center space-y-4">
            <h3 className="text-xl font-editorial font-bold text-ivory-100">
              Have a question not answered here?
            </h3>
            <button
              onClick={() => setLeadModalOpen(true)}
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 font-semibold px-8 py-3.5 rounded-full text-xs uppercase tracking-widest transition-all"
            >
              <span>Ask Our Studio Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      <LeadModal isOpen={leadModalOpen} onClose={() => setLeadModalOpen(false)} />
      <Footer />
    </div>
  );
}
