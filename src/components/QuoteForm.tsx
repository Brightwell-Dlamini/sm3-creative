import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Briefcase, ChevronRight, X, MessageCircle } from 'lucide-react';

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const services = [
    'Web Design', 'Branding', 'Digital Marketing',
    'Social Media', 'Content Creation', 'Consulting'
  ];

  const handleToggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  return (
    <section className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-500 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto px-4 w-full">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold mb-4 dark:text-white"
          >
            Get a Quote
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-zinc-400 text-lg"
          >
            Let's build something amazing together. Tell us about your project.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-50 dark:bg-zinc-900 rounded-[2rem] border border-gray-100 dark:border-zinc-800 p-8 md:p-12 shadow-2xl relative overflow-hidden"
        >
          {/* Progress bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gray-200 dark:bg-zinc-800">
            <motion.div 
              className="h-full bg-cyan-400"
              initial={{ width: "33%" }}
              animate={{ width: step === 1 ? "33%" : step === 2 ? "66%" : "100%" }}
            />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center space-x-3 mb-8">
                  <div className="w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center text-white dark:text-black">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold dark:text-white">What service are you interested in?</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map((service) => (
                    <button
                      key={service}
                      onClick={() => handleToggleService(service)}
                      className={`p-6 rounded-2xl border-2 transition-all text-sm font-bold uppercase tracking-wider ${
                        selectedServices.includes(service)
                          ? 'border-cyan-400 bg-cyan-400/5 text-cyan-400'
                          : 'border-transparent bg-white dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 hover:border-gray-200 dark:hover:border-zinc-700'
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>

                <div className="flex justify-end pt-8">
                  <button
                    onClick={() => setStep(2)}
                    disabled={selectedServices.length === 0}
                    className="group bg-cyan-400 hover:bg-cyan-500 disabled:opacity-50 disabled:hover:bg-cyan-400 text-black px-8 py-4 rounded-2xl font-bold flex items-center transition-all"
                  >
                    Next
                    <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h3 className="text-xl font-bold dark:text-white">Tell us more about your project</h3>
                <textarea 
                  className="w-full bg-white dark:bg-zinc-800 rounded-2xl p-6 border-transparent focus:border-cyan-400 outline-none transition-all dark:text-white min-h-[200px]"
                  placeholder="Goals, timeline, budget..."
                />
                <div className="flex justify-between pt-8">
                  <button onClick={() => setStep(1)} className="text-gray-500 font-bold hover:text-black dark:hover:text-white transition-colors">Back</button>
                  <button
                    onClick={() => setStep(3)}
                    className="group bg-cyan-400 hover:bg-cyan-500 text-black px-8 py-4 rounded-2xl font-bold flex items-center transition-all"
                  >
                    Final Step
                    <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h3 className="text-xl font-bold dark:text-white">Your Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Name" className="bg-white dark:bg-zinc-800 p-6 rounded-2xl outline-none border-transparent focus:border-cyan-400 transition-all dark:text-white" />
                  <input type="email" placeholder="Email" className="bg-white dark:bg-zinc-800 p-6 rounded-2xl outline-none border-transparent focus:border-cyan-400 transition-all dark:text-white" />
                </div>
                <div className="flex justify-between pt-8">
                  <button onClick={() => setStep(2)} className="text-gray-500 font-bold hover:text-black dark:hover:text-white transition-colors">Back</button>
                  <button
                    className="bg-black dark:bg-white text-white dark:text-black px-12 py-4 rounded-2xl font-bold hover:scale-105 transition-transform"
                    onClick={() => {
                      const details = (document.querySelector('textarea') as HTMLTextAreaElement)?.value || "";
                      const inputs = document.querySelectorAll('input');
                      const name = (inputs[0] as HTMLInputElement)?.value || "";
                      const email = (inputs[1] as HTMLInputElement)?.value || "";
                      
                      const subject = encodeURIComponent("Quote Request from SM3 Creative");
                      const body = encodeURIComponent(`Services: ${selectedServices.join(", ")}\nDetails: ${details}\n---\nContact Info:\nName: ${name}\nEmail: ${email}`);
                      
                      // Try to open mail client in a new tab to avoid iframe restrictions
                      const mailtoLink = `mailto:marketing@sm3-creative.com?subject=${subject}&body=${body}`;
                      window.open(mailtoLink, '_blank');
                      
                      setStep(4);
                    }}
                  >
                    Submit Quote Request
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8 text-center py-12"
              >
                <div className="w-20 h-20 bg-brand-blue/10 text-brand-blue mx-auto rounded-full flex items-center justify-center mb-6">
                  <MessageCircle className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold dark:text-white font-display">Let's Connect!</h3>
                <p className="text-gray-500 dark:text-zinc-400 pb-4 max-w-lg mx-auto leading-relaxed text-lg">
                  If your email client didn't open automatically, please reach out to us using one of the methods below:
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-8">
                  <a 
                    href="mailto:marketing@sm3-creative.com"
                    className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform uppercase tracking-widest text-sm"
                  >
                    Email Us
                  </a>
                  <a 
                    href="https://wa.me/26876123456" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform uppercase tracking-widest text-sm"
                  >
                    WhatsApp
                  </a>
                </div>
                <div className="pt-12">
                   <button onClick={() => setStep(1)} className="text-gray-400 text-sm font-bold hover:text-black dark:hover:text-white transition-colors uppercase tracking-widest">Start Over</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
