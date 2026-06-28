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
        <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-center">
          
          {/* Left: Profile Image Section with Zoom-Out & Color Effect */}
          <div className="w-full lg:w-1/3 flex justify-center">
            <div className="relative group cursor-crosshair w-full max-w-[340px]">
              <div className="absolute -inset-2 bg-gray-100 dark:bg-white/5 rounded-[2.5rem] rotate-3 transition-transform group-hover:rotate-0 duration-500" />
              <motion.div 
                className="relative w-full h-[500px] xl:h-[600px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-gray-900 z-10 bg-gray-200"
                whileHover={{ scale: 0.95 }} // Zoom out effect
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <motion.img 
                  src={aditya2}
                  alt="Aditya Kumar" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </motion.div>
            </div>
          </div>

          {/* Right: Descriptive Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full lg:w-2/3 space-y-10 lg:space-y-16"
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

            {/* Experience Hero Card */}
            <motion.div 
              variants={itemVariants}
              whileHover={cardHover}
              className="p-8 md:p-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-[2.5rem] group shadow-sm hover:shadow-xl hover:shadow-accentPrimary/10 transition-all relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-8 relative z-10">
                <Briefcase className="w-5 h-5 text-black dark:text-white" />
                <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">Professional Experience</h4>
              </div>

              <div className="flex flex-col md:flex-row gap-6 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white p-2.5 shadow-sm shrink-0 border border-gray-100 flex items-center justify-center relative hidden md:flex">
                  <img src={tcsLogo} alt="TCS" className="w-full h-full object-contain" />
                  <div className="absolute -bottom-[200px] left-1/2 -translate-x-1/2 w-0.5 h-40 bg-gradient-to-b from-gray-300 via-gray-100 to-transparent dark:from-gray-600 dark:via-gray-800 hidden sm:block" />
                </div>

                <div className="flex-grow space-y-5">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white p-2 shadow-sm shrink-0 border border-gray-100 flex items-center justify-center md:hidden">
                        <img src={tcsLogo} alt="TCS" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <h5 className="font-black text-2xl group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">Software Engineer</h5>
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mt-1">Tata Consultancy Services • Sept 23, 2024 – Present</p>
                      </div>
                    </div>
                    <span className="text-xs font-black bg-gray-100 dark:bg-gray-800 text-black dark:text-white ring-1 ring-gray-200 dark:ring-gray-700 px-4 py-1.5 rounded-full uppercase inline-block self-start md:self-auto w-fit">Almost 2 Years</span>
                  </div>

                  <ul className="space-y-4 relative">
                    <div className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-gray-200 to-transparent dark:from-white/10 hidden md:block" />
                    
                    <motion.li whileHover={{ x: 5 }} className="flex gap-4 text-sm font-medium text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors pl-0 md:pl-6 relative">
                      <div className="w-3 h-3 rounded-full border-[3px] border-black dark:border-white bg-white dark:bg-black hidden md:block absolute left-[-29px] top-1.5 z-10" />
                      <Zap className="w-4 h-4 text-black dark:text-white shrink-0 md:hidden mt-0.5" />
                      <div>
                        <span className="font-bold text-black dark:text-white">Enterprise Scalability:</span> Architected backend microservices for high-velocity data pipelines.
                      </div>
                    </motion.li>

                    <motion.li whileHover={{ x: 5 }} className="flex gap-4 text-sm font-medium text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors pl-0 md:pl-6 relative">
                      <div className="w-3 h-3 rounded-full border-[3px] border-black dark:border-white bg-white dark:bg-black hidden md:block absolute left-[-29px] top-1.5 z-10" />
                      <Zap className="w-4 h-4 text-black dark:text-white shrink-0 md:hidden mt-0.5" />
                      <div>
                        <span className="font-bold text-black dark:text-white">Reactive UI Systems:</span> Developed pixel-perfect, highly responsive cross-platform UIs using React.
                      </div>
                    </motion.li>

                    <motion.li whileHover={{ x: 5 }} className="flex gap-4 text-sm font-medium text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors pl-0 md:pl-6 relative">
                      <div className="w-3 h-3 rounded-full border-[3px] border-black dark:border-white bg-white dark:bg-black hidden md:block absolute left-[-29px] top-1.5 z-10" />
                      <Zap className="w-4 h-4 text-black dark:text-white shrink-0 md:hidden mt-0.5" />
                      <div>
                        <span className="font-bold text-black dark:text-white">API Architecture:</span> Designed RESTful APIs to streamline secure client-server data flow.
                      </div>
                    </motion.li>
                  </ul>

                  {/* Tech Stack Pills */}
                  <div className="pt-4 flex flex-wrap gap-2">
                    {['Java', 'Spring Boot', 'React.js', 'SQL', 'Microservices', 'REST APIs'].map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 hover:bg-black hover:text-white hover:border-black dark:hover:bg-white dark:hover:text-black dark:hover:border-white transition-colors cursor-default">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Academic Grid */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="flex items-center gap-3 pl-2">
                <GraduationCap className="w-5 h-5 text-purple-500" />
                <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">Academic Journey</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {/* UGC NET Card */}
                <motion.div 
                  whileHover={cardHover}
                  className="p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl group flex flex-col shadow-sm hover:shadow-xl transition-all relative overflow-hidden"
                >
                  <div className="flex flex-col gap-6 relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 group-hover:bg-white dark:group-hover:bg-black transition-colors shrink-0">
                        <img src={ugcLogo} className="w-6 h-6 object-contain" alt="UGC" />
                      </div>
                      <h3 className="font-bold text-black dark:text-white text-xl transition-colors">UGC NET Qualified</h3>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                          <Award className="w-4 h-4 text-gray-500" />
                          Comp. Science • 2024
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                          Successfully qualified the highly competitive national-level examination, securing eligibility for Assistant Professor roles and PhD programs. Demonstrated advanced expertise in Operating Systems, Database Management Systems, and Theory of Computation.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* JNU Card */}
                <motion.div 
                  whileHover={cardHover}
                  className="p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl group flex flex-col shadow-sm hover:shadow-xl transition-all relative overflow-hidden"
                >
                  <div className="flex flex-col gap-6 relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 group-hover:bg-white dark:group-hover:bg-black transition-colors shrink-0">
                        <img src={jnuLogo} className="w-6 h-6 object-contain" alt="JNU" />
                      </div>
                      <h3 className="font-bold text-black dark:text-white text-xl transition-colors">MCA • JNU</h3>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                          <Award className="w-4 h-4 text-gray-500" />
                          72% | AIR 18 Entrance
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                          Pursued a rigorous curriculum focusing on advanced computing principles. Gained specialized knowledge in complex Data Structures, Algorithm Design, and modern Software Engineering practices to build scalable applications.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Patna College Card */}
                <motion.div 
                  whileHover={cardHover}
                  className="p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl group flex flex-col shadow-sm hover:shadow-xl transition-all relative overflow-hidden"
                >
                  <div className="flex flex-col gap-6 relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 group-hover:bg-white dark:group-hover:bg-black transition-colors shrink-0">
                        <img src={patnaLogo} className="w-6 h-6 object-contain" alt="Patna" />
                      </div>
                      <h3 className="font-bold text-black dark:text-white text-xl transition-colors">B.Sc. CS • Patna</h3>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                          <Star className="w-4 h-4 text-gray-500" />
                          79.83% | 99.84 %ile
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                          Built a strong theoretical foundation in Computer Science and mathematics. Consistently maintained top academic standing and achieved record-breaking percentile scores in highly competitive national entrance examinations.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Foundation */}
                <motion.div 
                  whileHover={cardHover}
                  className="p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl group flex flex-col shadow-sm hover:shadow-xl transition-all relative overflow-hidden"
                >
                  <div className="flex flex-col gap-6 relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 group-hover:bg-white dark:group-hover:bg-black transition-colors shrink-0">
                        <BookOpen className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                      </div>
                      <h3 className="font-bold text-black dark:text-white text-xl transition-colors">Early Education</h3>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          Patna, Bihar
                        </h4>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-3 space-y-2 leading-relaxed">
                           <div className="flex justify-between items-center">
                             <span>12th • A.N. College</span>
                             <span className="font-semibold text-gray-900 dark:text-gray-100">76.2%</span>
                           </div>
                           <div className="flex justify-between items-center pt-2 border-t border-gray-100 dark:border-gray-800">
                             <span>10th • Cambridge Public</span>
                             <span className="font-semibold text-gray-900 dark:text-gray-100">10 CGPA</span>
                           </div>
                        </div>
                      </div>
                    </div>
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