import { BRAND } from '@/lib/sample-data';

export default function TrustStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-y border-forest-800/40">
      {BRAND.trustStats.map((stat, idx) => (
        <div key={idx} className="text-center md:text-left space-y-2 group">
          <div className="text-4xl md:text-5xl font-editorial font-bold text-gold-500 group-hover:scale-105 transition-transform duration-300">
            {stat.value}
          </div>
          <p className="text-xs uppercase tracking-widest text-ivory-300/90 font-medium">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
