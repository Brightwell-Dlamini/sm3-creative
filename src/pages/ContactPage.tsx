import Contact from '../components/Contact';
import QuoteForm from '../components/QuoteForm';
import { motion } from 'motion/react';

export default function ContactPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <div className="bg-white dark:bg-zinc-950 py-16 border-b border-gray-100 dark:border-zinc-800 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-5xl md:text-8xl font-bold mb-6 dark:text-white uppercase tracking-tighter transition-colors">Start a <br /><span className="text-brand-blue italic underline decoration-1">Conversation.</span></h1>
          <p className="text-xl text-gray-500 dark:text-zinc-400 max-w-2xl mx-auto font-light transition-colors">
            Our team is poised to transform your digital presence. Whether you have a quick question or a complex vision, we're ready to listen.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-zinc-900/50 py-24 transition-colors duration-500 border-b border-gray-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
           <h2 className="font-display text-4xl font-bold mb-4 dark:text-white transition-colors uppercase tracking-tight">Request a Quote</h2>
           <p className="text-gray-500 dark:text-zinc-400 max-w-xl mx-auto">Tell us more about your project goals and requirements.</p>
        </div>
        <QuoteForm />
      </div>
      
      <Contact />
    </motion.div>
  );
}
