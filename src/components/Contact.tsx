import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { getSiteSettings } from '../lib/content';
import type { SiteSettings } from '../types/database';
import { FALLBACK_SETTINGS } from '../types/database';

export default function Contact() {
  const [settings, setSettings] = useState<SiteSettings>(FALLBACK_SETTINGS);

  useEffect(() => {
    getSiteSettings().then(setSettings);
  }, []);

  const enquiryTypes = [
    'Brand Management',
    'Advertising',
    'Experience Design',
    'Digital Strategy',
    'Content Production',
    'IT Solutions'
  ];

  const phoneDisplay = [settings.phone_primary, settings.phone_secondary].filter(Boolean).join(' / ') || FALLBACK_SETTINGS.phone_primary;

  return (
    <section id="contact" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 dark:bg-zinc-900 p-10 rounded-[3rem] border border-gray-100 dark:border-zinc-800 transition-colors order-2 lg:order-1"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-white dark:bg-zinc-800 border-transparent focus:border-black dark:focus:border-white rounded-2xl p-4 transition-all outline-none dark:text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1">Work Email</label>
                  <input type="email" placeholder="john@company.com" className="w-full bg-white dark:bg-zinc-800 border-transparent focus:border-black dark:focus:border-white rounded-2xl p-4 transition-all outline-none dark:text-white" />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1">What are you looking for?</label>
                <div className="grid grid-cols-2 gap-4">
                  {enquiryTypes.map((type) => (
                    <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-gray-200 dark:border-zinc-700 rounded focus:ring-0 checked:bg-black checked:border-black dark:checked:bg-white dark:checked:border-white transition-all" />
                        <svg className="absolute w-3 h-3 text-white dark:text-black ml-1 opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-600 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1">Message</label>
                <textarea rows={4} placeholder="Let's build something extraordinary..." className="w-full bg-white dark:bg-zinc-800 border-transparent focus:border-black dark:focus:border-white rounded-2xl p-4 transition-all outline-none resize-none dark:text-white"></textarea>
              </div>

              <button className="w-full bg-black dark:bg-white text-white dark:text-zinc-950 py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all group">
                <span>Send Enquiry</span>
                <Send className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight dark:text-white">
              Where dreams <br />
              <span className="text-gray-400 dark:text-zinc-500">don't just stay dreams,</span> <br />
              they become your <br />
              <span className="text-brand-blue">way of life.</span>
            </h2>
            <p className="text-xl text-gray-500 dark:text-zinc-400 mb-12 max-w-md">
              Contact us now and book your free consultation. Our team is ready to harness your brand's true talent.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-50 dark:bg-zinc-900 rounded-full flex items-center justify-center text-black dark:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Phone</p>
                  <p className="font-medium hover:text-brand-blue dark:text-zinc-300 transition-colors cursor-pointer">{phoneDisplay}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-50 dark:bg-zinc-900 rounded-full flex items-center justify-center text-black dark:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Email</p>
                  <p className="font-medium hover:text-brand-blue dark:text-zinc-300 transition-colors cursor-pointer">{settings.email || FALLBACK_SETTINGS.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-50 dark:bg-zinc-900 rounded-full flex items-center justify-center text-black dark:text-white transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Location</p>
                  <p className="font-medium text-gray-600 dark:text-zinc-400">{settings.location || FALLBACK_SETTINGS.location}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
