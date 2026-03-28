// 枯叶蝶 PPT制作网站 - 类型定义

// PPT模板类型
export interface PPTTemplate {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  categoryEn: string;
  thumbnail: string;
  description: string;
  descriptionEn: string;
  style: 'business' | 'creative' | 'academic' | 'minimal' | 'colorful';
  features: string[];
  featuresEn: string[];
}

// PPT内容结构
export interface PPTSlide {
  id: string;
  type: 'title' | 'content' | 'image' | 'chart' | 'ending';
  title: string;
  content: string[];
  level: number; // 标题级别：0=一级标题，1=二级标题，2=正文
}

// PPT项目
export interface PPTProject {
  id: string;
  title: string;
  slides: PPTSlide[];
  template: PPTTemplate;
  createdAt: Date;
  updatedAt: Date;
}

// 功能分类
export interface FeatureCategory {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  features: Feature[];
}

// 功能项
export interface Feature {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
  options?: FeatureOption[];
}

// 功能选项
export interface FeatureOption {
  id: string;
  name: string;
  nameEn: string;
  value: string;
}

// 案例展示
export interface Example {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  thumbnail: string;
  description: string;
  descriptionEn: string;
  slides: number;
  style: string;
  downloadUrl?: string;
}

// 支付信息
export interface PaymentInfo {
  price: number;
  methods: PaymentMethod[];
}

export interface PaymentMethod {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
}
