import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section id="contacto" className="py-24 px-6 md:px-12 bg-[var(--color-night)] relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl p-16 md:p-20 text-center overflow-hidden border"
          style={{
            background: 'linear-gradient(135deg, rgba(0,158,132,0.15), rgba(0,197,163,0.08))',
            borderColor: 'rgba(0,197,163,0.15)',
          }}
        >
          {/* Glow */}
          <div
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 80% at 30% 40%, rgba(0,197,163,0.06), transparent 60%)' }}
          />

          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase relative"
            style={{ background: 'rgba(0,197,163,0.08)', borderColor: 'rgba(0,197,163,0.15)', color: 'var(--color-teal-light)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse" />
            Da el primer paso
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4 relative leading-tight">
            ¿Listo para convertir la IA<br />
            en tu{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'var(--gradient-teal)' }}>
              ventaja competitiva?
            </span>
          </h2>

          <p className="text-lg text-[var(--color-slate-ai)] max-w-xl mx-auto mb-10 relative leading-relaxed">
            Agenda una sesión de Discovery sin costo. Evaluamos tus oportunidades de mayor impacto y te mostramos el camino más corto hacia resultados.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
            <motion.a
              href="mailto:contacto@zofia.mx"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 36px rgba(0,197,163,0.45)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full text-[var(--color-night)] font-bold text-base inline-flex items-center gap-2"
              style={{ background: 'var(--gradient-teal)' }}
            >
              Agendar sesión Discovery →
            </motion.a>
            <motion.a
              href="#servicios"
              whileHover={{ scale: 1.05, borderColor: 'var(--color-teal)', background: 'rgba(0,197,163,0.06)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full text-[var(--color-teal-light)] font-semibold text-base border border-[var(--color-teal)] bg-transparent inline-flex items-center gap-2 transition-all"
            >
              Ver portafolio completo
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
