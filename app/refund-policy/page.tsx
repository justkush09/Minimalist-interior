import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20 max-w-4xl mx-auto px-6 space-y-8">
        <h1 className="text-4xl font-editorial font-bold text-ivory-100">Cancellation & Refund Policy</h1>
        <p className="text-xs text-gold-400 uppercase tracking-widest font-semibold">Last Updated: August 2026</p>
        <div className="space-y-4 text-xs md:text-sm text-ivory-300/80 leading-relaxed">
          <p>We want you to feel entirely confident in your 1:1 interior styling consultation experience with Indian Minimalist.</p>
          <h2 className="text-lg font-editorial font-bold text-ivory-100 pt-4">1. Rescheduling Policy</h2>
          <p>You can reschedule your booked consultation slot without any fee up to 24 hours before your appointment time.</p>
          <h2 className="text-lg font-editorial font-bold text-ivory-100 pt-4">2. Cancellation & Refund</h2>
          <p>If you cancel your appointment at least 48 hours in advance, a full 100% refund will be issued to your original payment method. Cancellations made between 24 and 48 hours prior to appointment will receive a 50% refund.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
