import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import CodingProfile from './components/CodingProfile';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import YouTubeCTA from './components/YouTubeCTA';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import { ViewModeProvider } from './context/ViewModeContext';
import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ViewModeProvider>
        <div className="bg-white dark:bg-black min-h-screen text-black dark:text-white transition-colors duration-300">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <CodingProfile />
            <Projects />
            <Testimonials />
            <Contact />
            <YouTubeCTA />
          </main>
          <Footer />
          <AIChat />
        </div>
      </ViewModeProvider>
    </ThemeProvider>
  );
};

export default App;