'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Users,
  DollarSign,
  Calendar as CalendarIcon,
  CheckCircle2,
  TrendingUp,
  Clock,
  Eye,
  RefreshCw,
  Phone,
  Mail,
  MapPin,
  X,
  Filter,
  Sparkles,
} from 'lucide-react';

interface MetricState {
  websiteVisitors: number;
  newLeads: number;
  paidConsultations: number;
  upcomingConsultations: number;
  revenue: number;
  conversionRate: string;
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'leads' | 'consultations' | 'payments' | 'bookings'>('leads');
  const [metrics, setMetrics] = useState<MetricState>({
    websiteVisitors: 480,
    newLeads: 0,
    paidConsultations: 0,
    upcomingConsultations: 0,
    revenue: 0,
    conversionRate: '3.8%',
  });
  const [leads, setLeads] = useState<any[]>([]);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedConsultation, setSelectedConsultation] = useState<any | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/data');
      const data = await res.json();

      if (data.success) {
        setMetrics(data.metrics);
        setLeads(data.leads);
        setConsultations(data.consultations);
        setPayments(data.payments);
        setBookings(data.bookings);
      }
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = async (type: 'lead' | 'consultation', id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const statusOptions = [
    'NEW LEAD',
    'CONTACTED',
    'FOLLOW-UP',
    'CONVERTED',
    'PAYMENT PENDING',
    'PAID',
    'BOOKED',
    'COMPLETED',
    'CANCELLED',
  ];

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col selection:bg-forest-800 selection:text-gold-500">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-forest-800/60 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-gold-500 text-xs font-semibold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Management</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-editorial font-bold text-ivory-100">
              Admin Dashboard
            </h1>
          </div>

          <button
            onClick={fetchData}
            className="inline-flex items-center gap-2 bg-forest-900 hover:bg-forest-850 text-gold-400 px-4 py-2.5 rounded-full text-xs uppercase tracking-widest border border-forest-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Data</span>
          </button>
        </div>

        {/* Analytics KPI Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-forest-900/60 border border-forest-800 p-5 rounded-2xl space-y-1">
            <span className="text-ivory-400/60 uppercase tracking-widest text-[10px] font-semibold block">
              Website Visitors
            </span>
            <span className="text-2xl font-editorial font-bold text-ivory-100">
              {metrics.websiteVisitors}
            </span>
          </div>

          <div className="bg-forest-900/60 border border-forest-800 p-5 rounded-2xl space-y-1">
            <span className="text-ivory-400/60 uppercase tracking-widest text-[10px] font-semibold block">
              New Leads
            </span>
            <span className="text-2xl font-editorial font-bold text-gold-400">
              {metrics.newLeads}
            </span>
          </div>

          <div className="bg-forest-900/60 border border-forest-800 p-5 rounded-2xl space-y-1">
            <span className="text-ivory-400/60 uppercase tracking-widest text-[10px] font-semibold block">
              Paid Consultations
            </span>
            <span className="text-2xl font-editorial font-bold text-gold-400">
              {metrics.paidConsultations}
            </span>
          </div>

          <div className="bg-forest-900/60 border border-forest-800 p-5 rounded-2xl space-y-1">
            <span className="text-ivory-400/60 uppercase tracking-widest text-[10px] font-semibold block">
              Upcoming Slots
            </span>
            <span className="text-2xl font-editorial font-bold text-ivory-100">
              {metrics.upcomingConsultations}
            </span>
          </div>

          <div className="bg-forest-900/60 border border-gold-500/30 p-5 rounded-2xl space-y-1">
            <span className="text-ivory-400/60 uppercase tracking-widest text-[10px] font-semibold block">
              Total Revenue
            </span>
            <span className="text-2xl font-editorial font-bold text-gold-500">
              ₹{metrics.revenue.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="bg-forest-900/60 border border-forest-800 p-5 rounded-2xl space-y-1">
            <span className="text-ivory-400/60 uppercase tracking-widest text-[10px] font-semibold block">
              Conversion Rate
            </span>
            <span className="text-2xl font-editorial font-bold text-green-400">
              {metrics.conversionRate}
            </span>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex border-b border-forest-800/60 gap-4 overflow-x-auto">
          {[
            { id: 'leads', name: `Leads (${leads.length})` },
            { id: 'consultations', name: `Consultations (${consultations.length})` },
            { id: 'payments', name: `Payments (${payments.length})` },
            { id: 'bookings', name: `Bookings (${bookings.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 px-2 text-xs uppercase tracking-widest font-semibold transition-colors border-b-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-gold-500 text-gold-400 font-bold'
                  : 'border-transparent text-ivory-400/60 hover:text-ivory-200'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* =========================================================================
            TAB 1: LEADS MANAGEMENT TABLE
            ========================================================================= */}
        {activeTab === 'leads' && (
          <div className="bg-forest-900/60 border border-forest-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-forest-950 border-b border-forest-800 text-ivory-400 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Phone / WhatsApp</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Requirement</th>
                    <th className="p-4">Source</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-800/40 text-ivory-200">
                  {leads.length > 0 ? (
                    leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-forest-850/50 transition-colors">
                        <td className="p-4 font-bold text-ivory-100">{lead.name}</td>
                        <td className="p-4 font-mono text-gold-400">{lead.phone}</td>
                        <td className="p-4 text-ivory-300/80">{lead.email || 'N/A'}</td>
                        <td className="p-4 max-w-xs truncate text-ivory-300/70">{lead.requirement || 'General inquiry'}</td>
                        <td className="p-4 text-ivory-400/60">{lead.source}</td>
                        <td className="p-4">
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusChange('lead', lead.id, e.target.value)}
                            className="bg-forest-950 border border-forest-700 text-gold-400 rounded-lg px-2 py-1 text-[11px] font-semibold focus:outline-none"
                          >
                            {statusOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="p-4 text-ivory-400/60 text-[11px]">
                          {new Date(lead.createdAt).toLocaleDateString('en-IN')}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-ivory-400/50 italic">
                        No leads recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: CONSULTATIONS TABLE
            ========================================================================= */}
        {activeTab === 'consultations' && (
          <div className="bg-forest-900/60 border border-forest-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-forest-950 border-b border-forest-800 text-ivory-400 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Home Type</th>
                    <th className="p-4">Selected Spaces</th>
                    <th className="p-4">Style & Budget</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-800/40 text-ivory-200">
                  {consultations.length > 0 ? (
                    consultations.map((c) => {
                      let rooms: string[] = [];
                      try {
                        rooms = JSON.parse(c.selectedRooms);
                      } catch (e) {
                        rooms = [c.selectedRooms];
                      }
                      return (
                        <tr key={c.id} className="hover:bg-forest-850/50 transition-colors">
                          <td className="p-4">
                            <span className="font-bold text-ivory-100 block">{c.customerName}</span>
                            <span className="text-[11px] text-ivory-400/60 block">{c.customerEmail}</span>
                            <span className="text-[11px] text-gold-400 font-mono block">{c.customerPhone}</span>
                          </td>
                          <td className="p-4 font-semibold text-gold-400">{c.homeType}</td>
                          <td className="p-4 text-ivory-300 max-w-xs">{rooms.join(', ')}</td>
                          <td className="p-4 text-ivory-300/80">
                            <span className="block font-medium">{c.style}</span>
                            <span className="block text-[11px] text-ivory-400/60">{c.budget}</span>
                          </td>
                          <td className="p-4">
                            <select
                              value={c.status}
                              onChange={(e) => handleStatusChange('consultation', c.id, e.target.value)}
                              className="bg-forest-950 border border-forest-700 text-gold-400 rounded-lg px-2 py-1 text-[11px] font-semibold focus:outline-none"
                            >
                              {statusOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => setSelectedConsultation(c)}
                              className="inline-flex items-center gap-1.5 bg-forest-800 hover:bg-forest-700 text-ivory-100 px-3 py-1.5 rounded-lg text-[11px]"
                            >
                              <Eye className="w-3.5 h-3.5 text-gold-400" />
                              <span>View ({c.images?.length || 0} Photos)</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-ivory-400/50 italic">
                        No consultations submitted yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: PAYMENTS LOG TABLE
            ========================================================================= */}
        {activeTab === 'payments' && (
          <div className="bg-forest-900/60 border border-forest-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-forest-950 border-b border-forest-800 text-ivory-400 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Razorpay Payment ID</th>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-800/40 text-ivory-200">
                  {payments.length > 0 ? (
                    payments.map((p) => (
                      <tr key={p.id} className="hover:bg-forest-850/50 transition-colors">
                        <td className="p-4 font-bold text-ivory-100">{p.consultation?.customerName || 'Client'}</td>
                        <td className="p-4 font-bold text-gold-400">₹{p.amount.toLocaleString('en-IN')}</td>
                        <td className="p-4 font-mono text-ivory-300">{p.razorpayPaymentId || 'PENDING'}</td>
                        <td className="p-4 font-mono text-ivory-400/60 text-[11px]">{p.razorpayOrderId}</td>
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              p.status === 'SUCCESS'
                                ? 'bg-green-950 text-green-400 border border-green-800'
                                : 'bg-yellow-950 text-yellow-400 border border-yellow-800'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="p-4 text-ivory-400/60 text-[11px]">
                          {new Date(p.createdAt).toLocaleDateString('en-IN')}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-ivory-400/50 italic">
                        No payments recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: CALENDAR BOOKINGS TABLE
            ========================================================================= */}
        {activeTab === 'bookings' && (
          <div className="bg-forest-900/60 border border-forest-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-forest-950 border-b border-forest-800 text-ivory-400 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Time Slot</th>
                    <th className="p-4">Google Calendar ID</th>
                    <th className="p-4">Booking Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-800/40 text-ivory-200">
                  {bookings.length > 0 ? (
                    bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-forest-850/50 transition-colors">
                        <td className="p-4 font-bold text-ivory-100">{b.consultation?.customerName || 'Client'}</td>
                        <td className="p-4 font-bold text-gold-400">{b.bookingDate}</td>
                        <td className="p-4 font-medium text-ivory-200">{b.startTime} – {b.endTime}</td>
                        <td className="p-4 font-mono text-ivory-400/60 text-[11px]">{b.calendarEventId || 'Synced'}</td>
                        <td className="p-4">
                          <span className="bg-green-950 text-green-400 border border-green-800 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-ivory-400/50 italic">
                        No calendar bookings scheduled yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Consultation Detail Modal */}
        {selectedConsultation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/90 backdrop-blur-md">
            <div className="relative w-full max-w-3xl bg-forest-900 border border-gold-500/30 rounded-3xl p-8 shadow-2xl max-h-[85vh] overflow-y-auto space-y-6">
              <button
                onClick={() => setSelectedConsultation(null)}
                className="absolute top-6 right-6 text-ivory-300 hover:text-ivory-100 p-2"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="border-b border-forest-800 pb-4">
                <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                  Consultation Data Audit
                </span>
                <h3 className="text-2xl font-editorial font-bold text-ivory-100">
                  {selectedConsultation.customerName}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-ivory-400/60 uppercase">Email & Phone</span>
                  <p className="font-semibold text-ivory-100">{selectedConsultation.customerEmail}</p>
                  <p className="font-mono text-gold-400">{selectedConsultation.customerPhone}</p>
                </div>
                <div>
                  <span className="text-ivory-400/60 uppercase">Property Type</span>
                  <p className="font-semibold text-ivory-100">{selectedConsultation.homeType}</p>
                </div>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold block mb-3">
                  Uploaded Room Photographs ({selectedConsultation.images?.length || 0})
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {selectedConsultation.images?.map((img: any) => (
                    <div key={img.id} className="bg-forest-950 rounded-xl p-2 border border-forest-800 space-y-2">
                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <img src={img.imageUrl} alt={img.roomType} className="object-cover w-full h-full" />
                      </div>
                      <span className="block text-[10px] font-bold text-gold-400 uppercase">{img.roomType}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
