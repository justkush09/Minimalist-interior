'use client';

import { useState } from 'react';
import { X, Sparkles, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadModal({ isOpen, onClose }: LeadModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requirement, setRequirement] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      setError('Please provide your name and mobile number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, requirement, source: 'Space Inquiry Modal' }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-forest-900 via-forest-850 to-charcoal-950 border border-gold-500/30 rounded-3xl p-8 md:p-10 shadow-2xl overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-gold-500/10 blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-ivory-300 hover:text-ivory-100 p-2 rounded-full hover:bg-forest-800/50 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-gold-500/20 text-gold-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-editorial font-bold text-ivory-100">
              Inquiry Received
            </h3>
            <p className="text-sm text-ivory-300/90 leading-relaxed max-w-sm mx-auto">
              Thank you, <span className="text-gold-400 font-semibold">{name}</span>. Our interior styling team will connect with you on WhatsApp / Phone within 24 hours.
            </p>
            <button
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 px-8 py-3 rounded-full text-xs uppercase tracking-widest font-semibold transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-gold-500 text-xs uppercase tracking-widest font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Let&apos;s Talk About Your Space</span>
            </div>

            <h3 className="text-2xl font-editorial font-bold text-ivory-100 mb-2">
              Not Ready to Book Yet?
            </h3>
            <p className="text-xs text-ivory-300/80 mb-6 leading-relaxed">
              Tell us a little about your home and styling goals. We&apos;ll get back to you with custom advice and guidance.
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-950/60 border border-red-800/50 text-red-200 text-xs rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-1 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="w-full bg-forest-950/80 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 placeholder-ivory-400/40 focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-1 font-medium">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-forest-950/80 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 placeholder-ivory-400/40 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-1 font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full bg-forest-950/80 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 placeholder-ivory-400/40 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-1 font-medium">
                  Your Space Requirement
                </label>
                <textarea
                  rows={3}
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  placeholder="Tell us which rooms you'd like to style or what assistance you need..."
                  className="w-full bg-forest-950/80 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 placeholder-ivory-400/40 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-forest-950 py-3.5 rounded-xl font-semibold uppercase tracking-widest text-xs transition-all duration-300 hover:shadow-glow disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Space Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
