import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Mail, Github, Linkedin, Smartphone } from 'lucide-react';
import { useState, useEffect } from 'react';

const techStack = [
  'Java', 'Spring Boot', 'React', 'Node.js', 'MongoDB', 
  'MySQL', 'REST APIs', 'Postman', 'WebSockets', 'JWT'
];

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const [text, setText] = useState('');
  const fullText = "Building scalable backend systems, intelligent APIs, and real-time web applications.";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <motion.div
        style={{ y: y1 }}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
      >
        <h1 className="text-[20vw] md:text-[25vw] font-display font-black leading-none uppercase tracking-tighter opacity-[0.03] select-none">
          BACKEND
        </h1>
      </motion.div>

      {/* Floating Pills */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden md:block">
        {techStack.map((tech, i) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0.1, 0.4, 0.1],
              y: [0, -20, 0],
              x: [0, 10, 0]
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5
            }}
            className="absolute px-4 py-2 rounded-full border border-soft-white/10 bg-charcoal/20 text-[10px] font-bold uppercase tracking-widest text-soft-silver"
            style={{
              top: `${15 + (i * 8)}%`,
              left: i % 2 === 0 ? `${5 + (i * 3)}%` : `${75 + (i * 2)}%`
            }}
          >
            {tech}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="w-full md:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-block px-3 py-1 rounded-full border border-soft-white/10 text-[10px] uppercase tracking-[0.2em] font-medium mb-6 bg-charcoal/50">
              Software Engineer & Backend Developer
            </span>
            <h2 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8">
              SAKSHAM <br />
              <span className="text-electric-blue">SINGH.</span>
            </h2>
            <p className="text-soft-white/60 text-lg max-w-md min-h-[4.5rem] leading-relaxed font-sans mb-10">
              {text}<span className="animate-pulse">|</span>
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-soft-white text-matte-black rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-electric-blue hover:text-white transition-all duration-300"
              >
                View Projects
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border border-soft-white/20 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-soft-white/10 transition-all duration-300"
              >
                Contact Me
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 opacity-40">
              <a href="https://github.com/Saksham-76" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 hover:opacity-100 cursor-pointer transition-opacity" />
              </a>
              <a href="https://www.linkedin.com/in/saksham-singh-02b8ab303" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 hover:opacity-100 cursor-pointer transition-opacity" />
              </a>
              <a href="mailto:sakshamsingh9192@gmail.com">
                <Mail className="w-5 h-5 hover:opacity-100 cursor-pointer transition-opacity" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="w-full md:w-1/2 flex justify-center md:justify-end relative group"
        >
          {/* Ambient Lighting Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-electric-blue/5 rounded-full blur-[100px] pointer-events-none opacity-50 transition-opacity duration-1000" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80%] h-[80%] bg-soft-white/5 rounded-full blur-[80px] pointer-events-none opacity-30" />

          <motion.div
            className="relative w-full max-w-[500px] aspect-[4/5] flex items-center justify-center"
          >
            {/* The Transparent PNG */}
            <div className="relative w-full h-full">
              <img
                src="/profile.png"
                alt="Saksham Singh - Backend Engineer"
                className="w-full h-full object-contain relative z-10"
              />
              
              {/* Cinematic Blending Overlays */}
              {/* Bottom Fade */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-matte-black via-matte-black/60 to-transparent z-20 pointer-events-none" />
              
              {/* Edge Feathering (using radial/linear gradients to soft mask the person if needed, 
                  but usually well-cut PNGs just need bottom and subtle ambient blending) */}
              <div className="absolute inset-0 bg-gradient-to-r from-matte-black/20 via-transparent to-matte-black/20 z-20 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-b from-matte-black/10 via-transparent to-transparent z-20 pointer-events-none" />
              
              {/* Very Soft Cinematic Shadow */}
              <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-1/2 h-10 bg-black/40 blur-3xl rounded-full z-0" />
            </div>

            {/* Info Badges (Floating outside the non-existent container) */}
            <div className="absolute -bottom-4 right-0 md:-right-12 z-30 flex flex-col gap-1 items-end bg-matte-black/40 backdrop-blur-md p-4 border border-soft-white/10 rounded-sm">
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Role</span>
                <span className="text-xs font-bold text-soft-white">Backend Expert</span>
            </div>
            
            <div className="absolute top-1/4 -left-4 md:-left-12 z-30 flex flex-col gap-1 bg-matte-black/40 backdrop-blur-md p-4 border border-soft-white/10 rounded-sm">
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Location</span>
                <span className="text-xs font-bold text-soft-white">India</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold opacity-30 mt-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5 opacity-30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
