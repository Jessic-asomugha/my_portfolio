/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { About } from './components/About';
import { Contact } from './components/Contact';
import { ExperienceEducation } from './components/ExperienceEducation';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { TechMarquee } from './components/TechMarquee';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <ExperienceEducation />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
