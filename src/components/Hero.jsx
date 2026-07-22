import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiMail } from 'react-icons/fi';
import { profile } from '../data/profile';

function useTypedText(words, speed = 90, pause = 1400) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypedText(['Computer Engineer','Java Full Stack Developer']);
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="section grid md:grid-cols-[1.2fr,0.8fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Hi, I'm</p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-secondary dark:text-white leading-tight">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-semibold text-primary h-8">
            {typed}
            <span className="animate-blink">|</span>
          </p>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{profile.tagline}</p>
          <p className="mt-1 text-slate-500 dark:text-slate-400">{profile.subtext}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              <FiDownload /> Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-slate-300 dark:border-slate-700 px-6 py-3 rounded-xl font-medium hover:border-primary hover:text-primary transition-colors"
            >
              <FiMail /> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="justify-self-center"
        >
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden ring-4 ring-primary/20 shadow-xl">
            {!imgError ? (
              <img
                src={profile.photo}
                alt={profile.name}
              className="w-full h-full object-cover object-[center_30%]"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full grid place-items-center text-6xl font-display font-bold text-primary bg-primary/10">
                {profile.name.split(' ').map((n) => n[0]).join('')}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
