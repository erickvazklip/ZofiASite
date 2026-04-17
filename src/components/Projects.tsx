import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'Quantum Neural Engine',
    category: 'Artificial Intelligence',
    description: 'A revolutionary predictive model built for high-frequency trading, utilizing quantum-inspired algorithms to process market data at unprecedented speeds.',
    gradient: 'from-[#009E84] to-[#1C2B33]',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Nexus VR Ecosystem',
    category: 'Immersive Web3D',
    description: 'An enterprise-grade virtual reality platform enabling remote teams to collaborate in fully rendered 3D environments directly from their browsers.',
    gradient: 'from-[#3D4F5C] to-[#00C5A3]',
    imageUrl: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Aegis Zero-Trust',
    category: 'Cybersecurity',
    description: 'A comprehensive security framework deployed for a global financial institution, ensuring absolute data integrity and preventing unauthorized access.',
    gradient: 'from-[#00E5BF] to-[#0D0D0F]',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 bg-[var(--color-dark)] relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Featured <span className="text-[var(--color-teal)]">Projects</span>
          </h2>
          <p className="text-lg text-[var(--color-slate-ai)] max-w-2xl">
            Explore how we've partnered with industry leaders to turn visionary concepts into tangible, market-defining realities.
          </p>
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={index} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}>
                
                {/* Image Placeholder */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 aspect-[4/3] rounded-[24px] overflow-hidden relative group bg-[var(--color-night)]"
                >
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-20`} />
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full lg:w-1/2"
                >
                  <div className="text-[var(--color-teal-light)] font-mono text-sm tracking-widest uppercase mb-4">
                    {project.category}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">{project.title}</h3>
                  <p className="text-lg text-[var(--color-slate-ai)] mb-8 leading-relaxed">
                    {project.description}
                  </p>
                  <button className="flex items-center gap-2 text-[var(--color-teal)] font-semibold hover:text-[var(--color-teal-light)] transition-colors group">
                    View Case Study 
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>
                
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
