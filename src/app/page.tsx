'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Leaf, 
  Sparkles, 
  Zap, 
  Palette, 
  Download,
  ChevronRight,
  Star,
  Users,
  FileText,
  Play,
  BookOpen,
  ArrowRight,
  Check,
  Menu,
  X,
  Code,
  Layers,
  Wand2,
  Mail,
  MessageCircle
} from 'lucide-react';
import { contactInfo, templates, examples } from '@/data';

// 粒子背景组件
function ParticleBackground() {
  useEffect(() => {
    // 动态加载 particles.js
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/tsparticles@2.12.0/tsparticles.bundle.min.js';
    script.async = true;
    script.onload = () => {
      // @ts-ignore
      if (window.tsParticles) {
        // @ts-ignore
        window.tsParticles.load('particles-js', {
          particles: {
            number: { value: 60, density: { enable: true, value_area: 800 } },
            color: { value: ['#8B5CF6', '#EC4899', '#d4af37'] },
            shape: { type: 'circle' },
            opacity: { value: 0.4, random: true },
            size: { value: 3, random: true },
            move: {
              enable: true,
              speed: 1.5,
              direction: 'none',
              random: true,
              straight: false,
              out_mode: 'out',
            },
            links: {
              enable: true,
              distance: 150,
              color: '#8B5CF6',
              opacity: 0.2,
              width: 1,
            },
          },
          interactivity: {
            events: {
              onhover: { enable: true, mode: 'repulse' },
              onclick: { enable: true, mode: 'push' },
            },
            modes: {
              repulse: { distance: 100 },
              push: { quantity: 4 },
            },
          },
        });
      }
    };
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return <div id="particles-js" className="fixed inset-0 pointer-events-none" />;
}

// 打字机效果组件
function TypewriterText({ texts, className }: { texts: string[]; className?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const text = texts[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentText.length < text.length) {
          setCurrentText(text.slice(0, currentText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(text.slice(0, currentText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentIndex, texts]);

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

// 滚动触发动画组件
function ScrollReveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 浮动卡片组件
function FloatingCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      animate={{
        y: [0, -15, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: Zap,
      title: { zh: '智能识别', en: 'Smart Recognition' },
      description: { zh: 'AI自动识别多级标题和正文结构', en: 'AI auto-recognizes multi-level titles and body text' },
      color: 'from-yellow-400 to-orange-500',
      shadowColor: 'shadow-orange-500/30',
    },
    {
      icon: Palette,
      title: { zh: '丰富模板', en: 'Rich Templates' },
      description: { zh: '多种风格模板任你选择', en: 'Multiple style templates to choose from' },
      color: 'from-purple-500 to-pink-500',
      shadowColor: 'shadow-purple-500/30',
    },
    {
      icon: Wand2,
      title: { zh: '精美动画', en: 'Beautiful Animations' },
      description: { zh: '一键添加专业动画效果', en: 'Add professional animations with one click' },
      color: 'from-cyan-400 to-blue-500',
      shadowColor: 'shadow-cyan-500/30',
    },
    {
      icon: Download,
      title: { zh: '一键导出', en: 'One-Click Export' },
      description: { zh: '支持PPTX、PDF等多种格式', en: 'Support PPTX, PDF and more formats' },
      color: 'from-green-400 to-emerald-500',
      shadowColor: 'shadow-green-500/30',
    },
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: { zh: '用户', en: 'Users' }, suffix: '' },
    { icon: FileText, value: '50,000+', label: { zh: 'PPT生成', en: 'PPTs Generated' }, suffix: '' },
    { icon: Star, value: '4.9', label: { zh: '用户评分', en: 'User Rating' }, suffix: '/5' },
  ];

  const tutorialSteps = [
    {
      step: 1,
      icon: Code,
      title: { zh: '输入内容', en: 'Input Content' },
      description: { zh: '使用#标记标题，自动识别层级', en: 'Use # to mark headings, auto-detect levels' },
    },
    {
      step: 2,
      icon: Layers,
      title: { zh: '选择模板', en: 'Select Template' },
      description: { zh: '6大风格模板任你选择', en: 'Choose from 6 style templates' },
    },
    {
      step: 3,
      icon: Palette,
      title: { zh: '配置功能', en: 'Configure Features' },
      description: { zh: '自定义布局、配色、动画', en: 'Customize layout, colors, animations' },
    },
    {
      step: 4,
      icon: Download,
      title: { zh: '下载PPT', en: 'Download PPT' },
      description: { zh: '支付2元，立即下载', en: 'Pay ¥2, download instantly' },
    },
  ];

  const heroTexts = lang === 'zh' 
    ? ['让PPT制作更简单', '一键生成专业演示文稿', 'AI智能内容识别', '精美模板随心选']
    : ['Make PPT creation easy', 'Generate professional presentations', 'AI smart content recognition', 'Beautiful templates'];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-white to-purple-50/30">
      {/* 粒子背景 */}
      <ParticleBackground />

      {/* 导航栏 */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-purple-500/5'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30"
              >
                <Leaf className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </motion.div>
              <div className="hidden sm:block">
                <div className="text-xl md:text-2xl font-bold">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">枯叶蝶</span>
                  <span className="text-gray-400 ml-1 text-sm md:text-base">KuyeDie</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {[
                { href: '#features', label: { zh: '功能', en: 'Features' } },
                { href: '#templates', label: { zh: '模板', en: 'Templates' } },
                { href: '#tutorial', label: { zh: '教程', en: 'Tutorial' } },
                { href: '#pricing', label: { zh: '定价', en: 'Pricing' } },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-gray-600 hover:text-purple-600 font-medium rounded-lg hover:bg-purple-50 transition-all duration-300"
                >
                  {item.label[lang]}
                </Link>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <button
                onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
                className="px-3 py-2 text-gray-500 hover:text-purple-600 font-medium rounded-lg hover:bg-purple-50 transition-all"
              >
                {lang === 'zh' ? 'EN' : '中文'}
              </button>
              <Link
                href="/create"
                className="group px-6 py-2.5 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-medium rounded-full hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 flex items-center"
              >
                {lang === 'zh' ? '开始制作' : 'Start Now'}
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-purple-600 rounded-lg hover:bg-purple-50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100"
            >
              <div className="px-4 py-4 space-y-2">
                {[
                  { href: '#features', label: { zh: '功能', en: 'Features' } },
                  { href: '#templates', label: { zh: '模板', en: 'Templates' } },
                  { href: '#tutorial', label: { zh: '教程', en: 'Tutorial' } },
                  { href: '#pricing', label: { zh: '定价', en: 'Pricing' } },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 text-gray-700 hover:text-purple-600 font-medium rounded-lg hover:bg-purple-50 transition-all"
                  >
                    {item.label[lang]}
                  </Link>
                ))}
                <div className="pt-2 border-t border-gray-100">
                  <Link
                    href="/create"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium rounded-lg text-center"
                  >
                    {lang === 'zh' ? '开始制作' : 'Start Now'}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 8, repeat: Infinity, delay: 2 }}
              className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{ duration: 10, repeat: Infinity, delay: 4 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-orange-300 to-yellow-300 rounded-full blur-3xl"
            />
          </div>

          <motion.div
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32"
          >
            <div className="text-center">
              {/* 徽章 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg shadow-purple-500/10 mb-8"
              >
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium text-gray-700">
                  {lang === 'zh' ? 'AI 驱动的 PPT 制作工具' : 'AI-Powered PPT Creation Tool'}
                </span>
              </motion.div>

              {/* 主标题 */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
              >
                <span className="block text-gray-900">
                  {lang === 'zh' ? '让PPT制作' : 'Make PPT Creation'}
                </span>
                <span className="block mt-2 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                  <TypewriterText texts={heroTexts} />
                </span>
              </motion.h1>

              {/* 副标题 */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
              >
                {lang === 'zh' 
                  ? '枯叶蝶(KuyeDie)是一款专业的在线PPT制作工具，智能识别内容、丰富模板、精美动画，让您的演示文稿脱颖而出'
                  : 'KuyeDie is a professional online PPT creation tool with smart recognition, rich templates, and beautiful animations'}
              </motion.p>

              {/* CTA 按钮 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <Link
                  href="/create"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white text-lg font-semibold rounded-full hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 transform hover:-translate-y-1"
                >
                  {lang === 'zh' ? '立即开始制作' : 'Start Creating Now'}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="#tutorial"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 text-lg font-semibold rounded-full border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-300"
                >
                  <Play className="w-5 h-5 mr-2" />
                  {lang === 'zh' ? '观看演示' : 'Watch Demo'}
                </a>
              </motion.div>

              {/* 统计数据 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="w-6 h-6 mx-auto mb-2 text-purple-500" />
                    <div className="text-3xl md:text-4xl font-bold text-gray-900">
                      {stat.value}
                      <span className="text-lg text-gray-400">{stat.suffix}</span>
                    </div>
                    <div className="text-gray-500 text-sm">{stat.label[lang]}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* 滚动提示 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-purple-500 rounded-full"
              />
            </div>
          </motion.div>
        </section>

        {/* 功能特点 Section */}
        <section id="features" className="py-20 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
                <Zap className="w-4 h-4" />
                <span>{lang === 'zh' ? '核心功能' : 'Core Features'}</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {lang === 'zh' ? '为什么选择枯叶蝶？' : 'Why Choose KuyeDie?'}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                {lang === 'zh' 
                  ? '强大的AI能力，丰富的模板库，让PPT制作变得前所未有的简单'
                  : 'Powerful AI capabilities, rich template library, making PPT creation easier than ever'}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {features.map((feature, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <FloatingCard delay={index * 0.2}>
                    <div className="group relative p-6 md:p-8 bg-white rounded-2xl md:rounded-3xl border border-gray-100 hover:border-purple-200 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 h-full">
                      <div className={`w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg ${feature.shadowColor}`}>
                        <feature.icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {feature.title[lang]}
                      </h3>
                      <p className="text-gray-600">
                        {feature.description[lang]}
                      </p>
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </FloatingCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 教程 Section */}
        <section id="tutorial" className="py-20 md:py-32 bg-gradient-to-b from-white via-purple-50/50 to-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
                <BookOpen className="w-4 h-4" />
                <span>{lang === 'zh' ? '使用教程' : 'How It Works'}</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {lang === 'zh' ? '4步轻松制作专业PPT' : '4 Steps to Professional PPTs'}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                {lang === 'zh' 
                  ? '简单高效的制作流程，让每个人都能快速上手'
                  : 'Simple and efficient workflow, easy for everyone to get started'}
              </p>
            </ScrollReveal>

            {/* 步骤卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative">
              {/* 连接线 */}
              <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-purple-200 via-pink-200 to-orange-200" />
              
              {tutorialSteps.map((step, index) => (
                <ScrollReveal key={index} delay={index * 0.15}>
                  <div className="relative">
                    <div className="text-center">
                      <div className="relative inline-block mb-6">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/20">
                          <step.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full shadow-lg flex items-center justify-center text-sm font-bold text-purple-600">
                          {step.step}
                        </div>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                        {step.title[lang]}
                      </h3>
                      <p className="text-gray-600 text-sm md:text-base">
                        {step.description[lang]}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal className="text-center mt-12" delay={0.6}>
              <Link
                href="/create"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white text-lg font-semibold rounded-full hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300"
              >
                {lang === 'zh' ? '立即体验' : 'Try It Now'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* 模板展示 Section */}
        <section id="templates" className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
                <Palette className="w-4 h-4" />
                <span>{lang === 'zh' ? '精选模板' : 'Premium Templates'}</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {lang === 'zh' ? '多种风格模板任你选' : 'Multiple Style Templates'}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                {lang === 'zh' 
                  ? '专业设计的模板，覆盖商务、教育、科技等多种场景'
                  : 'Professionally designed templates for business, education, tech and more'}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {templates.slice(0, 6).map((template, index) => (
                <ScrollReveal key={template.id} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-purple-200 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500"
                  >
                    <div className="aspect-[16/9] bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100 flex items-center justify-center relative overflow-hidden">
                      <div className="text-center p-6 relative z-10">
                        <div className="text-2xl font-bold text-gray-900 mb-2">
                          {template.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {template.nameEn}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 via-pink-500/0 to-orange-400/0 group-hover:from-purple-600/10 group-hover:via-pink-500/10 group-hover:to-orange-400/10 transition-all duration-500" />
                    </div>
                    <div className="p-4 md:p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-xs font-medium">
                          {template.category}
                        </span>
                        <span className="text-xs text-gray-400">
                          {template.categoryEn}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {template.description}
                      </p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal className="text-center mt-12" delay={0.6}>
              <Link
                href="/create"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-purple-200 text-purple-600 text-lg font-semibold rounded-full hover:bg-purple-50 hover:border-purple-300 transition-all duration-300"
              >
                {lang === 'zh' ? '查看全部模板' : 'View All Templates'}
                <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* 定价 Section */}
        <section id="pricing" className="py-20 md:py-32 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                {lang === 'zh' ? '简单透明的定价' : 'Simple & Transparent Pricing'}
              </h2>
              <p className="text-purple-100 max-w-2xl mx-auto text-lg">
                {lang === 'zh' 
                  ? '每份PPT仅需2元，无隐藏费用，支持多种支付方式'
                  : 'Only ¥2 per PPT, no hidden fees, multiple payment methods'}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="max-w-lg mx-auto">
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20">
                  <div className="text-center mb-8">
                    <div className="flex items-baseline justify-center">
                      <span className="text-6xl md:text-7xl font-bold">¥2</span>
                      <span className="text-xl text-purple-200 ml-2">
                        {lang === 'zh' ? '/ 份PPT' : '/ PPT'}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {[
                      lang === 'zh' ? '无限模板选择' : 'Unlimited template selection',
                      lang === 'zh' ? 'AI智能内容识别' : 'AI smart content recognition',
                      lang === 'zh' ? '精美动画效果' : 'Beautiful animation effects',
                      lang === 'zh' ? '多格式导出（PPTX/PDF）' : 'Multi-format export (PPTX/PDF)',
                      lang === 'zh' ? '无水印高清下载' : 'No watermark HD download',
                    ].map((item, index) => (
                      <li key={index} className="flex items-center text-white/90">
                        <Check className="w-5 h-5 mr-3 text-green-400" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/create"
                    className="block w-full py-4 bg-white text-purple-600 text-center text-lg font-bold rounded-2xl hover:shadow-2xl hover:shadow-white/20 transition-all duration-300"
                  >
                    {lang === 'zh' ? '立即开始制作' : 'Start Creating Now'}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 案例 Section */}
        <section className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
                <FileText className="w-4 h-4" />
                <span>{lang === 'zh' ? '案例展示' : 'Example Showcases'}</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {lang === 'zh' ? '用户生成的精彩案例' : 'Amazing Examples by Users'}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                {lang === 'zh' 
                  ? '看看其他用户用枯叶蝶制作的精美演示文稿'
                  : 'See the beautiful presentations created by KuyeDie users'}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {examples.map((example, index) => (
                <ScrollReveal key={example.id} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-purple-200 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="aspect-[4/3] bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
                      <FileText className="w-12 h-12 text-purple-300" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">
                        {example.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-2 line-clamp-2">
                        {example.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>{example.slides} {lang === 'zh' ? '页' : 'slides'}</span>
                        <span>{example.category}</span>
                      </div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal className="text-center mt-12" delay={0.5}>
              <Link
                href="/examples"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-200 text-gray-700 text-lg font-semibold rounded-full hover:border-purple-300 hover:bg-purple-50 transition-all duration-300"
              >
                {lang === 'zh' ? '查看更多案例' : 'View More Examples'}
                <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-white to-purple-50/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                {lang === 'zh' ? '准备好制作你的PPT了吗？' : 'Ready to Create Your PPT?'}
              </h2>
              <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
                {lang === 'zh' 
                  ? '加入超过10,000名用户的行列，用枯叶蝶制作专业演示文稿'
                  : 'Join over 10,000 users and create professional presentations with KuyeDie'}
              </p>
              <Link
                href="/create"
                className="inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white text-xl font-bold rounded-full hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 transform hover:-translate-y-1"
              >
                {lang === 'zh' ? '免费开始制作' : 'Start Creating Free'}
                <ArrowRight className="w-6 h-6 ml-2" />
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">枯叶蝶</span>
                  <span className="text-xs text-gray-500 ml-2">KuyeDie PPT</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-6 max-w-md">
                {lang === 'zh' 
                  ? '专业的在线PPT制作工具，AI智能识别、丰富模板、精美动画，让您的演示文稿更加出彩'
                  : 'Professional online PPT creation tool with AI recognition, rich templates, and beautiful animations'}
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-600 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-600 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">{lang === 'zh' ? '快速链接' : 'Quick Links'}</h3>
              <ul className="space-y-3">
                {[
                  { href: '/', label: { zh: '首页', en: 'Home' } },
                  { href: '/create', label: { zh: '制作PPT', en: 'Create PPT' } },
                  { href: '/examples', label: { zh: '案例展示', en: 'Examples' } },
                  { href: '#pricing', label: { zh: '定价', en: 'Pricing' } },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center group">
                      <ChevronRight className="w-4 h-4 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.label[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">{lang === 'zh' ? '联系方式' : 'Contact Us'}</h3>
              <ul className="space-y-3">
                <li>
                  <a href={`mailto:${contactInfo.email.gmail}`} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-purple-400" />
                    {contactInfo.email.gmail}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contactInfo.email.qq}`} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center">
                    <MessageCircle className="w-4 h-4 mr-2 text-purple-400" />
                    {contactInfo.email.qq}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 mt-10 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} 枯叶蝶 KuyeDie PPT. {lang === 'zh' ? '保留所有权利' : 'All rights reserved'}.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              {lang === 'zh' ? '让PPT制作变得简单高效' : 'Making PPT creation simple and efficient'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
