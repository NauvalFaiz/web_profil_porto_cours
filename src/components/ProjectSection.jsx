import { useState, useEffect, useMemo } from 'react';
import RepoCard from './RepoCard';
import SearchBar from './SearchBar';
import FilterBar from './FilterBar';

export default function ProjectSection() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const username = import.meta.env.VITE_GITHUB_USERNAME || 'NauvalFaiz';
  const token = import.meta.env.VITE_GITHUB_TOKEN;

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        const headers = {
          'Accept': 'application/vnd.github.v3+json',
        };
        if (token) {
          headers['Authorization'] = `token ${token}`;
        }
        
        // Fetch all public repos (max 100 per page for simplicity, or handle pagination)
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, { headers });
        
        if (!response.ok) {
          throw new Error('Failed to fetch repositories');
        }
        
        const data = await response.json();
        setRepos(data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, [username, token]);

  const languages = useMemo(() => {
    const langs = new Set();
    repos.forEach(repo => {
      if (repo.language) langs.add(repo.language);
    });
    return Array.from(langs).sort();
  }, [repos]);

  const filteredRepos = useMemo(() => {
    return repos.filter(repo => {
      const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (repo.description && repo.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesLanguage = selectedLanguage === "" || repo.language === selectedLanguage;
      return matchesSearch && matchesLanguage;
    });
  }, [repos, searchQuery, selectedLanguage]);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  return (
    <section id="projects" className="relative z-10 py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <span className="text-[#b02228] font-black tracking-[0.3em] uppercase text-xs">Portfolio</span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 tracking-tighter">MY PROJECTS</h2>
          <p className="text-zinc-400 mt-4 max-w-xl">
            A collection of my latest work, automatically fetched from GitHub. Feel free to explore the code or check out the live demos.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <FilterBar languages={languages} selectedLanguage={selectedLanguage} setSelectedLanguage={setSelectedLanguage} />
      </div>

      {error && (
        <div className="w-full p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center mb-10">
          <p className="font-bold">Error loading projects</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {loading ? (
          // Skeleton Loaders
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white/5 border border-white/5 rounded-[2rem] p-6 h-[300px] animate-pulse flex flex-col">
              <div className="h-6 bg-white/10 rounded-md w-3/4 mb-4"></div>
              <div className="h-4 bg-white/5 rounded-md w-full mb-2"></div>
              <div className="h-4 bg-white/5 rounded-md w-5/6 mb-6"></div>
              <div className="flex gap-2 mb-6">
                <div className="h-6 w-16 bg-white/10 rounded-md"></div>
                <div className="h-6 w-16 bg-white/10 rounded-md"></div>
              </div>
              <div className="mt-auto flex gap-3">
                <div className="h-10 flex-1 bg-white/5 rounded-xl"></div>
                <div className="h-10 flex-1 bg-white/5 rounded-xl"></div>
              </div>
            </div>
          ))
        ) : filteredRepos.length > 0 ? (
          filteredRepos.slice(0, visibleCount).map(repo => (
            <RepoCard key={repo.id} repo={repo} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-zinc-500">
            No repositories found matching your criteria.
          </div>
        )}
      </div>

      {!loading && filteredRepos.length > visibleCount && (
        <div className="mt-16 flex justify-center">
          <button 
            onClick={handleLoadMore}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm hover:bg-white/10 transition-all text-white flex items-center gap-2"
          >
            Load More Projects
          </button>
        </div>
      )}
    </section>
  );
}
