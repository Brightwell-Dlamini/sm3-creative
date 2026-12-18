import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Share2, Zap, Layout, Code, Wand2, LucideIcon } from 'lucide-react';
import { getServices } from '../lib/content';
import type { Service } from '../types/database';

const ICON_MAP: Record<string, LucideIcon> = {
  Share2,
  Code,
  Layout,
  Zap,
  Wand2,
};

function ServiceIcon({ name }: { name: string }) {
  const Icon = ICON_MAP[name] || Share2;
  return <Icon className="w-6 h-6" />;
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getServices()
      .then(setServices)
      .finally(() => setLoaded(true));
  }, []);

  return (
    <section id="services" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-16">
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-px w-12 bg-brand-blue" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-blue">What We Do</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-black dark:text-white tracking-tighter uppercase">
            Our Services
          </h2>
        </div>

        {!loaded && (
          <p className="text-sm text-zinc-500">Loading services…</p>
        )}

        {loaded && services.length === 0 && (
          <p className="text-sm text-zinc-500">No services published yet.</p>
        )}

        <div className="space-y-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-3xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-8 md:p-10 hover:border-brand-blue/40 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className={`w-14 h-14 rounded-2xl ${service.color || 'bg-brand-blue'} text-white flex items-center justify-center shrink-0`}>
                  <ServiceIcon name={service.icon_name || 'Share2'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">{service.subtitle}</p>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-black dark:text-white mb-4 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                    {service.description}
                  </p>
                  {service.cta && (
                    <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                      {service.cta}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
