import { motion } from 'motion/react';
import { ASSETS } from '../constants/assets';

export default function Clients() {
  const brands = [
    ASSETS.LOGO_ESWATINI, ASSETS.LOGO_SPAR, ASSETS.LOGO_MTN, 
    ASSETS.LOGO_TOTAL, ASSETS.LOGO_MUGG_BEAN, ASSETS.LOGO_GALP, 
    ASSETS.LOGO_WATERMAN, ASSETS.LOGO_ORYX, ASSETS.LOGO_GABLES, 
    ASSETS.LOGO_MOVIE_ZONE, ASSETS.LOGO_FOUNTAIN, ASSETS.LOGO_ATLANTA
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-zinc-900 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold mb-4 dark:text-white">Thank you from our hearts</h2>
          <p className="text-gray-500 dark:text-zinc-400 text-lg">For those who trusted us. We work with fearless brands that believe creativity sets you apart.</p>
        </div>
      </div>

      <div className="relative">
        <div className="flex space-x-12 animate-scroll whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) => (
            <div 
              key={i}
              className="flex-shrink-0 bg-white dark:bg-zinc-800 px-8 py-6 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-700 min-w-[200px] flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-default"
            >
              <span className="font-display font-bold text-gray-300 dark:text-zinc-600 text-xl tracking-tight uppercase">{brand}</span>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}} />
      
      <div className="max-w-7xl mx-auto px-4 mt-24 text-center">
        <div className="p-1.5 inline-block bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 rounded-full shadow-sm mb-4">
          <div className="px-6 py-2 bg-black dark:bg-zinc-700 rounded-full text-white text-xs font-bold uppercase tracking-widest">
            More Rebranding
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 opacity-50 transition-opacity">
           {['Bika', 'Oryx', 'Atlanta', 'Skyfly', 'Galp', 'Fitness Zone'].map(name => (
             <div key={name} className="py-4 font-mono text-[10px] font-bold text-gray-400 dark:text-zinc-500 border border-dashed border-gray-200 dark:border-zinc-700 rounded-lg">{name}</div>
           ))}
        </div>
      </div>
    </section>
  );
}
