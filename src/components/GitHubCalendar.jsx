import React from 'react';

const GitHubCalendar = () => {
  // Mock data for the last year (roughly 52 weeks)
  const weeks = Array.from({ length: 52 }, () => 
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  );

  const getColor = (level) => {
    switch (level) {
      case 0: return 'bg-[#161b22]'; // empty
      case 1: return 'bg-[#0e4429]'; // low
      case 2: return 'bg-[#006d32]'; // medium
      case 3: return 'bg-[#26a641]'; // high
      case 4: return 'bg-[#39d353]'; // max
      default: return 'bg-[#161b22]';
    }
  };

  const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];

  return (
    <div className="bg-[#0d1117] border border-zinc-800 rounded-xl p-6 text-zinc-400 font-sans w-full max-w-4xl mx-auto overflow-x-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white text-lg font-medium">198 contributions in the last year</h3>
        <span className="text-xs text-zinc-500">Contribution settings</span>
      </div>
      
      <div className="flex flex-col gap-1">
        <div className="flex gap-[14px] text-[10px] ml-8 mb-1">
          {months.map((m, i) => <span key={i} className="w-8">{m}</span>)}
        </div>
        
        <div className="flex gap-1">
          <div className="flex flex-col justify-around text-[10px] pr-2 h-[84px]">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
          </div>
          
          <div className="flex gap-1">
            {weeks.map((week, weekIdx) => (
              <div key={weekIdx} className="flex flex-col gap-1">
                {week.map((day, dayIdx) => (
                  <div 
                    key={dayIdx} 
                    className={`w-3 h-3 rounded-sm ${getColor(day)} transition-colors hover:ring-1 hover:ring-zinc-400`}
                    title={`${day} contributions`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-4 text-[10px]">
        <a href="#" className="hover:text-blue-400">Learn how we count contributions</a>
        <div className="flex items-center gap-1">
          <span>Less</span>
          <div className="w-3 h-3 rounded-sm bg-[#161b22]" />
          <div className="w-3 h-3 rounded-sm bg-[#0e4429]" />
          <div className="w-3 h-3 rounded-sm bg-[#006d32]" />
          <div className="w-3 h-3 rounded-sm bg-[#26a641]" />
          <div className="w-3 h-3 rounded-sm bg-[#39d353]" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
};

export default GitHubCalendar;
