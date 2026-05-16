import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from "motion/react"
import { 
  SiFlutter, SiDart, SiReact, SiNodedotjs, 
  SiPython, SiFigma, SiFirebase, SiGit, 
  SiTailwindcss, SiTypescript, SiJavascript,
  SiGithub
} from 'react-icons/si'
import { ExternalLink, Mail, Monitor, Smartphone, Cpu, Menu, X, FileText, Download, Zap } from 'lucide-react'

import Lanyard from "./components/Lanyard"
import ShapeGrid from "./components/ShapeGrid"
import LogoLoop from "./components/LogoLoop"
import GitHubCalendar from "./components/GitHubCalendar"
import ErrorBoundary from "./components/ErrorBoundary"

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

const projects = [
  {
    title: "Laundry App",
    desc: "A comprehensive laundry management system with real-time tracking.",
    tags: ["Flutter", "Laravel", "Supabase"],
    img: "https://images.unsplash.com/photo-1545173153-5205932938de?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "E-Commerce Dashboard",
    desc: "Real-time analytics and inventory management for online stores.",
    tags: ["React", "Node.js", "MongoDB"],
    img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Portfolio Website",
    desc: "Personal portfolio website built with modern design.",
    tags: ["React", "Tailwind"],
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Smart Home IoT",
    desc: "IoT-based smart home system with mobile app control.",
    tags: ["Flutter", "IoT"],
    img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400"
  }
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-[#b02228]/30">
      
      {/* Background ShapeGrid */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <ShapeGrid 
          speed={0.15} 
          squareSize={50}
          direction='diagonal' 
          borderColor='rgba(255, 255, 255, 0.03)'
          hoverFillColor='rgba(176, 34, 40, 0.1)'
          shape='square' 
          hoverTrailAmount={10}
        />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-4 transition-all duration-300 ${scrolled ? 'backdrop-blur-xl bg-black/60 border-b border-white/10' : 'bg-transparent'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#b02228] to-red-600 flex items-center justify-center font-black italic text-2xl shadow-lg shadow-[#b02228]/20 relative overflow-hidden">
            <span className="relative z-10">N</span>
            <Zap className="absolute text-white/20 w-8 h-8 -rotate-12" />
          </div>
          <div className="hidden sm:block">
            <h3 className="font-bold text-base leading-none tracking-tight">Nauval Hisyam</h3>
            <p className="text-zinc-500 text-[10px] mt-1 uppercase tracking-widest font-medium">Digital Architect</p>
          </div>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10 text-xs font-bold uppercase tracking-widest text-zinc-400 mr-40">
          <a href="#home" className="text-white hover:text-[#b02228] transition-colors relative group">Home</a>
          <a href="#about" className="hover:text-[#b02228] transition-colors">About</a>
          <a href="#skills" className="hover:text-[#b02228] transition-colors">Skills</a>
          <a href="#projects" className="hover:text-[#b02228] transition-colors">Projects</a>
          <a href="#contact" className="hover:text-[#b02228] transition-colors">Contact</a>
          <a href="/assets/IdCard.pdf" target="_blank" className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#b02228] hover:border-[#b02228] transition-all flex items-center gap-2">
            CV <FileText size={14} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:w-80 bg-black/95 backdrop-blur-2xl z-[60] p-10 flex flex-col gap-8 border-l border-white/10"
          >
            <div className="flex justify-between items-center mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#b02228] flex items-center justify-center font-bold text-xl">N</div>
              <button onClick={() => setIsMenuOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5"><X size={20} /></button>
            </div>
            <nav className="flex flex-col gap-6 text-2xl font-black italic">
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="hover:text-[#b02228] transition-colors">HOME</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="hover:text-[#b02228] transition-colors">ABOUT</a>
              <a href="#skills" onClick={() => setIsMenuOpen(false)} className="hover:text-[#b02228] transition-colors">SKILLS</a>
              <a href="#projects" onClick={() => setIsMenuOpen(false)} className="hover:text-[#b02228] transition-colors">PROJECTS</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="hover:text-[#b02228] transition-colors">CONTACT</a>
            </nav>
            <div className="mt-auto">
              <a href="/assets/IdCard.pdf" className="w-full py-4 bg-[#b02228] rounded-2xl flex items-center justify-center gap-3 font-bold">
                VIEW ID CARD <Download size={18} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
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
              <a href="/assets/IdCard.pdf" target="_blank" className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-colors flex items-center gap-2">
                Download CV <Download size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative order-1 lg:order-2 w-full h-[400px] md:h-[600px] flex items-center justify-center"
          >
            {/* 3D Lanyard Component */}
            <div className="w-full h-full">
              <ErrorBoundary>
                <Lanyard cardImage="/assets/id.png" />
              </ErrorBoundary>
            </div>
            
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

      {/* About & Tech Stack */}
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

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-[#b02228] font-black tracking-[0.3em] uppercase text-xs">Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-black mt-4 tracking-tighter">FEATURED PROJECTS</h2>
          </div>
          <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm hover:bg-[#b02228] transition-all">
            VIEW ALL WORKS
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group bg-white/[0.02] border border-white/5 rounded-[2rem] overflow-hidden hover:border-[#b02228]/40 transition-all duration-500"
            >
              <div className="aspect-video overflow-hidden relative">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <button className="p-4 bg-white rounded-full text-black">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-[#b02228]">{tag}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2">{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Courses & Learning */}
      <section id="courses" className="relative z-10 py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-black tracking-tighter mb-6 leading-none">MY COURSES & EDUCATION</h2>
            <p className="text-zinc-500 text-lg mb-8">Sharing knowledge and continuously learning new technologies.</p>
            <div className="flex gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Monitor className="text-[#b02228]" />
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Smartphone className="text-blue-500" />
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Cpu className="text-green-500" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            <div className="p-8 bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 rounded-[2rem] hover:border-[#b02228]/50 transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-[#b02228]/10 rounded-xl flex items-center justify-center mb-6 text-[#b02228]">
                <SiFlutter size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-[#b02228] transition-colors">Flutter Masterclass</h3>
              <p className="text-zinc-500 text-sm">Comprehensive guide to building high-quality mobile apps.</p>
            </div>
            <div className="p-8 bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 rounded-[2rem] hover:border-[#b02228]/50 transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-[#b02228]/10 rounded-xl flex items-center justify-center mb-6 text-[#b02228]">
                <SiReact size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-[#b02228] transition-colors">React Patterns</h3>
              <p className="text-zinc-500 text-sm">Advanced state management and component architecture.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GitHub Section */}
      <section id="github" className="relative z-10 py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-8 md:p-16 backdrop-blur-sm overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
            <div>
              <h2 className="text-3xl font-black mb-2 tracking-tighter">OPEN SOURCE ACTIVITY</h2>
              <p className="text-zinc-500 font-medium">Tracking my development journey on GitHub.</p>
            </div>
            <a href="https://github.com" target="_blank" className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-black text-sm hover:scale-105 transition-transform">
              <SiGithub size={18} /> FOLLOW ME
            </a>
          </div>
          <div className="overflow-x-auto pb-4">
            <GitHubCalendar />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative z-10 py-20 px-6 md:px-12 border-t border-white/5 bg-black/40 backdrop-blur-xl mt-32">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">LET'S CONNECT</h2>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#b02228] hover:scale-110 transition-all">
                <SiGithub size={24} />
              </a>
              <a href="#" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all">
                <SiFlutter size={24} />
              </a>
              <a href="#" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 hover:scale-110 transition-all">
                <Mail size={24} />
              </a>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-zinc-500 text-sm mb-2">© 2026 Nauval Hisyam. All rights reserved.</p>
            <p className="text-zinc-400 font-mono text-xs">Built with Passion using React + Vite + Tailwind</p>
          </div>
        </div>
      </footer>

    </main>
  )
}

export default App