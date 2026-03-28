import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '枯叶蝶 KuyeDie PPT - 专业在线PPT制作工具 | AI智能生成PPT',
  description: '枯叶蝶(KuyeDie)是一款专业的在线PPT制作工具，支持AI智能内容识别、丰富模板选择、精美动画效果。一键生成专业演示文稿，让PPT制作更简单高效。每份仅需2元。',
  keywords: '枯叶蝶,KuyeDie,PPT制作,ppt,PPT生成,PPT模板,在线PPT,AI PPT,演示文稿制作,PPT设计,智能PPT,自动生成PPT,PPT在线制作,免费PPT模板',
  authors: [{ name: 'KuyeDie Team' }],
  creator: 'KuyeDie',
  publisher: 'KuyeDie',
  robots: 'index, follow',
  openGraph: {
    title: '枯叶蝶 KuyeDie PPT - 专业在线PPT制作工具 | AI智能生成PPT',
    description: '枯叶蝶(KuyeDie)是一款专业的在线PPT制作工具，支持AI智能内容识别、丰富模板选择、精美动画效果。一键生成专业演示文稿，让PPT制作更简单高效。',
    url: 'https://kuyedie.com',
    siteName: '枯叶蝶 KuyeDie PPT',
    locale: 'zh_CN',
    type: 'website',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: '枯叶蝶 KuyeDie PPT - 专业在线PPT制作工具',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '枯叶蝶 KuyeDie PPT - 专业在线PPT制作工具',
    description: '枯叶蝶(KuyeDie)是一款专业的在线PPT制作工具，支持AI智能内容识别、丰富模板选择、精美动画效果。',
    images: ['/og-image.svg'],
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#8B5CF6',
  alternates: {
    canonical: 'https://kuyedie.com',
  },
};

// JSON-LD 结构化数据
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: '枯叶蝶 KuyeDie PPT',
  description: '专业的在线PPT制作工具，支持AI智能内容识别、丰富模板选择、精美动画效果',
  url: 'https://kuyedie.com',
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Web Browser',
  offers: {
    '@type': 'Offer',
    price: '2',
    priceCurrency: 'CNY',
    description: '每份PPT仅需2元',
  },
  creator: {
    '@type': 'Organization',
    name: 'KuyeDie Team',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="baidu-site-verification" content="codeva-your-code" />
        <meta name="google-site-verification" content="your-google-code" />
        {/* JSON-LD 结构化数据 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        {/* 百度统计 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var _hmt = _hmt || [];
              (function() {
                var hm = document.createElement("script");
                hm.src = "https://hm.baidu.com/hm.js?YOUR_BAIDU_ANALYTICS_ID";
                var s = document.getElementsByTagName("script")[0]; 
                s.parentNode.insertBefore(hm, s);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
