import { motion } from 'framer-motion';
import { profile } from '../data/profile';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-eyebrow">Skills</p>
      <h2 className="section-title mb-10">What I work with</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(profile.skills).map(([category, items], i) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="card p-6"
          >
            <h3 className="font-display font-semibold text-lg mb-4">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-full bg-primary/10 text-primary font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
