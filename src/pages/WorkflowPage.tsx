import Workflow from '../components/Workflow';
import { motion } from 'motion/react';

export default function WorkflowPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-20"
    >
      <Workflow />
    </motion.div>
  );
}
