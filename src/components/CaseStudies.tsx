import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getProjects } from '../lib/content';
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
  const [projects, setProjects] = useState<DisplayProject[]>(FALLBACK_PROJECTS.map(mapProject));

  useEffect(() => {
    getProjects().then((data) => {
      if (data?.length) setProjects(data.map(mapProject));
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
          <h2 className="font-display text-5xl md:text-7xl font-bold dark:text-white tracking-tighter leading-none mb-6">
            OUR RECENT <br />
            <span className="text-gray-300 dark:text-zinc-800">PROJECTS.</span>
          </h2>
          <p className="text-gray-500 dark:text-zinc-400 text-xl max-w-xl font-light italic leading-relaxed">
            &ldquo;We don&apos;t just build brands; we cultivate digital ecosystems that thrive on innovation and strategic vision.&rdquo;
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-x-12 md:gap-y-24">
          {visible.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % PAGE_SIZE) * 0.08 }}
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
              <div className="space-y-2">
                <h3 className="font-display text-3xl font-bold dark:text-white group-hover:text-brand-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium uppercase tracking-widest">
                  {project.client}
                  {project.date ? ` • ${project.date}` : ''}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {hasMore && (
          <div className="mt-20 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, projects.length))}
              className="px-8 py-4 bg-gray-100 dark:bg-zinc-900 hover:bg-gray-200 dark:hover:bg-zinc-800 text-black dark:text-white font-bold uppercase tracking-widest text-sm rounded-full transition-colors flex items-center space-x-2 cursor-pointer"
            >
              <span>View More Projects</span>
              <span className="text-zinc-400 font-normal normal-case tracking-normal">
                ({projects.length - visibleCount} more)
              </span>
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex flex-col">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white dark:bg-zinc-950"
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 flex flex-col h-full overflow-y-auto"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between px-4 md:px-8 py-4 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-px w-8 bg-brand-blue shrink-0" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-blue truncate">
                    {selectedProject.tag || 'Case Study'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-3 rounded-full bg-gray-100 dark:bg-zinc-900 text-black dark:text-white hover:scale-105 transition-transform"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-10 md:py-16">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16">
                  <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
                    <h2 className="font-display text-4xl md:text-6xl font-bold dark:text-white tracking-tighter leading-[0.95] uppercase">
                      {selectedProject.title}
                    </h2>
                    <p className="text-gray-500 dark:text-zinc-400 text-lg font-light leading-relaxed">
                      {selectedProject.description}
                    </p>
                    <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500 pt-2">
                      {selectedProject.client && (
                        <div>
                          <p className="text-[10px] text-zinc-400 dark:text-zinc-600 mb-1 tracking-widest">Client</p>
                          <p className="text-black dark:text-white">{selectedProject.client}</p>
                        </div>
                      )}
                      {selectedProject.date && (
                        <div>
                          <p className="text-[10px] text-zinc-400 dark:text-zinc-600 mb-1 tracking-widest">Date</p>
                          <p className="text-black dark:text-white">{selectedProject.date}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-1.5 w-full flex mb-16 rounded-full overflow-hidden">
                  <div className="flex-1 bg-brand-blue" />
                  <div className="flex-1 bg-brand-green" />
                  <div className="flex-1 bg-yellow-400" />
                  <div className="flex-1 bg-orange-500" />
                  <div className="flex-1 bg-red-500" />
                  <div className="flex-1 bg-purple-600" />
                </div>

                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
                  <div className="lg:col-span-4 space-y-8">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">Services</p>
                      <ul className="space-y-3">
                        {(selectedProject.services.length ? selectedProject.services : ['Creative Direction']).map((s) => (
                          <li key={s} className="flex items-center gap-3 text-sm font-medium dark:text-white uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-8">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">Overview</p>
                      <p className="text-lg md:text-xl font-light leading-relaxed text-gray-600 dark:text-zinc-400">
                        {selectedProject.detailedInfo || selectedProject.description}
                      </p>
                    </div>

                    {selectedProject.description && selectedProject.detailedInfo && (
                      <blockquote className="border-l-4 border-brand-blue pl-6 py-2">
                        <p className="text-lg italic text-gray-500 dark:text-zinc-400 font-light">
                          &ldquo;{selectedProject.description}&rdquo;
                        </p>
                      </blockquote>
                    )}
                  </div>
                </div>

                {selectedProject.gallery.length > 1 && (
                  <div className="mt-16">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-blue mb-6">Gallery</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedProject.gallery.map((url, idx) => (
                        <div key={`${url}-${idx}`} className="aspect-[4/3] overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">
                          <img
                            src={url}
                            alt=""
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-16 pt-8 border-t border-gray-100 dark:border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm font-bold dark:text-white uppercase tracking-widest">
                    {selectedProject.client}
                    {selectedProject.date && (
                      <>
                        <span className="text-gray-400 dark:text-zinc-600 mx-2">—</span>
                        <span className="text-zinc-500 font-medium normal-case tracking-normal">{selectedProject.date}</span>
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-blue hover:underline"
                  >
                    Close project
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
