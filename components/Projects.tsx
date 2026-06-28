import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, ArrowRight, ChevronsDown, 
  Share2, Twitter, Linkedin, Mail, Link as LinkIcon, 
  Check, LayoutGrid, List, Loader2, Code2, 
  ExternalLink, Sparkles, Bot, X 
} from 'lucide-react';
import { Project, BackendProject } from '../types';
import { useViewMode } from '../context/ViewModeContext';
import { smoothScrollTo } from '../utils/scroll';
import { generateProjectExplanation } from '../services/aiService';
import Typewriter from './Typewriter'; 
import YouTubeStrip from './YouTubeStrip';
import VisitorCounter from './VisitorCounter'; // Import it here

// --- MOCK DATABASE ---
const ALL_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'MERN Restaurant Platform',
    description: 'Developed a full-stack web application for a restaurant using the MERN stack. Designed server-side components with Node.js and Express.js for efficient database communication and enhanced customer experience.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: 'https://picsum.photos/id/42/600/400', 
    demoUrl: '#',
    repoUrl: '#',
    features: ['Server-side Components', 'MongoDB Database', 'Full Stack Architecture']
  },
  {
    id: 2,
    title: 'Weather-IO',
    description: 'A visually appealing location search web application providing real-time weather updates. Built with modern JavaScript and modular coding practices to ensure scalability.',
    tags: ['JavaScript', 'HTML', 'CSS', 'API'],
    image: 'https://picsum.photos/id/164/600/400',
    demoUrl: '#',
    repoUrl: '#',
    features: ['Real-time Weather', 'Location Search', 'Modular Code']
  },
  {
    id: 3,
    title: 'E-Commerce Backend',
    description: 'Scalable REST API for an online store. Features include JWT authentication, stripe payment gateway integration, and role-based access control.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Redis'],
    image: 'https://picsum.photos/id/1/600/400',
    demoUrl: '#',
    repoUrl: '#',
    features: ['JWT Auth', 'Stripe Payments', 'Redis Caching']
  },
  {
    id: 4,
    title: 'Realtime Chat App',
    description: 'High-performance chat application using WebSockets. Supports private messaging, group rooms, and message persistence.',
    tags: ['Socket.io', 'React', 'Tailwind', 'Node.js'],
    image: 'https://picsum.photos/id/3/600/400',
    demoUrl: '#',
    repoUrl: '#',
    features: ['Real-time', 'Typing indicators', 'Read receipts']
  },
  {
    id: 5,
    title: 'Personal Portfolio',
    description: 'Developed a sophisticated Personal Portfolio website using React, Framer Motion, and Tailwind CSS for seamless UX.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    image: 'https://picsum.photos/id/119/600/400',
    demoUrl: 'https://my-portfolio-beta-two-19.vercel.app',
    repoUrl: '#',
    isOriginal: true,
    features: ['Responsive Design', 'Seamless UX', 'Personal Branding']
  }
];

// --- SIMULATED API CALL ---
const fetchProjectsFromBackend = async (page: number, limit: number, category: string): Promise<{ data: Project[], total: number }> => {
  try {
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
    const res = await fetch(`${API_BASE_URL}/api/projects`);
    if (!res.ok) throw new Error("Failed to fetch projects");
    
    const json = await res.json();
    const allProjects: Project[] = json.projects.map((p: BackendProject) => ({
      id: p._id,
      title: p.name,
      description: p.description,
      tags: p.techStack,
      image: `https://picsum.photos/seed/${p._id}/600/400`,
      demoUrl: p.liveUrl || '#',
      repoUrl: p.repoUrl || '#',
      features: []
    }));

    let filteredProjects = allProjects;
    if (category !== 'All') {
      filteredProjects = allProjects.filter(project => 
        project.tags.some(tag => tag.toLowerCase() === category.toLowerCase())
      );
    }
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filteredProjects.slice(start, end);
    return { data, total: filteredProjects.length };
  } catch (error) {
    console.error("Error fetching projects from backend, falling back to mock data:", error);
    let filteredProjects = ALL_PROJECTS;
    if (category !== 'All') {
      filteredProjects = ALL_PROJECTS.filter(project => 
        project.tags.some(tag => tag.toLowerCase() === category.toLowerCase())
      );
    }
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filteredProjects.slice(start, end);
    return { data, total: filteredProjects.length };
  }
};

// --- SUB-COMPONENTS ---

