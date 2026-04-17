import { motion } from 'framer-motion';
import ZofiaLogo from './ZofiaLogo';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 glass-panel px-6 py-3 flex items-center justify-between"
    >
      <ZofiaLogo variant="dark" className="h-10 w-auto" />

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--color-slate-ai)]">
        <a href="#about" className="hover:text-[var(--color-teal-light)] transition-colors">Nosotros</a>
        <a href="#servicios" className="hover:text-[var(--color-teal-light)] transition-colors">Servicios</a>
        <a href="#metodologia" className="hover:text-[var(--color-teal-light)] transition-colors">Metodología</a>
        <a href="#industrias" className="hover:text-[var(--color-teal-light)] transition-colors">Industrias</a>
      </div>

      <a
        href="#contacto"
        className="px-6 py-2 rounded-full text-[var(--color-night)] font-semibold text-sm transition-transform hover:scale-105"
        style={{ background: 'var(--gradient-teal)' }}
      >
        Hablemos
      </a>
    </motion.nav>
  );
}
