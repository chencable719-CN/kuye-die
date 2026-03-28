// 枯叶蝶 PPT生成功能
// 使用pptxgenjs库生成PPT文件

import pptxgen from 'pptxgenjs';
import type { PPTSlide, PPTTemplate } from '@/types';

// 颜色配置
const colorSchemes: Record<string, {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}> = {
  blue: {
    primary: '1E3A5F',
    secondary: '3B82F6',
    accent: '60A5FA',
    background: 'F0F9FF',
    text: '1F2937'
  },
  green: {
    primary: '14532D',
    secondary: '22C55E',
    accent: '4ADE80',
    background: 'F0FDF4',
    text: '1F2937'
  },
  red: {
    primary: '7F1D1D',
    secondary: 'EF4444',
    accent: 'F87171',
    background: 'FEF2F2',
    text: '1F2937'
  },
  purple: {
    primary: '4C1D95',
    secondary: '8B5CF6',
    accent: 'A78BFA',
    background: 'FAF5FF',
    text: '1F2937'
  },
  orange: {
    primary: '7C2D12',
    secondary: 'F97316',
    accent: 'FB923C',
    background: 'FFF7ED',
    text: '1F2937'
  },
  dark: {
    primary: '111827',
    secondary: '374151',
    accent: '6B7280',
    background: '1F2937',
    text: 'F9FAFB'
  }
};

// 模板样式配置
const templateStyles: Record<string, {
  titleFont: string;
  bodyFont: string;
  titleSize: number;
  bodySize: number;
}> = {
  'business-pro': {
    titleFont: 'Arial',
    bodyFont: 'Arial',
    titleSize: 44,
    bodySize: 18
  },
  'creative-color': {
    titleFont: 'Georgia',
    bodyFont: 'Arial',
    titleSize: 48,
    bodySize: 20
  },
  'academic-clean': {
    titleFont: 'Times New Roman',
    bodyFont: 'Arial',
    titleSize: 40,
    bodySize: 18
  },
  'minimal-elegant': {
    titleFont: 'Helvetica',
    bodyFont: 'Helvetica',
    titleSize: 46,
    bodySize: 18
  },
  'tech-modern': {
    titleFont: 'Arial',
    bodyFont: 'Arial',
    titleSize: 44,
    bodySize: 18
  },
  'colorful-playful': {
    titleFont: 'Comic Sans MS',
    bodyFont: 'Arial',
    titleSize: 42,
    bodySize: 20
  }
};

export interface PPTGeneratorOptions {
  slides: PPTSlide[];
  template: PPTTemplate;
  colorScheme?: string;
  slideSize?: '16:9' | '4:3' | '16:10' | '1:1';
}

