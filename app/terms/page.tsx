import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20 max-w-4xl mx-auto px-6 space-y-8">
        <h1 className="text-4xl font-editorial font-bold text-ivory-100">Terms & Conditions</h1>
        <p className="text-xs text-gold-400 uppercase tracking-widest font-semibold">Last Updated: August 2026</p>
        <div className="space-y-4 text-xs md:text-sm text-ivory-300/80 leading-relaxed">
          <p>Welcome to Indian Minimalist. By accessing our website or booking a 1:1 interior consultation, you agree to these Terms and Conditions.</p>
          <h2 className="text-lg font-editorial font-bold text-ivory-100 pt-4">1. Consultation Services</h2>
          <p>Indian Minimalist provides home interior styling, spatial layout recommendations, furniture curation, and lighting guidance. Our recommendations are decorative and styling advice, not structural civil engineering blueprints.</p>
          <h2 className="text-lg font-editorial font-bold text-ivory-100 pt-4">2. Appointment Rescheduling</h2>
          <p>You may reschedule your 1:1 consultation slot up to 24 hours prior to the scheduled appointment time via our Google Calendar link or by emailing studio@indianminimalist.com.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
