// 枯叶蝶 PPT制作网站 - 数据文件

import { PPTTemplate, FeatureCategory, Example, PaymentInfo } from '@/types';

// PPT模板数据
export const templates: PPTTemplate[] = [
  {
    id: 'business-pro',
    name: '商务专业',
    nameEn: 'Business Pro',
    category: '商务',
    categoryEn: 'Business',
    thumbnail: '/templates/business-pro.svg',
    description: '适合商务汇报、工作总结、项目提案等专业场景',
    descriptionEn: 'Perfect for business reports, work summaries, project proposals',
    style: 'business',
    features: ['深蓝色调', '简洁大气', '数据图表友好'],
    featuresEn: ['Deep blue tones', 'Clean and professional', 'Chart-friendly']
  },
  {
    id: 'creative-color',
    name: '创意多彩',
    nameEn: 'Creative Color',
    category: '创意',
    categoryEn: 'Creative',
    thumbnail: '/templates/creative-color.svg',
    description: '适合创意提案、设计展示、品牌推广等创意场景',
    descriptionEn: 'Perfect for creative proposals, design showcases, brand promotion',
    style: 'creative',
    features: ['丰富配色', '动感设计', '视觉冲击'],
    featuresEn: ['Rich colors', 'Dynamic design', 'Visual impact']
  },
  {
    id: 'academic-clean',
    name: '学术简约',
    nameEn: 'Academic Clean',
    category: '学术',
    categoryEn: 'Academic',
    thumbnail: '/templates/academic-clean.svg',
    description: '适合学术报告、论文答辩、教学课件等学术场景',
    descriptionEn: 'Perfect for academic reports, thesis defense, teaching materials',
    style: 'academic',
    features: ['清爽白色', '学术规范', '逻辑清晰'],
    featuresEn: ['Clean white', 'Academic standard', 'Clear logic']
  },
  {
    id: 'minimal-elegant',
    name: '极简优雅',
    nameEn: 'Minimal Elegant',
    category: '简约',
    categoryEn: 'Minimal',
    thumbnail: '/templates/minimal-elegant.svg',
    description: '适合产品发布、品牌介绍、高端展示等简约场景',
    descriptionEn: 'Perfect for product launches, brand intros, premium showcases',
    style: 'minimal',
    features: ['极简风格', '留白艺术', '高端质感'],
    featuresEn: ['Minimal style', 'White space art', 'Premium feel']
  },
  {
    id: 'tech-modern',
    name: '科技现代',
    nameEn: 'Tech Modern',
    category: '科技',
    categoryEn: 'Technology',
    thumbnail: '/templates/tech-modern.svg',
    description: '适合科技产品、创新项目、技术分享等科技场景',
    descriptionEn: 'Perfect for tech products, innovation projects, tech sharing',
    style: 'business',
    features: ['科技感强', '深色调', '未来感设计'],
    featuresEn: ['Tech feel', 'Dark tones', 'Futuristic design']
  },
  {
    id: 'colorful-playful',
    name: '活泼缤纷',
    nameEn: 'Colorful Playful',
    category: '教育',
    categoryEn: 'Education',
    thumbnail: '/templates/colorful-playful.svg',
    description: '适合教育培训、儿童教育、活动策划等活泼场景',
    descriptionEn: 'Perfect for education training, kids education, event planning',
    style: 'colorful',
    features: ['丰富配色', '活泼设计', '趣味性强'],
    featuresEn: ['Rich colors', 'Playful design', 'Fun and engaging']
  }
];

