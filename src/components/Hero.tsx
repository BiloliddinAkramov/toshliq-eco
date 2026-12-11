'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Leaf, TrendingUp, ArrowRight } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
  };

  return (
    <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-green-50 via-white to-white overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Floating Icon */}
        <motion.div variants={floatingVariants} animate="animate" className="mb-8">
          <div className="inline-block p-6 bg-green-100 rounded-2xl">
            <Leaf className="w-16 h-16 text-green-600" strokeWidth={1.5} />
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Har bir maktab: <br />
          <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
            yashil kelajak
          </span>
          <br />
          sari bir qadam
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Toshliq tumanining maktablarining ekologik faoliyatini reytinglang va tan oling
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/cabinet"
              className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all shadow-lg hover:shadow-xl"
            >
              Boshlash
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href="#ranking"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-green-600 text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-all"
            >
              Reytingni ko'rish
              <TrendingUp className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating shapes */}
      <motion.div
        className="absolute top-32 left-20 w-20 h-20 border-2 border-green-200 rounded-lg opacity-30"
        animate={{
          rotate: 360,
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
      ></motion.div>

      <motion.div
        className="absolute bottom-32 right-20 w-32 h-32 border-2 border-green-200 rounded-full opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
      ></motion.div>
    </section>
  );
}
