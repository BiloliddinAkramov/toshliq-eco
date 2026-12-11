'use client';

import { useState, useEffect } from 'react';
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

  return (
    <section id="ranking" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center">TOP-10 Maktablar</h2>

        <div className="flex justify-center gap-4 mt-8 mb-12">
          <button
            onClick={() => setPeriod('monthly')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              period === 'monthly'
                ? 'bg-green-600 text-white'
                : 'bg-white border-2 border-green-600 text-green-600 hover:bg-green-50'
            }`}
          >
            Oylik
          </button>
          <button
            onClick={() => setPeriod('total')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              period === 'total'
                ? 'bg-green-600 text-white'
                : 'bg-white border-2 border-green-600 text-green-600 hover:bg-green-50'
            }`}
          >
            Umumiy
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-green-600 text-white">
                  <th className="px-4 py-4 text-left">O'rin</th>
                  <th className="px-4 py-4 text-left">Maktab nomi</th>
                  <th className="px-4 py-4 text-center">Ball</th>
                  <th className="px-4 py-4 text-center">Ishlar</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                      Yuklanmoqda...
                    </td>
                  </tr>
                ) : ranking.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                      Hali ma'lumot yo'q
                    </td>
                  </tr>
                ) : (
                  ranking.map((school, index) => (
                    <tr
                      key={school.schoolId}
                      className={`border-t hover:bg-green-50 transition-colors ${
                        index < 3 ? 'bg-green-50' : ''
                      }`}
                    >
                      <td className="px-4 py-4 font-bold text-gray-900">
                        {index === 0 && '🥇'}
                        {index === 1 && '🥈'}
                        {index === 2 && '🥉'}
                        {index >= 3 && `${index + 1}`}
                      </td>
                      <td className="px-4 py-4 font-semibold text-gray-900">
                        {school.schoolNumber}-sonli {school.schoolName}
                      </td>
                      <td className="px-4 py-4 text-center font-bold text-green-600 text-lg">
                        {school.totalPoints}
                      </td>
                      <td className="px-4 py-4 text-center text-gray-600">
                        {school.approvedWorks}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
