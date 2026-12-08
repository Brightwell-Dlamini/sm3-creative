import Services from '../components/Services';
import { motion } from 'motion/react';

export default function ServicesPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-20"
    >
      <Services />
    </motion.div>
  );
}
