import { motion } from 'motion/react';

import { Link } from 'react-router-dom';
import { ASSETS } from '../constants/assets';

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white py-20 overflow-hidden relative border-t border-gray-100 dark:border-white/5 transition-colors duration-500">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
             <Link to="/" className="flex items-center mb-8 group">
              <img src={ASSETS.LOGO_MAIN} alt="SM3 Logo" className="h-10 w-auto transition-colors dark:invert" />
            </Link>
            <p className="text-gray-500 dark:text-zinc-500 max-w-sm text-lg leading-relaxed transition-colors duration-300">
              Talent Harnessed Brings Forth Catastrophic Excellence. 
              The leading creative entity in advertising and digital strategy.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-brand-blue">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 dark:text-zinc-500">
              <li><Link to="/about" className="hover:text-black dark:hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-black dark:hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/projects" className="hover:text-black dark:hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/contact" className="hover:text-black dark:hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-brand-yellow">Connect</h4>
            <ul className="space-y-4 text-gray-400 dark:text-zinc-500">
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-gray-200 dark:border-zinc-800 gap-6">
          <p className="text-gray-400 dark:text-zinc-600 text-xs tracking-wide uppercase">
            © 2026 SM3 - THE CREATIVE ENTITY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-8 text-xs text-gray-400 dark:text-zinc-600 font-bold uppercase tracking-widest">
            <Link to="/privacy" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</Link>
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-blue/5 rounded-full blur-[120px]" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-purple/5 rounded-full blur-[120px]" />
    </footer>
  );
}
