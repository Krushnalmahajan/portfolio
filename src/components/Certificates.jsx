import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFileText, FiX, FiExternalLink } from 'react-icons/fi';
import { profile } from '../data/profile';

export default function Certificates() {
  const [active, setActive] = useState(null);

  return (
    <section id="certificates" className="section">
      <p className="section-eyebrow">Certificates</p>
      <h2 className="section-title mb-10">Certifications & achievements</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {profile.certificates.map((cert, i) => (
          <motion.button
            key={cert.title}
            onClick={() => setActive(cert)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="card overflow-hidden text-left group"
          >
            <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800 grid place-items-center overflow-hidden">
              {cert.type === 'image' ? (
                <img
                  src={cert.file}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="flex flex-col items-center text-primary">
                  <FiFileText size={40} />
                  <span className="text-xs mt-2 font-medium">PDF Certificate</span>
                </div>
              )}
            </div>
            <div className="p-4">
              <p className="font-semibold">{cert.title}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{cert.issuer}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Preview modal — handles both images and PDFs */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm grid place-items-center p-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-darkcard rounded-2xl overflow-hidden max-w-2xl w-full max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-semibold">{active.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{active.issuer}</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={active.file}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm inline-flex items-center gap-1.5 text-primary font-medium hover:underline"
                  >
                    <FiExternalLink /> Open
                  </a>
                  <button onClick={() => setActive(null)} aria-label="Close">
                    <FiX size={20} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-slate-100 dark:bg-slate-900">
                {active.type === 'image' ? (
                  <img src={active.file} alt={active.title} className="w-full h-auto" />
                ) : (
                  <iframe title={active.title} src={active.file} className="w-full h-[70vh]" />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
