import { motion } from 'motion/react';

export default function Workflow() {
  const steps = [
    { title: 'Client briefing session', color: 'bg-red-400' },
    { title: 'Client servicing creative brief', color: 'bg-orange-400' },
    { title: 'Client creative brief approved', color: 'bg-green-400' },
    { title: 'Studio manager accept brief/deadline', color: 'bg-blue-400' },
    { title: 'Job allocated in the studio', color: 'bg-indigo-400' },
    { title: 'Studio brainstorming sessions', color: 'bg-purple-400' },
    { title: 'Idea shared with CSM for approval', color: 'bg-pink-400' },
    { title: 'Job in studio for execution', color: 'bg-brand-blue' },
  ];

  return (
    <section id="workflow" className="py-24 bg-white dark:bg-zinc-950 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 dark:text-white">Our Creative Design Workflow.</h2>
            <p className="text-gray-500 dark:text-zinc-400 max-w-2xl text-lg">
              At Sm3 Creative, we take pride in our efficient creative design workflow, 
              honed through years of experience and continuous refinement.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-sm font-bold text-gray-400 dark:text-zinc-600">
            <span>START</span>
            <div className="w-16 h-px bg-gray-200 dark:bg-zinc-800" />
            <span>FINISH</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full ${step.color} text-white flex items-center justify-center font-bold text-xs shadow-lg`}>
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-medium text-sm text-gray-800 dark:text-zinc-300 leading-snug group-hover:text-black dark:group-hover:text-white transition-colors">{step.title}</h3>
                  {i < steps.length - 1 && (
                    <div className="mt-4 flex space-x-1">
                      <div className="w-2 h-2 rounded-full bg-gray-100 dark:bg-zinc-800" />
                      <div className="w-2 h-2 rounded-full bg-gray-100 dark:bg-zinc-800" />
                      <div className="w-2 h-2 rounded-full bg-gray-100 dark:bg-zinc-800" />
                    </div>
                  )}
                </div>
              </div>
              
              {/* Arrow connectors for desktop */}
              {i % 4 !== 3 && i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-4 left-[2.5rem] right-0 h-px bg-gray-100 dark:bg-zinc-800 -z-10" />
              )}
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="col-span-full mt-12 bg-black dark:bg-zinc-900 p-8 rounded-3xl text-center text-white"
          >
            <div className="inline-block p-4 border border-white/20 rounded-full mb-6">
               <svg className="w-12 h-12 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h4 className="font-display text-2xl font-bold mb-2">FINAL ARTWORK</h4>
            <p className="text-gray-400 text-sm">Delivering exceptional results for our clients.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
