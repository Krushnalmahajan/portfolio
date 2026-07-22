import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { profile } from '../data/profile';

export default function Projects() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="projects" className="section">
      <p className="section-eyebrow">Projects</p>
      <h2 className="section-title mb-10">Things I've built</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {profile.projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card overflow-hidden group"
          >
            <div className="aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover:scale-105 transition-transform duration-500"
                onError={(e) => (e.currentTarget.style.opacity = 0)}
              />
            </div>

            <div className="p-6">
              <h3 className="font-display font-bold text-xl">{project.name}</h3>
              <p className="text-slate-600 dark:text-slate-300 mt-2 text-sm leading-relaxed">
                {project.description}
              </p>

              {expanded === i && (
                <ul className="mt-3 space-y-1 text-sm text-slate-500 dark:text-slate-400">
                  {project.features.map((f) => <li key={f}>• {f}</li>)}
                </ul>
              )}

              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="text-primary text-sm font-medium mt-2 hover:underline"
              >
                {expanded === i ? 'Show less' : 'Read more'}
              </button>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary transition-colors"
                >
                  <FiGithub /> GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary transition-colors"
                >
                  <FiExternalLink /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