// 功能分类数据
export const featureCategories: FeatureCategory[] = [
  {
    id: 'layout',
    name: '布局',
    nameEn: 'Layout',
    icon: 'Layout',
    features: [
      {
        id: 'slide-size',
        name: '幻灯片尺寸',
        nameEn: 'Slide Size',
        description: '设置幻灯片的宽高比例',
        descriptionEn: 'Set the aspect ratio of slides',
        icon: 'Maximize',
        options: [
          { id: '16:9', name: '16:9 宽屏', nameEn: '16:9 Widescreen', value: '16:9' },
          { id: '4:3', name: '4:3 标准', nameEn: '4:3 Standard', value: '4:3' },
          { id: '16:10', name: '16:10', nameEn: '16:10', value: '16:10' },
          { id: '1:1', name: '1:1 正方形', nameEn: '1:1 Square', value: '1:1' }
        ]
      },
      {
        id: 'slide-layout',
        name: '幻灯片布局',
        nameEn: 'Slide Layout',
        description: '选择单页幻灯片的内容布局方式',
        descriptionEn: 'Choose the content layout for each slide',
        icon: 'LayoutGrid',
        options: [
          { id: 'title-only', name: '仅标题', nameEn: 'Title Only', value: 'title-only' },
          { id: 'title-content', name: '标题+内容', nameEn: 'Title + Content', value: 'title-content' },
          { id: 'two-column', name: '两栏布局', nameEn: 'Two Columns', value: 'two-column' },
          { id: 'image-left', name: '左图右文', nameEn: 'Image Left', value: 'image-left' },
          { id: 'image-right', name: '右图左文', nameEn: 'Image Right', value: 'image-right' }
        ]
      }
    ]
  },
  {
    id: 'theme',
    name: '主题',
    nameEn: 'Theme',
    icon: 'Palette',
    features: [
      {
        id: 'color-scheme',
        name: '配色方案',
        nameEn: 'Color Scheme',
        description: '选择整体配色方案',
        descriptionEn: 'Choose the overall color scheme',
        icon: 'Droplet',
        options: [
          { id: 'blue', name: '商务蓝', nameEn: 'Business Blue', value: 'blue' },
          { id: 'green', name: '自然绿', nameEn: 'Nature Green', value: 'green' },
          { id: 'red', name: '活力红', nameEn: 'Vibrant Red', value: 'red' },
          { id: 'purple', name: '优雅紫', nameEn: 'Elegant Purple', value: 'purple' },
          { id: 'orange', name: '温暖橙', nameEn: 'Warm Orange', value: 'orange' },
          { id: 'dark', name: '深色系', nameEn: 'Dark Theme', value: 'dark' }
        ]
      },
      {
        id: 'font-style',
        name: '字体风格',
        nameEn: 'Font Style',
        description: '选择标题和正文的字体风格',
        descriptionEn: 'Choose the font style for titles and body text',
        icon: 'Type',
        options: [
          { id: 'modern', name: '现代简约', nameEn: 'Modern', value: 'modern' },
          { id: 'classic', name: '经典衬线', nameEn: 'Classic Serif', value: 'classic' },
          { id: 'bold', name: '粗犷有力', nameEn: 'Bold', value: 'bold' },
          { id: 'elegant', name: '优雅纤细', nameEn: 'Elegant', value: 'elegant' }
        ]
      }
    ]
  },
  {
    id: 'elements',
    name: '元素',
    nameEn: 'Elements',
    icon: 'Shapes',
    features: [
      {
        id: 'shapes',
        name: '形状',
        nameEn: 'Shapes',
        description: '添加各种形状元素',
        descriptionEn: 'Add various shape elements',
        icon: 'Square',
        options: [
          { id: 'rectangle', name: '矩形', nameEn: 'Rectangle', value: 'rectangle' },
          { id: 'circle', name: '圆形', nameEn: 'Circle', value: 'circle' },
          { id: 'triangle', name: '三角形', nameEn: 'Triangle', value: 'triangle' },
          { id: 'arrow', name: '箭头', nameEn: 'Arrow', value: 'arrow' }
        ]
      },
      {
        id: 'icons',
        name: '图标',
        nameEn: 'Icons',
        description: '添加图标增强视觉效果',
        descriptionEn: 'Add icons to enhance visual effects',
        icon: 'Smile',
        options: [
          { id: 'business', name: '商务图标', nameEn: 'Business Icons', value: 'business' },
          { id: 'social', name: '社交图标', nameEn: 'Social Icons', value: 'social' },
          { id: 'tech', name: '科技图标', nameEn: 'Tech Icons', value: 'tech' },
          { id: 'nature', name: '自然图标', nameEn: 'Nature Icons', value: 'nature' }
        ]
      }
    ]
  },
  {
    id: 'animation',
    name: '动画',
    nameEn: 'Animation',
    icon: 'Sparkles',
    features: [
      {
        id: 'entrance',
        name: '入场动画',
        nameEn: 'Entrance Animation',
        description: '设置元素入场动画效果',
        descriptionEn: 'Set element entrance animation effects',
        icon: 'ArrowUp',
        options: [
          { id: 'fade', name: '淡入', nameEn: 'Fade In', value: 'fade' },
          { id: 'slide', name: '滑入', nameEn: 'Slide In', value: 'slide' },
          { id: 'zoom', name: '缩放', nameEn: 'Zoom', value: 'zoom' },
          { id: 'bounce', name: '弹跳', nameEn: 'Bounce', value: 'bounce' }
        ]
      },
      {
        id: 'transition',
        name: '切换效果',
        nameEn: 'Transition',
        description: '设置幻灯片之间的切换效果',
        descriptionEn: 'Set transition effects between slides',
        icon: 'Shuffle',
        options: [
          { id: 'none', name: '无切换', nameEn: 'None', value: 'none' },
          { id: 'fade', name: '淡出淡入', nameEn: 'Fade', value: 'fade' },
          { id: 'push', name: '推进', nameEn: 'Push', value: 'push' },
          { id: 'wipe', name: '擦除', nameEn: 'Wipe', value: 'wipe' },
          { id: 'cube', name: '立方体', nameEn: 'Cube', value: 'cube' }
        ]
      }
    ]
  },
  {
    id: 'charts',
    name: '图表',
    nameEn: 'Charts',
    icon: 'BarChart3',
    features: [
      {
        id: 'chart-type',
        name: '图表类型',
        nameEn: 'Chart Type',
        description: '选择数据可视化图表类型',
        descriptionEn: 'Choose data visualization chart type',
        icon: 'PieChart',
        options: [
          { id: 'bar', name: '柱状图', nameEn: 'Bar Chart', value: 'bar' },
          { id: 'line', name: '折线图', nameEn: 'Line Chart', value: 'line' },
          { id: 'pie', name: '饼图', nameEn: 'Pie Chart', value: 'pie' },
          { id: 'area', name: '面积图', nameEn: 'Area Chart', value: 'area' }
        ]
      }
    ]
  },
  {
    id: 'export',
    name: '导出',
    nameEn: 'Export',
    icon: 'Download',
    features: [
      {
        id: 'format',
        name: '导出格式',
        nameEn: 'Export Format',
        description: '选择导出的文件格式',
        descriptionEn: 'Choose the export file format',
        icon: 'FileText',
        options: [
          { id: 'pptx', name: 'PPTX (PowerPoint)', nameEn: 'PPTX (PowerPoint)', value: 'pptx' },
          { id: 'pdf', name: 'PDF', nameEn: 'PDF', value: 'pdf' },
          { id: 'png', name: 'PNG 图片', nameEn: 'PNG Images', value: 'png' }
        ]
      }
    ]
  }
];

