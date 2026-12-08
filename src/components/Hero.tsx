import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMediaAssets } from '../lib/content';
import { FALLBACK_ASSETS } from '../types/database';

export default function Hero() {
  const ref = useRef(null);
  const [heroImage, setHeroImage] = useState(FALLBACK_ASSETS.hero);

  useEffect(() => {
    getMediaAssets().then((assets) => {
      if (assets.hero) setHeroImage(assets.hero);
    });
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-zinc-950 transition-colors duration-500">
      <motion.div
        style={{ y, scale, opacity }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroImage}
          alt="Futuristic head silhouette with digital brain circuitry"
          className="w-full h-full object-cover opacity-60 dark:opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-zinc-950" />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-brand-blue uppercase bg-brand-blue/10 rounded-full border border-brand-blue/20">
            2026 EDITION
          </span>
          <h1 className="font-display text-5xl md:text-9xl font-bold text-gray-900 dark:text-white mb-6 leading-[0.85] tracking-tighter transition-all">
            TALENT <br />
            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-purple to-brand-green bg-[length:200%_auto]"
            >
              HARNESSED
            </motion.span> <br />
            EXCELLENCE.
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 dark:text-zinc-500 max-w-xl mx-auto mb-12 font-medium tracking-tight">
            The creative entity transforming ideas into digital supremacy.
          </p>
          <Link
            to="/projects"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white dark:text-zinc-900 transition-all duration-200 bg-black dark:bg-white rounded-full hover:bg-zinc-800 dark:hover:bg-gray-100 focus:outline-none"
          >
            Step Into Our World
            <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-gray-300 dark:border-white/20 rounded-full flex justify-center p-2">
          <div className="w-1.5 h-1.5 bg-black dark:bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
