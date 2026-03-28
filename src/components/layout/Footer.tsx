'use client';

import Link from 'next/link';
import { Leaf, Mail, MessageCircle } from 'lucide-react';
import { contactInfo } from '@/data';

interface FooterProps {
  lang?: 'zh' | 'en';
}

export default function Footer({ lang = 'zh' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="w-8 h-8 text-purple-400" />
              <div>
                <span className="text-xl font-bold">枯叶蝶</span>
                <span className="text-xs text-gray-400 ml-2">KuyeDie PPT</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              {lang === 'zh' 
                ? '专业的在线PPT制作工具，让您的演示文稿更加出彩'
                : 'Professional online PPT creation tool to make your presentations stand out'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4">
              {lang === 'zh' ? '快速链接' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white text-sm transition-colors">
                  {lang === 'zh' ? '首页' : 'Home'}
                </Link>
              </li>
              <li>
                <Link href="/create" className="text-gray-400 hover:text-white text-sm transition-colors">
                  {lang === 'zh' ? '制作PPT' : 'Create PPT'}
                </Link>
              </li>
              <li>
                <Link href="/examples" className="text-gray-400 hover:text-white text-sm transition-colors">
                  {lang === 'zh' ? '案例展示' : 'Examples'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold mb-4">
              {lang === 'zh' ? '联系方式' : 'Contact Us'}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-purple-400" />
                <a href={`mailto:${contactInfo.email.gmail}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {contactInfo.email.gmail}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-purple-400" />
                <a href={`mailto:${contactInfo.email.qq}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {contactInfo.email.qq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} 枯叶蝶 KuyeDie PPT. {lang === 'zh' ? '保留所有权利' : 'All rights reserved'}.
          </p>
        </div>
      </div>
    </footer>
  );
}
