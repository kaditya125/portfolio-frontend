import React, { useState, useEffect } from 'react';
import { Facebook, Instagram, Github, Linkedin, Twitter, Download, Mail, ChevronsDown, Youtube } from 'lucide-react';
import { smoothScrollTo } from '../utils/scroll';
import aditya1 from "./pic/aditya1.png";


// --- CONSTANTS ---
const GREETINGS = [
  "Hello", "नमस्ते", "こんにちは", "Hola", "Bonjour", "Ciao", "Hallo", "السلام عليكم", "வணக்கம்"
];

const ROLES = [
  "Backend Developer", "Frontend Developer", "Full Stack Developer", "Software Engineer", "YouTuber (Tech & Education)"
];

const STATS = [
  { label: "Years Experience", value: 1.5, suffix: "+" },
  { label: "Projects Completed", value: 20, suffix: "+" },
  { label: "Technologies", value: 8, suffix: "+" },
  { label: "Code Commits", value: 500, suffix: "+" },
];

// --- CUSTOM HOOKS ---
const useTypewriter = (words: string[], speed = 100, deleteSpeed = 50, pause = 2000) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(speed);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setText(current => isDeleting 
        ? fullText.substring(0, current.length - 1) 
        : fullText.substring(0, current.length + 1)
      );

      setTypingSpeed(isDeleting ? deleteSpeed : speed);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), pause);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(l => l + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, words, speed, deleteSpeed, pause, typingSpeed]);

  return text;
};

const useCountUp = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeVal = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(easeVal * end);
      if (progress < 1) animationFrameId = window.requestAnimationFrame(step);
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return count;
};

// --- SUB-COMPONENTS ---
const CounterItem: React.FC<{ label: string; value: number; suffix: string }> = ({ label, value, suffix }) => {
  const count = useCountUp(value, 2000);
  const isFloat = value % 1 !== 0;
  const displayValue = isFloat ? count.toFixed(1) : Math.floor(count);

  return (
    <div className="flex flex-col items-center justify-center p-2 relative group">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/10 blur-[40px] rounded-full opacity-0 dark:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
       <div className="relative z-10 text-center">
          <span className="text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight tabular-nums">
             {displayValue}<span className="text-gray-400 text-xl ml-0.5 align-top opacity-60">{suffix}</span>
          </span>
          <p className="text-[10px] md:text-xs font-medium uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mt-2 opacity-80">
            {label}
          </p>
       </div>
    </div>
  );
};

const SocialLink: React.FC<{ href: string; icon: React.ReactNode; label: string }> = ({ href, icon, label }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    aria-label={label}
    className="p-3 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-md"
  >
    {icon}
  </a>
);

