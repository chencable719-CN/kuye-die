'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { contactInfo } from '@/data';

export default function ContactPage() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-white to-purple-50/30">
      {/* 导航栏 */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl shadow-lg shadow-purple-500/5">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">枯叶蝶</span>
                <span className="text-xs text-gray-400 ml-2">KuyeDie PPT</span>
              </div>
            </Link>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
                className="px-3 py-2 text-gray-500 hover:text-purple-600 font-medium rounded-lg hover:bg-purple-50 transition-all"
              >
                {lang === 'zh' ? 'EN' : '中文'}
              </button>
              <Link
                href="/create"
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-medium rounded-full hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                {lang === 'zh' ? '开始制作' : 'Start Creating'}
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              {lang === 'zh' ? '联系我们' : 'Contact Us'}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-purple-100 text-lg max-w-2xl mx-auto"
            >
              {lang === 'zh' 
                ? '有任何问题或建议？欢迎通过邮箱联系我们'
                : 'Have any questions or suggestions? Feel free to contact us via email'}
            </motion.p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {lang === 'zh' ? '联系方式' : 'Contact Information'}
                </h2>
                <p className="text-gray-600">
                  {lang === 'zh' 
                    ? '您可以通过以下邮箱联系我们，我们会在24小时内回复您'
                    : 'You can contact us via the following email, we will reply within 24 hours'}
                </p>
              </motion.div>

              <div className="space-y-6">
                {/* Gmail */}
                <motion.a
                  href={`mailto:${contactInfo.email.gmail}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-purple-200 transition-all group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 mr-5">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg">Gmail</h3>
                    <p className="text-purple-600">{contactInfo.email.gmail}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {lang === 'zh' ? '国际用户推荐' : 'Recommended for international users'}
                    </p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                </motion.a>

                {/* QQ Email */}
                <motion.a
                  href={`mailto:${contactInfo.email.qq}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-purple-200 transition-all group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 mr-5">
                    <MessageCircle className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg">QQ {lang === 'zh' ? '邮箱' : 'Email'}</h3>
                    <p className="text-purple-600">{contactInfo.email.qq}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {lang === 'zh' ? '国内用户推荐' : 'Recommended for users in China'}
                    </p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                </motion.a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gradient-to-b from-white to-purple-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              {lang === 'zh' ? '常见问题' : 'FAQ'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  q: { zh: '如何制作PPT？', en: 'How to create a PPT?' },
                  a: { zh: '只需输入内容，选择模板，即可自动生成专业PPT。', en: 'Just input content, select template, and generate professional PPT automatically.' }
                },
                {
                  q: { zh: '支付后可以下载几次？', en: 'How many times can I download after payment?' },
                  a: { zh: '支付一次可无限次下载同一PPT。', en: 'Pay once and download the same PPT unlimited times.' }
                },
                {
                  q: { zh: '支持哪些支付方式？', en: 'What payment methods are supported?' },
                  a: { zh: '目前支持支付宝、微信支付。', en: 'Currently supports Alipay and WeChat Pay.' }
                },
                {
                  q: { zh: 'PPT可以修改吗？', en: 'Can I modify the PPT?' },
                  a: { zh: '下载的PPTX文件可以用PowerPoint或其他软件修改。', en: 'Downloaded PPTX files can be modified with PowerPoint or other software.' }
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100"
                >
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">{faq.q[lang]}</h3>
                  <p className="text-gray-600">{faq.a[lang]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {lang === 'zh' ? '准备好制作你的PPT了吗？' : 'Ready to create your PPT?'}
              </h2>
              <p className="text-gray-600 mb-8">
                {lang === 'zh' 
                  ? '立即体验枯叶蝶，快速生成专业演示文稿'
                  : 'Try KuyeDie now and create professional presentations quickly'}
              </p>
              <Link
                href="/create"
                className="inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white text-xl font-bold rounded-full hover:shadow-2xl hover:shadow-purple-500/30 transition-all transform hover:-translate-y-1"
              >
                {lang === 'zh' ? '免费开始制作' : 'Start Creating Free'}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 ml-2">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} 枯叶蝶 KuyeDie PPT. {lang === 'zh' ? '保留所有权利' : 'All rights reserved'}.
          </p>
        </div>
      </footer>
    </div>
  );
}
