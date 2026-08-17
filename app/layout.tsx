import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'INDIAN MINIMALIST — Home Interior Styling & 1:1 Consultation',
  description: 'Thoughtfully styled homes, tailored to your space, lifestyle and budget. Personalized 1:1 interior consultation for homes that feel intentionally yours.',
  keywords: [
    'Home interior styling',
    'Interior styling consultation',
    'Home styling consultation India',
    'Indian minimalist interiors',
    'Room styling online',
    'Renter friendly interior decor'
  ],
  openGraph: {
    title: 'INDIAN MINIMALIST — Home Interior Styling',
    description: 'Thoughtfully styled homes, tailored to your space, lifestyle and budget.',
    url: 'https://indianminimalist.com',
    siteName: 'INDIAN MINIMALIST',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Indian Minimalist Interior Styling',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-forest-950 text-ivory-100 min-h-screen flex flex-col font-sans antialiased selection:bg-forest-800 selection:text-gold-500">
        {children}
      </body>
    </html>
  );
}
