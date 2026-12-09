import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getProjects } from '../lib/content';
import type { Project as DbProject } from '../types/database';
import { FALLBACK_ASSETS } from '../types/database';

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
  gallery: string[];
}

const PAGE_SIZE = 4;

function mapProject(p: DbProject): DisplayProject {
  const main = p.main_image_url || FALLBACK_ASSETS.case_study_oryx;
  const gallery = (p.gallery_urls && p.gallery_urls.length > 0)
    ? p.gallery_urls
    : [main];
  return {
    id: p.id,
    title: p.title,
    tag: p.tag || '',
    image: main,
    description: p.description || '',
    detailedInfo: p.detailed_info || '',
    client: p.client || '',
    date: p.project_date || '',
    services: p.services || [],
    gallery,
  };
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<DisplayProject | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [projects, setProjects] = useState<DisplayProject[]>([]);

  useEffect(() => {
    getProjects().then((data) => {
      setProjects((data || []).map(mapProject));
    });
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const visible = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;

  return (
    <section id="projects" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col mb-20">
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-px w-12 bg-brand-blue" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-blue">Success Stories</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-black dark:text-white tracking-tighter uppercase">
            Selected Work
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {visible.map((project, i) => (
            <motion.button
              key={project.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedProject(project)}
              className="group text-left rounded-3xl overflow-hidden border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 hover:border-brand-blue/40 transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-2">{project.tag}</p>
                <h3 className="font-display text-2xl font-bold text-black dark:text-white mb-3 tracking-tight group-hover:text-brand-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-zinc-400 text-sm line-clamp-2 mb-4">{project.description}</p>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black dark:text-white">
                  View case <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-sm uppercase tracking-widest hover:opacity-90 transition"
            >
              View more <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-zinc-950 rounded-t-3xl md:rounded-3xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-video bg-zinc-200 dark:bg-zinc-800">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 md:p-12 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-2">{selectedProject.tag}</p>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-zinc-500">
                  {selectedProject.client && <span>Client: <strong className="text-black dark:text-white">{selectedProject.client}</strong></span>}
                  {selectedProject.date && <span>Date: <strong className="text-black dark:text-white">{selectedProject.date}</strong></span>}
                </div>
                <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">{selectedProject.detailedInfo || selectedProject.description}</p>
                {selectedProject.services.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.services.map((s) => (
                      <span key={s} className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 text-xs font-medium">{s}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
