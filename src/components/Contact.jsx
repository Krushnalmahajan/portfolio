import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  FiMail, FiPhone, FiSend,
} from 'react-icons/fi';
import {
  FaGithub, FaLinkedin, FaWhatsapp, FaInstagram, FaFacebook, FaMedium,
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { profile } from '../data/profile';

const socialLinks = [
  { key: 'github', label: 'GitHub', icon: FaGithub, href: profile.social.github },
  { key: 'linkedin', label: 'LinkedIn', icon: FaLinkedin, href: profile.social.linkedin },
  { key: 'leetcode', label: 'LeetCode', icon: SiLeetcode, href: profile.social.leetcode },
  { key: 'medium', label: 'Medium', icon: FaMedium, href: profile.social.medium },
  { key: 'instagram', label: 'Instagram', icon: FaInstagram, href: profile.social.instagram },
  { key: 'facebook', label: 'Facebook', icon: FaFacebook, href: profile.social.facebook },
  { key: 'whatsapp', label: 'WhatsApp', icon: FaWhatsapp, href: profile.contact.whatsapp },
];

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Fill your EmailJS credentials in src/data/profile.js -> emailjs {}
    emailjs
      .sendForm(
        profile.emailjs.serviceId,
        profile.emailjs.templateId,
        formRef.current,
        profile.emailjs.publicKey
      )
      .then(() => {
        setStatus('sent');
        formRef.current.reset();
      })
      .catch(() => setStatus('error'));
  };

  return (
    <section id="contact" className="section">
      <p className="section-eyebrow">Contact</p>
      <h2 className="section-title mb-10">Let's connect</h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Form */}
        <form ref={formRef} onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              name="user_name"
              required
              className="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              name="user_email"
              required
              className="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Message</label>
            <textarea
              name="message"
              rows={4}
              required
              className="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors disabled:opacity-60"
          >
            <FiSend /> {status === 'sending' ? 'Sending...' : 'Send'}
          </button>

          {status === 'sent' && (
            <p className="text-sm text-green-600">Message sent — thanks for reaching out!</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-500">
              Something went wrong. Double-check your EmailJS keys in profile.js.
            </p>
          )}
        </form>

        {/* Direct contact + socials */}
        <div className="space-y-8">
          <div className="card p-6 space-y-3">
            <a href={`mailto:${profile.contact.email}`} className="flex items-center gap-3 hover:text-primary transition-colors">
              <FiMail /> {profile.contact.email}
            </a>
            <a href={profile.contact.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary transition-colors">
              <FiPhone /> {profile.contact.phone}
            </a>
          </div>

          <div>
            <p className="font-semibold mb-4">Find me online</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {socialLinks.map(({ key, label, icon: Icon, href }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="card flex items-center gap-2 px-4 py-3 hover:border-primary hover:text-primary transition-colors text-sm font-medium"
                >
                  <Icon size={18} /> {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
