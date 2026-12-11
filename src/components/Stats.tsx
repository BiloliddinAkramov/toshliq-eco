'use client';

import { useEffect, useState } from 'react';

interface StatsData {
  schoolsCount: number;
  approvedWorksCount: number;
  treeCount: number;
  recycleCount: number;
}

export default function Stats() {
  const [stats, setStats] = useState<StatsData>({
    schoolsCount: 0,
    approvedWorksCount: 0,
    treeCount: 0,
    recycleCount: 0,
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/stats');
        if (res.ok) {
          const data = await res.json();
          // Animate numbers
          animateCounter('schools', data.schoolsCount);
          animateCounter('works', data.approvedWorksCount);
          animateCounter('trees', data.treeCount);
          animateCounter('recycle', data.recycleCount);
        }
      } catch (error) {
        console.error('Stats fetch error:', error);
      }
    }

    fetchStats();
  }, []);

  function animateCounter(id: string, target: number) {
    const element = document.getElementById(id);
    if (!element) return;

    let current = 0;
    const increment = target / 20;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target.toLocaleString('uz-UZ');
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current).toLocaleString('uz-UZ');
      }
    }, 50);
  }

  const statItems = [
    {
      id: 'schools',
      label: 'Maktab',
      icon: '🏫',
      initial: '0',
    },
    {
      id: 'works',
      label: 'Tasdiqlangan ish',
      icon: '✅',
      initial: '0',
    },
    {
      id: 'trees',
      label: 'Ekilgan daraxt',
      icon: '🌳',
      initial: '0',
    },
    {
      id: 'recycle',
      label: 'kg makulatura',
      icon: '♻️',
      initial: '0',
    },
  ];

  return (
    <section id="stats" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center">Bizning Yutuqlar</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          {statItems.map((item) => (
            <div key={item.id} className="card text-center slide-up">
              <div className="text-4xl mb-3">{item.icon}</div>
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                <span id={item.id}>{item.initial}</span>
                <span className="text-lg">+</span>
              </div>
              <p className="text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
