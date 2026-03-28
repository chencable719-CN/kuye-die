'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Palette, 
  Layout, 
  Sparkles, 
  Download,
  ChevronLeft,
  ChevronRight,
  Play,
  Check,
  CreditCard,
  Eye
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { templates, featureCategories, paymentInfo } from '@/data';
import type { PPTSlide, PPTTemplate } from '@/types';

export default function CreatePage() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [step, setStep] = useState(1); // 1: 输入内容, 2: 选择模板, 3: 功能配置, 4: 预览支付
  const [content, setContent] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<PPTTemplate | null>(null);
  const [slides, setSlides] = useState<PPTSlide[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, string>>({});
  const [showPreview, setShowPreview] = useState(false);

  // 解析内容，识别多级标题和正文
  const parseContent = useCallback((text: string): PPTSlide[] => {
    const lines = text.split('\n').filter(line => line.trim());
    const result: PPTSlide[] = [];
    let currentSlide: PPTSlide | null = null;

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      
      // 一级标题 (以 # 开头)
      if (trimmedLine.startsWith('# ')) {
        if (currentSlide) result.push(currentSlide);
        currentSlide = {
          id: `slide-${index}`,
          type: 'title',
          title: trimmedLine.replace('# ', ''),
          content: [],
          level: 0
        };
      }
      // 二级标题 (以 ## 开头)
      else if (trimmedLine.startsWith('## ')) {
        if (currentSlide) result.push(currentSlide);
        currentSlide = {
          id: `slide-${index}`,
          type: 'content',
          title: trimmedLine.replace('## ', ''),
          content: [],
          level: 1
        };
      }
      // 三级标题 (以 ### 开头)
      else if (trimmedLine.startsWith('### ')) {
        if (currentSlide && currentSlide.content.length > 0) {
          result.push(currentSlide);
          currentSlide = {
            id: `slide-${index}`,
            type: 'content',
            title: trimmedLine.replace('### ', ''),
            content: [],
            level: 2
          };
        } else if (currentSlide) {
          currentSlide.content.push(trimmedLine.replace('### ', ''));
        }
      }
      // 正文内容
      else if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
        if (currentSlide) {
          currentSlide.content.push(trimmedLine.replace(/^[-*] /, ''));
        }
      }
      // 普通段落
      else if (trimmedLine.length > 0) {
        if (currentSlide) {
          currentSlide.content.push(trimmedLine);
        } else {
          // 如果没有标题，创建一个默认幻灯片
          currentSlide = {
            id: `slide-${index}`,
            type: 'content',
            title: lang === 'zh' ? '内容' : 'Content',
            content: [trimmedLine],
            level: 1
          };
        }
      }
    });

    if (currentSlide) result.push(currentSlide);
    return result.length > 0 ? result : [{
      id: 'slide-0',
      type: 'title',
      title: lang === 'zh' ? '开始输入内容' : 'Start Input',
      content: [],
      level: 0
    }];
  }, [lang]);

  // 处理内容变化
  const handleContentChange = (value: string) => {
    setContent(value);
    setSlides(parseContent(value));
  };

  // 选择功能选项
  const handleFeatureSelect = (featureId: string, optionId: string) => {
    setSelectedFeatures(prev => ({
      ...prev,
      [featureId]: optionId
    }));
  };

  // 步骤信息
  const steps = [
    { number: 1, title: { zh: '输入内容', en: 'Input Content' }, icon: FileText },
    { number: 2, title: { zh: '选择模板', en: 'Select Template' }, icon: Palette },
    { number: 3, title: { zh: '功能配置', en: 'Features' }, icon: Sparkles },
    { number: 4, title: { zh: '预览支付', en: 'Preview & Pay' }, icon: CreditCard },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header lang={lang} onLangChange={setLang} />
      
      <main className="flex-1 pt-16">
        {/* Steps Progress */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              {steps.map((s, index) => (
                <div key={s.number} className="flex items-center">
                  <button
                    onClick={() => setStep(s.number)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                      step >= s.number 
                        ? 'bg-purple-100 text-purple-600' 
                        : 'text-gray-400'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step >= s.number 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-gray-200'
                    }`}>
                      {step > s.number ? <Check className="w-4 h-4" /> : s.number}
                    </div>
                    <span className="hidden sm:block">{s.title[lang]}</span>
                  </button>
                  {index < steps.length - 1 && (
                    <ChevronRight className="w-5 h-5 text-gray-300 mx-2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Input Content */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {/* Content Input */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    {lang === 'zh' ? '输入您的内容' : 'Input Your Content'}
                  </h2>
                  <p className="text-gray-500 text-sm mb-4">
                    {lang === 'zh' 
                      ? '使用 # 表示一级标题，## 表示二级标题，### 表示三级标题，- 或 * 表示列表项'
                      : 'Use # for level 1 title, ## for level 2, ### for level 3, - or * for list items'}
                  </p>
                  <textarea
                    value={content}
                    onChange={(e) => handleContentChange(e.target.value)}
                    placeholder={lang === 'zh' 
                      ? '# 标题\n## 副标题\n- 要点1\n- 要点2\n\n## 另一个副标题\n- 要点3'
                      : '# Title\n## Subtitle\n- Point 1\n- Point 2\n\n## Another Subtitle\n- Point 3'
                    }
                    className="w-full h-96 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none font-mono text-sm"
                  />
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {slides.length} {lang === 'zh' ? '页幻灯片' : 'slides'}
                    </span>
                    <button
                      onClick={() => setStep(2)}
                      disabled={slides.length === 0}
                      className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                    >
                      {lang === 'zh' ? '下一步' : 'Next'}
                    </button>
                  </div>
                </div>

                {/* Preview */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    {lang === 'zh' ? '内容预览' : 'Content Preview'}
                  </h2>
                  <div className="space-y-4 max-h-[500px] overflow-y-auto">
                    {slides.map((slide, index) => (
                      <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 rounded-xl border ${
                          slide.level === 0 
                            ? 'bg-purple-50 border-purple-200' 
                            : slide.level === 1 
                            ? 'bg-blue-50 border-blue-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-xs px-2 py-1 bg-white rounded-full text-gray-500">
                            {lang === 'zh' ? `第 ${index + 1} 页` : `Slide ${index + 1}`}
                          </span>
                          <span className="text-xs px-2 py-1 bg-white rounded-full text-gray-500">
                            {slide.level === 0 ? (lang === 'zh' ? '一级标题' : 'Level 1') : 
                             slide.level === 1 ? (lang === 'zh' ? '二级标题' : 'Level 2') : 
                             (lang === 'zh' ? '正文' : 'Body')}
                          </span>
                        </div>
                        <h3 className={`font-semibold text-gray-900 ${
                          slide.level === 0 ? 'text-lg' : 'text-base'
                        }`}>
                          {slide.title}
                        </h3>
                        {slide.content.length > 0 && (
                          <ul className="mt-2 space-y-1">
                            {slide.content.map((item, i) => (
                              <li key={i} className="text-sm text-gray-600 flex items-start">
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Select Template */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    {lang === 'zh' ? '选择模板' : 'Select Template'}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {templates.map((template) => (
                      <motion.div
                        key={template.id}
                        whileHover={{ y: -5 }}
                        onClick={() => setSelectedTemplate(template)}
                        className={`cursor-pointer rounded-2xl overflow-hidden border-2 transition-all ${
                          selectedTemplate?.id === template.id 
                            ? 'border-purple-500 shadow-lg' 
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="aspect-[16/9] bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                          <div className="text-center p-4">
                            <div className="text-xl font-bold text-gray-900 mb-1">
                              {template.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {template.nameEn}
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs px-2 py-1 bg-purple-100 text-purple-600 rounded-full">
                              {template.category}
                            </span>
                            {selectedTemplate?.id === template.id && (
                              <Check className="w-5 h-5 text-purple-600" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {lang === 'zh' ? template.description : template.descriptionEn}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-6 py-2 border border-gray-200 text-gray-700 rounded-full font-medium hover:bg-gray-50 transition-all"
                    >
                      {lang === 'zh' ? '上一步' : 'Previous'}
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      disabled={!selectedTemplate}
                      className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                    >
                      {lang === 'zh' ? '下一步' : 'Next'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Features Configuration */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    {lang === 'zh' ? '功能配置' : 'Feature Configuration'}
                  </h2>
                  
                  <div className="space-y-8">
                    {featureCategories.map((category) => (
                      <div key={category.id} className="border border-gray-100 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                          <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mr-3">
                            <Layout className="w-4 h-4" />
                          </span>
                          {lang === 'zh' ? category.name : category.nameEn}
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {category.features.map((feature) => (
                            <div key={feature.id} className="bg-gray-50 rounded-lg p-4">
                              <h4 className="font-medium text-gray-900 mb-2">
                                {lang === 'zh' ? feature.name : feature.nameEn}
                              </h4>
                              {feature.options && (
                                <div className="flex flex-wrap gap-2">
                                  {feature.options.map((option) => (
                                    <button
                                      key={option.id}
                                      onClick={() => handleFeatureSelect(feature.id, option.id)}
                                      className={`px-3 py-1 text-sm rounded-full transition-all ${
                                        selectedFeatures[feature.id] === option.id
                                          ? 'bg-purple-600 text-white'
                                          : 'bg-white border border-gray-200 text-gray-600 hover:border-purple-300'
                                      }`}
                                    >
                                      {lang === 'zh' ? option.name : option.nameEn}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setStep(2)}
                      className="px-6 py-2 border border-gray-200 text-gray-700 rounded-full font-medium hover:bg-gray-50 transition-all"
                    >
                      {lang === 'zh' ? '上一步' : 'Previous'}
                    </button>
                    <button
                      onClick={() => setStep(4)}
                      className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium hover:shadow-lg transition-all"
                    >
                      {lang === 'zh' ? '下一步' : 'Next'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Preview & Payment */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Preview */}
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold text-gray-900">
                        {lang === 'zh' ? '预览PPT' : 'Preview PPT'}
                      </h2>
                      <button
                        onClick={() => setShowPreview(!showPreview)}
                        className="flex items-center space-x-2 px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-all"
                      >
                        <Eye className="w-4 h-4" />
                        <span>{lang === 'zh' ? '全屏预览' : 'Full Preview'}</span>
                      </button>
                    </div>
                    
                    <div className="aspect-[16/9] bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-4">
                      <div className="text-center">
                        <FileText className="w-16 h-16 text-purple-300 mx-auto mb-4" />
                        <p className="text-gray-500">
                          {lang === 'zh' ? 'PPT预览区域' : 'PPT Preview Area'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-2">
                      {slides.slice(0, 8).map((slide, index) => (
                        <div
                          key={slide.id}
                          className="aspect-[16/9] bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500"
                        >
                          {index + 1}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                      {lang === 'zh' ? '确认信息' : 'Confirm Info'}
                    </h2>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between py-3 border-b border-gray-100">
                        <span className="text-gray-500">{lang === 'zh' ? '幻灯片数量' : 'Slides'}</span>
                        <span className="font-medium">{slides.length} {lang === 'zh' ? '页' : 'slides'}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-gray-100">
                        <span className="text-gray-500">{lang === 'zh' ? '选择模板' : 'Template'}</span>
                        <span className="font-medium">{selectedTemplate?.name || '-'}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-gray-100">
                        <span className="text-gray-500">{lang === 'zh' ? '导出格式' : 'Format'}</span>
                        <span className="font-medium">PPTX</span>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
                      <div className="text-center">
                        <span className="text-gray-500 text-sm">
                          {lang === 'zh' ? '应付金额' : 'Total Amount'}
                        </span>
                        <div className="text-4xl font-bold text-gray-900 my-2">
                          ¥{paymentInfo.price}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <p className="text-sm text-gray-500">
                        {lang === 'zh' ? '选择支付方式' : 'Select Payment Method'}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {paymentInfo.methods.map((method) => (
                          <button
                            key={method.id}
                            className="flex items-center justify-center space-x-2 py-3 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-all"
                          >
                            <CreditCard className="w-5 h-5 text-gray-400" />
                            <span className="font-medium">
                              {lang === 'zh' ? method.name : method.nameEn}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <button
                        onClick={() => setStep(3)}
                        className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 rounded-full font-medium hover:bg-gray-50 transition-all"
                      >
                        {lang === 'zh' ? '返回修改' : 'Go Back'}
                      </button>
                      <button
                        className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>{lang === 'zh' ? '支付并下载' : 'Pay & Download'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
