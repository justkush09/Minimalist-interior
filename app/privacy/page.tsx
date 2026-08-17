import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20 max-w-4xl mx-auto px-6 space-y-8">
        <h1 className="text-4xl font-editorial font-bold text-ivory-100">Privacy Policy</h1>
        <p className="text-xs text-gold-400 uppercase tracking-widest font-semibold">Last Updated: August 2026</p>
        <div className="space-y-4 text-xs md:text-sm text-ivory-300/80 leading-relaxed">
          <p>At Indian Minimalist (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), we respect your privacy and are committed to protecting your personal information and uploaded room photographs.</p>
          <h2 className="text-lg font-editorial font-bold text-ivory-100 pt-4">1. Data Collection</h2>
          <p>We collect personal information such as your name, mobile number, email address, property details, and room photographs strictly for the purpose of delivering custom interior styling recommendations.</p>
          <h2 className="text-lg font-editorial font-bold text-ivory-100 pt-4">2. Photo Privacy</h2>
          <p>Your uploaded room photographs are treated as private data. We never share or publish your home photographs publicly without your explicit written consent.</p>
          <h2 className="text-lg font-editorial font-bold text-ivory-100 pt-4">3. Payment Security</h2>
          <p>Payment transactions are securely processed via Razorpay. We do not store your credit card or sensitive payment authorization details on our servers.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
