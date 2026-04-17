/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Methodology from './components/Methodology';
import TechStack from './components/TechStack';
import Differentiators from './components/Differentiators';
import Industries from './components/Industries';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-night)] text-[var(--color-surface)] font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Methodology />
        <TechStack />
        <Differentiators />
        <Industries />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
