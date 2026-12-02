import { Noto_Sans_TC } from 'next/font/google';
import Navbar from '@/components/nav';
import Footer from '@/components/footer';
import "@/styles/globals.css";

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial']
});

// 設定頁面 metadata
export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: '大厝特厝 | 展覽課題',
  description: '探索展區，了解本次設計課題的理念與特色。',
  openGraph: {
    title: '大厝特厝 | 展覽課題',
    description: '探索展區，了解本次設計課題的理念與特色。',
  },
};

export default function ExhibitionSubjectsLayout({ children }) {
  return (
    <div className={`${notoSansTC.className} mainwrapper`}>
      <Navbar />
      {/* 頁面內容 */}
      <main className="relative">
        {children}
      </main>
      <Footer />
    </div>
  );
} 