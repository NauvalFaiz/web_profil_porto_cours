import { Filter } from 'lucide-react';

export default function FilterBar({ languages, selectedLanguage, setSelectedLanguage }) {
  return (
    <div className="relative group w-full sm:w-auto">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Filter className="h-5 w-5 text-zinc-500 group-focus-within:text-[#b02228] transition-colors" />
      </div>
      <select
        className="appearance-none w-full sm:w-48 pl-11 pr-10 py-3 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-[#b02228]/50 focus:border-transparent transition-all backdrop-blur-md cursor-pointer"
        value={selectedLanguage}
        onChange={(e) => setSelectedLanguage(e.target.value)}
      >
        <option value="" className="bg-zinc-900 text-white">All Languages</option>
        {languages.map((lang) => (
          <option key={lang} value={lang} className="bg-zinc-900 text-white">
            {lang}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
        <svg className="h-4 w-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
