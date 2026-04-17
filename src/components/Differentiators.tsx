import { motion } from 'framer-motion';

const diffs = [
  {
    idx: '01',
    title: 'Madurez que genera confianza',
    desc: 'Respaldados por Omnisys (CMMI DEV/SVC Nivel 5 · TMMi v3.2), ofrecemos la gobernanza y predictibilidad que exigen las organizaciones más reguladas del país.',
  },
  {
    idx: '02',
    title: 'Business-first, siempre',
    desc: 'Cada proyecto arranca con un Business Case financiero. No implementamos tecnología por moda — cada modelo, agente o automatización está atado a un KPI real.',
  },
  {
    idx: '03',
    title: 'De MVP a producción sin escalas',
    desc: 'Nuestro framework Innovation Factory elimina el "limbo del POC". Entregamos soluciones que operan en producción con SLAs desde el día uno.',
  },
  {
    idx: '04',
    title: 'Células de alto rendimiento',
    desc: 'Ingenieros de ML, arquitectos cloud, científicos de datos y consultores de negocio integrados como un solo equipo dedicado a tu resultado.',
  },
  {
    idx: '05',
    title: 'ADN latinoamericano',
    desc: 'Entendemos la regulación, la cultura corporativa y los retos del mercado mexicano. No somos una agencia traducida — somos nativos del ecosistema.',
  },
  {
    idx: '06',
    title: 'Tu autonomía es nuestra meta',
    desc: 'Cada engagement incluye capacitación, documentación y un plan de transferencia estructurado para que tu equipo opere sin depender de nosotros.',
  },
];

export default function Differentiators() {
  return (
    <section className="py-32 px-6 md:px-12 bg-[var(--color-night)] relative z-10">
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
            style={{ background: 'rgba(0,197,163,0.1)', borderColor: 'rgba(0,197,163,0.2)', color: 'var(--color-teal-light)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse" />
            Nuestra Ventaja
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
            ¿Por qué las empresas líderes<br />
            eligen <span className="text-[var(--color-teal)]">ZofIA?</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } }, hidden: {} }}
        >
          {diffs.map((d) => (
            <motion.div
              key={d.idx}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
              whileHover={{ y: -4, borderColor: 'rgba(0,197,163,0.35)', boxShadow: '0 8px 32px rgba(0,197,163,0.08)' }}
              className="glass-panel p-8 transition-all duration-300"
            >
              <div
                className="font-mono text-4xl font-medium mb-4 leading-none"
                style={{ color: 'rgba(0,197,163,0.15)' }}
              >
                {d.idx}
              </div>
              <h4 className="text-base font-bold text-white mb-3">{d.title}</h4>
              <p className="text-sm text-[var(--color-slate-ai)] leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
