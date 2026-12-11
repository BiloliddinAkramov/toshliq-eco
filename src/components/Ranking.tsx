'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Zap } from 'lucide-react';
import { SchoolStats } from '@/types';

export default function Ranking() {
  const [ranking, setRanking] = useState<SchoolStats[]>([]);
  const [period, setPeriod] = useState<'monthly' | 'total'>('total');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRanking();
  }, [period]);

  async function fetchRanking() {
    setLoading(true);
    try {
      const res = await fetch(`/api/ranking?period=${period}`);
      if (res.ok) {
        const data = await res.json();
        setRanking(data);
      }
    } catch (error) {
      console.error('Ranking fetch error:', error);
    } finally {
      setLoading(false);
    }
  }

  const getMedalIcon = (index: number) => {
    if (index === 0) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (index === 1) return <Award className="w-6 h-6 text-gray-400" />;
    if (index === 2) return <Award className="w-6 h-6 text-orange-600" />;
    return null;
  };

  const getMedalColor = (index: number) => {
    if (index === 0) return 'from-yellow-50 to-yellow-100';
    if (index === 1) return 'from-gray-50 to-gray-100';
    if (index === 2) return 'from-orange-50 to-orange-100';
    return 'bg-white';
  };

  return (
    <section id="ranking" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="section-title text-center text-3xl md:text-4xl"
        >
          TOP-10 Maktablar
        </motion.h2>

        {/* Period Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex justify-center gap-4 mt-8 mb-12"
        >
          {(['monthly', 'total'] as const).map((p) => (
            <motion.button
              key={p}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPeriod(p)}
              className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                period === p
                  ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg'
                  : 'bg-white border-2 border-green-600 text-green-600 hover:border-green-700'
              }`}
            >
              {p === 'monthly' ? 'Oylik' : 'Umumiy'}
            </motion.button>
          ))}
        </motion.div>

        {/* Ranking Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-green-600 to-green-700 text-white">
                  <th className="px-6 py-5 text-left font-bold">O'rin</th>
                  <th className="px-6 py-5 text-left font-bold">Maktab nomi</th>
                  <th className="px-6 py-5 text-center font-bold">Ball</th>
                  <th className="px-6 py-5 text-center font-bold">Ishlar</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="inline-block"
                      >
                        <Zap className="w-8 h-8 text-green-600" />
                      </motion.div>
                      <p className="mt-2">Yuklanmoqda...</p>
                    </td>
                  </tr>
                ) : ranking.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      Hali ma'lumot yo'q
                    </td>
                  </tr>
                ) : (
                  ranking.map((school, index) => (
                    <motion.tr
                      key={school.schoolId}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.01, backgroundColor: index < 3 ? '#f9fafb' : '#f3f4f6' }}
                      className={`border-t transition-all ${
                        index < 3
                          ? `bg-gradient-to-r ${getMedalColor(index)}`
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          {getMedalIcon(index) || (
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-600 text-sm">
                              {index + 1}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="font-semibold text-gray-900">
                          {school.schoolNumber}-sonli {school.schoolName}
                        </div>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <motion.div
                          className="inline-block"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 }}
                        >
                          <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                            {school.totalPoints}
                          </span>
                        </motion.div>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold text-sm">
                          {school.approvedWorks}
                        </span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
