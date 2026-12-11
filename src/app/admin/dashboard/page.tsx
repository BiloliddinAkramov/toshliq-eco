'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    schools: 0,
    works: 0,
    pending: 0,
    approved: 0,
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const adminId = document.cookie
      .split('; ')
      .find((row) => row.startsWith('admin_id='))
      ?.split('=')[1];

    if (!adminId) {
      router.push('/admin');
      return;
    }

    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats({
          schools: data.schoolsCount,
          works: data.approvedWorksCount,
          pending: 0,
          approved: data.approvedWorksCount,
        });
      }
    } catch (err) {
      console.error('Error:', err);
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

  return (
    <main>
      <Navbar />
      <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={async () => {
              await fetch('/api/admin/logout', { method: 'POST' });
              router.push('/admin');
            }}
            className="btn-secondary"
          >
            Chiqish
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="card">
            <div className="text-3xl mb-2">🏫</div>
            <p className="text-gray-600">Maktablar</p>
            <p className="text-4xl font-bold text-green-600">{stats.schools}</p>
          </div>
          <div className="card">
            <div className="text-3xl mb-2">📋</div>
            <p className="text-gray-600">Jami Ishlar</p>
            <p className="text-4xl font-bold text-green-600">{stats.works}</p>
          </div>
          <div className="card">
            <div className="text-3xl mb-2">⏳</div>
            <p className="text-gray-600">Kutilmoqda</p>
            <p className="text-4xl font-bold text-yellow-600">{stats.pending}</p>
          </div>
          <div className="card">
            <div className="text-3xl mb-2">✅</div>
            <p className="text-gray-600">Tasdiqlandi</p>
            <p className="text-4xl font-bold text-green-600">{stats.approved}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Maktablar Boshqaruvi</h2>
            <p className="text-gray-600 mb-4">
              Maktablarni qo'shish, tahrirlash va kirish kodlarini boshqarish
            </p>
            <button className="btn-primary">Maktablarni Ko'rish</button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Ishlarni Moderatsiya Qilish</h2>
            <p className="text-gray-600 mb-4">
              Kutilayotgan ishlarni ko'rish va tasdiqlash
            </p>
            <button className="btn-primary">Ishlarni Ko'rish</button>
          </div>
        </div>
      </div>
    </main>
  );
}
