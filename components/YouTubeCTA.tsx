import React, { useState, useEffect } from 'react';
import { Youtube, ExternalLink, Users, Video } from 'lucide-react';

const YouTubeCTA: React.FC = () => {
  // 1. Add state to store the live count
  const [subs, setSubs] = useState<string>("...");

  // 2. Fetch data from your backend service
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
    <section className="py-12 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-transparent blur-2xl rounded-[2rem] opacity-0 dark:group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 p-6 md:p-10 bg-gray-50 dark:bg-gray-900/40 backdrop-blur-md border border-gray-100 dark:border-white/5 rounded-[2rem] transition-all duration-300 hover:border-red-600/30">
            
            <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              <div className="relative shrink-0">
                <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/20 transform group-hover:rotate-12 transition-transform duration-500">
                  <Youtube className="w-8 h-8 text-white" />
                </div>
                <div className="absolute inset-0 border border-red-600 rounded-2xl animate-ping opacity-20" />
              </div>

              <div className="space-y-1">
                <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white tracking-tight">
                  AdiDecoded <span className="text-red-600">Creator Hub</span>
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium max-w-xs">
                  Simplifying tech through deep-dives and tutorials.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-8 border-y md:border-y-0 md:border-x border-gray-100 dark:border-white/10 px-0 md:px-12 py-4 md:py-0">
              <div className="text-center">
                {/* 3. Updated this section to show the live {subs} count */}
                <p className="text-xl font-bold text-black dark:text-white flex items-center justify-center gap-2">
                   <Users className="w-4 h-4 text-red-600" /> {subs}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1 font-bold">Total Subscribers</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-black dark:text-white flex items-center justify-center gap-2">
                   <Video className="w-4 h-4 text-red-600" /> Tutorials
                </p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1 font-bold">Free Education</p>
              </div>
            </div>

            <div className="shrink-0 w-full md:w-auto">
              <a 
                href="https://www.youtube.com/@AdiDecodedYT" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-black text-sm transition-all duration-300 hover:bg-red-600 dark:hover:bg-red-600 hover:text-white group/btn"
              >
                SUBSCRIBE
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YouTubeCTA;