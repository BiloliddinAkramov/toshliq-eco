'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { School, Work } from '@/types';

export default function SchoolDashboardPage({
  params,
}: {
  params: { schoolId: string };
}) {
  const [school, setSchool] = useState<School | null>(null);
  const [works, setWorks] = useState<Work[]>([]);
  const [stats, setStats] = useState({ points: 0, rank: 0, works: 0 });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const schoolId = params.schoolId;
    const code = document.cookie
      .split('; ')
      .find((row) => row.startsWith('school_code='))
      ?.split('=')[1];

    if (!code) {
      router.push('/cabinet');
      return;
    }

    fetchData(schoolId);
  }, []);

  async function fetchData(schoolId: string) {
    try {
      // Schools data
      const schoolRes = await fetch('/api/schools');
      if (schoolRes.ok) {
        const schools = await schoolRes.json();
        const foundSchool = schools.find(
          (s: School) => s.id === parseInt(schoolId)
        );
        if (foundSchool) {
          setSchool(foundSchool);
        }
      }
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <main>
        <Navbar />
        <div className="pt-32 pb-20 px-4 text-center">Yuklanmoqda...</div>
      </main>
    );
  }

  if (!school) {
    return (
      <main>
        <Navbar />
        <div className="pt-32 pb-20 px-4 text-center">Maktab topilmadi</div>
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">{school.name}</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card">
            <div className="text-3xl mb-2">⭐</div>
            <p className="text-gray-600">Jami Ball</p>
            <p className="text-4xl font-bold text-green-600">{stats.points}</p>
          </div>
          <div className="card">
            <div className="text-3xl mb-2">🏆</div>
            <p className="text-gray-600">Reyting</p>
            <p className="text-4xl font-bold text-green-600">
              {stats.rank > 0 ? `#${stats.rank}` : '-'}
            </p>
          </div>
          <div className="card">
            <div className="text-3xl mb-2">✅</div>
            <p className="text-gray-600">Tasdiqlangan Ishlar</p>
            <p className="text-4xl font-bold text-green-600">{stats.works}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Ishlarni Boshqarish</h2>
          <p className="text-gray-600">
            Yangi ish qo'shish va mavjud ishlarni tahrirlash bo'limi (tez orada)
          </p>
        </div>
      </div>
    </main>
  );
}
