import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Discover', desc: 'Inmersión en tu negocio, datos y procesos para identificar las oportunidades de mayor valor.' },
  { num: '02', title: 'Design', desc: 'Arquitectura de solución, selección de modelos y diseño del MVP con criterios de éxito claros.' },
  { num: '03', title: 'Build', desc: 'Desarrollo ágil en sprints cortos con code reviews, testing automatizado y validación continua.' },
  { num: '04', title: 'Deploy', desc: 'Puesta en producción con CI/CD, monitoreo en vivo y validación de rendimiento contra KPIs.' },
  { num: '05', title: 'Scale', desc: 'Optimización, escalamiento horizontal y transferencia para que operes de forma autónoma.' },
];

export default function Methodology() {
  return (
    <section id="metodologia" className="py-32 px-6 md:px-12 bg-[var(--color-night)] relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div
            className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
            style={{ background: 'rgba(0,197,163,0.08)', borderColor: 'rgba(0,197,163,0.15)', color: 'var(--color-teal-light)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse" />
            Metodología Propietaria
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
            Innovation Factory: de la idea al impacto{' '}
            <span className="text-[var(--color-teal)]">en semanas, no en meses.</span>
          </h2>
          <p className="text-lg text-[var(--color-slate-ai)] max-w-2xl leading-relaxed">
            Nuestro framework garantiza que cada iniciativa se traduzca en valor de negocio medible, con entregables predecibles y calidad certificada.
          </p>
        </motion.div>

        {/* Flow track */}
        <div className="relative mt-12">
          {/* Connecting line — visible on md+ */}
          <div
            className="hidden md:block absolute top-10 left-[10%] right-[10%] h-px"
            style={{ background: 'linear-gradient(90deg, var(--color-teal-dark), var(--color-teal), var(--color-teal-light))' }}
          />

          <motion.div
            className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={{ visible: { transition: { staggerChildren: 0.12 } }, hidden: {} }}
          >
            {steps.map((step) => (
              <motion.div
                key={step.num}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
                className="flex flex-col items-center text-center relative z-10 px-2 group"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-5 border-2 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: 'var(--color-dark)',
                    borderColor: 'rgba(0,197,163,0.25)',
                    boxShadow: 'none',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-teal)', e.currentTarget.style.boxShadow = '0 0 24px rgba(0,197,163,0.2)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(0,197,163,0.25)', e.currentTarget.style.boxShadow = 'none')}
                >
                  <span className="font-mono font-medium text-xl text-[var(--color-teal)]">{step.num}</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-2 tracking-wide">{step.title}</h4>
                <p className="text-xs text-[var(--color-slate-ai)] leading-relaxed max-w-[150px]">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
