import { motion } from 'motion/react';
import { Star, GitFork, Clock, ExternalLink } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

export default function RepoCard({ repo }) {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -10 }}
      className="group flex flex-col bg-white/[0.02] border border-white/5 rounded-[2rem] p-6 hover:border-[#b02228]/40 transition-all duration-500 backdrop-blur-sm relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#b02228]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative z-10 flex-grow">
        <div className="flex justify-between items-start mb-4 gap-4">
          <h3 className="text-xl font-bold text-white group-hover:text-[#b02228] transition-colors line-clamp-1">
            {repo.name}
          </h3>
          {repo.language && (
            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-300 whitespace-nowrap">
              {repo.language}
            </span>
          )}
        </div>
        
        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 mb-6 min-h-[3rem]">
          {repo.description || "No description provided."}
        </p>

        {repo.topics && repo.topics.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {repo.topics.slice(0, 4).map(topic => (
              <span key={topic} className="text-[10px] px-2 py-1 bg-[#b02228]/10 rounded-md font-bold uppercase tracking-wider text-[#b02228]">
                {topic}
              </span>
            ))}
            {repo.topics.length > 4 && (
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded-md font-bold uppercase tracking-wider text-zinc-400">
                +{repo.topics.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="relative z-10 mt-auto pt-4 border-t border-white/5 flex flex-col gap-4">
        <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium">
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-yellow-500" /> {repo.stargazers_count}
          </div>
          <div className="flex items-center gap-1.5">
            <GitFork size={14} className="text-blue-400" /> {repo.forks_count}
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <Clock size={14} /> {formatDate(repo.updated_at)}
          </div>
        </div>
        
        <div className="flex gap-3 mt-2">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors text-white"
          >
            <SiGithub size={14} /> Code
          </a>
          {repo.homepage && repo.homepage !== "" && (
            <a
              href={repo.homepage.startsWith('http') ? repo.homepage : `https://${repo.homepage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#b02228] rounded-xl text-xs font-bold hover:bg-red-600 transition-colors text-white shadow-lg shadow-[#b02228]/20"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
