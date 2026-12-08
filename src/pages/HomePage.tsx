import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import Clients from '../components/Clients';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSiteSettings, getMediaAssets } from '../lib/content';
import type { SiteSettings } from '../types/database';
import { FALLBACK_SETTINGS, FALLBACK_ASSETS } from '../types/database';

export default function HomePage() {
  const [settings, setSettings] = useState<SiteSettings>(FALLBACK_SETTINGS);
  const [assets, setAssets] = useState<Record<string, string>>(FALLBACK_ASSETS);

  useEffect(() => {
    getSiteSettings().then(setSettings);
    getMediaAssets().then(setAssets);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />

      {/* Editorial Intro Section */}
      <section className="py-32 bg-white dark:bg-zinc-950 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[3/4] overflow-hidden rounded-3xl"
            >
              <img
                src={assets.editorial || FALLBACK_ASSETS.editorial}
                alt="Minimalist workspace"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-white dark:border-zinc-950" />
            </motion.div>

            <div className="space-y-12">
              <div className="space-y-6">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-zinc-600">— OUR PHILOSOPHY</span>
                <h2 className="font-display text-5xl md:text-7xl font-bold dark:text-white leading-[1.1] tracking-tighter">
                  WE DESIGN THE <br />
                  <span className="text-brand-blue italic underline decoration-1 underline-offset-8">FUTURE</span> OF <br />
                  YOUR BRAND.
                </h2>
              </div>

              <div className="prose prose-xl prose-zinc dark:prose-invert font-light leading-relaxed">
                <p>
                  {settings.philosophy_body || FALLBACK_SETTINGS.philosophy_body}
                </p>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center space-x-4 group text-xl font-bold dark:text-white"
              >
                <span className="border-b-2 border-black dark:border-white group-hover:px-4 transition-all pb-1">Discover our ethos</span>
                <div className="w-12 h-12 rounded-full border border-gray-200 dark:border-zinc-800 flex items-center justify-center group-hover:bg-black dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-all">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Data Section */}
      <section className="py-24 bg-gray-50 dark:bg-zinc-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'PROJECTS COMPLETED', value: '450+' },
              { label: 'GLOBAL CLIENTS', value: '120+' },
              { label: 'YEARS IN STUDIO', value: '10' },
              { label: 'COFFEE CONSUMED', value: '∞' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="font-display text-4xl md:text-6xl font-bold dark:text-white mb-2">{stat.value}</div>
                <div className="text-[10px] font-bold text-gray-400 dark:text-zinc-600 uppercase tracking-[0.2em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Clients />
    </motion.div>
  );
}
