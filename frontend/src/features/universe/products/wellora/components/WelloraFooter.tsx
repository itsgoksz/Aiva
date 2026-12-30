import { Link } from 'react-router-dom';

export default function WelloraFooter() {
  return (
    <footer className="relative z-10 bg-[#060C08] py-12 border-t border-[var(--color-border)]">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-center text-neutral-400">
        <span>&copy; {new Date().getFullYear()} Wellora, a <Link to="/" className="text-neutral-300 hover:text-white transition-colors">Namma Universe</Link> product</span>
        <span>Wellora is a food diary, not medical advice.</span>
      </div>
    </footer>
  );
}
