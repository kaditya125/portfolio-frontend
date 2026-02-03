import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, ChevronsDown } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { smoothScrollTo } from '../utils/scroll';

// 1. Define the Interface to fix type errors
interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  text: string;
}

// 2. Testimonials Data (Moved inside or defined here to prevent "Fast Refresh" errors)
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager at TechFlow",
    image: "https://picsum.photos/id/1011/150/150",
    text: "Aditya is a phenomenal developer. His understanding of backend architecture helped us scale seamlessly."
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Lead Developer at StartUp Inc",
    image: "https://picsum.photos/id/1012/150/150",
    text: "Working with Aditya was a breeze. He writes clean, maintainable code and always delivers on time."
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "UX Designer at Creative Studio",
    image: "https://picsum.photos/id/1027/150/150",
    text: "He has a great eye for detail and ensures backend logic supports the frontend experience perfectly."
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // 3. Define Variants with proper TypeScript typing to remove red lines
  const slideVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    })
  };

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section id="testimonials" className="relative py-24 bg-white dark:bg-black min-h-screen flex flex-col justify-center overflow-hidden transition-colors duration-300">
      
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gray-500/5 dark:bg-white/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[10px] md:text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.5em] mb-4"
          >
            Social Proof
          </motion.p>
          <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white tracking-tighter">
            Kind Words
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ 
                x: { type: "spring", stiffness: 300, damping: 30 }, 
                opacity: { duration: 0.2 } 
              }}
              className="relative bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-gray-100 dark:border-white/10 rounded-[2.5rem] p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-none"
            >
              <div className="flex flex-col items-center text-center">
                <Quote className="w-16 h-16 text-gray-100 dark:text-white/5 absolute top-10 left-10 transform -scale-x-100" />
                
                <div className="mb-8 relative group">
                  <div className="absolute inset-0 bg-gray-900 dark:bg-white blur-xl opacity-0 group-hover:opacity-20 transition-opacity rounded-full" />
                  <img 
                    src={testimonials[currentIndex].image} 
                    alt={testimonials[currentIndex].name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-gray-900 shadow-2xl z-10 relative"
                  />
                </div>
                
                <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 font-medium leading-relaxed mb-10 italic">
                  "{testimonials[currentIndex].text}"
                </p>

                <div className="space-y-1">
                  <h4 className="font-black text-xl text-black dark:text-white tracking-tight">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="hidden md:flex absolute top-1/2 -left-20 -translate-y-1/2">
             <button onClick={prev} className="p-5 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-full hover:scale-110 transition-all text-black dark:text-white">
                <ChevronLeft className="w-5 h-5" />
             </button>
          </div>
          
          <div className="hidden md:flex absolute top-1/2 -right-20 -translate-y-1/2">
             <button onClick={next} className="p-5 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-full hover:scale-110 transition-all text-black dark:text-white">
                <ChevronRight className="w-5 h-5" />
             </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-4 mt-12">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { setDirection(idx > currentIndex ? 1 : -1); setCurrentIndex(idx); }}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === currentIndex ? 'bg-black dark:bg-white w-12' : 'bg-gray-200 dark:bg-white/10 w-4 hover:bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <a href="#contact" onClick={(e) => smoothScrollTo(e, '#contact')} className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronsDown className="w-6 h-6 text-gray-300" />
      </a>
    </section>
  );
};

export default Testimonials;