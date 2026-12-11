'use client';

import { useEffect, useState } from 'react';
import { School, Work } from '@/types';
import Navbar from '@/components/Navbar';

export default function SchoolDetailPage({ params }: { params: { id: string } }) {
  const [school, setSchool] = useState<School | null>(null);
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchoolData();
  }, []);

  async function fetchSchoolData() {
    try {
      const res = await fetch('/api/schools');
      if (res.ok) {
        const schools = await res.json();
        const found = schools.find(
          (s: School) => s.id === parseInt(params.id)
        );
        setSchool(found || null);
      }
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="pt-32 text-center">Yuklanmoqda...</div>;

  if (!school) {
    return (
      <main>
        <Navbar />
        <div className="pt-32 pb-20 px-4 text-center">Maktab topilmadi</div>
      </main>
    );
  }

  const totalPoints = (school as any).works?.reduce(
    (sum: number, w: Work) => sum + (w.type?.points || 0),
    0
  ) || 0;

  return (
    <main>
      <Navbar />
      <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto">
        <div className="card mb-8">
          <div className="flex items-center gap-4 mb-4">
            {school.logoUrl && (
              <img src={school.logoUrl} alt={school.name} className="w-16 h-16 rounded" />
            )}
            <div>
              <h1 className="text-3xl font-bold">{school.name}</h1>
              <p className="text-gray-600">{school.address}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t">
            <div className="text-center">
              <p className="text-gray-600">Ball</p>
              <p className="text-2xl font-bold text-green-600">{totalPoints}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600">Tasdiqlangan Ishlar</p>
              <p className="text-2xl font-bold text-green-600">
                {(school as any).works?.length || 0}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-600">Obodonlashtirish</p>
              <p className="text-2xl font-bold text-green-600">
                {(school as any).works?.filter((w: any) => w.type?.name.includes('Obodon')).length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Oxirgi Ishlar</h2>
          {(school as any).works?.length ? (
            <div className="space-y-4">
              {(school as any).works.map((work: Work) => (
                <div key={work.id} className="border-l-4 border-green-600 pl-4 py-2">
                  <p className="font-semibold">{work.title}</p>
                  <p className="text-sm text-gray-600">{work.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(work.workDate).toLocaleDateString('uz-UZ')}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Hali ish yo'q</p>
          )}
        </div>
      </div>
    </main>
  );
}
