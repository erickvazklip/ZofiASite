import { motion } from 'framer-motion';
import ZofiaLogo from './ZofiaLogo';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-night)] border-t border-[var(--color-slate-dark)] py-16 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <ZofiaLogo variant="dark" className="h-14 w-auto mb-5" />
            <p className="text-sm text-[var(--color-slate-ai)] max-w-xs leading-relaxed">
              La agencia de innovación que convierte Inteligencia Artificial en ventaja competitiva real para las empresas más exigentes de México y LATAM.
            </p>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-slate-ai)] mb-5">Servicios</h4>
            <ul className="space-y-3 text-sm text-[var(--color-slate-ai)]">
              {['AI Strategy & Advisory', 'AI Implementation', 'Cloud & AI Infrastructure', 'AI Enablement & Training'].map(s => (
                <li key={s}>
                  <a href="#servicios" className="hover:text-[var(--color-teal-light)] transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa + Contacto */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-slate-ai)] mb-5">Empresa</h4>
            <ul className="space-y-3 text-sm text-[var(--color-slate-ai)] mb-8">
              {[
                { label: 'Nosotros', href: '#about' },
                { label: 'Metodología', href: '#metodologia' },
                { label: 'Industrias', href: '#industrias' },
                { label: 'Carreras', href: '#' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-[var(--color-teal-light)] transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-slate-ai)] mb-5">Contacto</h4>
            <ul className="space-y-3 text-sm text-[var(--color-slate-ai)]">
              <li><a href="mailto:contacto@zofia.mx" className="hover:text-[var(--color-teal-light)] transition-colors">contacto@zofia.mx</a></li>
              <li><span>Ciudad de México, MX</span></li>
              <li><a href="#" className="hover:text-[var(--color-teal-light)] transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[var(--color-slate-dark)] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--color-slate-ai)] font-mono">
          <p>© {new Date().getFullYear()} ZofIA Innovation Services — Una empresa del grupo Omnisys S.A. de C.V.</p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal)] animate-pulse" />
            <span className="uppercase tracking-widest">Operando en toda la región</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
