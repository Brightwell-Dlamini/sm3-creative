import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getSiteSettings } from '../lib/content';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(true);
  const [whatsapp, setWhatsapp] = useState('26878121769');

  useEffect(() => {
    getSiteSettings().then((s) => {
      if (s.whatsapp_number) setWhatsapp(s.whatsapp_number.replace(/\D/g, ''));
    });
  }, []);

  const href = `https://wa.me/${whatsapp}`;

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="mb-4 max-w-[320px]"
          >
            <div className="bg-[#1C1C1E] text-white p-6 rounded-[2rem] shadow-2xl relative border border-white/5">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-[#25D366]/20 rounded-full flex items-center justify-center text-[#25D366]">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-sm">Hi there!</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Support Team</p>
                </div>
              </div>

              <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                Need help? Chat with us on WhatsApp for quick support with orders and quotes.
              </p>

              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-[#00E5FF] hover:bg-[#00D4EB] text-black py-4 px-6 rounded-2xl font-bold transition-all w-full group"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-colors duration-300 ${
          isOpen ? 'bg-zinc-800 text-white' : 'bg-[#25D366] text-white'
        }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
      </motion.button>
    </div>
  );
}
