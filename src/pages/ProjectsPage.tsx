import CaseStudies from '../components/CaseStudies';
import { motion } from 'motion/react';

export default function ProjectsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <div className="bg-white dark:bg-zinc-950 py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display text-6xl md:text-8xl font-bold dark:text-white mb-8 tracking-tighter"
          >
            CATALOGUE OF <br />
            <span className="text-gray-300 dark:text-zinc-700">CREATIVE IMPACT.</span>
          </motion.h1>
          <div className="h-px w-full bg-gray-100 dark:bg-zinc-800 mb-12" />
        </div>
      </div>
      <CaseStudies />
    </motion.div>
  );
}