// --- MAIN HERO COMPONENT ---
const Hero: React.FC = () => {
  const greetingText = useTypewriter(GREETINGS, 120, 60, 2500);
  const roleText = useTypewriter(ROLES, 80, 40, 2000);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-40 pb-20 overflow-hidden bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col justify-center">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left: Image (Profile) with Glow Feature */}
          <div className="order-1 relative shrink-0 animate-[fadeIn_0.8s_ease-out]">
             <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 group">
                
                {/* RECTIFIED FEATURE: White Backdrop Glow for Dark Mode */}
                <div className="absolute inset-0 bg-white/20 dark:bg-white/10 blur-[60px] md:blur-[110px] rounded-full opacity-0 dark:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                
                {/* Decorative Outer Ring */}
                <div className="absolute -inset-4 rounded-full border border-dashed border-gray-300 dark:border-gray-700 animate-[spin_20s_linear_infinite] group-hover:border-black dark:group-hover:border-white transition-colors duration-500"></div>
                
                {/* Image Container */}
                <div className="absolute inset-0 rounded-full overflow-hidden border-[6px] border-white dark:border-black shadow-2xl z-10">
                   <img 
                    src={aditya1}
                    alt="Aditya Kumar" 
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                </div>

                {/* Status Dot */}
                <div className="absolute bottom-5 right-5 w-7 h-7 bg-green-500 border-4 border-white dark:border-black rounded-full shadow-lg z-20 animate-pulse"></div>
             </div>
          </div>

          {/* Right: Text Content */}
          <div className="order-2 text-center md:text-left space-y-6 max-w-2xl animate-[slideUp_0.8s_ease-out]">
            
            <div className="h-8 flex items-center justify-center md:justify-start gap-3 text-xl md:text-2xl font-medium text-gray-500 dark:text-gray-400">
               <span className="wave inline-block origin-[70%_70%] animate-[wave_2.5s_infinite] text-3xl">👋</span>
               <span className="min-w-[100px] text-black dark:text-white font-semibold relative">
                 {greetingText} 
                 <span className="absolute -right-1 top-0 animate-blink">|</span>
               </span>
               <span>I'm</span>
            </div>
            
            <div className="relative inline-block">
                {/* Name Glow Effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/10 blur-[80px] rounded-full pointer-events-none -z-10 opacity-0 dark:opacity-100 transition-opacity duration-500"></div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-black dark:text-white leading-[1.1] mb-2 relative z-10">
                  Aditya Kumar
                </h1>
            </div>
            
            <div className="h-10 md:h-12 flex items-center justify-center md:justify-start text-lg md:text-2xl lg:text-3xl font-medium text-gray-600 dark:text-gray-300">
              <span className="text-gray-400 mr-2 opacity-50">&lt;</span>
              <span className="text-black dark:text-white font-semibold tracking-wide">
                {roleText}
              </span>
              <span className="ml-1 w-1 h-8 bg-black dark:bg-white animate-blink block"></span>
              <span className="text-gray-400 ml-2 opacity-50">/&gt;</span>
            </div>

            <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg max-w-lg mx-auto md:mx-0 leading-relaxed pt-2">
              Passionate about building scalable backend systems and creating educational tech content.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-6">
              <a 
                href="/pic/AdiRes.pdf"
                download="Aditya_Kumar_Resume.pdf"
                className="group w-full sm:w-auto px-8 py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3"
              >
                Download CV 
                <Download className="w-5 h-5 group-hover:animate-bounce" />
              </a>
              <a 
                href="#contact" 
                onClick={(e) => smoothScrollTo(e, '#contact')}
                className="group w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-gray-200 dark:border-gray-800 text-black dark:text-white font-bold rounded-full hover:border-black dark:hover:border-white hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-300 flex items-center justify-center gap-3"
              >
                Contact Me
                <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </a>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-6 pt-6 mt-4">
               <SocialLink href="https://www.linkedin.com/in/aditya-kumar-122370267/" icon={<Linkedin className="w-6 h-6" />} label="LinkedIn" />
               <SocialLink href="https://github.com/kaditya125" icon={<Github className="w-6 h-6" />} label="GitHub" />
               <SocialLink href="https://www.youtube.com/@AdiDecodedYT" icon={<Youtube className="w-6 h-6" />} label="YouTube Channel" />
               <SocialLink href="https://x.com/Kaditya125Kumar" icon={<Twitter className="w-6 h-6" />} label="Twitter" />
               <SocialLink href="https://www.instagram.com/kaditya_kishore/" icon={<Instagram className="w-6 h-6" />} label="Instagram" />
               <SocialLink href="https://www.facebook.com/biru.kumar.7923/" icon={<Facebook className="w-6 h-6" />} label="Facebook" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-24 md:mt-20 animate-[fadeInUp_1s_ease-out_1s_both]">
         <div className="border-t border-gray-100 dark:border-gray-800/50 pt-8 pb-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
               {STATS.map((stat, index) => (
                  <CounterItem key={index} label={stat.label} value={stat.value} suffix={stat.suffix} />
               ))}
            </div>
         </div>
      </div>
      
      <a 
        href="#about" 
        onClick={(e) => smoothScrollTo(e, '#about')}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-float cursor-pointer p-2 opacity-50 hover:opacity-100 transition-opacity"
      >
        <ChevronsDown className="w-6 h-6 text-black dark:text-white" />
      </a>
      
      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .animate-blink { animation: blink 1s step-end infinite; }
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          10%, 30%, 50% { transform: rotate(14deg); }
          20%, 40% { transform: rotate(-8deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Hero;