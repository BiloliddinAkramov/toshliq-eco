'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🌱</span>
            <span className="font-bold text-green-700 hidden sm:inline">
              ToshloqEko.uz
            </span>
          </Link>

          <div className="hidden md:flex space-x-8">
            <a href="#stats" className="text-gray-700 hover:text-green-600">
              Statistika
            </a>
            <a href="#ranking" className="text-gray-700 hover:text-green-600">
              Reyting
            </a>
            <a href="#how" className="text-gray-700 hover:text-green-600">
              Qanday ishlaydi
            </a>
            <a href="#schools" className="text-gray-700 hover:text-green-600">
              Maktablar
            </a>
          </div>

          <div className="hidden md:block">
            <Link href="/cabinet" className="btn-primary">
              Boshlash
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#stats" className="block text-gray-700 hover:text-green-600">
              Statistika
            </a>
            <a href="#ranking" className="block text-gray-700 hover:text-green-600">
              Reyting
            </a>
            <a href="#how" className="block text-gray-700 hover:text-green-600">
              Qanday ishlaydi
            </a>
            <a href="#schools" className="block text-gray-700 hover:text-green-600">
              Maktablar
            </a>
            <Link href="/cabinet" className="block btn-primary">
              Boshlash
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
