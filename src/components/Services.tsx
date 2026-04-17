import { motion } from 'framer-motion';

const services = [
  {
    icon: '🧭',
    title: 'AI Strategy & Advisory',
    description: 'Te ayudamos a responder la pregunta más importante: ¿dónde puede la IA generar el mayor impacto en tu negocio? Diseñamos la hoja de ruta que convierte posibilidades en resultados financieros.',
    items: [
      'Diagnóstico de madurez digital y roadmap de IA',
      'Priorización de casos de uso por impacto y viabilidad',
      'Business Case con proyección de ROI',
      'Modelo de gobierno, ética y cumplimiento',
      'Evaluación de proveedores y due diligence tecnológico',
    ],
  },
  {
    icon: '⚙️',
    title: 'AI Implementation & Engineering',
    description: 'Convertimos tu estrategia en software que funciona. Desde modelos de Machine Learning hasta agentes autónomos y automatización inteligente — todo listo para producción.',
    items: [
      'Modelos de ML/Deep Learning a la medida',
      'Agentes de IA y sistemas multi-agente',
      'NLP, Computer Vision y soluciones de GenAI',
      'Hiperautomatización e integración con RPA',
      'MLOps, pipelines de datos y CI/CD de modelos',
    ],
  },
  {
    icon: '☁️',
    title: 'Cloud & AI Infrastructure',
    description: 'La IA no funciona sin la infraestructura correcta. Arquitectamos plataformas cloud seguras, escalables y optimizadas en costo para que tus modelos corran sin fricciones.',
    items: [
      'Arquitectura cloud-native para IA (AWS · Azure · GCP)',
      'Migración y modernización de plataformas legacy',
      'DevSecOps e Infraestructura como Código',
      'FinOps, seguridad y observabilidad end-to-end',
      'Edge computing y despliegue de modelos en producción',
    ],
  },
  {
    icon: '🎓',
    title: 'AI Enablement & Training',
    description: 'La verdadera transformación ocurre cuando tu equipo domina la tecnología. Capacitamos desde C-Level hasta ingenieros para que la IA sea una competencia interna permanente.',
    items: [
      'Programas ejecutivos y técnicos de IA',
      'Bootcamps de Prompt Engineering y GenAI aplicada',
      'Construcción de Centros de Excelencia de IA',
      'Transferencia de conocimiento y documentación',
      'Change Management para adopción organizacional',
    ],
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-32 px-6 md:px-12 bg-[var(--color-night)] relative z-10">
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
            style={{ background: 'rgba(0,197,163,0.1)', borderColor: 'rgba(0,197,163,0.2)', color: 'var(--color-teal-light)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse" />
            Portafolio de Servicios
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
            Cuatro líneas de servicio.<br />
            Un solo objetivo:{' '}
            <span className="text-[var(--color-teal)]">tu crecimiento.</span>
          </h2>
          <p className="text-lg text-[var(--color-slate-ai)] max-w-2xl leading-relaxed">
            Cada línea se integra con las demás para crear un ecosistema de innovación completo — desde el primer diagnóstico hasta la operación autónoma.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } }, hidden: {} }}
        >
          {services.map((svc, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
              whileHover={{ y: -4, boxShadow: '0 12px 40px -10px rgba(0,197,163,0.2)' }}
              className="glass-panel p-8 transition-all duration-300 cursor-default group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--color-teal)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5"
                style={{ background: 'rgba(0,197,163,0.1)' }}
              >
                {svc.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{svc.title}</h3>
              <p className="text-[var(--color-slate-ai)] text-sm leading-relaxed mb-5">{svc.description}</p>

              <ul className="space-y-2">
                {svc.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs text-[var(--color-slate-ai)]">
                    <span className="text-[var(--color-teal)] font-mono mt-0.5 flex-shrink-0">›</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
