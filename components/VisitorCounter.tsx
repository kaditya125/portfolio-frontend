import React, { useState, useEffect } from 'react';
import { Eye } from 'lucide-react';

const VisitorCounter: React.FC = () => {
  const [count, setCount] = useState<string>("...");

  useEffect(() => {
    const trackAndFetch = async () => {
      try {
        // 1. Track the visit (only once per session to avoid inflation during reloads/Strict Mode)
        const hasTracked = sessionStorage.getItem('hasTrackedVisit');
        if (!hasTracked) {
          await fetch('https://portfolio-backend-xb6s.onrender.com/api/analytics/visit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ page: 'home' })
          });
          sessionStorage.setItem('hasTrackedVisit', 'true');
        }

        // 2. Fetch the updated total visitors count
        const res = await fetch('https://portfolio-backend-xb6s.onrender.com/api/analytics/total-visitors');
        const data = await res.json();
        setCount(data.totalVisitors.toLocaleString());
      } catch (error) {
        setCount("0");
      }
    };

    trackAndFetch();
  }, []);

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-full transition-all hover:bg-white dark:hover:bg-white/10">
      <div className="p-1.5 bg-gray-900 dark:bg-white rounded-lg">
        <Eye className="w-3.5 h-3.5 text-white dark:text-black" />
      </div>
      <div className="flex flex-col items-start leading-tight">
        <span className="text-sm font-black text-gray-900 dark:text-white">
          {count}
        </span>
        <span className="text-[8px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
          Total Visits
        </span>
      </div>
    </div>
  );
};

export default VisitorCounter;