import { FiDownload } from 'react-icons/fi';
import { profile } from '../data/profile';

export default function Resume() {
  return (
    <section id="resume" className="section">
      <p className="section-eyebrow">Resume</p>
      <h2 className="section-title mb-8">My resume</h2>

      <div className="card p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-semibold">Download my latest resume</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
         
          </p>
        </div>
        <a
          href={profile.resumeUrl}
          download
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors whitespace-nowrap"
        >
          <FiDownload /> Download Resume
        </a>
      </div>

      
    </section>
  );
}
