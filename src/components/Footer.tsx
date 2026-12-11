'use client';

import { motion } from 'framer-motion';
import { Leaf, Mail, Phone, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    { href: '#stats', label: 'Statistika' },
    { href: '#ranking', label: 'Reyting' },
    { href: '#how', label: 'Qanday ishlaydi' },
  ];

  const contactInfo = [
    { Icon: Phone, text: '+998 (67) 123-45-67' },
    { Icon: Mail, text: 'info@toshloqeco.uz' },
    { Icon: MapPin, text: 'Toshliq tumani, Sharisabz sh.' },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Top section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-green-400" />
              <h3 className="text-2xl font-bold">ToshloqEko.uz</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Toshliq tumanining maktablarining ekologik faoliyatini reytinglash platformasi
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-6">Havolalar</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <motion.li
                  key={link.href}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-6">Aloqa</h4>
            <div className="space-y-3">
              {contactInfo.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-center gap-3 text-gray-400 hover:text-green-400 transition-colors cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <item.Icon className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.3 }}
          className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8"
        ></motion.div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 text-gray-400 mb-4">
            <span>Yashil kelajak uchun birgalikda</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            </motion.div>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 ToshloqEko.uz | Toshliq tuman Ma'muriyati | Barcha huquqlar himoyalangan
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
