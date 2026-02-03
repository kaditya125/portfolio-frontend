import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Star, Zap, BookOpen, MapPin } from 'lucide-react';

// Asset Imports
import aditya2 from "./pic/aditya1.png";
import ugcLogo from './pic/ucg.jpg'; 
import jnuLogo from './pic/JNU.png'; 
import patnaLogo from './pic/Patna.png'; 
import tcsLogo from './pic/tcs.png';

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  const cardHover = {
    y: -8,
    scale: 1.01,
    transition: { type: "spring", stiffness: 400, damping: 17 }
  };

  return (
    <section id="about" className="relative py-16 bg-white dark:bg-black text-black dark:text-white min-h-screen flex flex-col justify-center overflow-hidden transition-colors duration-500">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 dark:bg-blue-500/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left: Profile Image Section with Zoom-Out & Color Effect */}
          <div className="w-full lg:w-1/3 flex justify-center lg:sticky lg:top-24">
            <div className="relative group cursor-crosshair">
              <div className="absolute -inset-2 bg-gray-100 dark:bg-white/5 rounded-[2.5rem] rotate-3 transition-transform group-hover:rotate-0 duration-500" />
              <motion.div 
                className="relative w-72 h-96 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-gray-900 z-10 bg-gray-200"
                whileHover={{ scale: 0.92 }} // Zoom out effect
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <motion.img 
                  src={aditya2}
                  alt="Aditya Kumar" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                />
              </motion.div>
            </div>
          </div>

          {/* Right: Descriptive Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full lg:w-2/3 space-y-10"
          >
            {/* Bio Section */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-3xl font-black tracking-tight flex items-center gap-3">
                Aditya Kumar 
                <motion.span animate={{ rotate: [0, 15, -15, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="inline-block">👋</motion.span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed text-justify font-medium">
                I am a driven <span className="text-black dark:text-white font-bold underline decoration-blue-500/30 underline-offset-4">Software Engineer</span> currently at <span className="font-bold">Tata Consultancy Services</span>. Specialized in architecting <span className="text-black dark:text-white font-bold">scalable systems</span> that handle high-velocity data while maintaining pixel-perfect performance.
              </p>
            </motion.div>

            {/* Experience Card */}
            <motion.div 
              variants={itemVariants}
              whileHover={cardHover}
              className="p-6 rounded-[2rem] bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/10 group shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-5 h-5 text-blue-500" />
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Professional Experience</h4>
              </div>
              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-white p-2 shadow-sm shrink-0 border border-gray-100 flex items-center justify-center">
                  <img src={tcsLogo} alt="TCS" className="w-full h-full object-contain" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h5 className="font-black text-xl group-hover:text-blue-500 transition-colors">Software Engineer</h5>
                    <span className="text-[10px] font-black bg-black dark:bg-white text-white dark:text-black px-3 py-1 rounded-full uppercase">1.5+ Years</span>
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wide">TCS • 2024 – Present</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {['Enterprise Scalability', 'High-performance Backend', 'Reactive UI Systems', 'API Architecture'].map((pt, i) => (
                      <motion.li key={i} whileHover={{ x: 5 }} className="flex gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">
                        <Zap className="w-3 h-3 text-yellow-500 shrink-0" /> {pt}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Academic Grid */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="flex items-center gap-3 pl-2">
                <GraduationCap className="w-5 h-5 text-purple-500" />
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Academic Journey</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* UGC NET Card */}
                <motion.div 
                  whileHover={cardHover}
                  className="p-5 bg-black dark:bg-zinc-900 border border-white/10 text-white rounded-2xl flex flex-col gap-4 shadow-lg group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white p-1.5 shrink-0 flex items-center justify-center">
                      <img src={ugcLogo} className="w-full h-full object-contain" alt="UGC" />
                    </div>
                    <div>
                      <h5 className="font-black text-[12px] uppercase">UGC NET Qualified</h5>
                      <p className="text-[9px] opacity-70 font-bold uppercase">Comp. Science • 2024</p>
                    </div>
                  </div>
                  <p className="text-[11px] font-medium text-gray-400 leading-relaxed border-t border-white/10 pt-3 group-hover:text-gray-200 transition-colors">
                    Qualified for Assistant Professor & PhD eligibility. Specialized in Operating Systems, Database Management, and Theory of Computation.
                  </p>
                </motion.div>

                {/* JNU Card */}
                <motion.div 
                  whileHover={cardHover}
                  className="p-5 bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/10 rounded-2xl group flex flex-col gap-4"
                >
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white p-1 shrink-0 shadow-sm flex items-center justify-center">
                      <img src={jnuLogo} className="w-full h-full object-contain" alt="JNU" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between">
                        <h5 className="font-black text-[12px] group-hover:text-purple-500 transition-colors">MCA • JNU</h5>
                        <span className="text-[11px] font-black italic">72%</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 bg-yellow-500/10 text-yellow-600 px-2 py-0.5 rounded text-[9px] font-black uppercase mt-1 border border-yellow-500/20">
                        <Award className="w-3 h-3" /> AIR 18 Entrance
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-white/10 pt-3">
                    Master of Computer Applications from Jawaharlal Nehru University. Focus on Data Structures, Algorithms, and Software Engineering.
                  </p>
                </motion.div>

                {/* Patna College Card */}
                <motion.div 
                  whileHover={cardHover}
                  className="p-5 bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/10 rounded-2xl group flex flex-col gap-4"
                >
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white p-1 shrink-0 shadow-sm flex items-center justify-center">
                      <img src={patnaLogo} className="w-full h-full object-contain" alt="Patna" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between">
                        <h5 className="font-black text-[12px] group-hover:text-blue-500 transition-colors">B.Sc. CS • Patna</h5>
                        <span className="text-[11px] font-black italic">79.83%</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-600 px-2 py-0.5 rounded text-[9px] font-black uppercase mt-1 border border-blue-500/20">
                        <Star className="w-3 h-3" /> 99.84 %ile
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-white/10 pt-3">
                    B.Sc. in Computer Science at Patna Science College. Ranked top in entrance examinations with record percentile scores.
                  </p>
                </motion.div>

                {/* Foundation */}
                <motion.div 
                  whileHover={cardHover}
                  className="p-5 bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/10 rounded-2xl flex flex-col justify-center gap-3"
                >
                  <div className="flex items-center gap-2 mb-1">
                     <BookOpen className="w-3 h-3 text-gray-400" />
                     <span className="text-[10px] font-black uppercase text-gray-400">Early Education</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase">
                      <span className="text-gray-500">12th • A.N. College</span>
                      <span className="text-black dark:text-white">76.2%</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-black uppercase border-t border-gray-200 dark:border-white/10 pt-2">
                      <span className="text-gray-500">10th • Cambridge Public</span>
                      <span className="text-black dark:text-white">10 CGPA</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 pt-1">
                    <MapPin className="w-2.5 h-2.5" /> Patna, Bihar
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;