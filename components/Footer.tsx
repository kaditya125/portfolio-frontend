import React from 'react';
import { ChevronsUp, FacebookIcon, Github, Linkedin, Youtube, Twitter, Mail, Instagram } from 'lucide-react';
import { smoothScrollTo } from '../utils/scroll';
import VisitorCounter from './VisitorCounter';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/aditya-kumar-122370267/", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/kaditya125", label: "GitHub" },
    { icon: Youtube, href: "https://www.youtube.com/@AdiDecodedYT", label: "YouTube" },
    { icon: Twitter, href: "https://x.com/Kaditya125Kumar", label: "Twitter" },
    { icon: Instagram, href: "https://www.instagram.com/kaditya_kishore/", label: "Instagram" },
    { icon: Mail, href: "mailto:kaditya125.ak@gmail.com", label: "Email" },
    { icon: FacebookIcon, href: "https://www.facebook.com/biru.kumar.7923/", label: "Facebook" },
  ];

  return (
    <footer id="footer" className="relative py-12 bg-white dark:bg-black border-t border-gray-100 dark:border-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Identity Section */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="relative inline-block mb-3">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-20 bg-black/5 dark:bg-white/10 blur-[40px] rounded-full pointer-events-none -z-10"></div>
            <h2 className="text-2xl font-bold text-black dark:text-white tracking-tight">Aditya Kumar</h2>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium max-w-xs">
            Engineering scalable systems & digital stories.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-8">
          {socialLinks.map((social, index) => (
            <a 
              key={index}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-black dark:hover:text-white transition-all duration-300 hover:scale-110"
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
        
        {/* Quick Nav */}
        <div className="flex justify-center gap-6 md:gap-8 mb-8 text-sm font-medium text-gray-600 dark:text-gray-400 flex-wrap">
          <a href="#about" onClick={(e) => smoothScrollTo(e, '#about')} className="hover:text-black dark:hover:text-white transition-colors">About</a>
          <a href="#projects" onClick={(e) => smoothScrollTo(e, '#projects')} className="hover:text-black dark:hover:text-white transition-colors">Projects</a>
          <a href="#skills" onClick={(e) => smoothScrollTo(e, '#skills')} className="hover:text-black dark:hover:text-white transition-colors">Skills</a>
          <a href="#contact" onClick={(e) => smoothScrollTo(e, '#contact')} className="hover:text-black dark:hover:text-white transition-colors">Contact</a>
        </div>
        
        {/* Bottom Metadata Section */}
        <div className="border-t border-gray-100 dark:border-gray-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Side: Copyright & Tech Stack */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 dark:text-gray-600 text-[11px] mb-2 font-medium">
              &copy; {new Date().getFullYear()} Aditya Kumar. All rights reserved.
            </p>
            <p className="text-[9px] text-gray-300 dark:text-gray-700 flex items-center justify-center md:justify-start gap-1.5 uppercase tracking-widest font-bold">
              Built with React <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span> 
              Tailwind <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span> 
              Gemini AI <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span> 
              Grok AI
            </p>
          </div>

          {/* Right Side: Visitor Counter */}
          <div className="shrink-0 w-full md:w-auto flex justify-center md:justify-end">
            <VisitorCounter />
          </div>
        </div>
      </div>

      {/* Scroll Up Button */}
      <a 
        href="#home" 
        onClick={(e) => smoothScrollTo(e, '#home')}
        className="absolute top-8 right-8 md:right-12 p-2 bg-gray-100 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 rounded-full hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all shadow-sm"
      >
        <ChevronsUp className="w-5 h-5" />
      </a>
    </footer>
  );
};

export default Footer;