export async function generatePPT(options: PPTGeneratorOptions): Promise<Blob> {
  const { slides, template, colorScheme = 'blue', slideSize = '16:9' } = options;
  
  // 创建PPT实例
  const pptx = new pptxgen();
  
  // 设置幻灯片尺寸
  const sizeMap: Record<string, [number, number]> = {
    '16:9': [13.333, 7.5],
    '4:3': [10, 7.5],
    '16:10': [12.8, 8],
    '1:1': [7.5, 7.5]
  };
  pptx.defineLayout({ name: 'custom', width: sizeMap[slideSize][0], height: sizeMap[slideSize][1] });
  pptx.layout = 'custom';
  
  // 获取颜色和样式
  const colors = colorSchemes[colorScheme] || colorSchemes.blue;
  const style = templateStyles[template.id] || templateStyles['business-pro'];
  
  // 设置主题
  pptx.theme = {
    headFontFace: style.titleFont,
    bodyFontFace: style.bodyFont
  };
  
  // 生成每一页幻灯片
  for (const slideData of slides) {
    const slide = pptx.addSlide();
    
    // 设置背景
    slide.background = { color: colors.background };
    
    if (slideData.level === 0) {
      // 一级标题 - 封面页样式
      // 添加装饰元素
      slide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: '100%',
        h: 2,
        fill: { color: colors.primary },
        line: { color: colors.primary }
      });
      
      // 标题
      slide.addText(slideData.title, {
        x: 0.5,
        y: 2.5,
        w: '90%',
        h: 2,
        fontSize: style.titleSize,
        fontFace: style.titleFont,
        color: colors.primary,
        bold: true,
        align: 'center',
        valign: 'middle'
      });
      
      // 副标题或内容
      if (slideData.content.length > 0) {
        slide.addText(slideData.content.join('\n'), {
          x: 0.5,
          y: 4.5,
          w: '90%',
          h: 1,
          fontSize: style.bodySize,
          fontFace: style.bodyFont,
          color: colors.text,
          align: 'center'
        });
      }
      
    } else if (slideData.level === 1) {
      // 二级标题 - 内容页样式
      // 顶部装饰条
      slide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: '100%',
        h: 0.1,
        fill: { color: colors.secondary },
        line: { color: colors.secondary }
      });
      
      // 标题
      slide.addText(slideData.title, {
        x: 0.5,
        y: 0.5,
        w: '90%',
        h: 1,
        fontSize: style.titleSize * 0.7,
        fontFace: style.titleFont,
        color: colors.primary,
        bold: true
      });
      
      // 分隔线
      slide.addShape(pptx.ShapeType.line, {
        x: 0.5,
        y: 1.5,
        w: 2,
        h: 0,
        line: { color: colors.accent, width: 2 }
      });
      
      // 内容列表
      if (slideData.content.length > 0) {
        const bulletPoints = slideData.content.map(item => ({
          text: item,
          options: {
            bullet: { type: 'bullet' as const, color: colors.secondary },
            fontSize: style.bodySize,
            color: colors.text
          }
        }));
        
        slide.addText(bulletPoints, {
          x: 0.5,
          y: 2,
          w: '90%',
          h: 4,
          fontFace: style.bodyFont,
          valign: 'top'
        });
      }
      
    } else {
      // 三级标题 - 详细内容页
      // 左侧装饰条
      slide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: 0.3,
        h: '100%',
        fill: { color: colors.secondary },
        line: { color: colors.secondary }
      });
      
      // 标题
      slide.addText(slideData.title, {
        x: 0.8,
        y: 0.5,
        w: '85%',
        h: 0.8,
        fontSize: style.titleSize * 0.6,
        fontFace: style.titleFont,
        color: colors.primary,
        bold: true
      });
      
      // 内容
      if (slideData.content.length > 0) {
        const bulletPoints = slideData.content.map(item => ({
          text: item,
          options: {
            bullet: { type: 'bullet' as const, color: colors.accent },
            fontSize: style.bodySize,
            color: colors.text
          }
        }));
        
        slide.addText(bulletPoints, {
          x: 0.8,
          y: 1.5,
          w: '85%',
          h: 5,
          fontFace: style.bodyFont,
          valign: 'top'
        });
      }
    }
  }
  
  // 添加结束页
  const endSlide = pptx.addSlide();
  endSlide.background = { color: colors.primary };
  
  endSlide.addText('感谢观看', {
    x: 0,
    y: 2.5,
    w: '100%',
    h: 1.5,
    fontSize: 48,
    fontFace: style.titleFont,
    color: 'FFFFFF',
    bold: true,
    align: 'center'
  });
  
  endSlide.addText('Thank You', {
    x: 0,
    y: 4,
    w: '100%',
    h: 1,
    fontSize: 24,
    fontFace: style.bodyFont,
    color: 'FFFFFF',
    align: 'center'
  });
  
  // 生成PPT文件
  const pptxBuffer = await pptx.write({ outputType: 'arraybuffer' }) as ArrayBuffer;
  
  return new Blob([pptxBuffer], { 
    type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' 
  });
}

// 下载PPT文件
export function downloadPPT(blob: Blob, filename: string = 'presentation.pptx') {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// 预览PPT（生成图片预览）
export async function previewPPT(options: PPTGeneratorOptions): Promise<string[]> {
  // 这里可以生成PPT的预览图
  // 目前返回空数组，实际项目中可以使用pptxgenjs的导出图片功能
  return [];
}
