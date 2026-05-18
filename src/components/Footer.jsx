import { SiGithub, SiFlutter } from 'react-icons/si';
import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative z-10 py-20 px-6 md:px-12 border-t border-white/5 bg-black/40 backdrop-blur-xl mt-32">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">LET'S CONNECT</h2>
          <div className="flex gap-4 justify-center md:justify-start">
            <a href="https://github.com/NauvalFaiz" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#b02228] hover:scale-110 transition-all">
              <SiGithub size={24} />
            </a>
            <a href="#" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all">
              <SiFlutter size={24} />
            </a>
            <a href="mailto:nauvalfaizluthfhisyam33@gmail.com" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 hover:scale-110 transition-all">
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
  );
}
