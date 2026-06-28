import React, { Suspense, lazy } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { ViewModeProvider } from './context/ViewModeContext';
import { ThemeProvider } from './context/ThemeContext';
import CustomCursor from './components/CustomCursor';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const CodingProfile = lazy(() => import('./components/CodingProfile'));
const Projects = lazy(() => import('./components/Projects'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Contact = lazy(() => import('./components/Contact'));
const YouTubeCTA = lazy(() => import('./components/YouTubeCTA'));
const Footer = lazy(() => import('./components/Footer'));
const AIChat = lazy(() => import('./components/AIChat'));

const FallbackLoader = () => (
  <div className="flex justify-center items-center p-12">
    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <ViewModeProvider>
          <Helmet>
            <title>Aditya Kumar - Software Engineer & Content Creator</title>
            <meta name="description" content="Portfolio of Aditya Kumar, a Software Engineer at TCS and Tech Content Creator." />
            <meta property="og:title" content="Aditya Kumar Portfolio" />
          </Helmet>
          <div className="bg-white dark:bg-black min-h-screen text-black dark:text-white transition-colors duration-300">
            <CustomCursor />
            <Navbar />
            <main>
              <Hero />
              <Suspense fallback={<FallbackLoader />}>
                <About />
                <Skills />
                <CodingProfile />
                <Projects />
                <Testimonials />
                <Contact />
                <YouTubeCTA />
              </Suspense>
            </main>
            <Suspense fallback={null}>
              <Footer />
              <AIChat />
            </Suspense>
          </div>
        </ViewModeProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
};

export default App;