import { motion } from 'motion/react';
import { SiFlutter, SiReact } from 'react-icons/si';

export default function HeroSection() {
  return (
    <section id="home" className="relative z-10 min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-20">
      <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
        >
          <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[#b02228] text-xs font-black tracking-widest mb-6">
            READY FOR WORK
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter leading-[0.9]">
            NAUVAL<br/>
            <span className="text-[#b02228] italic">HISYAM</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-xl mb-10 font-medium leading-relaxed">
            Crafting high-performance mobile experiences and scalable digital solutions with a focus on precision and innovation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <button className="px-8 py-4 bg-[#b02228] rounded-2xl font-bold hover:scale-105 transition-transform shadow-2xl shadow-[#b02228]/20">
              Start Project
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative order-1 lg:order-2 w-full h-[400px] md:h-[600px] flex items-center justify-center"
        >
          {/* Floating Badges */}
          <div className="absolute top-0 right-0 md:top-10 md:right-10 flex flex-col gap-4">
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-3xl"
            >
              <SiFlutter className="text-blue-400 text-3xl" />
            </motion.div>
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-3xl"
            >
              <SiReact className="text-cyan-400 text-3xl" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
