import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Zap } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
