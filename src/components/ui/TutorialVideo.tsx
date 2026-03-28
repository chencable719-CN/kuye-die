'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ChevronRight, CheckCircle, Eye } from 'lucide-react';

interface TutorialVideoProps {
  lang?: 'zh' | 'en';
}

export default function TutorialVideo({ lang = 'zh' }: TutorialVideoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const tutorialSteps = [
    {
      title: { zh: '输入内容', en: 'Input Content' },
      description: { 
        zh: '在文本框中输入您的PPT内容，使用 # 标记标题层级', 
        en: 'Enter your PPT content in the text box, use # to mark heading levels' 
      },
      image: '/tutorial/step1.png'
    },
    {
      title: { zh: '选择模板', en: 'Select Template' },
      description: { 
        zh: '从丰富的模板库中选择适合您场景的模板样式', 
        en: 'Choose a template style that fits your scenario from our rich template library' 
      },
      image: '/tutorial/step2.png'
    },
    {
      title: { zh: '配置功能', en: 'Configure Features' },
      description: { 
        zh: '自定义布局、配色、动画等功能，打造个性化PPT', 
        en: 'Customize layout, colors, animations and more to create your personalized PPT' 
      },
      image: '/tutorial/step3.png'
    },
    {
      title: { zh: '预览下载', en: 'Preview & Download' },
      description: { 
        zh: '预览效果满意后，支付2元即可下载高清PPT文件', 
        en: 'Preview the result, pay ¥2 to download high-quality PPT file' 
      },
      image: '/tutorial/step4.png'
    }
  ];

  return (
    <>
      {/* Tutorial Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        <Play className="w-5 h-5" />
        <span>{lang === 'zh' ? '使用教程' : 'Tutorial'}</span>
      </motion.button>

      {/* Tutorial Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-purple-50 to-pink-50">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {lang === 'zh' ? '使用演示教程' : 'Tutorial Demo'}
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    {lang === 'zh' ? '4步轻松制作专业PPT' : '4 easy steps to create professional PPTs'}
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Video Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
                  {/* 视频占位符 - 实际使用时替换为真实视频 */}
                  <div className="text-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg mx-auto mb-4"
                    >
                      <Play className="w-10 h-10 text-purple-600 ml-1" />
                    </motion.div>
                    <p className="text-gray-500">
                      {lang === 'zh' ? '点击播放演示视频' : 'Click to play demo video'}
                    </p>
                    <p className="text-gray-400 text-sm mt-2">
                      {lang === 'zh' ? '（视频演示区域 - 可嵌入真实教程视频）' : '(Video demo area - Can embed real tutorial video)'}
                    </p>
                  </div>
                  
                  {/* 实际项目中，可以使用以下方式嵌入视频： */}
                  {/* 
                  <video 
                    src="/tutorial/demo.mp4" 
                    controls 
                    className="w-full h-full object-cover"
                  />
                  或
                  <iframe 
                    src="https://www.youtube.com/embed/xxx" 
                    className="w-full h-full"
                  />
                  或
                  <iframe 
                    src="https://player.bilibili.com/player.html?bvid=xxx" 
                    className="w-full h-full"
                  />
                  */}
                </div>

                {/* Steps */}
                <div className="grid grid-cols-4 gap-4">
                  {tutorialSteps.map((step, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ y: -5 }}
                      onClick={() => setCurrentStep(index)}
                      className={`p-4 rounded-xl text-left transition-all ${
                        currentStep === index 
                          ? 'bg-purple-100 border-2 border-purple-300' 
                          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 ${
                        currentStep === index ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'
                      }`}>
                        {currentStep > index ? <CheckCircle className="w-5 h-5" /> : index + 1}
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">
                        {step.title[lang]}
                      </h3>
                      <p className="text-gray-500 text-xs line-clamp-2">
                        {step.description[lang]}
                      </p>
                    </motion.button>
                  ))}
                </div>

                {/* Current Step Detail */}
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="mt-6 p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Eye className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {lang === 'zh' ? '详细说明' : 'Details'}: {tutorialSteps[currentStep].title[lang]}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {tutorialSteps[currentStep].description[lang]}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Navigation */}
                <div className="mt-6 flex justify-between items-center">
                  <button
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    className="px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {lang === 'zh' ? '上一步' : 'Previous'}
                  </button>
                  
                  <div className="flex space-x-2">
                    {tutorialSteps.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentStep(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          currentStep === index ? 'bg-purple-600 w-4' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      if (currentStep < tutorialSteps.length - 1) {
                        setCurrentStep(currentStep + 1);
                      } else {
                        setIsOpen(false);
                      }
                    }}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    {currentStep < tutorialSteps.length - 1 
                      ? (lang === 'zh' ? '下一步' : 'Next') 
                      : (lang === 'zh' ? '开始制作' : 'Start Creating')}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
