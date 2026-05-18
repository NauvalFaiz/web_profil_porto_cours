import { motion } from 'motion/react';
import LogoLoop from './LogoLoop';
import { 
  SiFlutter, SiDart, SiReact, SiNodedotjs, 
  SiPython, SiFigma, SiFirebase, SiGit, 
  SiTailwindcss, SiTypescript, SiJavascript
} from 'react-icons/si';

const techLogos = [
  { node: <SiFlutter color="#02569B" />, title: "Flutter" },
  { node: <SiDart color="#0175C2" />, title: "Dart" },
  { node: <SiReact color="#61DAFB" />, title: "React" },
  { node: <SiNodedotjs color="#339933" />, title: "Node.js" },
  { node: <SiPython color="#3776AB" />, title: "Python" },
  { node: <SiFigma color="#F24E1E" />, title: "Figma" },
  { node: <SiFirebase color="#FFCA28" />, title: "Firebase" },
  { node: <SiGit color="#F05032" />, title: "Git" },
  { node: <SiTailwindcss color="#06B6D4" />, title: "Tailwind" },
  { node: <SiTypescript color="#3178C6" />, title: "TypeScript" },
  { node: <SiJavascript color="#F7DF1E" />, title: "JavaScript" },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-5 gap-8">
        
        <motion.div 
          whileHover={{ y: -5 }}
          className="lg:col-span-2 bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-sm hover:border-white/10 transition-colors"
        >
          <h2 className="text-3xl font-black mb-8 flex items-center gap-4">
            <span className="w-10 h-1 bg-[#b02228] rounded-full"></span>
            About Me
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-10">
            I'm a passionate developer and designer with a strong focus on mobile development, IoT systems, and user interface design. I enjoy turning complex problems into simple, beautiful, and functional solutions.
          </p>
          <div className="flex gap-6 items-center">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">3+</span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-500">Years Exp.</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">20+</span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-500">Projects</span>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-3 bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-sm relative overflow-hidden">
          <h2 id="skills" className="text-3xl font-black mb-12 flex items-center gap-4">
            <span className="w-10 h-1 bg-[#b02228] rounded-full"></span>
            Tech Stack
          </h2>
          <div className="mt-8">
            <LogoLoop logos={techLogos} speed={40} fadeOut fadeOutColor="#050505" pauseOnHover />
          </div>
          {/* Skill Tags */}
          <div className="flex flex-wrap gap-2 mt-12">
            {["Flutter", "React", "Node.js", "Python", "Tailwind", "Firebase", "PostgreSQL", "Git", "Figma"].map(skill => (
              <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-zinc-400 font-bold uppercase tracking-wider">
                {skill}
              </span>
            ))}
          </div>
          {/* Corner Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#b02228]/5 to-transparent rounded-tr-[2.5rem]"></div>
        </div>
      </div>
    </section>
  );
}
