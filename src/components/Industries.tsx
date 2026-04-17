import { motion } from 'framer-motion';

const industries = [
  { icon: '🏦', name: 'Banca & Finanzas' },
  { icon: '🛡️', name: 'Seguros' },
  { icon: '🏛️', name: 'Gobierno' },
  { icon: '🏭', name: 'Manufactura' },
  { icon: '🛍', name: 'Retail & Consumo' },
  { icon: '🏥', name: 'Salud & Pharma' },
  { icon: '📡', name: 'Telecomunicaciones' },
  { icon: '⚡', name: 'Energía & Utilities' },
  { icon: '🎓', name: 'Educación' },
  { icon: '🚚', name: 'Logística' },
  { icon: '🏗️', name: 'Inmobiliario' },
  { icon: '🦅', name: 'Comercio Exterior' },
];

export default function Industries() {
  return (
    <section id="industrias" className="py-32 px-6 md:px-12 bg-[var(--color-dark)] relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <div
            className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
            style={{ background: 'rgba(0,197,163,0.08)', borderColor: 'rgba(0,197,163,0.15)', color: 'var(--color-teal-light)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse" />
            Sectores
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
            Experiencia probada en las industrias{' '}
            <span className="text-[var(--color-teal)]">más exigentes de la región.</span>
          </h2>
          <p className="text-lg text-[var(--color-slate-ai)] max-w-2xl leading-relaxed">
            Hemos acompañado a organizaciones de primer nivel que demandan resultados, cumplimiento normativo y excelencia operativa.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.05 } }, hidden: {} }}
        >
          {industries.map((ind) => (
            <motion.div
              key={ind.name}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              whileHover={{ y: -4, borderColor: 'rgba(0,197,163,0.3)', boxShadow: '0 4px 20px rgba(0,197,163,0.1)' }}
              className="glass-panel p-5 text-center transition-all duration-300"
            >
              <span className="text-2xl block mb-2">{ind.icon}</span>
              <h5 className="text-xs font-bold text-white leading-snug">{ind.name}</h5>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