// 案例展示数据
export const examples: Example[] = [
  {
    id: 'example-1',
    title: '2025年度工作总结报告',
    titleEn: '2025 Annual Work Summary Report',
    category: '商务',
    categoryEn: 'Business',
    thumbnail: '/examples/example-1.svg',
    description: '一份专业的年度工作总结PPT，包含业绩回顾、数据分析、未来规划等内容，采用深蓝色商务风格。',
    descriptionEn: 'A professional annual work summary PPT with performance review, data analysis, future planning, featuring a deep blue business style.',
    slides: 15,
    style: '商务专业风格，深蓝色主色调，简洁大气'
  },
  {
    id: 'example-2',
    title: '创新产品设计方案',
    titleEn: 'Innovative Product Design Proposal',
    category: '创意',
    categoryEn: 'Creative',
    thumbnail: '/examples/example-2.svg',
    description: '一份创意产品提案PPT，展示创新产品理念、设计思路、市场分析等，采用多彩活泼风格。',
    descriptionEn: 'A creative product proposal PPT showcasing innovative product concepts, design thinking, market analysis with a colorful and lively style.',
    slides: 12,
    style: '创意多彩风格，丰富配色，视觉冲击力强'
  },
  {
    id: 'example-3',
    title: '人工智能技术分享',
    titleEn: 'AI Technology Sharing',
    category: '科技',
    categoryEn: 'Technology',
    thumbnail: '/examples/example-3.svg',
    description: '一份AI技术分享PPT，深入浅出介绍人工智能技术原理、应用场景、发展趋势，采用科技现代风格。',
    descriptionEn: 'An AI technology sharing PPT introducing AI principles, applications, and trends with a modern tech style.',
    slides: 18,
    style: '科技现代风格，深色调，未来感设计'
  },
  {
    id: 'example-4',
    title: '市场营销策略分析',
    titleEn: 'Marketing Strategy Analysis',
    category: '商务',
    categoryEn: 'Business',
    thumbnail: '/examples/example-4.svg',
    description: '一份市场营销策略PPT，包含市场分析、竞品研究、营销方案、预算规划等，采用专业商务风格。',
    descriptionEn: 'A marketing strategy PPT with market analysis, competitor research, marketing plans, budget planning in a professional business style.',
    slides: 20,
    style: '专业商务风格，蓝灰配色，数据可视化丰富'
  }
];

// 支付信息
export const paymentInfo: PaymentInfo = {
  price: 2,
  methods: [
    {
      id: 'alipay',
      name: '支付宝',
      nameEn: 'Alipay',
      icon: '/icons/alipay.svg'
    },
    {
      id: 'wechat',
      name: '微信支付',
      nameEn: 'WeChat Pay',
      icon: '/icons/wechat.svg'
    }
  ]
};

// 联系方式
export const contactInfo = {
  email: {
    gmail: 'chencable719@gmail.com',
    qq: 'gettingbetter8@qq.com'
  }
};
