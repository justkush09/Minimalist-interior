import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { prisma } from '@/lib/prisma';
import { CheckCircle2, Calendar as CalendarIcon, Clock, Mail, MessageSquare, ArrowLeft, ExternalLink } from 'lucide-react';

interface ConfirmationPageProps {
  params: { id: string };
}

export default async function ConfirmationPage({ params }: ConfirmationPageProps) {
  const bookingId = params.id;

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      consultation: {
        include: {
          payment: true,
        },
      },
    },
  });

  const consultation = booking?.consultation;

  const gcalUrl = booking
    ? `https://calendar.google.com/calendar/r/eventedit?text=${encodeURIComponent(
        `Indian Minimalist Consultation - ${consultation?.customerName}`
      )}&dates=${booking.bookingDate.replace(/-/g, '')}/${booking.bookingDate.replace(
        /-/g,
        ''
      )}&details=${encodeURIComponent(
        `1:1 Interior Consultation for ${consultation?.customerName} (${consultation?.homeType}).`
      )}`
    : '#';

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 max-w-3xl mx-auto px-6">
        <div className="bg-forest-900/80 border border-gold-500/40 rounded-3xl p-8 md:p-12 shadow-2xl space-y-8 text-center relative overflow-hidden">
          {/* Top ambient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gold-500/10 blur-3xl pointer-events-none" />

          <div className="w-20 h-20 bg-gold-500/20 text-gold-500 rounded-full flex items-center justify-center mx-auto border border-gold-500/40">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">
              Booking Confirmed
            </span>
            <h1 className="text-3xl md:text-5xl font-editorial font-bold text-ivory-100">
              Your Consultation is Confirmed
            </h1>
            <p className="text-xs md:text-sm text-ivory-300/80 max-w-md mx-auto leading-relaxed pt-1">
              Thank you, <span className="font-semibold text-gold-400">{consultation?.customerName || 'Valued Client'}</span>. We have scheduled your 1:1 interior styling consultation session.
            </p>
          </div>

          {/* Details Card */}
          <div className="bg-forest-950/80 rounded-2xl p-6 border border-forest-800 space-y-4 text-left text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-ivory-400/60 uppercase tracking-widest text-[10px]">Booking Reference</span>
                <p className="font-mono text-gold-400 font-bold mt-0.5">{bookingId}</p>
              </div>
              <div>
                <span className="text-ivory-400/60 uppercase tracking-widest text-[10px]">Payment Status</span>
                <p className="font-bold text-green-400 mt-0.5">₹4,999 Paid (Razorpay)</p>
              </div>
              <div>
                <span className="text-ivory-400/60 uppercase tracking-widest text-[10px]">Appointment Date</span>
                <p className="font-bold text-ivory-100 mt-0.5">{booking?.bookingDate || 'Upcoming Date'}</p>
              </div>
              <div>
                <span className="text-ivory-400/60 uppercase tracking-widest text-[10px]">Time Slot</span>
                <p className="font-bold text-ivory-100 mt-0.5">{booking?.startTime} – {booking?.endTime}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-forest-800 flex items-center gap-4 text-ivory-300/70 text-[11px]">
              <div className="flex items-center gap-1.5 text-gold-400">
                <Mail className="w-3.5 h-3.5" />
                <span>Email Invite Sent</span>
              </div>
              <div className="flex items-center gap-1.5 text-gold-400">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Alert Dispatch</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href={gcalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold transition-all shadow-glow hover:scale-105"
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Add to Google Calendar</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest-950 border border-forest-700 text-ivory-200 hover:text-gold-400 px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
