import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Search, X, ArrowRight, Calendar, User, Tag } from 'lucide-react';
import { useState } from 'react';
import { ASSETS } from '../constants/assets';

interface Project {
  title: string;
  tag: string;
  image: string;
  description: string;
  detailedInfo: string;
  client: string;
  date: string;
  services: string[];
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);

  const projects: Project[] = [
    {
      title: 'Oryx Restaurant',
      tag: 'Brand Identity & Interior',
      image: ASSETS.CASE_STUDY_ORYX,
      description: 'A complete visual overhaul for Eswatini\'s premium dining destination.',
      detailedInfo: 'We transformed the Oryx brand by blending traditional Eswatini aesthetics with modern luxury. The project involved a complete redesign of all branded materials, including wall murals, window treatments, custom signage, and exclusive wallpaper designs for the Gables Shopping Center location. Our goal was to create an immersive dining experience that starts the moment a guest sees the entrance.',
      client: 'Oryx Dining Group',
      date: 'Oct 2025',
      services: ['Brand Strategy', 'Interior Design', 'Print Media'],
    },
    {
      title: 'Eswatini Biggest Braai',
      tag: 'Event Management',
      image: ASSETS.CASE_STUDY_BRAAI,
      description: 'Managing the digital footprint of the nation\'s most celebrated culinary event.',
      detailedInfo: 'For the 2026 edition of the Biggest Braai, SM3 took over full event coverage and digital strategy. We focused on high-impact photography and a social media campaign that generated record-breaking engagement. Our strategy turned the event into a trending topic across the region, successfully bridging the gap between physical attendance and digital community building.',
      client: 'National Braai Committee',
      date: 'Aug 2026',
      services: ['Social Media Strategy', 'Event Photography', 'PR Management'],
    },
    {
      title: 'The Gables',
      tag: 'Digital Footprint',
      image: ASSETS.CASE_STUDY_GABLES,
      description: 'Strategic social media management for a premier retail hub.',
      detailedInfo: 'The Gables Shopping Center required a digital presence as vibrant as its physical location. SM3 developed a multi-channel content strategy that highlighted tenants while building the mall\'s brand as a community center. Through consistent, high-quality content and targeted local advertising, we increased daily foot traffic attribution from digital channels by 35% in just six months.',
      client: 'Eswatini Retail Properties',
      date: 'Ongoing',
      services: ['Content Management', 'Paid Ads', 'Community Management'],
    },
    {
      title: 'Exhibition Stands',
      tag: 'Design & Build',
      image: ASSETS.CASE_STUDY_EXHIBITION,
      description: 'Architecting physical spaces that command attention and drive conversion.',
      detailedInfo: 'Our work at major regional trade fairs involved designing and constructing exhibition sections for Trade and Transport departments. These weren\'t just booths; they were strategic environments designed to facilitate professional networking. We combined modular construction with high-end digital displays to create stands that were both functional and visually arresting.',
      client: 'Dept. of Trade & Transport',
      date: 'June 2025',
      services: ['Space Architecture', '3D Design', 'On-site Execution'],
    },
    ...Array.from({ length: 16 }).map((_, i) => ({
      title: `Project Placeholder ${i + 5}`,
      tag: 'Creative Category',
      image: `https://picsum.photos/seed/project-${i+5}/800/600`,
      description: 'Your next big brand transformation starts here.',
      detailedInfo: 'This is a placeholder for your future project. Once you upload your assets, you can replace this text with a detailed description of the strategy, execution, and results of your work. SM3 Creative is dedicated to bringing forth catastrophic excellence through harnessed talent.',
      client: 'Future Client Name',
      date: '2026',
      services: ['Strategy', 'Creative', 'Design'],
    }))
  ];

  return (
    <section id="projects" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        {/* Editorial Header */}
        <div className="flex flex-col mb-20">
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-px w-12 bg-brand-blue" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-blue">Success Stories</span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold dark:text-white tracking-tighter leading-none mb-6">
            OUR RECENT <br />
            <span className="text-gray-300 dark:text-zinc-800">PROJECTS.</span>
          </h2>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <p className="text-gray-500 dark:text-zinc-400 text-xl max-w-xl font-light italic leading-relaxed">
              "We don't just build brands; we cultivate digital ecosystems that thrive on innovation and strategic vision."
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-x-12 md:gap-y-24">
          {projects.slice(0, visibleCount).map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative aspect-[16/10] overflow-hidden mb-8 group-hover:rounded-[1rem] transition-all duration-700">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute top-8 left-8">
                  <span className="px-5 py-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                    {project.tag}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="bg-white text-black px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest flex items-center space-x-2 shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                   </div>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <h3 className="font-display text-3xl font-bold dark:text-white group-hover:text-brand-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium uppercase tracking-widest">
                    {project.client} • {project.date}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {visibleCount < projects.length && (
          <div className="mt-20 flex justify-center">
            <button 
              onClick={() => setVisibleCount(projects.length)}
              className="px-8 py-4 bg-gray-100 dark:bg-zinc-900 hover:bg-gray-200 dark:hover:bg-zinc-800 text-black dark:text-white font-bold uppercase tracking-widest text-sm rounded-full transition-colors flex items-center space-x-2 cursor-pointer"
            >
              <span>View More Projects</span>
            </button>
          </div>
        )}
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-0 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-white dark:bg-zinc-950/98 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="relative w-full max-w-7xl md:my-12 bg-white dark:bg-zinc-950 shadow-2xl transition-colors duration-500 overflow-hidden"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-50 p-3 bg-gray-100 dark:bg-zinc-900 rounded-full text-black dark:text-white hover:scale-110 transition-all shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>

              {/* 1. Header Section with Mockup Mockup */}
              <div className="pt-20 pb-12 px-8 flex flex-col md:flex-row items-center justify-between gap-12 bg-white dark:bg-zinc-950 transition-colors">
                <div className="md:w-1/2 space-y-4">
                  <img src={ASSETS.LOGO_MAIN} alt="Logo" className="h-16 w-auto grayscale transition-all mb-8 dark:invert" />
                  <h2 className="font-display text-4xl md:text-5xl font-bold dark:text-white tracking-tighter uppercase leading-none">
                    {selectedProject.title}
                  </h2>
                  <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-sm italic">
                    Life beyond the standard results.
                  </p>
                </div>
                
                <div className="md:w-1/2 relative">
                  {/* Simulated Device Mockup Cluster */}
                  <div className="flex items-end justify-center perspective-1000">
                    <motion.div 
                      initial={{ rotateY: -10, x: 20 }}
                      className="relative z-10 w-64 h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-zinc-200 dark:border-zinc-800 hidden lg:block"
                    >
                      <img src={selectedProject.image} className="w-full h-full object-cover" />
                    </motion.div>
                    <motion.div 
                      initial={{ scale: 1.1, z: 50 }}
                      className="relative z-20 w-80 h-[32rem] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-zinc-900 dark:border-white/10"
                    >
                      <img src={selectedProject.image} className="w-full h-full object-cover" />
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-zinc-900 rounded-b-2xl" />
                    </motion.div>
                    <motion.div 
                      initial={{ rotateY: 10, x: -20 }}
                      className="relative z-10 w-48 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-zinc-200 dark:border-zinc-800 hidden lg:block"
                    >
                      <img src={selectedProject.image} className="w-full h-full object-cover" />
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* 2. Color Ribbon */}
              <div className="h-4 w-full flex">
                <div className="flex-1 bg-green-700" />
                <div className="flex-1 bg-green-500" />
                <div className="flex-1 bg-yellow-400" />
                <div className="flex-1 bg-orange-500" />
                <div className="flex-1 bg-red-600" />
                <div className="flex-1 bg-purple-600" />
                <div className="flex-1 bg-purple-800" />
              </div>

              {/* 3. Horizontal Gallery Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 w-full border-b border-gray-100 dark:border-zinc-900">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-video overflow-hidden border-r last:border-0 border-gray-100 dark:border-zinc-900 grayscale hover:grayscale-0 transition-all duration-700 group">
                    <img src={`https://picsum.photos/seed/${selectedProject.title}-${i}/600/400`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  </div>
                ))}
              </div>

              {/* 4. Detailed Information Section */}
              <div className="p-8 md:p-16 max-w-5xl mx-auto">
                <div className="mb-12">
                  <h3 className="font-display text-4xl font-bold dark:text-white mb-2 uppercase tracking-tighter">
                    {selectedProject.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-brand-blue uppercase tracking-[0.3em] transition-colors">
                    {selectedProject.services.map((s, i) => (
                      <span key={s} className="flex items-center">
                        {s} {i < selectedProject.services.length - 1 && <span className="ml-6 text-gray-300 dark:text-zinc-700">|</span>}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-8 font-light leading-relaxed text-gray-600 dark:text-zinc-400">
                  <p className="text-lg">
                    {selectedProject.detailedInfo}
                  </p>
                  <p className="text-lg italic border-l-4 border-gray-100 dark:border-zinc-800 pl-8 py-4">
                    "{selectedProject.description}"
                  </p>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-100 dark:border-zinc-900">
                  <p className="text-sm font-bold dark:text-white uppercase tracking-widest">
                    {selectedProject.client} <span className="text-gray-400 dark:text-zinc-600 mx-2">—</span> <span className="text-brand-blue border-b border-brand-blue">View Website</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
