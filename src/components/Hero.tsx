'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-6xl md:text-7xl mb-6 animate-bounce">🌍</div>

        <h1 className="section-title text-4xl md:text-6xl mb-6">
          Har bir maktab: <br />
          <span className="text-green-600">yashil kelajak</span> sari bir qadam
        </h1>

        <p className="section-subtitle text-xl md:text-2xl max-w-2xl mx-auto">
          Toshliq tumanining maktablarining ekologik faoliyatini reytinglang va tan oling
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/cabinet" className="btn-primary text-lg">
            Boshlash ➜
          </Link>
          <a href="#ranking" className="btn-secondary text-lg">
            Reytingni ko'rish
          </a>
        </div>
      </div>
    </section>
  );
}
