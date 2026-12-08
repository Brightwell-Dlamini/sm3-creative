import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ASSETS } from '../constants/assets';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const leftNavItems = [
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
  ];
  
  const rightNavItems = [
    { name: 'Workflow', href: '/workflow' },
    { name: 'Contact', href: '/contact' },
  ];

  const allNavItems = [...leftNavItems, ...rightNavItems];

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div className="fixed top-4 md:top-8 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-full shadow-2xl px-4 md:px-8 h-14 flex items-center justify-between md:justify-center pointer-events-auto min-w-[280px] md:min-w-0"
        >
          {/* Mobile Menu Trigger */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="hidden md:flex items-center space-x-8">
            {leftNavItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.href}
                className={`text-[13px] font-bold uppercase tracking-widest transition-colors ${
                  isActive(item.href) 
                    ? 'text-brand-blue' 
                    : 'text-gray-400 dark:text-zinc-500 hover:text-black dark:hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            <Link to="/" className="flex items-center px-6 hover:scale-105 transition-transform group">
              <img src={ASSETS.LOGO_MAIN} alt="SM3 Logo" className="h-10 w-auto transition-colors dark:invert" />
            </Link>

            {rightNavItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.href}
                className={`text-[13px] font-bold uppercase tracking-widest transition-colors ${
                  isActive(item.href) 
                    ? 'text-brand-blue' 
                    : 'text-gray-400 dark:text-zinc-500 hover:text-black dark:hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Logo for mobile - centered in the pill */}
          <Link to="/" className="md:hidden flex items-center">
            <img src={ASSETS.LOGO_MAIN} alt="SM3 Logo" className="h-8 w-auto dark:invert" />
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 ml-2 md:ml-4 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors rounded-full"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 dark:text-gray-400" />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-zinc-950 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6">
              {allNavItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-4xl font-display font-bold transition-colors ${
                      isActive(item.href) ? 'text-brand-blue' : 'text-zinc-900 dark:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <div className="absolute bottom-12 left-6 right-6">
              <div className="h-px bg-gray-100 dark:bg-zinc-800 mb-8" />
              <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-4">Quick links</p>
              <p className="text-xl font-display dark:text-white">marketing@sm3-creative.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
