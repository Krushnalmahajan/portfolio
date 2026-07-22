import { motion } from 'framer-motion';
import { profile } from '../data/profile';

export default function About() {
  const { about, education } = profile;

  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="section-eyebrow">About Me</p>
        <h2 className="section-title">Who I am</h2>

        <div className="grid md:grid-cols-2 gap-10 mt-8">
          <div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{about.intro}</p>
            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">{about.goal}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold mb-1">Strengths</p>
                <ul className="text-slate-500 dark:text-slate-400 space-y-1">
                  {about.strengths.map((s) => <li key={s}>• {s}</li>)}
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Languages</p>
                <ul className="text-slate-500 dark:text-slate-400 space-y-1">
                  {about.languagesKnown.map((s) => <li key={s}>• {s}</li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* Education timeline */}
          <div>
            <p className="font-semibold mb-4">Education</p>
            <ol className="relative border-l-2 border-primary/30 space-y-8 pl-6">
              {education.map((edu, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-primary/20" />
                  <p className="text-xs font-semibold text-primary">{edu.duration}</p>
                  <p className="font-display font-semibold text-lg">{edu.degree}</p>
                  <p className="text-slate-600 dark:text-slate-300">{edu.institute}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{edu.score}</p>
                </li>
              ))}
              <li className="relative">
                <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-secondary dark:bg-white ring-4 ring-primary/10" />
                <p className="font-display font-semibold">Looking for a Software Engineer role</p>
              </li>
            </ol>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
