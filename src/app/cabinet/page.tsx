'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

export default function CabinetPage() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/schools/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });

      if (res.ok) {
        const data = await res.json();
        router.push(`/cabinet/dashboard/${data.schoolId}`);
      } else {
        const data = await res.json();
        setError(data.error || 'Xato yuz berdi');
      }
    } catch (err) {
      setError('Tarmoq xatosi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <Navbar />
      <div className="pt-32 pb-20 px-4 min-h-screen bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🔐</div>
              <h1 className="text-2xl font-bold text-gray-900">
                Maktab Kabinetiga Kirish
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Kirish Kodi
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="6 raqamli kod"
                  maxLength={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-600 focus:outline-none font-semibold text-center text-lg tracking-widest"
                  disabled={loading}
                  required
                />
                <p className="text-xs text-gray-500 mt-2">
                  Kodni maktab rahbaridan oling
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  ❌ {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || code.length !== 6}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Tekshirilmoqda...' : 'Kirish'}
              </button>
            </form>

            <div className="mt-8 p-4 bg-green-50 rounded-lg border-l-4 border-green-600">
              <p className="text-sm text-gray-700">
                <strong>Kod yo\'qmi?</strong> Maktab rahbarigi bilan bog\'laning:
              </p>
              <p className="text-sm text-gray-600 mt-2">
                📧 admin@toshloqeco.uz
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
