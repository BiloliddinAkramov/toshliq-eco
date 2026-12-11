'use client';

import { motion } from 'framer-motion';
import { Key, Plus, TrendingUp, Leaf, Recycle, Sprout, Trash2, BookOpen, Star } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      Icon: Key,
      title: 'Kod ol',
      description: 'Maktab rahbaridan kiritish kodini oling',
      color: 'from-purple-500 to-purple-600',
    },
    {
      Icon: Plus,
      title: 'Ish qo\'shish',
      description: 'Ekologik ishingizni suratlari bilan qo\'shing',
      color: 'from-blue-500 to-blue-600',
    },
    {
      Icon: TrendingUp,
      title: 'Reytingga ko\'tar',
      description: 'Admin tasdiqlagandan keyin reytingda ko\'tarilasiz',
      color: 'from-green-500 to-green-600',
    },
  ];

  const workTypes = [
    { Icon: Leaf, name: 'Daraxt', points: '10', color: 'bg-green-100', iconColor: 'text-green-600' },
    { Icon: Recycle, name: 'Makulatura', points: '8', color: 'bg-blue-100', iconColor: 'text-blue-600' },
    { Icon: Sprout, name: 'Obodonlashtirish', points: '7', color: 'bg-emerald-100', iconColor: 'text-emerald-600' },
    { Icon: Trash2, name: 'Tozalash', points: '6', color: 'bg-yellow-100', iconColor: 'text-yellow-600' },
    { Icon: BookOpen, name: 'Dars/Tadbir', points: '5', color: 'bg-orange-100', iconColor: 'text-orange-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="how" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="section-title text-center text-3xl md:text-4xl"
        >
          Qanday Ishlaydi
        </motion.h2>

        {/* Steps */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div key={index} variants={itemVariants}>
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all relative overflow-hidden group"
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-all`}></div>

                {/* Step number */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-600">
                  {index + 1}
                </div>

                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <step.Icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">
                  {step.title}
                </h3>
                <p className="text-gray-600 relative z-10">{step.description}</p>

                {/* Line connector */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 w-8 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scoring System */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Background shapes */}
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-green-200 rounded-full opacity-10 blur-3xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          ></motion.div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 justify-center mb-2">
              <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                Reyting Mantiqi
              </h3>
              <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            </div>
            <p className="text-gray-700 text-center mb-8 font-medium">
              Faqat tasdiqlangan ishlar ballga hisoblanadi
            </p>

            <motion.div
              className="grid grid-cols-2 md:grid-cols-5 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {workTypes.map((type, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    className={`${type.color} rounded-2xl p-4 text-center shadow-md hover:shadow-lg transition-all cursor-pointer`}
                  >
                    <div className="flex justify-center mb-2">
                      <type.Icon className={`w-8 h-8 ${type.iconColor}`} />
                    </div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      {type.name}
                    </p>
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-2xl font-bold text-green-600">
                        {type.points}
                      </span>
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
