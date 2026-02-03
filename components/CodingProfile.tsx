import React from 'react';
import { ChevronsDown, LayoutGrid, List, ExternalLink, Code2, Database, Terminal } from 'lucide-react';
import { useViewMode } from '../context/ViewModeContext';
import { smoothScrollTo } from '../utils/scroll';

const CODING_PROFILES = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/kaditya125_kishore/",
    icon: "https://cdn.simpleicons.org/leetcode/FFA116",
    role: "Data Structures & Algorithms",
    description: "Focus on complex algorithmic problem solving and optimization techniques.",
    colorClass: "group-hover:text-[#FFA116]",
    bgHover: "group-hover:bg-[#FFA116]/5",
    borderHover: "group-hover:border-[#FFA116]/30",
    TypeIcon: Code2
  },
  {
    name: "GeeksforGeeks",
    url: "https://www.geeksforgeeks.org/profile/kadityasxq5",
    icon: "https://cdn.simpleicons.org/geeksforgeeks/298D35",
    role: "DSA & Core Concepts",
    description: "Comprehensive practice on fundamental computer science concepts and coding challenges.",
    colorClass: "group-hover:text-[#298D35]",
    bgHover: "group-hover:bg-[#298D35]/5",
    borderHover: "group-hover:border-[#298D35]/30",
    TypeIcon: Terminal
  },
  {
    name: "HackerRank",
    url: "https://www.hackerrank.com/profile/kaditya125_ak",
    icon: "https://cdn.simpleicons.org/hackerrank/2EC866",
    role: "SQL & Problem Solving",
    description: "Specialized practice in database management, SQL queries, and logic building.",
    colorClass: "group-hover:text-[#2EC866]",
    bgHover: "group-hover:bg-[#2EC866]/5",
    borderHover: "group-hover:border-[#2EC866]/30",
    TypeIcon: Database
  }
];

const CodingProfile: React.FC = () => {
  const { isCompact, setIsCompact } = useViewMode();

  return (
    <section id="coding-profile" className="relative py-24 bg-white dark:bg-black min-h-screen flex flex-col justify-center transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-end md:items-center justify-between mb-12 gap-4">
             <div className="text-left">
                <p className="text-gray-600 dark:text-gray-400 text-lg font-medium mb-2">Problem Solving</p>
                <div className="relative inline-block">
                    {/* Spotlight Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-32 bg-white/10 blur-[60px] rounded-full pointer-events-none -z-10 opacity-0 dark:opacity-100 transition-opacity duration-500"></div>
                    <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3 text-black dark:text-white relative z-10">
                        Coding Profiles
                    </h2>
                </div>
             </div>

             <div className="bg-gray-100 dark:bg-gray-900 p-1 rounded-full border border-gray-200 dark:border-gray-800 flex items-center shadow-sm shrink-0">
                <button 
                    onClick={() => setIsCompact(false)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        !isCompact 
                        ? 'bg-white dark:bg-gray-800 text-black dark:text-white shadow-sm' 
                        : 'text-gray-500 hover:text-black dark:hover:text-white'
                    }`}
                >
                    <LayoutGrid className="w-4 h-4" />
                    <span className="hidden sm:inline">Detailed</span>
                </button>
                <button 
                    onClick={() => setIsCompact(true)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        isCompact 
                        ? 'bg-white dark:bg-gray-800 text-black dark:text-white shadow-sm' 
                        : 'text-gray-500 hover:text-black dark:hover:text-white'
                    }`}
                >
                    <List className="w-4 h-4" />
                    <span className="hidden sm:inline">Compact</span>
                </button>
             </div>
        </div>

        {/* Profiles Grid */}
        <div className={`grid ${isCompact ? 'grid-cols-1 md:grid-cols-3 gap-4' : 'grid-cols-1 md:grid-cols-3 gap-8'} transition-all duration-500`}>
          {CODING_PROFILES.map((profile) => (
             <a 
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${profile.name} profile`}
                className={`group relative flex flex-col border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden transition-all duration-300 ${
                    isCompact ? 'p-4 hover:shadow-md' : 'p-8 hover:shadow-xl'
                } ${profile.borderHover} ${profile.bgHover} bg-white dark:bg-gray-900`}
             >
                <div className={`flex ${isCompact ? 'items-center gap-4' : 'flex-col gap-6'} relative z-10`}>
                    
                    {/* Header: Icon + Name */}
                    <div className={`flex items-center gap-3 ${isCompact ? '' : 'mb-2'}`}>
                        <div className={`p-2 rounded-lg bg-gray-50 dark:bg-gray-800 group-hover:bg-white dark:group-hover:bg-black transition-colors`}>
                             <img src={profile.icon} alt={profile.name} className="w-6 h-6" />
                        </div>
                        <h3 className={`font-bold text-black dark:text-white ${isCompact ? 'text-base' : 'text-xl'} ${profile.colorClass} transition-colors`}>
                            {profile.name}
                        </h3>
                         {isCompact && (
                             <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-black dark:group-hover:text-white ml-auto transition-colors" />
                         )}
                    </div>

                    {/* Content (Detailed only) */}
                    {!isCompact && (
                        <div className="space-y-4">
                            <div>
                                <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                    <profile.TypeIcon className="w-4 h-4 text-gray-500" />
                                    {profile.role}
                                </h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                                    {profile.description}
                                </p>
                            </div>
                            
                            <div className="pt-4 mt-auto border-t border-gray-100 dark:border-gray-800 flex items-center text-sm font-medium text-gray-500 group-hover:text-black dark:group-hover:text-white transition-colors">
                                View Profile <ExternalLink className="w-4 h-4 ml-2" />
                            </div>
                        </div>
                    )}
                </div>
             </a>
          ))}
        </div>
      </div>
      
       {/* Scroll Down Button */}
      <a 
        href="#projects" 
        onClick={(e) => smoothScrollTo(e, '#projects')}
        className="absolute bottom-8 right-8 md:right-12 animate-float cursor-pointer p-2 hover:opacity-80 transition-opacity"
      >
        <ChevronsDown className="w-8 h-8 text-black dark:text-white transition-colors" />
      </a>
    </section>
  );
};

export default CodingProfile;