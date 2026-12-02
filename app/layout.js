import NextTopLoader from 'nextjs-toploader';
import { Noto_Sans_TC } from 'next/font/google';
import FontLoader from '../components/FontLoader';

const notoSansTC = Noto_Sans_TC({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-noto-sans-tc',
  adjustFontFallback: true,
  preconnect: true,
  crossOrigin: 'anonymous',
  fallback: ['Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', 'sans-serif']
});

import "../styles/globals.css";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: 'THUID35 | 大厝特厝',
  description: '東海工設35屆 期中展 ㆍ┈ ✦大厝特厝✦ ┈ㆍ「用設計改變家的定義，用未來重新詮釋生活。」',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-TW" data='thuid35site_by_eric' className={notoSansTC.variable}>
      <head>
        <FontLoader />
      </head>
      <body className={`${notoSansTC.className}`}>
        <NextTopLoader color="#a0b88c"/>
        {children}
      </body>
    </html>
  );
};
