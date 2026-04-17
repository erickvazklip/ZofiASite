import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';

function Network() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const particleCount = 250;
  const maxDistance = 2.5;

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const color = new THREE.Color('#00E5BF');
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      color.toArray(colors, i * 3);
    }
    return [positions, colors];
  }, []);

  const [linePositions, lineColors] = useMemo(() => {
    const linePositions = [];
    const lineColors = [];
    const color = new THREE.Color('#009E84');
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDistance) {
          linePositions.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2], positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
          lineColors.push(color.r, color.g, color.b, color.r, color.g, color.b);
        }
      }
    }
    return [new Float32Array(linePositions), new Float32Array(lineColors)];
  }, [positions]);

  useFrame((state) => {
    if (pointsRef.current && linesRef.current) {
      const time = state.clock.elapsedTime;
      pointsRef.current.rotation.y = time * 0.05;
      pointsRef.current.rotation.x = time * 0.025;
      linesRef.current.rotation.y = time * 0.05;
      linesRef.current.rotation.x = time * 0.025;
      const mouseX = (state.pointer.x * Math.PI) / 10;
      const mouseY = (state.pointer.y * Math.PI) / 10;
      pointsRef.current.rotation.y += mouseX * 0.5;
      pointsRef.current.rotation.x += -mouseY * 0.5;
      linesRef.current.rotation.y += mouseX * 0.5;
      linesRef.current.rotation.x += -mouseY * 0.5;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.06} vertexColors transparent opacity={0.8} />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={linePositions.length / 3} array={linePositions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={lineColors.length / 3} array={lineColors} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.15} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden m-0 p-0 flex items-center justify-start">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <color attach="background" args={['#0D0D0F']} />
          <Network />
        </Canvas>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
            style={{ background: 'rgba(0,197,163,0.1)', borderColor: 'rgba(0,197,163,0.2)', color: 'var(--color-teal-light)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse" />
            Innovation Services
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
            Hacemos que la IA{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'var(--gradient-teal)' }}>
              trabaje por tu negocio
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[var(--color-slate-ai)] mb-10 max-w-2xl leading-relaxed">
            Diseñamos, construimos y desplegamos soluciones de Inteligencia Artificial que generan ingresos, reducen costos y crean ventaja competitiva real. Sin promesas vacías — con resultados demostrables.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16 pointer-events-auto">
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full text-[var(--color-night)] font-semibold text-lg inline-flex items-center gap-2"
              style={{ background: 'var(--gradient-teal)' }}
            >
              Solicitar diagnóstico gratuito →
            </motion.a>
            <motion.a
              href="#servicios"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full text-[var(--color-teal-light)] font-semibold text-lg border border-[var(--color-teal)] bg-transparent inline-flex items-center gap-2"
            >
              Explorar servicios
            </motion.a>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-0 border-t border-[var(--color-slate-dark)] pt-8">
            {[
              { num: '+15', unit: '', label: 'Años transformando empresas con tecnología' },
              { num: 'CMMI', unit: '5', label: 'Máximo nivel de madurez en procesos' },
              { num: 'MX', unit: '+LATAM', label: 'Presencia regional activa' },
            ].map((m, i) => (
              <div key={i} className={`${i > 0 ? 'border-l border-[var(--color-slate-dark)] pl-6' : ''} pr-6`}>
                <div className="text-3xl font-extrabold text-white leading-none">
                  {m.num}<span className="text-[var(--color-teal)]">{m.unit}</span>
                </div>
                <div className="text-xs text-[var(--color-slate-ai)] mt-1 leading-snug">{m.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--color-night)] to-transparent z-0" />
    </section>
  );
}
