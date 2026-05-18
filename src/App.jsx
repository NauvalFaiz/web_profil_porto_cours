import ShapeGrid from "./components/ShapeGrid"
import GitHubCalendar from "./components/GitHubCalendar"

import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import AboutSection from "./components/AboutSection"
import ProjectSection from "./components/ProjectSection"
import Footer from "./components/Footer"
import { Monitor, Smartphone, Cpu } from 'lucide-react'
import { SiFlutter, SiReact, SiGithub } from 'react-icons/si'
import videoFile from './assets/YTDown_YouTube_ADA-APA-DENGAN-PESTA-BABI-FULL-MOVIE_Media_uc1_jz8YAHY_001_1080p.mp4'

function App() {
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

      <Navbar />

      <HeroSection />

      <AboutSection />

      <ProjectSection />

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
            <a href="https://github.com/NauvalFaiz" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-black text-sm hover:scale-105 transition-transform">
              <SiGithub size={18} /> FOLLOW ME
            </a>
          </div>
          <div className="overflow-x-auto pb-4">
            <GitHubCalendar />
          </div>
        </div>
      </section>

      {/* Full Video Section */}
      <section id="video" className="relative z-10 w-full overflow-hidden border-t border-white/10">
        <video 
          src={videoFile}
          className="w-full h-auto object-cover"
          controls
          autoPlay
          muted
          loop
          playsInline
        />
      </section>

      <Footer />
    </main>
  )
}

export default App