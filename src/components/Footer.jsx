import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
      <p>
        Made with React ❤️ by {profile.name} • {new Date().getFullYear()}
      </p>
    </footer>
  );
}
