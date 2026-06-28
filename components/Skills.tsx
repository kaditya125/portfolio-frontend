import React from 'react';
import { Code, Terminal, BookOpen, Lightbulb, Languages, ChevronsDown, LayoutGrid, List } from 'lucide-react';
import { useViewMode } from '../context/ViewModeContext';
import { smoothScrollTo } from '../utils/scroll';

const Skills: React.FC = () => {
  const { isCompact, setIsCompact } = useViewMode();

  return (
    <section id="skills" className="relative py-24 bg-white dark:bg-black min-h-screen flex flex-col justify-center transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section - Flexbox Layout (Matches Projects) */}
        <div className="flex flex-row items-end md:items-center justify-between mb-12 gap-4">
            {/* Left Side: Text Content */}
            <div className="text-left">
                 <p className="text-gray-600 dark:text-gray-400 text-lg font-medium mb-2">My Expertise</p>
                 
                 <div className="relative inline-block">
                     {/* Spotlight Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 blur-[60px] rounded-full pointer-events-none -z-10 opacity-0 dark:opacity-100 transition-opacity duration-500"></div>
                    <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white relative z-10">Skills</h2>
                </div>
            </div>
            
            {/* Right Side: Toggle Control */}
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

        <div className={`grid ${isCompact ? 'grid-cols-2 md:grid-cols-4' : 'md:grid-cols-2'} gap-6 mb-6 transition-all duration-500`}>
          
          {/* Programming Languages */}
          <div className={`border border-black dark:border-gray-600 rounded-lg ${isCompact ? 'p-4 flex flex-col items-center text-center justify-center' : 'p-6'} bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-accentPrimary/20 dark:hover:shadow-[0_0_25px_rgba(79,70,229,0.3)] hover:border-accentPrimary dark:hover:border-accentPrimary transition-all duration-300 ease-in-out cursor-default`}>
            <div className={`flex items-center gap-3 ${isCompact ? 'mb-1' : 'mb-3'}`}>
              <Code className={`${isCompact ? 'w-5 h-5' : 'w-6 h-6'} text-black dark:text-white`} />
              <h3 className={`${isCompact ? 'text-sm' : 'text-xl'} font-bold text-black dark:text-white`}>Programming Languages</h3>
            </div>
            {!isCompact && (
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed animate-[fadeIn_0.3s_ease-out]">
                JAVA, C, HTML, CSS, JavaScript, SQL, React Js, Python
              </p>
            )}
          </div>

          {/* Developer Tools */}
          <div className={`border border-black dark:border-gray-600 rounded-lg ${isCompact ? 'p-4 flex flex-col items-center text-center justify-center' : 'p-6'} bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-accentPrimary/20 dark:hover:shadow-[0_0_25px_rgba(79,70,229,0.3)] hover:border-accentPrimary dark:hover:border-accentPrimary transition-all duration-300 ease-in-out cursor-default`}>
            <div className={`flex items-center gap-3 ${isCompact ? 'mb-1' : 'mb-3'}`}>
              <Terminal className={`${isCompact ? 'w-5 h-5' : 'w-6 h-6'} text-black dark:text-white`} />
              <h3 className={`${isCompact ? 'text-sm' : 'text-xl'} font-bold text-black dark:text-white`}>Developer Tools</h3>
            </div>
            {!isCompact && (
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed animate-[fadeIn_0.3s_ease-out]">
                Visual Studio, GitHub, MySQL
              </p>
            )}
          </div>

          {/* Courses */}
          <div className={`border border-black dark:border-gray-600 rounded-lg ${isCompact ? 'p-4 flex flex-col items-center text-center justify-center' : 'p-6'} bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-accentPrimary/20 dark:hover:shadow-[0_0_25px_rgba(79,70,229,0.3)] hover:border-accentPrimary dark:hover:border-accentPrimary transition-all duration-300 ease-in-out cursor-default`}>
            <div className={`flex items-center gap-3 ${isCompact ? 'mb-1' : 'mb-3'}`}>
              <BookOpen className={`${isCompact ? 'w-5 h-5' : 'w-6 h-6'} text-black dark:text-white`} />
              <h3 className={`${isCompact ? 'text-sm' : 'text-xl'} font-bold text-black dark:text-white`}>Courses</h3>
            </div>
            {!isCompact && (
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed animate-[fadeIn_0.3s_ease-out]">
                Object-Oriented Programming, Data Structures and Algorithms, DBMS, OS, CA, Computer Networks, Machine learning, NLP, Cloud-Computing
              </p>
            )}
          </div>

          {/* Soft skills */}
          <div className={`border border-black dark:border-gray-600 rounded-lg ${isCompact ? 'p-4 flex flex-col items-center text-center justify-center' : 'p-6'} bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-accentPrimary/20 dark:hover:shadow-[0_0_25px_rgba(79,70,229,0.3)] hover:border-accentPrimary dark:hover:border-accentPrimary transition-all duration-300 ease-in-out cursor-default`}>
             <div className={`flex items-center gap-3 ${isCompact ? 'mb-1' : 'mb-3'}`}>
              <Lightbulb className={`${isCompact ? 'w-5 h-5' : 'w-6 h-6'} text-black dark:text-white`} />
              <h3 className={`${isCompact ? 'text-sm' : 'text-xl'} font-bold text-black dark:text-white`}>Soft skills</h3>
            </div>
            {!isCompact && (
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed animate-[fadeIn_0.3s_ease-out]">
                Effective Communication, Analytical Problem Solving, Adaptability to new Technologies, Team collaboration and Time management
              </p>
            )}
          </div>

          {/* Language (integrated into grid if compact, or separate) */}
           <div className={`border border-black dark:border-gray-600 rounded-lg ${isCompact ? 'p-4 flex flex-col items-center text-center justify-center col-span-2 md:col-span-4' : 'hidden'} bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-accentPrimary/20 dark:hover:shadow-[0_0_25px_rgba(79,70,229,0.3)] hover:border-accentPrimary dark:hover:border-accentPrimary transition-all duration-300 ease-in-out cursor-default`}>
             <div className="flex items-center gap-2">
              <Languages className="w-5 h-5 text-black dark:text-white" />
              <h3 className="text-sm font-bold text-black dark:text-white">Languages: Hindi (Native), English (Professional)</h3>
            </div>
          </div>

        </div>

        {/* Language - Centered (Detailed View) */}
        {!isCompact && (
          <div className="max-w-md mx-auto animate-[fadeIn_0.3s_ease-out]">
            <div className="border border-black dark:border-gray-600 rounded-lg p-6 text-center bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-accentPrimary/20 dark:hover:shadow-[0_0_25px_rgba(79,70,229,0.3)] hover:border-accentPrimary dark:hover:border-accentPrimary transition-all duration-300 ease-in-out cursor-default">
               <div className="flex items-center justify-center gap-3 mb-3">
                <Languages className="w-6 h-6 text-black dark:text-white" />
                <h3 className="text-xl font-bold text-black dark:text-white">Language</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                Hindi (Native), English (Professional)
              </p>
            </div>
          </div>
        )}

      </div>

       {/* Scroll Down Button */}
      <a 
        href="#coding-profile" 
        onClick={(e) => smoothScrollTo(e, '#coding-profile')}
        className="absolute bottom-8 right-8 md:right-12 animate-float cursor-pointer p-2 hover:opacity-80 transition-opacity"
      >
        <ChevronsDown className="w-8 h-8 text-black dark:text-white transition-colors" />
      </a>
    </section>
  );
};

export default Skills;