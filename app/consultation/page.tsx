'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  ConsultationFormData,
  HomeType,
  RoomType,
  UploadedPhotoItem,
  CalendarDay,
} from '@/lib/types';
import {
  BRAND,
  STYLE_PREFERENCES,
  BUDGET_TIERS,
  PHOTO_GUIDELINES,
} from '@/lib/sample-data';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Upload,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Calendar as CalendarIcon,
  Clock,
  Loader2,
  Camera,
  Trash2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

const STEPS = [
  { id: 1, name: '01 Personal' },
  { id: 2, name: '02 Home' },
  { id: 3, name: '03 Space' },
  { id: 4, name: '04 Photos' },
  { id: 5, name: '05 Style' },
  { id: 6, name: '06 Budget' },
  { id: 7, name: '07 Review' },
  { id: 8, name: '08 Payment' },
  { id: 9, name: '09 Booking' },
];

export default function ConsultationPage() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    homeType: '2 BHK',
    selectedRooms: ['Living Room', 'Bedroom'],
    uploadedPhotos: [],
    selectedStyle: 'indian-minimalist',
    selectedBudget: '1l-3l',
  });

  // Flow State Tracking
  const [consultationId, setConsultationId] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [paymentStatus, setPaymentStatus] = useState<'IDLE' | 'PROCESSING' | 'SUCCESS' | 'FAILED'>('IDLE');
  
  // Calendar Slot Picker State
  const [calendarDays, setCalendarDays] = useState<CalendarDay[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  // Fetch available slots when reaching step 9
  useEffect(() => {
    if (currentStep === 9) {
      fetch('/api/bookings/available-slots')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.days.length > 0) {
            setCalendarDays(data.days);
            setSelectedDate(data.days[0].date);
          }
        })
        .catch((err) => console.error('Failed to load slots:', err));
    }
  }, [currentStep]);

  // Form input change handlers
  const updateField = (field: keyof ConsultationFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleRoom = (room: RoomType) => {
    setFormData((prev) => {
      const exists = prev.selectedRooms.includes(room);
      if (exists) {
        if (prev.selectedRooms.length === 1) return prev; // keep at least 1
        return { ...prev, selectedRooms: prev.selectedRooms.filter((r) => r !== room) };
      } else {
        return { ...prev, selectedRooms: [...prev.selectedRooms, room] };
      }
    });
  };

  // Image Upload Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, roomType: RoomType, angleTitle: string) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        const newPhoto: UploadedPhotoItem = {
          id: `photo_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          roomType,
          angleTitle,
          dataUrl,
          fileName: file.name,
        };
        setFormData((prev) => ({
          ...prev,
          uploadedPhotos: [...prev.uploadedPhotos, newPhoto],
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (photoId: string) => {
    setFormData((prev) => ({
      ...prev,
      uploadedPhotos: prev.uploadedPhotos.filter((p) => p.id !== photoId),
    }));
  };

  // Navigation validation
  const validateAndProceed = async () => {
    setErrorMsg('');

    if (currentStep === 1) {
      if (!formData.fullName || !formData.email || !formData.phone) {
        setErrorMsg('Please complete your full name, email, and mobile number.');
        return;
      }
    }

    if (currentStep === 3) {
      if (formData.selectedRooms.length === 0) {
        setErrorMsg('Please select at least one room space.');
        return;
      }
    }

    // Step 7 -> 8: Submit Consultation Record to API
    if (currentStep === 7) {
      setLoading(true);
      try {
        const res = await fetch('/api/consultation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();

        if (data.success) {
          setConsultationId(data.consultationId);
          setCurrentStep(8);
        } else {
          setErrorMsg(data.error || 'Failed to save consultation details.');
        }
      } catch (err) {
        console.error(err);
        setErrorMsg('Connection error. Please try again.');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (currentStep < 9) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  // Handle Payment Trigger (Step 8)
  const handleInitiatePayment = async () => {
    setLoading(true);
    setErrorMsg('');
    setPaymentStatus('PROCESSING');

    try {
      // 1. Create Razorpay Order via API
      const resData = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ consultationId }),
      });
      const orderJson = await resData.json();

      if (!orderJson.success) {
        setErrorMsg(orderJson.error || 'Failed to create payment order.');
        setPaymentStatus('FAILED');
        setLoading(false);
        return;
      }

      // 2. Execute Payment Verification (Simulated & SDK ready)
      const verifyRes = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultationId,
          razorpayOrderId: orderJson.order.id,
          razorpayPaymentId: `pay_${Date.now()}`,
          razorpaySignature: 'simulated_sig_success',
        }),
      });
      const verifyJson = await verifyRes.json();

      if (verifyJson.success) {
        setPaymentStatus('SUCCESS');
        setLoading(false);
        // Automatically move to Step 9: Booking Calendar Slot
        setCurrentStep(9);
      } else {
        setPaymentStatus('FAILED');
        setErrorMsg(verifyJson.error || 'Payment verification failed.');
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setPaymentStatus('FAILED');
      setErrorMsg('Payment error occurred.');
      setLoading(false);
    }
  };

  // Handle Final Booking Confirmation (Step 9)
  const handleConfirmBookingSlot = async () => {
    if (!selectedDate || !selectedSlot) {
      setErrorMsg('Please select an available date and time slot.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/bookings/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultationId,
          bookingDate: selectedDate,
          startTime: selectedSlot,
        }),
      });

      const data = await res.json();
      if (data.success) {
        // Redirect to booking confirmation page
        window.location.href = `/booking-confirmation/${data.bookingId}`;
      } else {
        setErrorMsg(data.error || 'Failed to confirm booking slot.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to lock calendar booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-forest-950 text-ivory-100 flex flex-col selection:bg-forest-800 selection:text-gold-500">
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        <div className="max-w-5xl mx-auto px-6">
          {/* Header Title */}
          <div className="text-center space-y-2 mb-8">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              1:1 Interior Consultation
            </span>
            <h1 className="text-3xl md:text-5xl font-editorial font-bold text-ivory-100">
              Book Your Session
            </h1>
          </div>

          {/* Progress Tracker Bar */}
          <div className="mb-10 overflow-x-auto pb-4 scrollbar-none">
            <div className="flex items-center justify-between min-w-[700px] border-b border-forest-800/60 pb-4">
              {STEPS.map((step) => {
                const isActive = currentStep === step.id;
                const isPassed = currentStep > step.id;
                return (
                  <div key={step.id} className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-gold-500 text-forest-950 shadow-glow scale-110'
                          : isPassed
                          ? 'bg-forest-800 text-gold-400'
                          : 'bg-forest-900 text-ivory-400/40 border border-forest-800'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : step.id}
                    </div>
                    <span
                      className={`text-xs font-medium tracking-wide ${
                        isActive
                          ? 'text-gold-400 font-semibold'
                          : isPassed
                          ? 'text-ivory-200'
                          : 'text-ivory-400/40'
                      }`}
                    >
                      {step.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Validation Error Banner */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-950/70 border border-red-800/60 text-red-200 text-xs rounded-2xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Main Wizard Form Card */}
          <div className="bg-forest-900/60 border border-forest-800/60 rounded-3xl p-8 md:p-12 shadow-2xl relative">
            {/* =========================================================================
                STEP 01: PERSONAL INFORMATION
                ========================================================================= */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-forest-800/60 pb-4">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    01 Personal Details
                  </h2>
                  <p className="text-xs text-ivory-300/80 mt-1">
                    Provide your basic contact information so we can reach you for your session.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-2 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-forest-950 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-2 font-medium">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="priya@example.com"
                      className="w-full bg-forest-950 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-2 font-medium">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-forest-950 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-2 font-medium">
                      City *
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="e.g. Mumbai, Bengaluru, Delhi"
                      className="w-full bg-forest-950 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs uppercase tracking-wider text-ivory-300 mb-2 font-medium">
                      Property Address / Area
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      placeholder="e.g. Pali Hill, Bandra West"
                      className="w-full bg-forest-950 border border-forest-700/60 rounded-xl px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================================
                STEP 02: HOME DETAILS
                ========================================================================= */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-forest-800/60 pb-4">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    02 Home Type
                  </h2>
                  <p className="text-xs text-ivory-300/80 mt-1">
                    Select your property configuration.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(['1 BHK', '2 BHK', '3 BHK', '4 BHK+', 'Individual Room'] as HomeType[]).map((type) => {
                    const selected = formData.homeType === type;
                    return (
                      <div
                        key={type}
                        onClick={() => updateField('homeType', type)}
                        className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 ${
                          selected
                            ? 'bg-forest-950 border-gold-500 shadow-glow'
                            : 'bg-forest-950/60 border-forest-800 hover:border-gold-500/40'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-editorial font-bold text-lg text-ivory-100">
                            {type}
                          </span>
                          {selected && <CheckCircle2 className="w-5 h-5 text-gold-500" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* =========================================================================
                STEP 03: ROOM SELECTION
                ========================================================================= */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-forest-800/60 pb-4">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    03 Spaces to Style
                  </h2>
                  <p className="text-xs text-ivory-300/80 mt-1">
                    Select all rooms you would like to receive styling guidance for.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {(
                    [
                      'Living Room',
                      'Bedroom',
                      'Dining Area',
                      'Home Office',
                      'Balcony',
                      'Bathroom',
                      'Kids Room',
                      'Other',
                    ] as RoomType[]
                  ).map((room) => {
                    const selected = formData.selectedRooms.includes(room);
                    return (
                      <div
                        key={room}
                        onClick={() => toggleRoom(room)}
                        className={`cursor-pointer p-4 rounded-xl border text-center transition-all ${
                          selected
                            ? 'bg-forest-950 border-gold-500 text-gold-400 font-semibold shadow-glow'
                            : 'bg-forest-950/60 border-forest-800 text-ivory-300 hover:border-gold-500/40'
                        }`}
                      >
                        <span className="text-xs uppercase tracking-wider">{room}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* =========================================================================
                STEP 04: PHOTO UPLOAD EXPERIENCE
                ========================================================================= */}
            {currentStep === 4 && (
              <div className="space-y-8 animate-fadeIn">
                <div className="border-b border-forest-800/60 pb-4">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    04 Share Your Space Photographs
                  </h2>
                  <p className="text-xs text-ivory-300/80 mt-1">
                    Follow our camera-angle guidelines for your selected rooms to ensure accurate 1:1 styling analysis.
                  </p>
                </div>

                {/* Visual Camera Angle Guidelines */}
                <div className="space-y-4">
                  <h3 className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                    Camera Angle Guidelines
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {PHOTO_GUIDELINES.default.map((guide) => (
                      <div
                        key={guide.angleId}
                        className="bg-forest-950 rounded-2xl p-4 border border-forest-800 space-y-3"
                      >
                        <div className="relative aspect-video rounded-xl overflow-hidden">
                          <Image
                            src={guide.sampleImageUrl}
                            alt={guide.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <h4 className="text-xs font-bold text-ivory-100 font-editorial">
                          {guide.title}
                        </h4>
                        <p className="text-[11px] text-ivory-300/70 leading-relaxed">
                          {guide.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Room Specific Uploaders */}
                <div className="space-y-6 pt-4 border-t border-forest-800/60">
                  <h3 className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                    Upload Photos for Selected Spaces
                  </h3>

                  {formData.selectedRooms.map((room) => {
                    const roomPhotos = formData.uploadedPhotos.filter((p) => p.roomType === room);
                    return (
                      <div
                        key={room}
                        className="bg-forest-950/80 rounded-2xl p-6 border border-forest-800 space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-editorial font-bold text-base text-ivory-100">
                            {room} Photos ({roomPhotos.length})
                          </span>
                          <label className="cursor-pointer bg-forest-800 hover:bg-forest-700 text-gold-400 px-4 py-2 rounded-xl text-xs uppercase tracking-widest font-semibold inline-flex items-center gap-2 border border-gold-500/30">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Files</span>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e, room, 'Main View')}
                            />
                          </label>
                        </div>

                        {/* Uploaded Thumbnails Grid */}
                        {roomPhotos.length > 0 ? (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {roomPhotos.map((photo) => (
                              <div
                                key={photo.id}
                                className="relative aspect-square rounded-xl overflow-hidden border border-forest-700 group"
                              >
                                <Image
                                  src={photo.dataUrl}
                                  alt={photo.fileName}
                                  fill
                                  className="object-cover"
                                />
                                <button
                                  onClick={() => removePhoto(photo.id)}
                                  className="absolute top-2 right-2 bg-red-950/80 text-red-200 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-ivory-400/50 italic">
                            No photos uploaded yet for {room}. Click Upload Files above.
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* =========================================================================
                STEP 05: STYLE PREFERENCE
                ========================================================================= */}
            {currentStep === 5 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-forest-800/60 pb-4">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    05 Aesthetic Style Preference
                  </h2>
                  <p className="text-xs text-ivory-300/80 mt-1">
                    Select the interior visual direction that resonates best with your taste.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {STYLE_PREFERENCES.map((style) => {
                    const selected = formData.selectedStyle === style.id;
                    return (
                      <div
                        key={style.id}
                        onClick={() => updateField('selectedStyle', style.id)}
                        className={`cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                          selected
                            ? 'bg-forest-950 border-gold-500 shadow-glow scale-[1.02]'
                            : 'bg-forest-950/60 border-forest-800 hover:border-gold-500/40'
                        }`}
                      >
                        <div className="relative aspect-video w-full">
                          <Image
                            src={style.imageUrl}
                            alt={style.name}
                            fill
                            className="object-cover"
                          />
                          {style.badge && (
                            <span className="absolute top-3 left-3 bg-gold-500 text-forest-950 text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full">
                              {style.badge}
                            </span>
                          )}
                        </div>
                        <div className="p-5 space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-editorial font-bold text-lg text-ivory-100">
                              {style.name}
                            </h3>
                            {selected && <CheckCircle2 className="w-5 h-5 text-gold-500" />}
                          </div>
                          <p className="text-xs text-gold-400 font-medium">
                            {style.tagline}
                          </p>
                          <p className="text-[11px] text-ivory-300/80 leading-relaxed">
                            {style.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* =========================================================================
                STEP 06: BUDGET SELECTION
                ========================================================================= */}
            {currentStep === 6 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-forest-800/60 pb-4">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    06 Target Budget Tier
                  </h2>
                  <p className="text-xs text-ivory-300/80 mt-1">
                    Select your realistic target budget for loose furniture, lamps, decor, and textiles.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {BUDGET_TIERS.map((tier) => {
                    const selected = formData.selectedBudget === tier.id;
                    return (
                      <div
                        key={tier.id}
                        onClick={() => updateField('selectedBudget', tier.id)}
                        className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 space-y-3 ${
                          selected
                            ? 'bg-forest-950 border-gold-500 shadow-glow scale-[1.02]'
                            : 'bg-forest-950/60 border-forest-800 hover:border-gold-500/40'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-editorial font-bold text-xl text-gold-400">
                            {tier.range}
                          </span>
                          {selected && <CheckCircle2 className="w-5 h-5 text-gold-500" />}
                        </div>
                        <h3 className="font-bold text-base text-ivory-100">
                          {tier.title}
                        </h3>
                        <p className="text-xs text-ivory-300/80 leading-relaxed">
                          {tier.description}
                        </p>
                        <div className="pt-2 border-t border-forest-800/60 text-[11px] text-ivory-400/60">
                          Recommended for: {tier.recommendedFor}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* =========================================================================
                STEP 07: CONSULTATION REVIEW
                ========================================================================= */}
            {currentStep === 7 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-forest-800/60 pb-4">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    07 Consultation Summary Review
                  </h2>
                  <p className="text-xs text-ivory-300/80 mt-1">
                    Please verify your consultation details before proceeding to payment.
                  </p>
                </div>

                <div className="bg-forest-950 rounded-2xl p-6 border border-forest-800 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                    <div>
                      <span className="text-ivory-400/60 uppercase tracking-widest text-[10px]">Client</span>
                      <p className="font-bold text-ivory-100 text-sm mt-0.5">{formData.fullName}</p>
                      <p className="text-ivory-300/80">{formData.email} | {formData.phone}</p>
                    </div>

                    <div>
                      <span className="text-ivory-400/60 uppercase tracking-widest text-[10px]">Location</span>
                      <p className="font-bold text-ivory-100 text-sm mt-0.5">{formData.city}</p>
                      <p className="text-ivory-300/80">{formData.address || 'Address provided'}</p>
                    </div>

                    <div>
                      <span className="text-ivory-400/60 uppercase tracking-widest text-[10px]">Property & Spaces</span>
                      <p className="font-bold text-gold-400 text-sm mt-0.5">{formData.homeType}</p>
                      <p className="text-ivory-300/80">{formData.selectedRooms.join(', ')}</p>
                    </div>

                    <div>
                      <span className="text-ivory-400/60 uppercase tracking-widest text-[10px]">Style & Budget</span>
                      <p className="font-bold text-gold-400 text-sm mt-0.5">
                        {STYLE_PREFERENCES.find((s) => s.id === formData.selectedStyle)?.name}
                      </p>
                      <p className="text-ivory-300/80">
                        Target: {BUDGET_TIERS.find((b) => b.id === formData.selectedBudget)?.range}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-forest-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-ivory-400">Uploaded Photos</span>
                      <p className="text-sm font-bold text-ivory-100">{formData.uploadedPhotos.length} images uploaded</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs uppercase tracking-widest text-gold-400">Consultation Fee</span>
                      <p className="text-2xl font-editorial font-bold text-ivory-100">{BRAND.pricing.displayPrice}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================================
                STEP 08: PAYMENT INTEGRATION (RAZORPAY)
                ========================================================================= */}
            {currentStep === 8 && (
              <div className="space-y-6 text-center py-6 animate-fadeIn">
                <div className="w-16 h-16 bg-forest-800 text-gold-500 rounded-full flex items-center justify-center mx-auto border border-gold-500/30">
                  <CreditCard className="w-8 h-8" />
                </div>

                <div className="max-w-md mx-auto space-y-2">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    Secure Razorpay Checkout
                  </h2>
                  <p className="text-xs text-ivory-300/80">
                    Amount Payable: <span className="font-bold text-gold-400 text-sm">{BRAND.pricing.displayPrice}</span> (INR)
                  </p>
                </div>

                <div className="bg-forest-950 p-6 rounded-2xl border border-forest-800 max-w-md mx-auto space-y-4 text-xs text-ivory-300/80">
                  <div className="flex items-center justify-between">
                    <span>Consultation Booking ID</span>
                    <span className="font-mono text-gold-400">{consultationId || 'CONS_PENDING'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Payment Gateway</span>
                    <span className="font-semibold text-ivory-100">Razorpay Secure Standard</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Verification Mode</span>
                    <span className="font-semibold text-green-400">Server-Side Signature Audit</span>
                  </div>
                </div>

                <button
                  onClick={handleInitiatePayment}
                  disabled={loading}
                  className="bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold px-10 py-4 rounded-full text-xs uppercase tracking-widest transition-all shadow-glow hover:scale-105 disabled:opacity-50 inline-flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying Payment...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Pay {BRAND.pricing.displayPrice} & Continue</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* =========================================================================
                STEP 09: GOOGLE CALENDAR SLOT BOOKING
                ========================================================================= */}
            {currentStep === 9 && (
              <div className="space-y-8 animate-fadeIn">
                <div className="border-b border-forest-800/60 pb-4">
                  <h2 className="text-2xl font-editorial font-bold text-ivory-100">
                    09 Select Your Consultation Slot
                  </h2>
                  <p className="text-xs text-ivory-300/80 mt-1">
                    Choose an available date and time slot for your 60-minute video session.
                  </p>
                </div>

                {/* Day Selection Pills */}
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                    1. Select Date
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {calendarDays.map((day) => {
                      const selected = selectedDate === day.date;
                      return (
                        <button
                          key={day.date}
                          onClick={() => {
                            setSelectedDate(day.date);
                            setSelectedSlot('');
                          }}
                          className={`px-5 py-3 rounded-2xl text-center border transition-all ${
                            selected
                              ? 'bg-gold-500 text-forest-950 border-gold-400 font-bold shadow-glow scale-105'
                              : 'bg-forest-950 border-forest-800 text-ivory-300 hover:border-gold-500/40'
                          }`}
                        >
                          <span className="block text-[10px] uppercase font-semibold">{day.dayName}</span>
                          <span className="block text-sm font-editorial">{day.displayDate}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                {selectedDate && (
                  <div className="space-y-3 pt-4 border-t border-forest-800/60">
                    <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                      2. Select Time Slot
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {calendarDays
                        .find((d) => d.date === selectedDate)
                        ?.slots.map((slot) => {
                          const isSelected = selectedSlot === slot.time;
                          return (
                            <button
                              key={slot.time}
                              disabled={!slot.available}
                              onClick={() => setSelectedSlot(slot.time)}
                              className={`p-4 rounded-xl border text-center transition-all ${
                                !slot.available
                                  ? 'bg-forest-950/40 border-forest-900 text-ivory-400/30 cursor-not-allowed line-through'
                                  : isSelected
                                  ? 'bg-gold-500 text-forest-950 font-bold border-gold-400 shadow-glow'
                                  : 'bg-forest-950 border-forest-800 text-ivory-200 hover:border-gold-500/40'
                              }`}
                            >
                              <div className="flex items-center justify-center gap-2">
                                <Clock className="w-3.5 h-3.5" />
                                <span className="text-xs font-semibold">{slot.time}</span>
                              </div>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}

                <div className="pt-6 text-center">
                  <button
                    onClick={handleConfirmBookingSlot}
                    disabled={loading || !selectedSlot}
                    className="bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold px-10 py-4 rounded-full text-xs uppercase tracking-widest transition-all shadow-glow hover:scale-105 disabled:opacity-40 inline-flex items-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Locking Calendar Event...</span>
                      </>
                    ) : (
                      <>
                        <CalendarIcon className="w-4 h-4" />
                        <span>Confirm Consultation Appointment</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Controls Bar */}
            <div className="mt-10 pt-6 border-t border-forest-800/60 flex items-center justify-between">
              {currentStep > 1 && currentStep <= 7 ? (
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-ivory-300 hover:text-ivory-100 py-2.5 px-4 rounded-xl border border-forest-700/60 hover:bg-forest-850"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {currentStep <= 7 && (
                <button
                  onClick={validateAndProceed}
                  disabled={loading}
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold transition-all shadow-glow hover:scale-105 disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <span>{currentStep === 7 ? 'Proceed to Payment' : 'Continue'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
