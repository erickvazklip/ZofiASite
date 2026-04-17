import { motion } from 'framer-motion';

const values = [
  'ROI comprobable', 'IA responsable', 'Excelencia técnica', 'Transferencia real', 'Time-to-value',
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-[var(--color-dark)] relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center"
            style={{ minHeight: '380px' }}
          >
            {[300, 210, 120].map((size, i) => (
              <div
                key={i}
                className="absolute rounded-full border border-dashed"
                style={{
                  width: size, height: size,
                  borderColor: i === 1 ? 'rgba(14,68,94,0.25)' : 'rgba(0,197,163,0.12)',
                }}
              />
            ))}
            {[
              { top: '10%', left: '55%' },
              { bottom: '20%', right: '18%' },
              { top: '45%', left: '12%' },
            ].map((pos, i) => (
              <div
                key={i}
                className="absolute w-2.5 h-2.5 rounded-full"
                style={{ ...pos, background: 'var(--color-teal)', boxShadow: '0 0 12px rgba(0,197,163,0.5)' }}
              />
            ))}
            <div
              className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-2xl font-extrabold text-white"
              style={{ background: 'var(--gradient-teal)', boxShadow: '0 0 48px rgba(0,197,163,0.3)' }}
            >
              Z
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
              style={{ background: 'rgba(0,197,163,0.08)', borderColor: 'rgba(0,197,163,0.15)', color: 'var(--color-teal-light)' }}
            >
              <span className="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse" />
              Nuestra Filosofía
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight tracking-tight">
              No vendemos tecnología.<br />
              Entregamos{' '}
              <span className="text-[var(--color-teal)]">resultados de negocio.</span>
            </h2>

            <p className="text-[var(--color-slate-ai)] leading-relaxed mb-4">
              En ZofIA partimos de un principio: la inteligencia artificial solo vale si mueve la aguja. Cada solución que diseñamos nace de un objetivo comercial concreto — no de la herramienta del momento.
            </p>
            <p className="text-[var(--color-slate-ai)] leading-relaxed mb-8">
              Combinamos el rigor de consultoría empresarial de clase mundial con la velocidad de una agencia de innovación y la profundidad técnica de una fábrica de software certificada CMMI Nivel 5.
            </p>

            <div className="flex flex-wrap gap-2">
              {values.map((v) => (
                <span
                  key={v}
                  className="text-xs font-mono tracking-widest uppercase px-3 py-1.5 rounded-full border transition-all cursor-default hover:border-[var(--color-teal)]"
                  style={{ borderColor: 'rgba(0,197,163,0.2)', color: 'var(--color-teal-light)', background: 'rgba(0,197,163,0.05)' }}
                >
                  {v}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
