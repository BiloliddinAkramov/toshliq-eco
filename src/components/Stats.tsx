'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, CheckCircle, Trees, Recycle } from 'lucide-react';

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
      Icon: Building2,
      color: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      id: 'works',
      label: 'Tasdiqlangan ish',
      Icon: CheckCircle,
      color: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      id: 'trees',
      label: 'Ekilgan daraxt',
      Icon: Trees,
      color: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
    },
    {
      id: 'recycle',
      label: 'kg makulatura',
      Icon: Recycle,
      color: 'bg-teal-100',
      iconColor: 'text-teal-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="stats" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="section-title text-center text-3xl md:text-4xl"
        >
          Bizning Yutuqlar
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {statItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group"
            >
              <motion.div
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                className="bg-white rounded-2xl p-6 md:p-8 text-center shadow-md hover:shadow-xl transition-all cursor-pointer"
              >
                <motion.div
                  className={`${item.color} rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mx-auto mb-4`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <item.Icon className={`w-8 h-8 md:w-10 md:h-10 ${item.iconColor}`} />
                </motion.div>

                <motion.div
                  className="text-3xl md:text-5xl font-bold text-green-600 mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <span id={item.id}>0</span>
                  <span className="text-sm md:text-lg">+</span>
                </motion.div>

                <p className="text-gray-600 text-sm md:text-base font-medium">
                  {item.label}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