const SwipeGuide = () => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-50 pointer-events-none"
  >
    <motion.div 
      animate={{ x: [-20, 20, -20] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      className="p-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-full shadow-xl border border-blue-200 dark:border-blue-900"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-500">
        <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>
      </svg>
    </motion.div>
    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-white/50 dark:bg-black/50 px-2 py-1 rounded">Swipe to browse</span>
  </motion.div>
);

const ProjectCardDetailed: React.FC<{ project: Project; onExplain: (p: Project) => void }> = ({ project, onExplain }) => {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const shareUrl = project.demoUrl && project.demoUrl !== '#' ? project.demoUrl : window.location.href;
  const shareText = `Check out ${project.title} by Aditya Kumar`;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsShareOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = [
    { icon: Twitter, href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, color: 'hover:text-[#1DA1F2]' },
    { icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, color: 'hover:text-[#0A66C2]' },
    { icon: Mail, href: `mailto:?subject=${encodeURIComponent(project.title)}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`, color: 'hover:text-red-500' },
  ];

  return (
    <div className="group relative bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden border border-gray-200 dark:border-gray-800 flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accentPrimary/20">
      {/* Rectified Image Height for Mobile Impact */}
      <div className="relative h-60 md:h-48 shrink-0 overflow-hidden">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[10px] font-black text-green-500 bg-white/95 dark:bg-black/80 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-white/20">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> VERIFIED
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl md:text-xl font-black text-black dark:text-white mb-2 leading-tight">{project.title}</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm leading-relaxed line-clamp-4 md:line-clamp-3">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-8 mt-auto">
          {project.tags.slice(0, 3).map(tag => (
            <span key={tag} className="px-3 py-1.5 bg-gray-50 dark:bg-gray-800/50 text-[10px] font-bold rounded-xl text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-gray-800">{tag}</span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-6">
          <button 
            onClick={(e) => { e.stopPropagation(); onExplain(project); }}
            className="flex items-center gap-2 text-xs font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-5 py-3 rounded-2xl active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4" /> Insight
          </button>
          
          <div className="flex items-center gap-1">
             <a href={project.repoUrl} target="_blank" rel="noreferrer" className="p-3 text-gray-400 hover:text-black dark:hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
             <a href={project.demoUrl} target="_blank" rel="noreferrer" className="p-3 text-gray-400 hover:text-black dark:hover:text-white transition-colors"><ExternalLink className="w-6 h-6" /></a>
             
             <div className="relative" ref={menuRef}>
               <button onClick={() => setIsShareOpen(!isShareOpen)} className="p-3 text-gray-400 hover:text-black dark:hover:text-white"><Share2 className="w-6 h-6" /></button>
               <AnimatePresence>
                 {isShareOpen && (
                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute bottom-full right-0 mb-4 p-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 flex gap-2 z-50">
                     {shareLinks.map((link, i) => (
                       <a key={i} href={link.href} target="_blank" rel="noreferrer" className={`p-2 transition-colors ${link.color}`}><link.icon className="w-4 h-4" /></a>
                     ))}
                     <button onClick={handleCopy} className={`p-2 ${copied ? 'text-green-500' : 'text-gray-400'}`}>{copied ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}</button>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectCardCompact: React.FC<{ project: Project; onExplain: (p: Project) => void }> = ({ project, onExplain }) => (
    <div className="group bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-800 hover:border-accentPrimary dark:hover:border-accentPrimary transition-all duration-300 flex items-center justify-between gap-4 hover:-translate-y-1 hover:shadow-lg hover:shadow-accentPrimary/10">
        <div className="flex items-center gap-4 min-w-0">
            <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl shrink-0">
               <Code2 className="w-6 h-6 text-black dark:text-white" />
            </div>
            <div className="truncate">
                <h3 className="font-bold text-black dark:text-white truncate">{project.title}</h3>
                <p className="text-xs text-gray-500 truncate">{project.tags.join(' • ')}</p>
            </div>
        </div>
        <button onClick={() => onExplain(project)} className="p-2 text-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Sparkles className="w-4 h-4" />
        </button>
    </div>
);

// --- MAIN COMPONENT ---

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const { isCompact, setIsCompact } = useViewMode();
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [explainingProject, setExplainingProject] = useState<Project | null>(null);
  const [explanation, setExplanation] = useState('');
  const [isExplaining, setIsExplaining] = useState(false);

  const uniqueCategories = useMemo(() => {
    const tags = new Set<string>();
    tags.add('All');
    ALL_PROJECTS.forEach(p => p.tags.forEach(t => tags.add(t)));
    return Array.from(tags);
  }, []);

  const loadProjects = async (pageNum: number, category: string, reset: boolean = false) => {
    setLoading(true);
    const { data, total } = await fetchProjectsFromBackend(pageNum, 6, category);
    if (reset) setProjects(data);
    else setProjects(prev => [...prev, ...data]);
    setHasMore(reset ? data.length < total : (projects.length + data.length) < total);
    setLoading(false);
  };

  useEffect(() => { loadProjects(1, 'All', true); }, []);

  const handleFilterChange = (cat: string) => {
    if (cat === activeCategory) return;
    setActiveCategory(cat);
    setPage(1);
    loadProjects(1, cat, true);
  };

  const handleSwipe = (id: number) => {
    setProjects((prev) => {
      const index = prev.findIndex(p => p.id === id);
      const newArr = [...prev];
      const [item] = newArr.splice(index, 1);
      newArr.push(item);
      return newArr;
    });
  };

  const handleExplain = async (project: Project) => {
    setExplainingProject(project);
    setIsExplaining(true);
    setExplanation('');
    try {
      const res = await generateProjectExplanation(project);
      setExplanation(res);
    } catch {
      setExplanation("I encountered an error while analyzing the project.");
    } finally {
      setIsExplaining(false);
    }
  };

  return (
    <section id="projects" className="relative py-24 bg-white dark:bg-black transition-colors duration-300 overflow-hidden min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-end md:items-center justify-between mb-12 gap-6">
          <div className="w-full md:w-auto">
          <p className="text-gray-600 dark:text-gray-400 text-lg font-medium mb-2">Showcase</p>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white tracking-tight">Project Stack</h2>
          </div>
          <div className="w-fit">
                  <YouTubeStrip />
                
                </div>
          <div className="hidden md:flex bg-gray-100 dark:bg-gray-900 p-1.5 rounded-2xl border border-gray-200 dark:border-gray-800">
            <button onClick={() => setIsCompact(false)} className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${!isCompact ? 'bg-white dark:bg-gray-800 shadow-xl text-black dark:text-white' : 'text-gray-500'}`}><LayoutGrid className="w-4 h-4" /> Detailed</button>
            <button onClick={() => setIsCompact(true)} className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${isCompact ? 'bg-white dark:bg-gray-800 shadow-xl text-black dark:text-white' : 'text-gray-500'}`}><List className="w-4 h-4" /> Compact</button>
          </div>
        </div>

        {/* MOBILE VIEW: Extra Large Rectified Size */}
        <div className="md:hidden relative h-[700px] w-full flex flex-col items-center">
            {projects.length > 0 ? (
                <div className="relative w-full h-[620px] flex items-center justify-center">
                    <AnimatePresence mode="popLayout">
                        {projects.slice(0, 3).map((project, index) => (
                            <motion.div
                                key={project.id}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 100) handleSwipe(project.id); }}
                                // Rectified: 96% width and 420px max width
                                className="absolute w-[96%] max-w-[420px] h-full touch-none"
                                style={{ zIndex: 10 - index }}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{
                                    scale: 1 - index * 0.05,
                                    y: index * 16,
                                    opacity: 1 - index * 0.2,
                                    rotate: index === 0 ? 0 : index % 2 === 0 ? 1.5 : -1.5,
                                }}
                                exit={{ x: 500, opacity: 0, rotate: 20 }}
                                transition={{ type: "spring", stiffness: 280, damping: 25 }}
                            >
                                {index === 0 && <SwipeGuide />}
                                <ProjectCardDetailed project={project} onExplain={handleExplain} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            ) : !loading && <div className="text-gray-500">No projects match the criteria.</div>}
            
            <div className="flex gap-2.5 mt-8">
                {projects.slice(0, 5).map((_, i) => (
                    <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === 0 ? 'w-10 bg-blue-600' : 'w-2 bg-gray-200 dark:bg-gray-800'}`} />
                ))}
            </div>
        </div>

        {/* DESKTOP VIEW */}
        <div className={`hidden md:grid ${!isCompact ? 'grid-cols-2 lg:grid-cols-3 gap-10' : 'flex flex-col gap-4'}`}>
          {projects.map((project) => (
            <div key={project.id}>
              {!isCompact ? <ProjectCardDetailed project={project} onExplain={handleExplain} /> : <ProjectCardCompact project={project} onExplain={handleExplain} />}
            </div>
          ))}
        </div>

        {!loading && hasMore && (
          <div className="hidden md:flex justify-center mt-20">
            <button onClick={() => { setPage(p => p+1); loadProjects(page + 1, activeCategory); }} className="group flex items-center gap-2 px-10 py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-bold hover:scale-105 transition-all shadow-xl">
               Explore More <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>

      {/* AI Modal */}
      <AnimatePresence>
        {explainingProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setExplainingProject(null)} />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="bg-white dark:bg-gray-900 w-full max-w-2xl rounded-[3rem] shadow-2xl relative flex flex-col overflow-hidden border border-white/10">
              <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-950/50">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20"><Bot className="w-6 h-6 text-white" /></div>
                    <div>
                        <h3 className="font-black text-xl dark:text-white">AI Analysis</h3>
                        <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{explainingProject.title}</p>
                    </div>
                </div>
                <button onClick={() => setExplainingProject(null)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"><X className="w-6 h-6 dark:text-white" /></button>
              </div>
              <div className="flex-grow overflow-y-auto p-10 min-h-[300px]">
                {isExplaining ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
                        <p className="text-gray-500 font-bold animate-pulse tracking-widest uppercase text-xs">Architecting Insight...</p>
                    </div>
                ) : <Typewriter text={explanation} speed={15} />}
              </div>
              <div className="p-8 bg-gray-50 dark:bg-gray-950/50 flex justify-end">
                <button onClick={() => setExplainingProject(null)} className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-black shadow-xl active:scale-95 transition-all">GOT IT</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <a href="#testimonials" onClick={(e) => smoothScrollTo(e, '#testimonials')} className="absolute bottom-10 right-10 p-4 bg-black dark:bg-white rounded-full shadow-2xl hover:scale-110 transition-transform hidden md:flex">
        <ChevronsDown className="w-6 h-6 text-white dark:text-black animate-bounce" />
      </a>
    </section>
  );
};

export default Projects;