'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LeadModal from '@/components/LeadModal';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';

export default function ContactPage() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, requirement: message, source: 'Contact Page Form' }),
      });
      setSent(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar onOpenLeadModal={() => setLeadModalOpen(true)} />

      <main className="flex-grow pt-28 pb-20">
        <section className="relative py-16 bg-forest-900/40 border-b border-forest-800/40 text-center">
          <div className="max-w-4xl mx-auto px-6 space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-6xl font-editorial font-bold text-ivory-100">
              Contact Studio
            </h1>
            <p className="text-sm md:text-base text-ivory-300/80 leading-relaxed max-w-2xl mx-auto">
              We look forward to discussing your home styling vision.
            </p>
          </div>
        </section>

        <section className="py-20 max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                Indian Minimalist Studio
              </h2>
              <p className="text-xs md:text-sm text-ivory-300/80 leading-relaxed">
                Whether you have a question about our 1:1 consultations or wish to collaborate, reach out to us directly.
              </p>

              <div className="space-y-6 text-sm text-ivory-200">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-forest-900 border border-forest-800 flex items-center justify-center text-gold-500 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-xs text-gold-400">Locations</h4>
                    <p className="text-xs text-ivory-300/80 mt-1">Bandra West, Mumbai & Indiranagar, Bengaluru, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-forest-900 border border-forest-800 flex items-center justify-center text-gold-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-xs text-gold-400">Email Studio</h4>
                    <a href="mailto:studio@indianminimalist.com" className="text-xs text-ivory-300/80 hover:text-gold-400 mt-1 block">
                      studio@indianminimalist.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-forest-900 border border-forest-800 flex items-center justify-center text-gold-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-xs text-gold-400">WhatsApp / Phone</h4>
                    <p className="text-xs text-ivory-300/80 mt-1">+91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Form */}
            <div className="lg:col-span-7 bg-forest-900/60 p-8 md:p-10 rounded-3xl border border-forest-800/60">
              {sent ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-gold-500 mx-auto" />
                  <h3 className="text-2xl font-editorial font-bold text-ivory-100">Message Delivered</h3>
                  <p className="text-xs text-ivory-300/80">Thank you for writing to us. We will respond within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-editorial font-bold text-ivory-100">Send A Direct Message</h3>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-1 font-medium">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vikram Verma"
                      className="w-full bg-forest-950/80 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-1 font-medium">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-forest-950/80 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-1 font-medium">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="vikram@example.com"
                        className="w-full bg-forest-950/80 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-1 font-medium">Message / Inquiry Details</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we assist you with your home space?"
                      className="w-full bg-forest-950/80 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 font-semibold py-4 rounded-xl text-xs uppercase tracking-widest transition-all"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <LeadModal isOpen={leadModalOpen} onClose={() => setLeadModalOpen(false)} />
      <Footer />
    </div>
  );
}
