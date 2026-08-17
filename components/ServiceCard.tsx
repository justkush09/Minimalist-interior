import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  imageUrl: string;
  linkHref: string;
  badge?: string;
}

export default function ServiceCard({
  title,
  description,
  imageUrl,
  linkHref,
  badge,
}: ServiceCardProps) {
  return (
    <div className="group relative bg-forest-900 border border-forest-800/60 rounded-3xl overflow-hidden hover:border-gold-500/40 transition-all duration-500 flex flex-col justify-between h-full shadow-card hover:shadow-glow">
      {/* Background Image Container */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />
        
        {badge && (
          <span className="absolute top-4 left-4 bg-gold-500 text-forest-950 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-md">
            {badge}
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="p-8 flex-1 flex flex-col justify-between space-y-4 relative z-10 -mt-8">
        <div>
          <h3 className="text-xl font-editorial font-bold text-ivory-100 group-hover:text-gold-400 transition-colors">
            {title}
          </h3>
          <p className="text-xs text-ivory-300/80 leading-relaxed mt-2">
            {description}
          </p>
        </div>

        <Link
          href={linkHref}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-gold-500 hover:text-gold-400 pt-2 transition-colors group/link"
        >
          <span>Explore Service</span>
          <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
