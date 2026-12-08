import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getProjects, getMediaAssets } from '../lib/content';
import type { Project as DbProject } from '../types/database';
import { FALLBACK_PROJECTS, FALLBACK_ASSETS } from '../types/database';

interface DisplayProject {
  id: string;
  title: string;
  tag: string;
  image: string;
  description: string;
  detailedInfo: string;
  client: string;
  date: string;
  services: string[];
}

function mapProject(p: DbProject): DisplayProject {
  return {
    id: p.id,
    title: p.title,
    tag: p.tag || '',
    image: p.main_image_url || FALLBACK_ASSETS.case_study_oryx,
    description: p.description || '',
    detailedInfo: p.detailed_info || '',
    client: p.client || '',
    date: p.project_date || '',
    services: p.services || [],
  };
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<DisplayProject | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [projects, setProjects] = useState<DisplayProject[]>(FALLBACK_PROJECTS.map(mapProject));
  const [logoUrl, setLogoUrl] = useState(FALLBACK_ASSETS.logo_main);

  useEffect(() => {
    getProjects().then((data) => setProjects(data.map(mapProject)));
    getMediaAssets().then((a) => {
      if (a.logo_main) setLogoUrl(a.logo_main);
    });
  }, []);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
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
              key={project.id}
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
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-50 p-3 bg-gray-100 dark:bg-zinc-900 rounded-full text-black dark:text-white hover:scale-110 transition-all shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="pt-20 pb-12 px-8 flex flex-col md:flex-row items-center justify-between gap-12 bg-white dark:bg-zinc-950 transition-colors">
                <div className="md:w-1/2 space-y-4">
                  <img src={logoUrl} alt="Logo" className="h-16 w-auto grayscale transition-all mb-8 dark:invert" />
                  <h2 className="font-display text-4xl md:text-5xl font-bold dark:text-white tracking-tighter uppercase leading-none">
                    {selectedProject.title}
                  </h2>
                  <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-sm italic">
                    Life beyond the standard results.
                  </p>
                </div>

                <div className="md:w-1/2 relative">
                  <div className="flex items-end justify-center perspective-1000">
                    <motion.div
                      initial={{ rotateY: -10, x: 20 }}
                      className="relative z-10 w-64 h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-zinc-200 dark:border-zinc-800 hidden lg:block"
                    >
                      <img src={selectedProject.image} className="w-full h-full object-cover" alt="" />
                    </motion.div>
                    <motion.div
                      initial={{ scale: 1.1, z: 50 }}
                      className="relative z-20 w-80 h-[32rem] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-zinc-900 dark:border-white/10"
                    >
                      <img src={selectedProject.image} className="w-full h-full object-cover" alt="" />
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-zinc-900 rounded-b-2xl" />
                    </motion.div>
                    <motion.div
                      initial={{ rotateY: 10, x: -20 }}
                      className="relative z-10 w-48 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-zinc-200 dark:border-zinc-800 hidden lg:block"
                    >
                      <img src={selectedProject.image} className="w-full h-full object-cover" alt="" />
                    </motion.div>
                  </div>
                </div>
              </div>

              <div className="h-4 w-full flex">
                <div className="flex-1 bg-green-700" />
                <div className="flex-1 bg-green-500" />
                <div className="flex-1 bg-yellow-400" />
                <div className="flex-1 bg-orange-500" />
                <div className="flex-1 bg-red-600" />
                <div className="flex-1 bg-purple-600" />
                <div className="flex-1 bg-purple-800" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 w-full border-b border-gray-100 dark:border-zinc-900">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-video overflow-hidden border-r last:border-0 border-gray-100 dark:border-zinc-900 grayscale hover:grayscale-0 transition-all duration-700 group">
                    <img src={selectedProject.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                  </div>
                ))}
              </div>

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
                  <p className="text-lg">{selectedProject.detailedInfo}</p>
                  <p className="text-lg italic border-l-4 border-gray-100 dark:border-zinc-800 pl-8 py-4">
                    "{selectedProject.description}"
                  </p>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-100 dark:border-zinc-900">
                  <p className="text-sm font-bold dark:text-white uppercase tracking-widest">
                    {selectedProject.client} <span className="text-gray-400 dark:text-zinc-600 mx-2">—</span>{' '}
                    <span className="text-brand-blue border-b border-brand-blue">View Website</span>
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
