import { motion } from 'framer-motion';

const techs = [
  { icon: '🤖', name: 'OpenAI / GPT', cat: 'LLMs & GenAI' },
  { icon: '🧠', name: 'Anthropic / Claude', cat: 'Agentes & Razonamiento' },
  { icon: '🔷', name: 'Azure AI / Copilot', cat: 'Enterprise AI' },
  { icon: '☁️', name: 'AWS / SageMaker', cat: 'MLOps & Cloud' },
  { icon: '🔗', name: 'LangChain / Crew AI', cat: 'Orquestación' },
  { icon: '🗄️', name: 'Pinecone / Weaviate', cat: 'Vector Databases' },
  { icon: '⚡', name: 'UiPath / Power Automate', cat: 'RPA & Automation' },
  { icon: '🐍', name: 'Python / PyTorch', cat: 'ML Engineering' },
];

export default function TechStack() {
  return (
    <section id="tecnologia" className="py-32 px-6 md:px-12 bg-[var(--color-dark)] relative z-10">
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
            Ecosistema Tecnológico
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
            Las plataformas más potentes.<br />
            <span className="text-[var(--color-teal)]">La combinación correcta para ti.</span>
          </h2>
          <p className="text-lg text-[var(--color-slate-ai)] max-w-2xl leading-relaxed">
            No somos agnósticos por accidente — elegimos la tecnología óptima para cada caso de uso, cada presupuesto y cada organización.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.07 } }, hidden: {} }}
        >
          {techs.map((t) => (
            <motion.div
              key={t.name}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              whileHover={{ y: -4, borderColor: 'rgba(0,197,163,0.3)', boxShadow: '0 8px 28px rgba(0,0,0,0.3)' }}
              className="glass-panel p-6 text-center transition-all duration-300"
            >
              <span className="text-3xl block mb-3">{t.icon}</span>
              <h4 className="text-sm font-bold text-white mb-1">{t.name}</h4>
              <span className="text-xs font-mono tracking-wide uppercase text-[var(--color-teal)]">{t.cat}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
