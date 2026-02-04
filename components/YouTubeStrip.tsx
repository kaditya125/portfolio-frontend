import React, { useState, useEffect } from 'react';
import { Youtube, Video, Users, ExternalLink } from 'lucide-react';

const YouTubeStrip: React.FC = () => {
  const [subs, setSubs] = useState<string>("..."); //

  useEffect(() => {
    fetch('https://portfolio-backend-xb6s.onrender.com/api/analytics/youtube-stats')
      .then(res => res.json())
      .then(data => {
        const count = parseInt(data.subscribers);
        // Format to 1.2K style if over 1000
        setSubs(count >= 1000 ? (count / 1000).toFixed(1) + 'K' : count.toString());
      })
      .catch(() => setSubs("Live")); // Fallback if API fails
  }, []);

  return (
    <a 
      href="https://www.youtube.com/@AdiDecodedYT" 
      target="_blank" 
      rel="noopener noreferrer"
      className="group relative flex items-center gap-3 md:gap-6 px-4 md:px-7 py-2.5 md:py-3.5 bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl md:rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(204,51,51,0.15)] overflow-hidden"
    >
      {/* Animated Gradient Background on Hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-red-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out" />

      {/* Brand Icon with "Pulse" Effect */}
      <div className="relative">
        <div className="absolute inset-0 bg-red-600 blur-md opacity-20 animate-pulse rounded-full" />
        <div className="relative p-2 md:p-2.5 bg-[#CC3333] rounded-xl shadow-lg group-hover:rotate-[-10deg] transition-transform duration-300">
          <Youtube className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </div>
      </div>

      {/* HQ Label - Ultra-wide tracking for premium feel */}
      <div className="hidden sm:flex flex-col items-start leading-none">
        <span className="text-[10px] md:text-xs font-black text-[#CC3333] tracking-[0.4em] uppercase">
          H Q
        </span>
        <div className="h-0.5 w-0 group-hover:w-full bg-[#CC3333] transition-all duration-500 mt-1" />
      </div>

      {/* Stats Divider */}
      <div className="flex items-center gap-4 md:gap-10 border-l border-gray-200 dark:border-white/10 pl-4 md:pl-8">
        {/* Subs Section */}
        <div className="flex flex-col items-center group-hover:translate-y-[-2px] transition-transform duration-300">
          <span className="text-sm md:text-lg font-black text-gray-800 dark:text-white tabular-nums leading-none">
            {subs}
          </span>
          <span className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
            Subs
          </span>
        </div>
        
        {/* Tutorials Section */}
        <div className="flex items-center gap-2 group-hover:translate-y-[-2px] transition-transform duration-300 delay-75">
          <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center">
            <Video className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#CC3333] opacity-80" />
          </div>
          <span className="text-[9px] md:text-[11px] font-black text-gray-400 dark:text-gray-300 uppercase tracking-[0.15em] hidden xs:inline">
            Tutorials
          </span>
        </div>
      </div>

      {/* Subtle External Link Indicator */}
      <ExternalLink className="w-3 h-3 text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
    </a>
  );
};

export default YouTubeStrip;