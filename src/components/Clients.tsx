import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { getClients } from '../lib/content';
import type { Client } from '../types/database';

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getClients()
      .then(setClients)
      .finally(() => setLoaded(true));
  }, []);

  return (
    <section className="py-24 bg-gray-50 dark:bg-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px w-12 bg-brand-blue" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-blue">Trusted By</span>
            <div className="h-px w-12 bg-brand-blue" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-black dark:text-white tracking-tighter uppercase">
            Our Clients
          </h2>
        </div>

        {!loaded && (
          <p className="text-center text-sm text-zinc-500">Loading clients…</p>
        )}

        {loaded && clients.length === 0 && (
          <p className="text-center text-sm text-zinc-500">No clients published yet.</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {clients.map((client, i) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
              className="aspect-[3/2] rounded-2xl bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 flex items-center justify-center p-4 text-center"
            >
              {client.logo_url ? (
                <img
                  src={client.logo_url}
                  alt={client.name}
                  className="max-h-12 max-w-full object-contain opacity-80"
                />
              ) : (
                <span className="font-display font-bold text-sm md:text-base text-zinc-700 dark:text-zinc-300 tracking-tight">
                  {client.name}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
