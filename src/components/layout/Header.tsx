'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X, Leaf } from 'lucide-react';

interface HeaderProps {
  lang?: 'zh' | 'en';
  onLangChange?: (lang: 'zh' | 'en') => void;
}

export default function Header({ lang = 'zh', onLangChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: { zh: '首页', en: 'Home' } },
    { href: '/create', label: { zh: '制作PPT', en: 'Create PPT' } },
    { href: '/examples', label: { zh: '案例展示', en: 'Examples' } },
    { href: '/contact', label: { zh: '联系我们', en: 'Contact' } },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Leaf className="w-8 h-8 text-purple-600" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                枯叶蝶
              </span>
              <span className="text-xs text-gray-400 -mt-1">KuyeDie PPT</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-600 hover:text-purple-600 transition-colors relative group"
              >
                <span>{item.label[lang]}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => onLangChange?.(lang === 'zh' ? 'en' : 'zh')}
              className="px-3 py-1 rounded-full text-sm border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all"
            >
              {lang === 'zh' ? 'EN' : '中文'}
            </button>
            <Link
              href="/create"
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-medium hover:shadow-lg hover:shadow-purple-200 transition-all"
            >
              {lang === 'zh' ? '开始制作' : 'Start Creating'}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100"
        >
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 text-gray-600 hover:text-purple-600"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label[lang]}
              </Link>
            ))}
            <button
              onClick={() => onLangChange?.(lang === 'zh' ? 'en' : 'zh')}
              className="w-full py-2 text-center border border-gray-200 rounded-lg"
            >
              {lang === 'zh' ? 'Switch to English' : '切换到中文'}
            </button>
            <Link
              href="/create"
              className="block w-full py-2 text-center bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              {lang === 'zh' ? '开始制作' : 'Start Creating'}
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
