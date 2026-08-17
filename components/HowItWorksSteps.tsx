'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Camera, Calendar, Sparkles } from 'lucide-react';

export default function HowItWorksSteps() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      stepNumber: '01',
      title: 'Tell Us About Your Home',
      shortDesc: 'Share your home type, selected rooms, style preferences and target budget.',
      fullDesc: 'Begin by answering our curated consultation form. Select your home layout (1 BHK to 4 BHK+ or single room), identify which spaces require styling, choose your preferred aesthetic (Indian Minimalist, Japandi, etc.), and set your realistic budget tier.',
      imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
      icon: Sparkles
    },
    {
      stepNumber: '02',
      title: 'Share Your Space',
      shortDesc: 'Upload photographs of your room using our camera-angle guidelines.',
      fullDesc: 'Follow our simple visual photography guide to capture your room from 4 key angles: entrance view, opposite wall view, natural light source, and existing furniture you wish to keep.',
      imageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80',
      icon: Camera
    },
    {
      stepNumber: '03',
      title: 'Book Your Consultation',
      shortDesc: 'Select your preferred date & time slot directly on our Google Calendar.',
      fullDesc: 'Upon completing your consultation summary review and payment, choose your convenient 60-minute consultation slot. An automated Google Calendar invite with video call link is sent instantly.',
      imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
      icon: Calendar
    },
    {
      stepNumber: '04',
      title: 'Meet & Style',
      shortDesc: 'Receive custom styling guidance, layout plans, and direct shopping links.',
      fullDesc: 'Meet 1:1 with our expert interior stylist. We analyze your room photos, present custom spatial layouts, color palettes, lighting placements, and provide a clickable shopping list tailored to your exact budget.',
      imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
      icon: CheckCircle
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      {/* Left side: Interactive Step List */}
      <div className="lg:col-span-6 space-y-6">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = activeStep === idx;
          return (
            <div
              key={step.stepNumber}
              onClick={() => setActiveStep(idx)}
              className={`cursor-pointer p-6 rounded-3xl transition-all duration-300 border ${
                isActive
                  ? 'bg-forest-900 border-gold-500/40 shadow-glow scale-[1.02]'
                  : 'bg-forest-950/60 border-forest-800/40 hover:bg-forest-900/60 text-ivory-300/80'
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`text-2xl font-editorial font-bold transition-colors ${
                    isActive ? 'text-gold-500' : 'text-ivory-400/40'
                  }`}
                >
                  {step.stepNumber}
                </span>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-lg font-editorial font-bold transition-colors ${
                        isActive ? 'text-ivory-100' : 'text-ivory-300'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-gold-500' : 'text-ivory-400/30'
                      }`}
                    />
                  </div>
                  <p className="text-xs text-ivory-300/80 leading-relaxed">
                    {step.shortDesc}
                  </p>

                  {isActive && (
                    <div className="pt-3 border-t border-forest-800/60 mt-3 animate-fadeIn text-xs text-ivory-200/90 leading-relaxed">
                      {step.fullDesc}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div className="pt-4">
          <Link
            href="/consultation"
            className="inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-600 text-forest-950 px-8 py-4 rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-glow hover:scale-105"
          >
            <span>Start Your 1:1 Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Right side: Dynamic Visual Card */}
      <div className="lg:col-span-6">
        <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-gold-500/30 shadow-card">
          <Image
            src={steps[activeStep].imageUrl}
            alt={steps[activeStep].title}
            fill
            className="object-cover transition-all duration-700 brightness-95"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 p-6 bg-forest-950/80 backdrop-blur-md rounded-2xl border border-forest-800/60">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">
              Step {steps[activeStep].stepNumber} Phase
            </span>
            <h4 className="text-xl font-editorial font-bold text-ivory-100 mt-1">
              {steps[activeStep].title}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}
